import React, { useState, useRef } from 'react';
import {
  Map,
  Box,
  Columns,
  Eye,
  Navigation,
  Target,
  Crosshair,
  Play,
  Pause,
  RotateCcw,
  AlertTriangle,
  Trash2,
  Radio,
} from 'lucide-react';
import { ScienceTarget, DynamicObstacle } from '../services/api';

export type LayerKey = 'imagery' | 'dem' | 'slope' | 'costmap' | 'segmentation' | 'uncertainty';

export type SimStatus = 'idle' | 'running' | 'paused' | 'detecting' | 'replanning' | 'arrived';

interface ViewportHubProps {
  // Layer URLs
  imageryUrl?: string;
  demColormapUrl?: string;
  slopeUrl?: string;
  costmapUrl?: string;
  segmentationUrl?: string;
  uncertaintyUrl?: string;
  // Active layer control
  activeLayer?: LayerKey;
  onSelectLayer?: (layer: LayerKey) => void;
  // Path and targets
  pathCoords: [number, number][];
  traversedPath?: [number, number][];
  exploredNodes?: [number, number][];
  scienceTargets: ScienceTarget[];
  startCoords: [number, number];
  goalCoords: [number, number];
  onSetStart: (coords: [number, number]) => void;
  onSetGoal: (coords: [number, number]) => void;
  // Obstacles & Rover Simulation
  obstacles?: DynamicObstacle[];
  onAddObstacle?: (coords: [number, number]) => void;
  onDropObstacleOnPath?: () => void;
  onClearObstacles?: () => void;
  roverPos?: [number, number];
  roverHeading?: number;
  roverSteerAngle?: number;
  simStatus?: SimStatus;
  simSpeed?: number;
  replanCount?: number;
  simLog?: string;
  onToggleSim?: () => void;
  onResetSim?: () => void;
  onChangeSimSpeed?: (speed: number) => void;
  // 3D viewer component
  ThreeDViewer: React.ReactNode;
}

export const ViewportHub: React.FC<ViewportHubProps> = ({
  imageryUrl,
  demColormapUrl,
  slopeUrl,
  costmapUrl,
  segmentationUrl,
  uncertaintyUrl,
  activeLayer: externalActiveLayer,
  onSelectLayer: externalOnSelectLayer,
  pathCoords,
  traversedPath = [],
  exploredNodes,
  scienceTargets,
  startCoords,
  goalCoords,
  onSetStart,
  onSetGoal,
  obstacles = [],
  onAddObstacle,
  onDropObstacleOnPath,
  onClearObstacles,
  roverPos,
  roverHeading = 0,
  roverSteerAngle = 0,
  simStatus = 'idle',
  simSpeed = 1,
  replanCount = 0,
  simLog = '',
  onToggleSim,
  onResetSim,
  onChangeSimSpeed,
  ThreeDViewer,
}) => {
  const [internalActiveLayer, setInternalActiveLayer] = useState<LayerKey>('imagery');
  const activeLayer = externalActiveLayer ?? internalActiveLayer;
  const setActiveLayer = externalOnSelectLayer ?? setInternalActiveLayer;

  const [viewMode, setViewMode] = useState<'split' | '2d' | '3d'>('split');
  const [pointerMode, setPointerMode] = useState<'start' | 'goal' | 'obstacle'>('goal');
  const [hoverCoords, setHoverCoords] = useState<{ x: number; y: number } | null>(null);
  const [imageLoadError, setImageLoadError] = useState(false);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const layers: { key: LayerKey; label: string; url?: string; color: string }[] = [
    { key: 'imagery', label: 'Optical', url: imageryUrl, color: 'text-cyan-300' },
    { key: 'dem', label: 'DEM', url: demColormapUrl, color: 'text-amber-300' },
    { key: 'slope', label: 'Slope', url: slopeUrl, color: 'text-rose-300' },
    { key: 'costmap', label: 'Costmap', url: costmapUrl, color: 'text-emerald-300' },
    { key: 'segmentation', label: 'AI Seg', url: segmentationUrl, color: 'text-violet-300' },
    { key: 'uncertainty', label: 'Uncertainty σ²', url: uncertaintyUrl, color: 'text-cyan-300' },
  ];

  const currentUrl = layers.find(l => l.key === activeLayer)?.url || imageryUrl || demColormapUrl;

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const col = Math.round(((e.clientX - rect.left) / rect.width) * 512);
    const row = Math.round(((e.clientY - rect.top) / rect.height) * 512);
    const clamped: [number, number] = [
      Math.max(0, Math.min(511, row)),
      Math.max(0, Math.min(511, col)),
    ];
    if (pointerMode === 'start') onSetStart(clamped);
    else if (pointerMode === 'obstacle') onAddObstacle?.(clamped);
    else onSetGoal(clamped);
  };

  const handleImageContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!imageContainerRef.current || !onAddObstacle) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const col = Math.round(((e.clientX - rect.left) / rect.width) * 512);
    const row = Math.round(((e.clientY - rect.top) / rect.height) * 512);
    onAddObstacle([Math.max(0, Math.min(511, row)), Math.max(0, Math.min(511, col))]);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const col = Math.round(((e.clientX - rect.left) / rect.width) * 512);
    const row = Math.round(((e.clientY - rect.top) / rect.height) * 512);
    setHoverCoords({
      x: Math.max(0, Math.min(511, col)),
      y: Math.max(0, Math.min(511, row)),
    });
  };

  const toPct = (coords: [number, number]) => ({
    x: (coords[1] / 512.0) * 100,
    y: (coords[0] / 512.0) * 100,
  });

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Toolbar Row */}
      <div className="bg-mars-800/60 border border-mars-700/60 rounded-xl px-3 py-2 flex items-center justify-between gap-2 flex-wrap">
        {/* Layer Switcher */}
        <div className="flex items-center space-x-1 bg-mars-950/80 rounded-lg p-0.5 border border-mars-700/50 text-[11px] font-mono">
          {layers.map(l => (
            <button
              key={l.key}
              onClick={() => l.url && setActiveLayer(l.key)}
              disabled={!l.url}
              title={!l.url ? 'Layer not yet generated' : `Switch to ${l.label} layer`}
              className={`px-2 py-0.5 rounded whitespace-nowrap transition ${
                activeLayer === l.key && l.url
                  ? `bg-mars-700 ${l.color} font-bold ring-1 ring-mars-500`
                  : l.url
                  ? 'text-slate-400 hover:text-slate-200 hover:bg-mars-800/50'
                  : 'text-slate-600 cursor-not-allowed opacity-40'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Waypoint Click Mode */}
        <div className="flex items-center space-x-1.5 text-[11px] font-mono">
          <span className="text-slate-500 text-[10px] hidden sm:inline">Click to set:</span>
          <button
            onClick={() => setPointerMode('start')}
            className={`px-2 py-0.5 rounded border flex items-center space-x-1 transition text-[11px] ${
              pointerMode === 'start'
                ? 'bg-emerald-950 text-emerald-300 border-emerald-700 font-bold ring-1 ring-emerald-500'
                : 'bg-mars-900 text-slate-400 border-mars-700 hover:border-mars-500'
            }`}
          >
            <Navigation className="w-3 h-3 text-emerald-400" />
            <span>Start</span>
          </button>
          <button
            onClick={() => setPointerMode('goal')}
            className={`px-2 py-0.5 rounded border flex items-center space-x-1 transition text-[11px] ${
              pointerMode === 'goal'
                ? 'bg-cyan-950 text-cyan-300 border-cyan-700 font-bold ring-1 ring-cyan-500'
                : 'bg-mars-900 text-slate-400 border-mars-700 hover:border-mars-500'
            }`}
          >
            <Target className="w-3 h-3 text-cyan-400" />
            <span>Goal</span>
          </button>
          <button
            onClick={() => setPointerMode('obstacle')}
            className={`px-2 py-0.5 rounded border flex items-center space-x-1 transition text-[11px] ${
              pointerMode === 'obstacle'
                ? 'bg-rose-950 text-rose-300 border-rose-700 font-bold ring-1 ring-rose-500'
                : 'bg-mars-900 text-slate-400 border-mars-700 hover:border-mars-500'
            }`}
            title="Click anywhere on 2D map to place an obstacle"
          >
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            <span>Obstacle</span>
          </button>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center space-x-1 bg-mars-950/80 rounded-lg p-0.5 border border-mars-700/50 text-[11px] font-mono">
          {(['split', '2d', '3d'] as const).map(m => (
            <button
              key={m}
              onClick={() => setViewMode(m)}
              className={`px-2 py-0.5 rounded flex items-center space-x-1 transition ${
                viewMode === m ? 'bg-mars-700 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {m === 'split' ? <Columns className="w-3 h-3" /> : m === '2d' ? <Map className="w-3 h-3" /> : <Box className="w-3 h-3" />}
              <span>{m === 'split' ? 'Split' : m.toUpperCase()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Autonomous Rover Simulation Control Bar (Applies to both 2D & 3D) */}
      {onToggleSim && (
        <div className="bg-mars-800/70 border border-mars-700/60 rounded-xl px-3 py-2 flex items-center justify-between gap-2 flex-wrap text-[11px] font-mono">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <button
              onClick={onToggleSim}
              className={`px-3 py-1 rounded-lg font-bold flex items-center space-x-1.5 transition border ${
                simStatus === 'running'
                  ? 'bg-amber-600/90 hover:bg-amber-500 text-white border-amber-400/60'
                  : simStatus === 'detecting' || simStatus === 'replanning'
                  ? 'bg-rose-600 text-white border-rose-400 animate-pulse'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400/60 shadow shadow-emerald-950'
              }`}
            >
              {simStatus === 'running' ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span>Pause</span>
                </>
              ) : simStatus === 'paused' ? (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Animate Rover</span>
                </>
              )}
            </button>

            {onResetSim && (
              <button
                onClick={onResetSim}
                className="px-2 py-1 rounded-lg bg-mars-900 hover:bg-mars-700 text-slate-300 border border-mars-700 flex items-center space-x-1 transition"
                title="Reset rover to Start"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}

            {onDropObstacleOnPath && (
              <button
                onClick={onDropObstacleOnPath}
                className="px-2.5 py-1 rounded-lg bg-rose-950/90 hover:bg-rose-900 text-rose-200 border border-rose-700/80 flex items-center space-x-1.5 transition font-semibold"
                title="Drop a boulder obstacle ahead on the rover's path to test autonomous A* rerouting"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                <span>Drop Obstacle Ahead</span>
              </button>
            )}

            {obstacles.length > 0 && onClearObstacles && (
              <button
                onClick={onClearObstacles}
                className="px-2 py-1 rounded-lg bg-mars-900 hover:bg-mars-700 text-slate-300 border border-mars-700 flex items-center space-x-1 transition"
                title="Clear all obstacles"
              >
                <Trash2 className="w-3 h-3 text-slate-400" />
                <span>Clear ({obstacles.length})</span>
              </button>
            )}

            {onChangeSimSpeed && (
              <div className="flex items-center space-x-0.5 bg-mars-950/80 rounded-lg p-0.5 border border-mars-700/50">
                {[1, 2, 4].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => onChangeSimSpeed(spd)}
                    className={`px-1.5 py-0.5 rounded text-[10px] transition ${
                      simSpeed === spd ? 'bg-cyan-700 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Live Autonomous Telemetry Status */}
          <div className="flex items-center space-x-2 min-w-0">
            {replanCount > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-amber-950/90 text-amber-300 border border-amber-700/70 text-[10px] font-bold whitespace-nowrap">
                REPLAN #{replanCount}
              </span>
            )}
            <span
              className={`flex items-center space-x-1.5 px-2 py-0.5 rounded border text-[10px] truncate max-w-[280px] ${
                simStatus === 'detecting' || simStatus === 'replanning'
                  ? 'bg-rose-950/90 border-rose-600 text-rose-200 font-bold animate-pulse'
                  : simStatus === 'arrived'
                  ? 'bg-emerald-950/90 border-emerald-600 text-emerald-300 font-bold'
                  : simStatus === 'running'
                  ? 'bg-cyan-950/80 border-cyan-700 text-cyan-200'
                  : 'bg-mars-950/80 border-mars-700/60 text-slate-400'
              }`}
            >
              <Radio className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{simLog || 'Ready'}</span>
            </span>
          </div>
        </div>
      )}

      {/* Viewport Area */}
      <div className={`grid gap-3 flex-1 ${viewMode === 'split' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>

        {/* 2D Panel */}
        {(viewMode === 'split' || viewMode === '2d') && (
          <div className="bg-mars-900 rounded-xl border border-mars-700/60 overflow-hidden flex flex-col min-h-[480px]">
            {/* Header info */}
            <div className="bg-mars-800/80 px-4 py-2 border-b border-mars-700/50 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center space-x-2 text-slate-300">
                <Map className="w-4 h-4 text-cyan-400" />
                <span className="font-semibold text-white">2D TACTICAL ORBITAL MAP</span>
                <span className="text-[10px] text-cyan-400 bg-cyan-950/70 px-1.5 py-0.5 rounded border border-cyan-800/60 uppercase">
                  {activeLayer}
                </span>
              </div>
              <span className="text-[10px] text-slate-400">
                Mode: <strong className={pointerMode === 'start' ? 'text-emerald-400' : 'text-cyan-400'}>{pointerMode.toUpperCase()}</strong>
              </span>
            </div>

            {/* Map Canvas */}
            <div className="relative flex-1 bg-black select-none flex items-center justify-center overflow-hidden p-2">
              {currentUrl ? (
                <div
                  ref={imageContainerRef}
                  onClick={handleImageClick}
                  onContextMenu={handleImageContextMenu}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={() => setHoverCoords(null)}
                  className="relative w-full h-full max-w-[550px] max-h-[550px] aspect-square mx-auto cursor-crosshair border border-mars-800"
                >
                  <img
                    src={currentUrl}
                    alt="Martian terrain layer"
                    className="w-full h-full object-contain pointer-events-none select-none"
                    key={currentUrl}
                    onLoad={() => setImageLoadError(false)}
                    onError={() => setImageLoadError(true)}
                  />

                  {imageLoadError && (
                    <div className="absolute inset-0 bg-mars-950/80 flex flex-col items-center justify-center p-4 text-center space-y-1.5 text-xs font-mono text-amber-300">
                      <span>⚠️ Rendering layer preview...</span>
                      <span className="text-[10px] text-slate-400">Communicating with backend raster server</span>
                    </div>
                  )}

                  {/* SVG Path & Waypoint Overlay */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                  >
                    {/* A* Exploration Search Graph Nodes */}
                    {exploredNodes && exploredNodes.map((pt, idx) => {
                      const p = toPct(pt);
                      return (
                        <circle
                          key={idx}
                          cx={p.x}
                          cy={p.y}
                          r="0.5"
                          fill="#34d399"
                          opacity="0.25"
                        />
                      );
                    })}

                    {/* A* Path */}
                    {pathCoords.length > 1 && (
                      <polyline
                        points={pathCoords.map(pt => `${toPct(pt).x},${toPct(pt).y}`).join(' ')}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="filter drop-shadow-[0_0_4px_#10b981]"
                      />
                    )}

                    {/* Dual Rover Tire Tracks */}
                    {traversedPath.length > 1 && (() => {
                      const leftPts: string[] = [];
                      const rightPts: string[] = [];
                      const trackHalfWidth = 1.65;
                      for (let i = 0; i < traversedPath.length; i++) {
                        const p = toPct(traversedPath[i]);
                        const prev = toPct(traversedPath[Math.max(0, i - 1)]);
                        const next = toPct(traversedPath[Math.min(traversedPath.length - 1, i + 1)]);
                        const dx = next.x - prev.x;
                        const dy = next.y - prev.y;
                        const len = Math.hypot(dx, dy) || 1;
                        const nx = -dy / len;
                        const ny = dx / len;
                        leftPts.push(`${(p.x + nx * trackHalfWidth).toFixed(2)},${(p.y + ny * trackHalfWidth).toFixed(2)}`);
                        rightPts.push(`${(p.x - nx * trackHalfWidth).toFixed(2)},${(p.y - ny * trackHalfWidth).toFixed(2)}`);
                      }
                      return (
                        <g opacity="0.75">
                          <polyline
                            points={leftPts.join(' ')}
                            fill="none"
                            stroke="#38bdf8"
                            strokeWidth="0.45"
                            strokeDasharray="0.9 0.7"
                          />
                          <polyline
                            points={rightPts.join(' ')}
                            fill="none"
                            stroke="#38bdf8"
                            strokeWidth="0.45"
                            strokeDasharray="0.9 0.7"
                          />
                        </g>
                      );
                    })()}

                    {/* Dynamic Obstacles */}
                    {obstacles.map((obs) => {
                      const p = toPct([obs.r, obs.c]);
                      const radPct = (obs.radius / 512.0) * 100;
                      const isHit = obs.detected;
                      return (
                        <g key={obs.id} transform={`translate(${p.x},${p.y})`}>
                          {isHit && (
                            <circle
                              r={radPct + 1.8}
                              fill="none"
                              stroke="#ef4444"
                              strokeWidth="0.5"
                              strokeDasharray="1.2 0.8"
                              className="animate-ping"
                            />
                          )}
                          <circle
                            r={radPct}
                            fill={isHit ? 'rgba(239, 68, 68, 0.35)' : 'rgba(245, 158, 11, 0.28)'}
                            stroke={isHit ? '#ef4444' : '#f59e0b'}
                            strokeWidth="0.5"
                          />
                          {/* Jagged boulder icon inside */}
                          <polygon
                            points={`0,${-radPct * 0.65} ${radPct * 0.55},${-radPct * 0.15} ${radPct * 0.35},${radPct * 0.55} ${-radPct * 0.45},${radPct * 0.45} ${-radPct * 0.6},${-radPct * 0.2}`}
                            fill={isHit ? '#dc2626' : '#d97706'}
                            stroke="#fff"
                            strokeWidth="0.25"
                          />
                          <text
                            y={-radPct - 1.0}
                            fontSize="2.1"
                            fill={isHit ? '#fca5a5' : '#fcd34d'}
                            textAnchor="middle"
                            fontWeight="bold"
                          >
                            {isHit ? 'DETECTED' : 'OBSTACLE'}
                          </text>
                        </g>
                      );
                    })}

                    {/* Start (Base) */}
                    {startCoords && (() => {
                      const p = toPct(startCoords);
                      return (
                        <g transform={`translate(${p.x},${p.y})`}>
                          <circle r="2.0" fill="#10b981" stroke="#fff" strokeWidth="0.5" opacity="0.85" />
                          <circle r="3.8" fill="none" stroke="#10b981" strokeWidth="0.4" strokeDasharray="1.5 1.5" opacity="0.7" />
                          <text y="-3.2" fontSize="2.4" fill="#10b981" textAnchor="middle" fontWeight="bold">START</text>
                        </g>
                      );
                    })()}

                    {/* Goal (Target) */}
                    {goalCoords && (() => {
                      const p = toPct(goalCoords);
                      return (
                        <g transform={`translate(${p.x},${p.y})`}>
                          <circle r="2.4" fill="#00d2ff" stroke="#fff" strokeWidth="0.6" />
                          <circle r="4.5" fill="none" stroke="#00d2ff" strokeWidth="0.5" strokeDasharray="1.5 1.5" />
                          <text y="-3.5" fontSize="2.8" fill="#00d2ff" textAnchor="middle" fontWeight="bold">GOAL</text>
                        </g>
                      );
                    })()}

                    {/* Animated 2D Realistic Rover-Shaped Object + Forward LiDAR Cone */}
                    {roverPos && (() => {
                      const p = toPct(roverPos);
                      const deg = (roverHeading * 180) / Math.PI;
                      const steerDeg = (roverSteerAngle * 180) / Math.PI;
                      const isAlert = simStatus === 'detecting' || simStatus === 'replanning';
                      const coneColor = isAlert ? '#ef4444' : '#38bdf8';
                      return (
                        <g transform={`translate(${p.x},${p.y}) rotate(${deg})`}>
                          {/* 360° Analysis Radar Pulse when paused & analysing */}
                          {isAlert && (
                            <>
                              <circle r="7.5" fill="none" stroke="#ef4444" strokeWidth="0.4" strokeDasharray="1.5 1" className="animate-ping" />
                              <circle r="5.0" fill="rgba(239, 68, 68, 0.14)" stroke="#f59e0b" strokeWidth="0.3" />
                            </>
                          )}
                          {/* Forward LiDAR Sensor Cone */}
                          {(simStatus === 'running' || isAlert) && (
                            <path
                              d="M 1.8,0 L 9.5,-4.2 A 10.2,10.2 0 0,1 9.5,4.2 Z"
                              fill={coneColor}
                              fillOpacity={isAlert ? 0.38 : 0.16}
                              stroke={coneColor}
                              strokeWidth="0.25"
                              strokeOpacity="0.65"
                            />
                          )}
                          {/* Suspension Rocker-Bogie Arms */}
                          <line x1="-1.6" y1="-1.5" x2="1.4" y2="-1.5" stroke="#64748b" strokeWidth="0.35" />
                          <line x1="-1.6" y1="1.5" x2="1.4" y2="1.5" stroke="#64748b" strokeWidth="0.35" />
                          <line x1="0" y1="-1.5" x2="0" y2="1.5" stroke="#64748b" strokeWidth="0.3" />

                          {/* Rear & Middle Wheels */}
                          <rect x="-2.1" y="-2.15" width="1.15" height="0.65" rx="0.18" fill="#0f172a" stroke="#94a3b8" strokeWidth="0.16" />
                          <rect x="-0.55" y="-2.15" width="1.15" height="0.65" rx="0.18" fill="#0f172a" stroke="#94a3b8" strokeWidth="0.16" />
                          <rect x="-2.1" y="1.5" width="1.15" height="0.65" rx="0.18" fill="#0f172a" stroke="#94a3b8" strokeWidth="0.16" />
                          <rect x="-0.55" y="1.5" width="1.15" height="0.65" rx="0.18" fill="#0f172a" stroke="#94a3b8" strokeWidth="0.16" />

                          {/* Steerable Front Wheels */}
                          <g transform={`translate(1.45, -1.82) rotate(${steerDeg})`}>
                            <rect x="-0.58" y="-0.32" width="1.16" height="0.64" rx="0.18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="0.18" />
                          </g>
                          <g transform={`translate(1.45, 1.82) rotate(${steerDeg})`}>
                            <rect x="-0.58" y="-0.32" width="1.16" height="0.64" rx="0.18" fill="#0f172a" stroke="#cbd5e1" strokeWidth="0.18" />
                          </g>

                          {/* Rover Chassis Body */}
                          <rect
                            x="-1.9"
                            y="-1.35"
                            width="3.8"
                            height="2.7"
                            rx="0.45"
                            fill={isAlert ? '#f59e0b' : '#e2e8f0'}
                            stroke={isAlert ? '#ef4444' : '#1e293b'}
                            strokeWidth="0.3"
                          />
                          {/* Rear RTG / Solar Deck */}
                          <rect x="-1.7" y="-0.95" width="1.35" height="1.9" rx="0.2" fill="#b45309" />
                          {/* Headlight beams / Status LED */}
                          <circle cx="1.75" cy="-0.7" r="0.24" fill={isAlert ? '#ef4444' : '#38bdf8'} />
                          <circle cx="1.75" cy="0.7" r="0.24" fill={isAlert ? '#ef4444' : '#38bdf8'} />
                          {/* Front Mast / Stereo Camera Head */}
                          <circle cx="1.1" cy="0" r="0.58" fill="#0284c7" stroke="#ffffff" strokeWidth="0.2" />
                        </g>
                      );
                    })()}

                    {/* Science Targets (Clickable directly on the map!) */}
                    {scienceTargets.map(st => {
                      const p = toPct(st.coords_pixel);
                      return (
                        <g
                          key={st.id}
                          transform={`translate(${p.x},${p.y})`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSetGoal(st.coords_pixel);
                          }}
                          className="cursor-pointer pointer-events-auto hover:opacity-80"
                        >
                          <polygon points="0,-3.2 3.2,2.2 -3.2,2.2" fill="#f59e0b" stroke="#fff" strokeWidth="0.4" />
                          <text y="5.0" fontSize="2.2" fill="#f59e0b" textAnchor="middle" fontWeight="bold">
                            {st.id.split('-').pop()}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-2 text-slate-600">
                  <Eye className="w-10 h-10" />
                  <span className="text-xs font-mono">No terrain raster loaded</span>
                </div>
              )}

              {/* HUD Coordinates */}
              <div className="absolute bottom-2 left-2 bg-mars-950/90 backdrop-blur border border-mars-700/50 rounded px-2.5 py-1 text-[10px] font-mono text-slate-300 flex items-center space-x-3 pointer-events-none">
                <span className="flex items-center space-x-1">
                  <Crosshair className="w-3 h-3 text-mars-400" />
                  <span>X:{hoverCoords?.x ?? '--'} Y:{hoverCoords?.y ?? '--'}</span>
                </span>
                <span className="text-slate-500">|</span>
                <span className="text-emerald-400">R:[{startCoords[0]},{startCoords[1]}]</span>
                <span className="text-cyan-400">G:[{goalCoords[0]},{goalCoords[1]}]</span>
              </div>
            </div>
          </div>
        )}

        {/* 3D Panel */}
        {(viewMode === 'split' || viewMode === '3d') && (
          <div className="min-h-[480px] flex flex-col">
            {ThreeDViewer}
          </div>
        )}
      </div>
    </div>
  );
};
