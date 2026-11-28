import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from '../components/Header';
import { DataIngestionPanel } from '../components/DataIngestionPanel';
import { CompatibilityInspector } from '../components/CompatibilityInspector';
import { SegmentationPanel } from '../components/SegmentationPanel';
import { ViewportHub, LayerKey } from '../maps/ViewportHub';
import { PlanetaryMeshViewer3D } from '../maps/PlanetaryMeshViewer3D';
import { TelemetryOverview } from '../dashboard/TelemetryOverview';
import {
  getSystemStatus,
  getSampleDatasets,
  validateCompatibility,
  analyzeTerrain,
  planPath,
  loadTerrainPreset,
  DatasetRecord,
  SpatialCompatibilityReport,
  TerrainAnalysisResponse,
  PathPlanResponse,
  DynamicObstacle,
} from '../services/api';
import { runSegmentation, SegmentationResult } from '../services/perception';

export const MissionDashboard: React.FC = () => {
  const [systemStatus, setSystemStatus] = useState<string>('CONNECTING');
  const [roverCallsign, setRoverCallsign] = useState<string>('MARS-09');
  const [datasetCount, setDatasetCount] = useState<number>(0);

  // Ingestion state
  const [imageryRecord, setImageryRecord] = useState<DatasetRecord | null>(null);
  const [demRecord, setDemRecord] = useState<DatasetRecord | null>(null);
  const [demPrimaryRecord, setDemPrimaryRecord] = useState<DatasetRecord | null>(null);
  const [demOffsetRecord, setDemOffsetRecord] = useState<DatasetRecord | null>(null);

  // Validation & Processing
  const [compatibilityReport, setCompatibilityReport] = useState<SpatialCompatibilityReport | null>(null);
  const [isValidating, setIsValidating] = useState<boolean>(false);
  const [terrainAnalysis, setTerrainAnalysis] = useState<TerrainAnalysisResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Terrain Morphology Presets
  const [activeTerrainId, setActiveTerrainId] = useState<string>('jezero');

  // Navigation & Path Planning
  const [startCoords, setStartCoords] = useState<[number, number]>([90, 90]);
  const [goalCoords, setGoalCoords] = useState<[number, number]>([380, 390]);
  const [pathPlan, setPathPlan] = useState<PathPlanResponse | null>(null);
  const [isPlanning, setIsPlanning] = useState<boolean>(false);

  // Dynamic Obstacles & Autonomous Rover Animation State
  const [obstacles, setObstacles] = useState<DynamicObstacle[]>([]);
  const [simStatus, setSimStatus] = useState<'idle' | 'running' | 'paused' | 'detecting' | 'replanning' | 'arrived'>('idle');
  const [roverPos, setRoverPos] = useState<[number, number]>([90, 90]);
  const [roverHeading, setRoverHeading] = useState<number>(Math.PI / 4);
  const [traversedPath, setTraversedPath] = useState<[number, number][]>([]);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [replanCount, setReplanCount] = useState<number>(0);
  const [simLog, setSimLog] = useState<string>('Ready — click Animate Rover or drop an obstacle');

  // Refs for 60fps animation loop without stale closures
  const pathCoordsRef = useRef<[number, number][]>([]);
  const obstaclesRef = useRef<DynamicObstacle[]>([]);
  const simSpeedRef = useRef<number>(1);
  const pathIndexRef = useRef<number>(0);
  const subProgressRef = useRef<number>(0);
  const isReplanningRef = useRef<boolean>(false);
  const demRecordRef = useRef<DatasetRecord | null>(null);
  const goalCoordsRef = useRef<[number, number]>([380, 390]);
  const roverPosRef = useRef<[number, number]>([90, 90]);
  const roverHeadingRef = useRef<number>(Math.PI / 4);
  const currentVelRef = useRef<number>(0);
  const [roverSteerAngle, setRoverSteerAngle] = useState<number>(0);
  const [wheelSpin, setWheelSpin] = useState<number>(0);
  const wheelSpinRef = useRef<number>(0);

  useEffect(() => {
    pathCoordsRef.current = pathPlan?.plan.path_coords || [];
  }, [pathPlan]);

  useEffect(() => {
    obstaclesRef.current = obstacles;
  }, [obstacles]);

  useEffect(() => {
    simSpeedRef.current = simSpeed;
  }, [simSpeed]);

  useEffect(() => {
    demRecordRef.current = demRecord;
  }, [demRecord]);

  useEffect(() => {
    goalCoordsRef.current = goalCoords;
  }, [goalCoords]);

  // Phase 2: AI Segmentation state & active visualization layer
  const [segmentationResult, setSegmentationResult] = useState<SegmentationResult | null>(null);
  const [isSegmenting, setIsSegmenting] = useState<boolean>(false);
  const [segmentationError, setSegmentationError] = useState<string | null>(null);
  const [mcSamples, setMcSamples] = useState<number>(5);
  const [activeLayer, setActiveLayer] = useState<LayerKey>('imagery');

  const [isLoadingSamples, setIsLoadingSamples] = useState<boolean>(false);

  // Initial load
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setIsLoadingSamples(true);
    try {
      try {
        const statusRes = await getSystemStatus();
        setSystemStatus(statusRes.status);
        setRoverCallsign(statusRes.rover_callsign);
        setDatasetCount(statusRes.registered_datasets_count);
      } catch (statusErr) {
        console.warn('System status note:', statusErr);
      }

      const samples = await getSampleDatasets();
      setImageryRecord(samples.imagery);
      setDemRecord(samples.dem);
      setDemPrimaryRecord(samples.dem);
      setDemOffsetRecord(samples.dem_offset);
      setSystemStatus('ONLINE');

      // Validation and analysis in background without blocking initial rendering
      runValidation(samples.imagery.id, samples.dem.id).catch(console.warn);
      
      try {
        await runTerrainAnalysis(samples.dem.id);
      } catch (analysisErr) {
        console.warn('Terrain analysis note:', analysisErr);
      }

      // Automatically compute initial path so user immediately sees A* graph and route
      try {
        const initPlan = await planPath(samples.dem.id, startCoords[0], startCoords[1], goalCoords[0], goalCoords[1]);
        setPathPlan(initPlan);
        if (initPlan.success && initPlan.plan.path_coords.length > 1) {
          pathCoordsRef.current = initPlan.plan.path_coords;
          pathIndexRef.current = 0;
          subProgressRef.current = 0;
          setRoverPos(startCoords);
          setTraversedPath([startCoords]);
          setSimStatus('running');
          setSimLog('Autonomous traverse active — LiDAR scanning ahead');
        }
      } catch (planErr) {
        console.warn('Initial path plan note:', planErr);
      }
    } catch (err) {
      console.error('Initialization error:', err);
      setSystemStatus('OFFLINE');
    } finally {
      setIsLoadingSamples(false);
    }
  };

  const handleSelectTerrainPreset = async (terrainId: string) => {
    setActiveTerrainId(terrainId);
    setIsLoadingSamples(true);
    setSegmentationResult(null);
    try {
      const res = await loadTerrainPreset(terrainId);
      // Immediately set imagery and DEM records to display the new landform
      setImageryRecord(res.imagery);
      setDemRecord(res.dem);
      setDemPrimaryRecord(res.dem);

      runValidation(res.imagery.id, res.dem.id).catch(console.warn);
      
      try {
        await runTerrainAnalysis(res.dem.id);
      } catch (e) {
        console.warn('Terrain analysis note:', e);
      }

      // Immediately calculate safe A* trajectory across the new morphology
      try {
        setObstacles([]);
        const plan = await planPath(res.dem.id, startCoords[0], startCoords[1], goalCoords[0], goalCoords[1]);
        setPathPlan(plan);
        if (plan.success && plan.plan.path_coords.length > 1) {
          pathCoordsRef.current = plan.plan.path_coords;
          pathIndexRef.current = 0;
          subProgressRef.current = 0;
          isReplanningRef.current = false;
          setRoverPos(startCoords);
          setTraversedPath([startCoords]);
          setReplanCount(0);
          setSimStatus('running');
          setSimLog('Autonomous traverse active — LiDAR scanning ahead');
        }
      } catch (e) {
        console.warn('Terrain plan calculation note:', e);
      }
    } catch (err) {
      console.error('Failed to load terrain preset:', err);
    } finally {
      setIsLoadingSamples(false);
    }
  };

  const runValidation = async (imgId: string, demId: string) => {
    setIsValidating(true);
    try {
      const rep = await validateCompatibility(imgId, demId);
      setCompatibilityReport(rep);
    } catch (err) {
      console.error('Validation error:', err);
    } finally {
      setIsValidating(false);
    }
  };

  const runTerrainAnalysis = async (demId: string) => {
    setIsAnalyzing(true);
    try {
      const analysis = await analyzeTerrain(demId);
      setTerrainAnalysis(analysis);
    } catch (err) {
      console.error('Terrain analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelectImagery = (rec: DatasetRecord) => {
    setImageryRecord(rec);
    setSegmentationResult(null);
    if (demRecord) {
      runValidation(rec.id, demRecord.id);
    }
  };

  const handleSelectDem = (rec: DatasetRecord) => {
    setDemRecord(rec);
    setSegmentationResult(null);
    if (imageryRecord) {
      runValidation(imageryRecord.id, rec.id);
    }
    runTerrainAnalysis(rec.id);
    setPathPlan(null);
  };

  const handleRunPlanner = async (
    startOverride?: [number, number],
    goalOverride?: [number, number],
    obstaclesOverride?: DynamicObstacle[],
    autoStart: boolean = true
  ) => {
    if (!demRecord) return;
    const start = startOverride ?? startCoords;
    const goal = goalOverride ?? goalCoords;
    const obs = obstaclesOverride ?? obstacles;
    setIsPlanning(true);
    try {
      const res = await planPath(
        demRecord.id,
        start[0],
        start[1],
        goal[0],
        goal[1],
        obs
      );
      setPathPlan(res);
      if (res.success && res.plan.path_coords.length > 1) {
        pathCoordsRef.current = res.plan.path_coords;
        if (autoStart) {
          pathIndexRef.current = 0;
          subProgressRef.current = 0;
          isReplanningRef.current = false;
          setRoverPos(start);
          setTraversedPath([start]);
          setReplanCount(0);
          setObstacles((prev) => prev.map((o) => ({ ...o, detected: false })));
          setSimStatus('running');
          setSimLog('Autonomous traverse active — LiDAR scanning ahead');
        }
      }
      return res;
    } catch (err) {
      console.error('Planning error:', err);
      return null;
    } finally {
      setIsPlanning(false);
    }
  };

  const handleResetSim = useCallback(() => {
    isReplanningRef.current = false;
    pathIndexRef.current = 0;
    subProgressRef.current = 0;
    setSimStatus('idle');
    setRoverPos(startCoords);
    setTraversedPath([]);
    setReplanCount(0);
    setObstacles((prev) => prev.map((o) => ({ ...o, detected: false })));
    setSimLog('Ready — click Animate Rover or drop an obstacle');
  }, [startCoords]);

  const handleSetStart = (coords: [number, number]) => {
    setStartCoords(coords);
    setRoverPos(coords);
    setTraversedPath([]);
    setSimStatus('idle');
    pathIndexRef.current = 0;
    subProgressRef.current = 0;
    handleRunPlanner(coords, goalCoords);
  };

  const handleSetGoal = (coords: [number, number]) => {
    setGoalCoords(coords);
    if (simStatus === 'arrived') {
      setSimStatus('idle');
    }
    handleRunPlanner(startCoords, coords);
  };

  const handleSwapStartGoal = () => {
    const s = startCoords;
    const g = goalCoords;
    setStartCoords(g);
    setGoalCoords(s);
    setRoverPos(g);
    setTraversedPath([]);
    setSimStatus('idle');
    pathIndexRef.current = 0;
    subProgressRef.current = 0;
    handleRunPlanner(g, s);
  };

  const handleClearPath = () => {
    setPathPlan(null);
    handleResetSim();
  };

  // Helper: Pause rover at current position, analyse obstacle, compute new safe A* route, and resume
  const triggerPauseAnalyseAndReplan = useCallback(
    (curR: number, curC: number, obsList: DynamicObstacle[], reasonMsg: string) => {
      if (!demRecordRef.current || isReplanningRef.current) return;
      isReplanningRef.current = true;
      currentVelRef.current = 0;
      setRoverSteerAngle(0);
      setSimStatus('detecting');
      setSimLog(reasonMsg);

      const activeDemId = demRecordRef.current.id;
      const activeGoal = goalCoordsRef.current;

      setTimeout(async () => {
        setSimStatus('replanning');
        setSimLog('Analysing terrain costmap & computing safest A* detour...');
        try {
          const newPlan = await planPath(
            activeDemId,
            Math.round(curR),
            Math.round(curC),
            activeGoal[0],
            activeGoal[1],
            obsList
          );
          if (newPlan.success && newPlan.plan.path_coords.length > 1) {
            setPathPlan(newPlan);
            pathCoordsRef.current = newPlan.plan.path_coords;
            pathIndexRef.current = 0;
            subProgressRef.current = 0;
            setReplanCount((c) => c + 1);
            setSimLog('New safe A* route locked — resuming autonomous travel');
          } else {
            setSimLog('No alternate corridor — continuing cautiously');
          }
          setSimStatus('running');
        } catch (err) {
          console.error('Autonomous replan failed:', err);
          setSimLog('Replan error — resuming');
          setSimStatus('running');
        } finally {
          isReplanningRef.current = false;
        }
      }, 950);
    },
    []
  );

  // Add a dynamic obstacle at user-clicked coordinates
  const handleAddObstacle = (coords: [number, number]) => {
    const isTravelling = simStatus === 'running';
    const newObs: DynamicObstacle = {
      id: `obs_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      r: coords[0],
      c: coords[1],
      radius: 15,
      detected: isTravelling,
    };
    const nextObs = [...obstaclesRef.current, newObs];
    obstaclesRef.current = nextObs;
    setObstacles(nextObs);

    if (isTravelling) {
      const [curR, curC] = roverPosRef.current;
      triggerPauseAnalyseAndReplan(
        curR,
        curC,
        nextObs,
        `Obstacle added at [${coords[0]}, ${coords[1]}] — Rover paused, analysing from [${Math.round(curR)}, ${Math.round(curC)}]...`
      );
    } else {
      setSimLog(`Obstacle placed at [${coords[0]}, ${coords[1]}] — rover will pause & avoid`);
    }
  };

  // Drop an obstacle directly ahead on the rover's current path
  const handleDropObstacleOnPath = async () => {
    let path = pathCoordsRef.current;
    if (!path || path.length < 15) {
      if (!demRecord) return;
      const res = await planPath(demRecord.id, startCoords[0], startCoords[1], goalCoords[0], goalCoords[1], obstacles);
      setPathPlan(res);
      path = res.plan.path_coords;
      pathCoordsRef.current = path;
    }
    if (!path || path.length < 10) return;

    const isTravelling = simStatus === 'running';
    const curIdx = simStatus === 'idle' || simStatus === 'arrived' ? 0 : pathIndexRef.current;
    const remaining = path.length - 1 - curIdx;
    const offset = Math.max(18, Math.min(remaining - 6, Math.floor(remaining * 0.35)));
    const targetIdx = Math.min(path.length - 5, curIdx + offset);
    const pt = path[targetIdx];

    const newObs: DynamicObstacle = {
      id: `obs_${Date.now()}`,
      r: pt[0],
      c: pt[1],
      radius: 15,
      detected: isTravelling,
    };
    const nextObs = [...obstaclesRef.current, newObs];
    obstaclesRef.current = nextObs;
    setObstacles(nextObs);

    if (isTravelling) {
      const [curR, curC] = roverPosRef.current;
      triggerPauseAnalyseAndReplan(
        curR,
        curC,
        nextObs,
        `Obstacle dropped ahead at [${pt[0]}, ${pt[1]}] — Rover paused, analysing new safe route...`
      );
    } else if (simStatus === 'idle' || simStatus === 'arrived') {
      pathIndexRef.current = 0;
      subProgressRef.current = 0;
      currentVelRef.current = 0;
      roverPosRef.current = startCoords;
      setRoverPos(startCoords);
      setTraversedPath([startCoords]);
      setReplanCount(0);
      setSimStatus('running');
      setSimLog(`Obstacle dropped at [${pt[0]}, ${pt[1]}] — rover rolling out`);
    } else if (simStatus === 'paused') {
      setSimStatus('running');
    }
  };

  const handleClearObstacles = () => {
    setObstacles([]);
    setSimLog('Obstacles cleared');
    if (simStatus === 'idle' || simStatus === 'arrived') {
      handleRunPlanner(startCoords, goalCoords, []);
    }
  };

  const handleToggleSim = async () => {
    if (simStatus === 'running') {
      setSimStatus('paused');
      setSimLog('Simulation paused');
      return;
    }
    if (simStatus === 'paused') {
      setSimStatus('running');
      setSimLog('Resuming autonomous A* traverse...');
      return;
    }
    // Start fresh from startCoords
    if (!pathPlan || pathPlan.plan.path_coords.length < 2) {
      await handleRunPlanner(startCoords, goalCoords, []);
    }
    pathIndexRef.current = 0;
    subProgressRef.current = 0;
    isReplanningRef.current = false;
    setRoverPos(startCoords);
    setTraversedPath([startCoords]);
    setReplanCount(0);
    setObstacles((prev) => prev.map((o) => ({ ...o, detected: false })));
    setSimStatus('running');
    setSimLog('Autonomous traverse active — LiDAR scanning ahead');
  };

  // 60fps Rover Animation + Forward LiDAR Obstacle Detection & Autonomous A* Replanning
  useEffect(() => {
    if (simStatus !== 'running') return;

    let animId: number;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const path = pathCoordsRef.current;
      if (!path || path.length < 2) {
        setSimStatus('idle');
        return;
      }

      if (isReplanningRef.current) {
        animId = requestAnimationFrame(step);
        return;
      }

      // Smooth acceleration & cornering speed control
      const idx = Math.min(Math.max(0, pathIndexRef.current), path.length - 1);
      const lookaheadIdx = Math.min(path.length - 1, idx + 7);
      const lookPt = path[lookaheadIdx];
      const curPos = roverPosRef.current;
      if (!lookPt || !curPos) {
        animId = requestAnimationFrame(step);
        return;
      }

      const targetHeading =
        lookPt[0] !== curPos[0] || lookPt[1] !== curPos[1]
          ? Math.atan2(lookPt[0] - curPos[0], lookPt[1] - curPos[1])
          : roverHeadingRef.current;

      // Shortest signed angle difference [-PI, PI]
      let angleDiff = targetHeading - roverHeadingRef.current;
      while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI;
      while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI;

      // Smooth steering rotation
      const maxTurn = 4.5 * simSpeedRef.current * dt;
      const turnDelta = Math.max(-maxTurn, Math.min(maxTurn, angleDiff * 0.35 + Math.sign(angleDiff) * 0.01));
      const newHeading = roverHeadingRef.current + (Math.abs(angleDiff) < 0.01 ? angleDiff : turnDelta);
      roverHeadingRef.current = newHeading;
      setRoverHeading(newHeading);
      setRoverSteerAngle(Math.max(-0.45, Math.min(0.45, angleDiff * 0.8)));

      // Slow down slightly on sharp turns and near destination; smooth accel from 0
      const turnFactor = Math.max(0.45, 1.0 - Math.min(0.55, Math.abs(angleDiff) * 0.5));
      const distToEnd = path.length - 1 - idx;
      const arriveFactor = distToEnd < 12 ? Math.max(0.35, distToEnd / 12) : 1.0;
      const targetVel = 26 * simSpeedRef.current * turnFactor * arriveFactor;
      currentVelRef.current += (targetVel - currentVelRef.current) * Math.min(1, dt * 4.5);

      const stepAdvance = dt * currentVelRef.current;
      subProgressRef.current += stepAdvance;
      wheelSpinRef.current += stepAdvance * 0.65;
      setWheelSpin(wheelSpinRef.current);

      while (subProgressRef.current >= 1 && pathIndexRef.current < path.length - 1) {
        subProgressRef.current -= 1;
        pathIndexRef.current += 1;
        const pt = path[pathIndexRef.current];
        if (pathIndexRef.current % 2 === 0 || pathIndexRef.current === path.length - 1) {
          setTraversedPath((prev) => [...prev, pt]);
        }
      }

      if (pathIndexRef.current >= path.length) {
        pathIndexRef.current = Math.max(0, path.length - 1);
      }
      const curIdx = pathIndexRef.current;
      const p0 = path[curIdx];
      const p1 = path[Math.min(curIdx + 1, path.length - 1)];
      if (!p0 || !p1) {
        animId = requestAnimationFrame(step);
        return;
      }
      const t = curIdx >= path.length - 1 ? 0 : subProgressRef.current;

      const curR = p0[0] + (p1[0] - p0[0]) * t;
      const curC = p0[1] + (p1[1] - p0[1]) * t;
      roverPosRef.current = [curR, curC];
      setRoverPos([curR, curC]);

      // Forward LiDAR obstacle detection along upcoming path
      const lookaheadEnd = Math.min(path.length - 1, curIdx + 45);
      const currentObs = obstaclesRef.current;
      let detectedObs: DynamicObstacle | null = null;

      for (const obs of currentObs) {
        if (obs.detected) continue;
        const distToRover = Math.hypot(curR - obs.r, curC - obs.c);
        if (distToRover <= obs.radius + 36) {
          for (let k = curIdx; k <= lookaheadEnd; k++) {
            const fp = path[k];
            if (Math.hypot(fp[0] - obs.r, fp[1] - obs.c) <= obs.radius + 3) {
              detectedObs = obs;
              break;
            }
          }
        }
        if (detectedObs) break;
      }

      if (detectedObs && demRecordRef.current) {
        const hitObs = detectedObs;
        const updatedObs = obstaclesRef.current.map((o) =>
          o.id === hitObs.id ? { ...o, detected: true } : o
        );
        obstaclesRef.current = updatedObs;
        setObstacles(updatedObs);
        triggerPauseAnalyseAndReplan(
          curR,
          curC,
          updatedObs,
          `OBSTACLE DETECTED at [${Math.round(hitObs.r)}, ${Math.round(hitObs.c)}] — Rover paused, analysing new safe route...`
        );
        return;
      }

      if (curIdx >= path.length - 1) {
        currentVelRef.current = 0;
        setRoverSteerAngle(0);
        setSimStatus('arrived');
        setSimLog('Destination reached safely!');
        return;
      }

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [simStatus]);

  const handleRunSegmentation = async (samples: number) => {
    if (!imageryRecord || !demRecord) return;
    setIsSegmenting(true);
    setSegmentationError(null);
    try {
      const result = await runSegmentation(imageryRecord.id, demRecord.id, samples);
      setSegmentationResult(result);
      // Seamlessly switch to AI segmentation layer immediately upon completion
      setActiveLayer('segmentation');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setSegmentationError(msg);
      console.error('Segmentation error:', err);
    } finally {
      setIsSegmenting(false);
    }
  };

  // Determine active texture for the 3D surface model based on active layer
  const getActiveTextureUrl = () => {
    switch (activeLayer) {
      case 'slope':
        return terrainAnalysis?.slope_preview_url || demRecord?.preview_url;
      case 'costmap':
        return terrainAnalysis?.costmap_preview_url || demRecord?.preview_url;
      case 'segmentation':
        return segmentationResult?.segmentation_url || imageryRecord?.preview_url;
      case 'uncertainty':
        return segmentationResult?.uncertainty_url || imageryRecord?.preview_url;
      case 'dem':
        return demRecord?.preview_url;
      case 'imagery':
      default:
        return imageryRecord?.preview_url || demRecord?.preview_url;
    }
  };

  // 3D viewer with active texture, 3D waypoints, animated rover & obstacles
  const threeDViewer = (
    <PlanetaryMeshViewer3D
      heightmapUrl={demRecord?.heightmap_url}
      textureUrl={getActiveTextureUrl()}
      pathCoords={pathPlan?.plan.path_coords || []}
      traversedPath={traversedPath}
      startCoords={startCoords}
      goalCoords={goalCoords}
      roverPos={roverPos}
      roverHeading={roverHeading}
      roverSteerAngle={roverSteerAngle}
      wheelSpin={wheelSpin}
      simStatus={simStatus}
      obstacles={obstacles}
      elevationRange={
        demRecord?.preview?.stats
          ? {
              min: demRecord.preview.stats.min_elevation_m,
              max: demRecord.preview.stats.max_elevation_m,
            }
          : undefined
      }
    />
  );

  return (
    <div className="flex flex-col min-h-screen bg-mars-900 text-slate-100">
      <Header
        status={systemStatus}
        roverCallsign={roverCallsign}
        datasetCount={datasetCount}
      />

      <main className="flex-1 p-5 grid grid-cols-12 gap-5 max-w-[1920px] mx-auto w-full">
        {/* Left Column: Data Ingestion, Compatibility & AI Segmentation (3 cols) */}
        <section className="col-span-12 lg:col-span-3 space-y-4">
          <DataIngestionPanel
            imageryRecord={imageryRecord}
            demRecord={demRecord}
            demPrimaryRecord={demPrimaryRecord}
            demOffsetRecord={demOffsetRecord}
            onSelectImagery={handleSelectImagery}
            onSelectDem={handleSelectDem}
            onLoadSamples={loadInitialData}
            isLoading={isLoadingSamples}
            activeTerrainId={activeTerrainId}
            onSelectTerrain={handleSelectTerrainPreset}
          />

          <CompatibilityInspector
            report={compatibilityReport}
            isValidating={isValidating}
          />

          {/* Phase 2: AI Terrain Segmentation Panel */}
          <SegmentationPanel
            segmentationResult={segmentationResult}
            isSegmenting={isSegmenting}
            error={segmentationError}
            mcSamples={mcSamples}
            onMcSamplesChange={setMcSamples}
            onRunSegmentation={() => handleRunSegmentation(mcSamples)}
            canRun={!!(imageryRecord && demRecord) && !isSegmenting}
            activeLayer={activeLayer}
            onSelectLayer={(l) => setActiveLayer(l)}
          />
        </section>

        {/* Center Column: Unified Viewport Hub (6 cols) */}
        <section className="col-span-12 lg:col-span-6 flex flex-col">
          <ViewportHub
            imageryUrl={imageryRecord?.preview_url}
            demColormapUrl={demRecord?.preview_url}
            slopeUrl={terrainAnalysis?.slope_preview_url}
            costmapUrl={terrainAnalysis?.costmap_preview_url}
            segmentationUrl={segmentationResult?.segmentation_url}
            uncertaintyUrl={segmentationResult?.uncertainty_url}
            activeLayer={activeLayer}
            onSelectLayer={setActiveLayer}
            pathCoords={pathPlan?.plan.path_coords || []}
            traversedPath={traversedPath}
            exploredNodes={pathPlan?.plan.explored_nodes || []}
            scienceTargets={terrainAnalysis?.science_targets || []}
            startCoords={startCoords}
            goalCoords={goalCoords}
            onSetStart={handleSetStart}
            onSetGoal={handleSetGoal}
            obstacles={obstacles}
            onAddObstacle={handleAddObstacle}
            onDropObstacleOnPath={handleDropObstacleOnPath}
            onClearObstacles={handleClearObstacles}
            roverPos={roverPos}
            roverHeading={roverHeading}
            roverSteerAngle={roverSteerAngle}
            simStatus={simStatus}
            simSpeed={simSpeed}
            replanCount={replanCount}
            simLog={simLog}
            onToggleSim={handleToggleSim}
            onResetSim={handleResetSim}
            onChangeSimSpeed={setSimSpeed}
            ThreeDViewer={threeDViewer}
          />
        </section>

        {/* Right Column: Telemetry, Hazards, Science & A* Planner (3 cols) */}
        <section className="col-span-12 lg:col-span-3 space-y-4">
          <TelemetryOverview
            analysis={terrainAnalysis}
            pathPlan={pathPlan}
            startCoords={startCoords}
            goalCoords={goalCoords}
            onRunPlanner={() => handleRunPlanner()}
            onSelectTargetGoal={(coords) => {
              setGoalCoords(coords);
              handleRunPlanner(startCoords, coords);
            }}
            onSwapStartGoal={handleSwapStartGoal}
            onClearPath={handleClearPath}
            isPlanning={isPlanning}
            isAnalyzing={isAnalyzing}
          />
        </section>
      </main>
    </div>
  );
};
