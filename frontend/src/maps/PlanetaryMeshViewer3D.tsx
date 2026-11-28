import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Layers, RotateCcw, Sliders, Maximize2, AlertCircle } from 'lucide-react';
import { DynamicObstacle } from '../services/api';

interface PlanetaryMeshViewer3DProps {
  heightmapUrl?: string;
  textureUrl?: string;
  pathCoords: [number, number][];
  traversedPath?: [number, number][];
  startCoords?: [number, number];
  goalCoords?: [number, number];
  roverPos?: [number, number];
  roverHeading?: number;
  roverSteerAngle?: number;
  wheelSpin?: number;
  simStatus?: 'idle' | 'running' | 'paused' | 'detecting' | 'replanning' | 'arrived';
  obstacles?: DynamicObstacle[];
  elevationRange?: { min: number; max: number };
}

export const PlanetaryMeshViewer3D: React.FC<PlanetaryMeshViewer3DProps> = ({
  heightmapUrl,
  textureUrl,
  pathCoords,
  traversedPath = [],
  startCoords,
  goalCoords,
  roverPos,
  roverHeading = 0,
  roverSteerAngle = 0,
  wheelSpin = 0,
  simStatus = 'idle',
  obstacles = [],
  elevationRange,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [exaggeration, setExaggeration] = useState<number>(1.8);
  const [loadingTerrain, setLoadingTerrain] = useState<boolean>(false);

  // References for Three.js state
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const pathLineRef = useRef<THREE.Line | null>(null);
  const traversedLineRef = useRef<THREE.Line | null>(null);
  const startMarkerRef = useRef<THREE.Group | null>(null);
  const goalMarkerRef = useRef<THREE.Group | null>(null);
  const roverGroupRef = useRef<THREE.Group | null>(null);
  const roverConeRef = useRef<THREE.Mesh | null>(null);
  const roverRadarRingRef = useRef<THREE.Mesh | null>(null);
  const roverMastRef = useRef<THREE.Group | null>(null);
  const wheelMeshesRef = useRef<THREE.Group[]>([]);
  const frontWheelPivotsRef = useRef<THREE.Group[]>([]);
  const obstaclesGroupRef = useRef<THREE.Group | null>(null);
  const originalElevationsRef = useRef<Float32Array | null>(null);

  // Orbit control state
  const isDraggingRef = useRef<boolean>(false);
  const isPanningRef = useRef<boolean>(false);
  const prevMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const cameraSphericalRef = useRef<{ radius: number; theta: number; phi: number }>({
    radius: 160,
    theta: Math.PI / 4,
    phi: Math.PI / 3.2,
  });
  const cameraTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));

  const updateCameraPosition = () => {
    if (!cameraRef.current) return;
    const { radius, theta, phi } = cameraSphericalRef.current;
    const target = cameraTargetRef.current;

    cameraRef.current.position.x = target.x + radius * Math.sin(phi) * Math.sin(theta);
    cameraRef.current.position.y = target.y + radius * Math.cos(phi);
    cameraRef.current.position.z = target.z + radius * Math.sin(phi) * Math.cos(theta);
    cameraRef.current.lookAt(target);
  };

  const handleResetCamera = () => {
    cameraSphericalRef.current = {
      radius: 160,
      theta: Math.PI / 4,
      phi: Math.PI / 3.2,
    };
    cameraTargetRef.current.set(0, 0, 0);
    updateCameraPosition();
  };

  // Initialize Three.js scene
  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;

    // Guard: React StrictMode double-invokes effects; skip if renderer already attached
    if (rendererRef.current) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 450;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0f);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    cameraRef.current = camera;
    updateCameraPosition();

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    // Only append if not already a child (extra safety for edge cases)
    if (!container.contains(renderer.domElement)) {
      container.appendChild(renderer.domElement);
    }

    // Lighting: Simulates Mars NW Sun angle
    const ambientLight = new THREE.AmbientLight(0xffeedd, 0.6);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff5ea, 1.2);
    sunLight.position.set(-100, 120, -100);
    sunLight.castShadow = true;
    scene.add(sunLight);

    // Secondary fill light for shadows
    const fillLight = new THREE.DirectionalLight(0x446688, 0.4);
    fillLight.position.set(100, -50, 100);
    scene.add(fillLight);

    // Grid helper on base
    const gridHelper = new THREE.GridHelper(160, 16, 0x333344, 0x1f1f2e);
    gridHelper.position.y = -15;
    scene.add(gridHelper);

    // Animation Loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };
    animate();

    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 450;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      if (rendererRef.current) {
        rendererRef.current.dispose();
        rendererRef.current.domElement.remove();
        rendererRef.current = null;
      }
      sceneRef.current = null;
      cameraRef.current = null;
      meshRef.current = null;
      pathLineRef.current = null;
      traversedLineRef.current = null;
      roverGroupRef.current = null;
      roverConeRef.current = null;
      roverRadarRingRef.current = null;
      roverMastRef.current = null;
      wheelMeshesRef.current = [];
      frontWheelPivotsRef.current = [];
      obstaclesGroupRef.current = null;
      originalElevationsRef.current = null;
    };
  }, []);

  // Mouse Interaction for Orbit Controls
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const onMouseDown = (e: MouseEvent) => {
      if (e.button === 0) isDraggingRef.current = true;
      if (e.button === 2) isPanningRef.current = true;
      prevMousePosRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - prevMousePosRef.current.x;
      const dy = e.clientY - prevMousePosRef.current.y;
      prevMousePosRef.current = { x: e.clientX, y: e.clientY };

      if (isDraggingRef.current) {
        // Rotate
        cameraSphericalRef.current.theta -= dx * 0.008;
        cameraSphericalRef.current.phi = Math.max(
          0.1,
          Math.min(Math.PI / 2.05, cameraSphericalRef.current.phi - dy * 0.008)
        );
        updateCameraPosition();
      } else if (isPanningRef.current) {
        // Pan
        const panSpeed = cameraSphericalRef.current.radius * 0.001;
        cameraTargetRef.current.x -= dx * panSpeed;
        cameraTargetRef.current.z += dy * panSpeed;
        updateCameraPosition();
      }
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
      isPanningRef.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cameraSphericalRef.current.radius = Math.max(
        30,
        Math.min(350, cameraSphericalRef.current.radius + e.deltaY * 0.12)
      );
      updateCameraPosition();
    };

    const onContextMenu = (e: MouseEvent) => e.preventDefault();

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('contextmenu', onContextMenu);

    return () => {
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('contextmenu', onContextMenu);
    };
  }, []);

  // Build / update 3D Terrain Mesh from heightmap & texture
  useEffect(() => {
    if (!sceneRef.current || !heightmapUrl) return;
    const scene = sceneRef.current;
    let isCancelled = false;
    setLoadingTerrain(true);

    const segments = 127;
    const geometry = new THREE.PlaneGeometry(100, 100, segments, segments);
    geometry.rotateX(-Math.PI / 2); // Orient horizontal in X-Z plane

    const loadTerrainData = async () => {
      try {
        let resolvedHeightmap = heightmapUrl;
        let blobUrl: string | null = null;

        try {
          const resp = await fetch(heightmapUrl, { mode: 'cors' });
          if (resp.ok) {
            const blob = await resp.blob();
            blobUrl = URL.createObjectURL(blob);
            resolvedHeightmap = blobUrl;
          }
        } catch (fetchErr) {
          console.warn('Heightmap fetch note, falling back to direct URL:', fetchErr);
        }

        const img = new Image();
        if (!blobUrl && heightmapUrl.startsWith('http')) {
          img.crossOrigin = 'anonymous';
        }
        img.src = resolvedHeightmap;

        img.onload = () => {
          if (isCancelled) {
            if (blobUrl) URL.revokeObjectURL(blobUrl);
            return;
          }

          const canvas = document.createElement('canvas');
          canvas.width = segments + 1;
          canvas.height = segments + 1;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          ctx.drawImage(img, 0, 0, segments + 1, segments + 1);

          let imgData: Uint8ClampedArray | null = null;
          try {
            imgData = ctx.getImageData(0, 0, segments + 1, segments + 1).data;
          } catch (corsErr) {
            console.warn('Canvas pixel read note:', corsErr);
          }

          const posAttr = geometry.attributes.position;
          const vertexCount = posAttr.count;
          const elevations = new Float32Array(vertexCount);

          if (imgData) {
            for (let i = 0; i < vertexCount; i++) {
              const val = imgData[i * 4] / 255.0;
              elevations[i] = val;
              posAttr.setY(i, val * 12.0 * exaggeration);
            }
          }

          originalElevationsRef.current = elevations;
          geometry.computeVertexNormals();

          // Texture loader for surface material
          const texLoader = new THREE.TextureLoader();
          texLoader.setCrossOrigin('anonymous');

          const applyTexture = (texture: THREE.Texture) => {
            if (isCancelled) return;
            texture.wrapS = THREE.ClampToEdgeWrapping;
            texture.wrapT = THREE.ClampToEdgeWrapping;

            const material = new THREE.MeshStandardMaterial({
              map: texture,
              wireframe: wireframe,
              roughness: 0.85,
              metalness: 0.15,
            });

            if (meshRef.current) {
              scene.remove(meshRef.current);
              meshRef.current.geometry.dispose();
            }

            const mesh = new THREE.Mesh(geometry, material);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            scene.add(mesh);
            meshRef.current = mesh;
            setLoadingTerrain(false);
          };

          const targetTextureUrl = textureUrl || heightmapUrl;
          texLoader.load(
            targetTextureUrl,
            applyTexture,
            undefined,
            () => {
              if (isCancelled) return;
              const fallbackMat = new THREE.MeshStandardMaterial({
                color: 0xc86432,
                wireframe: wireframe,
                roughness: 0.9,
              });
              if (meshRef.current) {
                scene.remove(meshRef.current);
                meshRef.current.geometry.dispose();
              }
              const mesh = new THREE.Mesh(geometry, fallbackMat);
              scene.add(mesh);
              meshRef.current = mesh;
              setLoadingTerrain(false);
            }
          );

          if (blobUrl) {
            URL.revokeObjectURL(blobUrl);
          }
        };

        img.onerror = () => {
          if (isCancelled) return;
          console.warn('Heightmap image load note, rendering baseline Mars plane');
          const fallbackMat = new THREE.MeshStandardMaterial({
            color: 0xc86432,
            wireframe: wireframe,
          });
          const mesh = new THREE.Mesh(geometry, fallbackMat);
          scene.add(mesh);
          meshRef.current = mesh;
          setLoadingTerrain(false);
          if (blobUrl) URL.revokeObjectURL(blobUrl);
        };
      } catch (err) {
        console.error('Error generating 3D terrain:', err);
        setLoadingTerrain(false);
      }
    };

    loadTerrainData();

    return () => {
      isCancelled = true;
    };
  }, [heightmapUrl, textureUrl]);

  // Update wireframe mode
  useEffect(() => {
    if (meshRef.current && meshRef.current.material) {
      (meshRef.current.material as THREE.MeshStandardMaterial).wireframe = wireframe;
    }
  }, [wireframe]);

  // Update exaggeration scaling dynamically
  useEffect(() => {
    if (!meshRef.current || !originalElevationsRef.current) return;
    const geometry = meshRef.current.geometry;
    const posAttr = geometry.attributes.position;
    const elevations = originalElevationsRef.current;

    for (let i = 0; i < posAttr.count; i++) {
      posAttr.setY(i, elevations[i] * 12.0 * exaggeration);
    }
    posAttr.needsUpdate = true;
    geometry.computeVertexNormals();
  }, [exaggeration]);

  // Render 3D Start & Goal Waypoint Pins
  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;
    const elevations = originalElevationsRef.current;
    const segments = 127;

    // Helper to calculate 3D position
    const getPos3D = (coords: [number, number]) => {
      const [r, c] = coords;
      const x = (c / 512.0) * 100 - 50;
      const z = (r / 512.0) * 100 - 50;
      let y = 0.5;
      if (elevations) {
        const gridR = Math.min(segments, Math.floor((r / 512.0) * segments));
        const gridC = Math.min(segments, Math.floor((c / 512.0) * segments));
        const elev = elevations[gridR * (segments + 1) + gridC] || 0.0;
        y = elev * 12.0 * exaggeration;
      }
      return { x, y, z };
    };

    // 1. Start Marker (Rover - Green Beacon)
    if (startMarkerRef.current) {
      scene.remove(startMarkerRef.current);
      startMarkerRef.current = null;
    }
    if (startCoords) {
      const pos = getPos3D(startCoords);
      const group = new THREE.Group();

      // Vertical stem
      const stemGeom = new THREE.CylinderGeometry(0.2, 0.2, 4, 8);
      const stemMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
      const stem = new THREE.Mesh(stemGeom, stemMat);
      stem.position.y = 2;
      group.add(stem);

      // Top sphere
      const headGeom = new THREE.SphereGeometry(1.2, 16, 16);
      const headMat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x059669,
        emissiveIntensity: 0.6,
      });
      const head = new THREE.Mesh(headGeom, headMat);
      head.position.y = 4.5;
      group.add(head);

      group.position.set(pos.x, pos.y, pos.z);
      scene.add(group);
      startMarkerRef.current = group;
    }

    // 2. Goal Marker (Target - Cyan Diamond Beacon)
    if (goalMarkerRef.current) {
      scene.remove(goalMarkerRef.current);
      goalMarkerRef.current = null;
    }
    if (goalCoords) {
      const pos = getPos3D(goalCoords);
      const group = new THREE.Group();

      // Vertical stem
      const stemGeom = new THREE.CylinderGeometry(0.2, 0.2, 5, 8);
      const stemMat = new THREE.MeshBasicMaterial({ color: 0x00d2ff });
      const stem = new THREE.Mesh(stemGeom, stemMat);
      stem.position.y = 2.5;
      group.add(stem);

      // Top Octahedron Diamond
      const headGeom = new THREE.OctahedronGeometry(1.4, 0);
      const headMat = new THREE.MeshStandardMaterial({
        color: 0x00d2ff,
        emissive: 0x0284c7,
        emissiveIntensity: 0.7,
      });
      const head = new THREE.Mesh(headGeom, headMat);
      head.position.y = 5.5;
      group.add(head);

      group.position.set(pos.x, pos.y, pos.z);
      scene.add(group);
      goalMarkerRef.current = group;
    }
  }, [startCoords, goalCoords, exaggeration]);

  // Render 3D Path Waypoint Ribbon
  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;

    if (pathLineRef.current) {
      scene.remove(pathLineRef.current);
      pathLineRef.current.geometry.dispose();
      pathLineRef.current = null;
    }

    if (pathCoords.length > 1 && originalElevationsRef.current) {
      const points: THREE.Vector3[] = [];
      const elevations = originalElevationsRef.current;
      const segments = 127;

      for (let i = 0; i < pathCoords.length; i++) {
        const [r, c] = pathCoords[i];
        // Normalize 0-511 coords to [-50, 50] 3D mesh space
        const x3d = (c / 512.0) * 100 - 50;
        const z3d = (r / 512.0) * 100 - 50;

        // Sample elevation
        const gridR = Math.min(segments, Math.floor((r / 512.0) * segments));
        const gridC = Math.min(segments, Math.floor((c / 512.0) * segments));
        const elevIdx = gridR * (segments + 1) + gridC;
        const rawElev = elevations[elevIdx] || 0.0;
        const y3d = rawElev * 12.0 * exaggeration + 0.8; // Floating slightly above terrain

        points.push(new THREE.Vector3(x3d, y3d, z3d));
      }

      const pathGeometry = new THREE.BufferGeometry().setFromPoints(points);
      const pathMaterial = new THREE.LineBasicMaterial({
        color: 0x10b981,
        linewidth: 4,
      });

      const line = new THREE.Line(pathGeometry, pathMaterial);
      scene.add(line);
      pathLineRef.current = line;
    }
  }, [pathCoords, exaggeration]);

  // Render 3D Traversed Breadcrumb Trail
  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;

    if (traversedLineRef.current) {
      scene.remove(traversedLineRef.current);
      traversedLineRef.current.geometry.dispose();
      (traversedLineRef.current.material as THREE.Material)?.dispose();
      traversedLineRef.current = null;
    }

    if (traversedPath.length > 1 && originalElevationsRef.current) {
      const points: THREE.Vector3[] = [];
      const elevations = originalElevationsRef.current;
      const segments = 127;

      for (let i = 0; i < traversedPath.length; i++) {
        const [r, c] = traversedPath[i];
        const x3d = (c / 512.0) * 100 - 50;
        const z3d = (r / 512.0) * 100 - 50;
        const gridR = Math.min(segments, Math.floor((r / 512.0) * segments));
        const gridC = Math.min(segments, Math.floor((c / 512.0) * segments));
        const rawElev = elevations[gridR * (segments + 1) + gridC] || 0.0;
        const y3d = rawElev * 12.0 * exaggeration + 1.05;
        points.push(new THREE.Vector3(x3d, y3d, z3d));
      }

      const geom = new THREE.BufferGeometry().setFromPoints(points);
      const mat = new THREE.LineBasicMaterial({ color: 0x38bdf8, linewidth: 3 });
      const line = new THREE.Line(geom, mat);
      scene.add(line);
      traversedLineRef.current = line;
    }
  }, [traversedPath, exaggeration]);

  // Render 3D Dynamic Obstacles (Boulders + Hazard Rings)
  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;
    const elevations = originalElevationsRef.current;
    const segments = 127;

    if (obstaclesGroupRef.current) {
      scene.remove(obstaclesGroupRef.current);
      obstaclesGroupRef.current.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const m = child as THREE.Mesh;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material?.dispose();
          }
        }
      });
      obstaclesGroupRef.current = null;
    }

    if (!obstacles || obstacles.length === 0) return;

    const group = new THREE.Group();
    for (const obs of obstacles) {
      const x3d = (obs.c / 512.0) * 100 - 50;
      const z3d = (obs.r / 512.0) * 100 - 50;
      let y3d = 0.5;
      if (elevations) {
        const gridR = Math.min(segments, Math.floor((obs.r / 512.0) * segments));
        const gridC = Math.min(segments, Math.floor((obs.c / 512.0) * segments));
        const rawElev = elevations[gridR * (segments + 1) + gridC] || 0.0;
        y3d = rawElev * 12.0 * exaggeration;
      }

      const rad3d = (obs.radius / 512.0) * 100;
      const obsNode = new THREE.Group();
      obsNode.position.set(x3d, y3d, z3d);

      // Jagged Martian Boulder
      const rockGeom = new THREE.DodecahedronGeometry(Math.max(1.4, rad3d * 0.65), 0);
      const rockMat = new THREE.MeshStandardMaterial({
        color: obs.detected ? 0xef4444 : 0x9a3412,
        emissive: obs.detected ? 0x991b1b : 0x431407,
        emissiveIntensity: obs.detected ? 0.8 : 0.25,
        roughness: 0.9,
      });
      const rock = new THREE.Mesh(rockGeom, rockMat);
      rock.position.y = Math.max(0.8, rad3d * 0.35);
      rock.scale.set(1.1, 0.75, 1.0);
      rock.castShadow = true;
      obsNode.add(rock);

      // Hazard Perimeter Ring
      const ringGeom = new THREE.RingGeometry(Math.max(1.8, rad3d * 0.85), Math.max(2.2, rad3d * 1.05), 24);
      ringGeom.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: obs.detected ? 0xef4444 : 0xf59e0b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      ring.position.y = 0.55;
      obsNode.add(ring);

      group.add(obsNode);
    }

    scene.add(group);
    obstaclesGroupRef.current = group;
  }, [obstacles, exaggeration, loadingTerrain]);

  // Create & Animate Realistic 3D Mars Rover Model
  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;

    if (!roverGroupRef.current) {
      const rover = new THREE.Group();
      rover.rotation.order = 'YXZ';

      // Main Chassis (Gold/Titanium Mars Rover Body)
      const bodyGeom = new THREE.BoxGeometry(2.8, 0.85, 1.85);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.55,
        roughness: 0.3,
      });
      const body = new THREE.Mesh(bodyGeom, bodyMat);
      body.position.y = 0.95;
      body.castShadow = true;
      rover.add(body);

      // Rear RTG / Solar Deck
      const deckGeom = new THREE.BoxGeometry(1.1, 0.32, 1.45);
      const deckMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.4, roughness: 0.4 });
      const deck = new THREE.Mesh(deckGeom, deckMat);
      deck.position.set(-0.75, 1.5, 0);
      rover.add(deck);

      // Rocker-Bogie Suspension Struts (Left & Right)
      const strutMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.4 });
      const sideBarGeom = new THREE.BoxGeometry(2.3, 0.12, 0.12);
      for (const zSide of [-1.05, 1.05]) {
        const bar = new THREE.Mesh(sideBarGeom, strutMat);
        bar.position.set(0, 0.68, zSide);
        rover.add(bar);
      }

      // Articulated Camera Mast & Stereo Head (Front +X)
      const mastGroup = new THREE.Group();
      mastGroup.position.set(0.9, 1.38, 0);
      const mastGeom = new THREE.CylinderGeometry(0.1, 0.12, 1.05, 8);
      const mastMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8 });
      const mast = new THREE.Mesh(mastGeom, mastMat);
      mast.position.y = 0.52;
      mastGroup.add(mast);

      const camGeom = new THREE.BoxGeometry(0.48, 0.36, 0.78);
      const camMat = new THREE.MeshStandardMaterial({
        color: 0x0284c7,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.75,
      });
      const camHead = new THREE.Mesh(camGeom, camMat);
      camHead.position.set(0.08, 1.1, 0);
      mastGroup.add(camHead);
      rover.add(mastGroup);
      roverMastRef.current = mastGroup;

      // Front Headlights
      const lightGeom = new THREE.SphereGeometry(0.14, 8, 8);
      const lightMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
      for (const lz of [-0.62, 0.62]) {
        const hl = new THREE.Mesh(lightGeom, lightMat);
        hl.position.set(1.42, 0.92, lz);
        rover.add(hl);
      }

      // 6 Realistic Wheels with Metallic Hub Spokes (Front 2 are steerable)
      const tireGeom = new THREE.CylinderGeometry(0.45, 0.45, 0.36, 14);
      tireGeom.rotateX(Math.PI / 2);
      const tireMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
      const spokeGeom = new THREE.BoxGeometry(0.75, 0.1, 0.4);
      const spokeMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6 });

      const wheelSpecs: { pos: [number, number, number]; isFront: boolean }[] = [
        { pos: [-1.05, 0.45, -1.1], isFront: false },
        { pos: [0.0, 0.45, -1.1], isFront: false },
        { pos: [1.05, 0.45, -1.1], isFront: true },
        { pos: [-1.05, 0.45, 1.1], isFront: false },
        { pos: [0.0, 0.45, 1.1], isFront: false },
        { pos: [1.05, 0.45, 1.1], isFront: true },
      ];

      wheelMeshesRef.current = [];
      frontWheelPivotsRef.current = [];

      for (const spec of wheelSpecs) {
        const pivot = new THREE.Group();
        pivot.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);

        const wheelSpinGroup = new THREE.Group();
        const tire = new THREE.Mesh(tireGeom, tireMat);
        const spoke = new THREE.Mesh(spokeGeom, spokeMat);
        wheelSpinGroup.add(tire);
        wheelSpinGroup.add(spoke);
        pivot.add(wheelSpinGroup);

        rover.add(pivot);
        wheelMeshesRef.current.push(wheelSpinGroup);
        if (spec.isFront) {
          frontWheelPivotsRef.current.push(pivot);
        }
      }

      // Forward LiDAR Sensor Cone on ground
      const coneGeom = new THREE.CircleGeometry(7.0, 16, -Math.PI / 5, (2 * Math.PI) / 5);
      coneGeom.rotateX(-Math.PI / 2);
      const coneMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide,
      });
      const cone = new THREE.Mesh(coneGeom, coneMat);
      cone.position.set(1.1, 0.35, 0);
      rover.add(cone);
      roverConeRef.current = cone;

      // 360° Analysis Radar Ring (shown when paused & analysing)
      const radarGeom = new THREE.RingGeometry(4.2, 4.8, 32);
      radarGeom.rotateX(-Math.PI / 2);
      const radarMat = new THREE.MeshBasicMaterial({
        color: 0xef4444,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
      });
      const radar = new THREE.Mesh(radarGeom, radarMat);
      radar.position.set(0, 0.4, 0);
      rover.add(radar);
      roverRadarRingRef.current = radar;

      scene.add(rover);
      roverGroupRef.current = rover;
    }

    const rover = roverGroupRef.current;
    const pos = roverPos || startCoords;
    const elevations = originalElevationsRef.current;
    const segments = 127;

    const sampleY = (rPx: number, cPx: number) => {
      if (!elevations) return 0.5;
      const cr = Math.max(0, Math.min(511, rPx));
      const cc = Math.max(0, Math.min(511, cPx));
      const gridR = Math.min(segments, Math.floor((cr / 512.0) * segments));
      const gridC = Math.min(segments, Math.floor((cc / 512.0) * segments));
      const rawElev = elevations[gridR * (segments + 1) + gridC] || 0.0;
      return rawElev * 12.0 * exaggeration;
    };

    if (pos) {
      const x3d = (pos[1] / 512.0) * 100 - 50;
      const z3d = (pos[0] / 512.0) * 100 - 50;
      const y3d = sampleY(pos[0], pos[1]);
      rover.position.set(x3d, y3d + 0.35, z3d);

      // Compute terrain-aligned pitch and roll from forward/back & left/right samples
      const drFwd = Math.sin(roverHeading) * 6;
      const dcFwd = Math.cos(roverHeading) * 6;
      const yFwd = sampleY(pos[0] + drFwd, pos[1] + dcFwd);
      const yBack = sampleY(pos[0] - drFwd, pos[1] - dcFwd);
      const dist3d = (12 / 512.0) * 100;
      const pitch = Math.atan2(yFwd - yBack, dist3d);

      const drRight = Math.cos(roverHeading) * 5;
      const dcRight = -Math.sin(roverHeading) * 5;
      const yRight = sampleY(pos[0] + drRight, pos[1] + dcRight);
      const yLeft = sampleY(pos[0] - drRight, pos[1] - dcRight);
      const roll = Math.atan2(yLeft - yRight, (10 / 512.0) * 100);

      rover.rotation.y = -roverHeading;
      rover.rotation.z = Math.max(-0.45, Math.min(0.45, pitch));
      rover.rotation.x = Math.max(-0.45, Math.min(0.45, roll));
    }

    // Spin all 6 wheels & steer front 2 wheels
    for (const w of wheelMeshesRef.current) {
      w.rotation.z = -wheelSpin;
    }
    for (const fp of frontWheelPivotsRef.current) {
      fp.rotation.y = -roverSteerAngle;
    }

    const isAlert = simStatus === 'detecting' || simStatus === 'replanning';
    if (roverConeRef.current) {
      const mat = roverConeRef.current.material as THREE.MeshBasicMaterial;
      mat.color.setHex(isAlert ? 0xef4444 : 0x38bdf8);
      mat.opacity = isAlert ? 0.52 : simStatus === 'running' ? 0.28 : 0.12;
    }
    if (roverRadarRingRef.current) {
      const rMat = roverRadarRingRef.current.material as THREE.MeshBasicMaterial;
      rMat.opacity = isAlert ? 0.8 : 0.0;
    }
    if (roverMastRef.current) {
      // Pan camera mast left/right while paused & analysing
      roverMastRef.current.rotation.y = isAlert ? Math.sin(Date.now() * 0.008) * 0.65 : 0;
    }
  }, [roverPos, roverHeading, roverSteerAngle, wheelSpin, startCoords, simStatus, exaggeration, loadingTerrain]);

  return (
    <div className="flex flex-col h-full bg-mars-900 rounded-xl border border-mars-700/60 overflow-hidden relative">
      {/* 3D Header Toolbar */}
      <div className="bg-mars-800/80 px-3 py-2 border-b border-mars-700/50 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <div className="flex items-center space-x-2 text-slate-300 min-w-0">
          <Box className="w-4 h-4 text-cyan-400 flex-shrink-0" />
          <span className="font-semibold text-white truncate text-[11px]">3D SURFACE MODEL</span>
          {elevationRange && (
            <span className="text-[10px] text-emerald-400 bg-emerald-950/70 px-1.5 py-0.5 rounded border border-emerald-800/60 whitespace-nowrap hidden lg:inline">
              {elevationRange.min}m → {elevationRange.max}m
            </span>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3 ml-auto">
          <div className="flex items-center space-x-1.5">
            <Sliders className="w-3 h-3 text-mars-400" />
            <span className="text-slate-400 text-[10px]">Exag:</span>
            <input
              type="range"
              min="0.5"
              max="4.0"
              step="0.1"
              value={exaggeration}
              onChange={(e) => setExaggeration(parseFloat(e.target.value))}
              className="w-16 sm:w-20 accent-mars-500 cursor-pointer h-1.5 bg-mars-700 rounded-lg"
            />
            <span className="text-white w-6 text-[10px]">{exaggeration.toFixed(1)}x</span>
          </div>

          <button
            onClick={() => setWireframe(!wireframe)}
            className={`px-2 py-0.5 rounded border text-[10px] transition ${
              wireframe
                ? 'bg-mars-600 text-cyan-300 border-cyan-500'
                : 'bg-mars-700/60 text-slate-300 border-mars-600 hover:bg-mars-600'
            }`}
          >
            Wireframe
          </button>

          <button
            onClick={handleResetCamera}
            className="p-1 rounded bg-mars-700/60 text-slate-300 border border-mars-600 hover:bg-mars-600 transition"
            title="Reset 3D Camera"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Three.js Canvas Container */}
      <div className="w-full flex-1 min-h-[440px] relative cursor-grab active:cursor-grabbing overflow-hidden">
        <div ref={mountRef} className="absolute inset-0 w-full h-full" />

        {loadingTerrain && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center space-x-2 text-cyan-400 text-xs font-mono z-10 pointer-events-none">
            <span className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
            <span>Generating 3D Martian terrain mesh...</span>
          </div>
        )}

        {!heightmapUrl && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 font-mono text-xs space-y-2 pointer-events-none">
            <AlertCircle className="w-8 h-8 text-slate-600" />
            <span>DEM elevation heightmap required for 3D visualization</span>
          </div>
        )}

        {/* Orbit Helper overlay */}
        <div className="absolute bottom-2 right-2 bg-mars-950/80 backdrop-blur border border-mars-700/50 rounded px-2 py-1 text-[10px] font-mono text-slate-400 pointer-events-none">
          Left Drag: Rotate | Right Drag: Pan | Scroll: Zoom
        </div>
      </div>
    </div>
  );
};
