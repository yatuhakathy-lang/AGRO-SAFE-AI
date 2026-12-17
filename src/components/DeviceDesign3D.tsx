import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  Layers,
  Lightbulb,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { DEVICE_PARTS, DevicePartId, DevicePartSpec } from '../data/agrosafeData';

interface ProjectedPin {
  id: DevicePartId;
  code: string;
  name: string;
  x: number;
  y: number;
  visible: boolean;
}

const _projVec = new THREE.Vector3();

function createDisplayTexture(uvActive: boolean, drawerOpen: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 308;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#091A14';
  ctx.fillRect(0, 0, 512, 308);

  // Header strip
  ctx.fillStyle = '#14533C';
  ctx.fillRect(0, 0, 512, 48);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('AGROSAFE AI  ·  FIELD UNIT', 22, 31);

  ctx.fillStyle = '#D4A843';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('LiFePO4 86%  ·  OFFLINE QUEUE: 0', 258, 30);

  // Mode box
  ctx.strokeStyle = uvActive ? '#8B5CF6' : '#2C6E54';
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 68, 468, 128);

  ctx.fillStyle = uvActive ? 'rgba(109, 40, 217, 0.22)' : 'rgba(20, 83, 60, 0.25)';
  ctx.fillRect(22, 68, 468, 128);

  ctx.fillStyle = '#A7F3D0';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('CHAMBER STATE', 42, 98);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px sans-serif';
  if (drawerOpen) {
    ctx.fillText('DRAWER OPEN — LOAD MONOLAYER', 42, 136);
    ctx.fillStyle = '#FCD34D';
    ctx.font = '15px monospace';
    ctx.fillText('UV INTERLOCK ACTIVE: LEDS DISABLED', 42, 168);
  } else if (uvActive) {
    ctx.fillText('365 nm UV EXCITATION ACTIVE', 42, 136);
    ctx.fillStyle = '#C4B5FD';
    ctx.font = '15px monospace';
    ctx.fillText('0 LUX SEALED · CMOS CAPTURING RAW', 42, 168);
  } else {
    ctx.fillText('READY — SEALED CHAMBER IDLE', 42, 136);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '15px monospace';
    ctx.fillText('SELECT MODE: 365nm UV OR WHITE LIGHT', 42, 168);
  }

  // Bottom bar
  ctx.fillStyle = '#132A21';
  ctx.fillRect(22, 214, 224, 68);
  ctx.fillRect(266, 214, 224, 68);

  ctx.fillStyle = '#D4A843';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('OPTICAL PATH', 38, 240);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '15px sans-serif';
  ctx.fillText('145 mm · >400 nm LP', 38, 266);

  ctx.fillStyle = '#D4A843';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('TELEMETRY SYNC', 282, 240);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '15px sans-serif';
  ctx.fillText('Wi-Fi / LTE Store-Forward', 282, 266);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTrayGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1B2024';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle calibration grid
  ctx.strokeStyle = 'rgba(212, 168, 67, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 32; i <= 480; i += 56) {
    ctx.beginPath();
    ctx.moveTo(i, 32);
    ctx.lineTo(i, 480);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(32, i);
    ctx.lineTo(480, i);
    ctx.stroke();
  }

  // Corner fiducials
  const corners = [
    [24, 24],
    [456, 24],
    [24, 456],
    [456, 456],
  ];
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 4;
  corners.forEach(([x, y]) => {
    ctx.strokeRect(x, y, 32, 32);
  });

  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('80x80 mm CAL-TRAY', 156, 498);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const DeviceDesign3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedPartId, setSelectedPartId] = useState<DevicePartId>('camera');
  const [hoveredPartId, setHoveredPartId] = useState<DevicePartId | null>(null);
  const [explodeLevel, setExplodeLevel] = useState<number>(0.18);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(true);
  const [cutawayShell, setCutawayShell] = useState<boolean>(true);
  const [uvActive, setUvActive] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [hudCollapsed, setHudCollapsed] = useState<boolean>(false);
  const [cameraPreset, setCameraPreset] = useState<'iso' | 'front' | 'top' | 'side'>('iso');
  const [pins, setPins] = useState<ProjectedPin[]>([]);

  // Mutable simulation refs so React controls update Three.js smoothly without remounting
  const stateRef = useRef({
    selectedPartId,
    hoveredPartId,
    explodeLevel,
    drawerOpen,
    cutawayShell,
    uvActive,
    showLabels,
    cameraPreset,
    presetTrigger: 0,
  });

  useEffect(() => {
    stateRef.current.selectedPartId = selectedPartId;
    stateRef.current.hoveredPartId = hoveredPartId;
    stateRef.current.explodeLevel = explodeLevel;
    stateRef.current.drawerOpen = drawerOpen;
    stateRef.current.cutawayShell = cutawayShell;
    stateRef.current.uvActive = uvActive;
    stateRef.current.showLabels = showLabels;
  }, [selectedPartId, hoveredPartId, explodeLevel, drawerOpen, cutawayShell, uvActive, showLabels]);

  const applyCameraPreset = (preset: 'iso' | 'front' | 'top' | 'side') => {
    setCameraPreset(preset);
    stateRef.current.cameraPreset = preset;
    stateRef.current.presetTrigger += 1;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Software WebGL guard
    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xedf2ef);
    scene.fog = new THREE.FogExp2(0xedf2ef, 0.042);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(4.1, 2.7, 4.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.6;
    controls.maxDistance = 9.5;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.target.set(0, 0.08, 0.15);

    // 3-Point Warm/Cool Studio Rig
    const hemi = new THREE.HemisphereLight(0xf1f5f9, 0x334139, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff6e8, 1.8);
    keyLight.position.set(5, 7, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -3.2;
    keyLight.shadow.camera.right = 3.2;
    keyLight.shadow.camera.top = 3.2;
    keyLight.shadow.camera.bottom = -3.2;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.85);
    rimLight.position.set(-4.5, 4.0, -4.5);
    scene.add(rimLight);

    // Internal UV PointLight
    const uvPointLight = new THREE.PointLight(0x8b5cf6, 2.2, 2.4, 2);
    uvPointLight.position.set(0, 0.42, 0.15);
    scene.add(uvPointLight);

    // Ground Lab Surface & Contact Shadow
    const floorGeo = new THREE.PlaneGeometry(24, 24);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xe6ece8,
      roughness: 0.92,
      metalness: 0.02,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.82;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const gridHelper = new THREE.GridHelper(12, 24, 0x94a3b8, 0xcbd5e1);
    gridHelper.position.y = -0.81;
    scene.add(gridHelper);

    // Contact shadow plane
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d')!;
    const grad = sCtx.createRadialGradient(128, 128, 22, 128, 128, 126);
    grad.addColorStop(0, 'rgba(9, 36, 26, 0.45)');
    grad.addColorStop(1, 'rgba(9, 36, 26, 0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.5, 3.1),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -0.805;
    scene.add(contactShadow);

    // --- MATERIALS ---
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const forestShellMat = new THREE.MeshPhysicalMaterial({
      color: 0x134a36,
      roughness: 0.38,
      metalness: 0.12,
      clearcoat: 0.35,
      clearcoatRoughness: 0.3,
      transparent: true,
      opacity: 1,
    });

    const brushedAlumMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 0.88,
      roughness: 0.22,
      anisotropy: 0.7,
    });

    const goldTrimMat = new THREE.MeshPhysicalMaterial({
      color: 0xc49535,
      metalness: 0.9,
      roughness: 0.2,
      anisotropy: 0.6,
    });

    const matteBlackChamberMat = new THREE.MeshStandardMaterial({
      color: 0x14171a,
      roughness: 0.92,
      metalness: 0.08,
    });

    const pcbGreenMat = new THREE.MeshStandardMaterial({
      color: 0x0f5132,
      roughness: 0.45,
      metalness: 0.2,
    });

    const computePcbMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.42,
      metalness: 0.35,
    });

    const uvLedMat = new THREE.MeshStandardMaterial({
      color: 0x5b21b6,
      emissive: 0x7c3aed,
      emissiveIntensity: 2.2,
      roughness: 0.25,
      metalness: 0.1,
    });

    const whiteLedMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xfef08a,
      emissiveIntensity: 0.4,
      roughness: 0.3,
    });

    const lensGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      metalness: 0.05,
      roughness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.8,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 1,
      ior: 1.55,
      clearcoat: 1.0,
    });

    const trayTex = createTrayGridTexture();
    trayTex.anisotropy = maxAniso;
    const traySurfaceMat = new THREE.MeshStandardMaterial({
      map: trayTex,
      roughness: 0.68,
      metalness: 0.35,
    });

    let displayTex = createDisplayTexture(stateRef.current.uvActive, stateRef.current.drawerOpen);
    displayTex.anisotropy = maxAniso;
    const screenMat = new THREE.MeshBasicMaterial({ map: displayTex });

    const batteryMat = new THREE.MeshStandardMaterial({
      color: 0x1e40af,
      roughness: 0.45,
      metalness: 0.15,
    });

    // --- COMPOSITE DEVICE ROOT ---
    const deviceRoot = new THREE.Group();
    scene.add(deviceRoot);

    const selectableGroups: Record<DevicePartId, THREE.Group> = {
      enclosure: new THREE.Group(),
      drawer: new THREE.Group(),
      chamber: new THREE.Group(),
      'uv-leds': new THREE.Group(),
      camera: new THREE.Group(),
      tray: new THREE.Group(),
      microcontroller: new THREE.Group(),
      compute: new THREE.Group(),
      display: new THREE.Group(),
      'battery-comms': new THREE.Group(),
    };

    const raycastMeshes: THREE.Object3D[] = [];
    const registerPart = (id: DevicePartId, group: THREE.Group) => {
      group.userData.partId = id;
      group.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.userData.partId = id;
          child.castShadow = true;
          child.receiveShadow = true;
          raycastMeshes.push(child);
        }
      });
      deviceRoot.add(group);
    };

    // 1. ENCLOSURE (Outer chassis + rubber feet + side handles + brushed spine)
    {
      const g = selectableGroups.enclosure;
      // Base plate
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.12, 2.04), brushedAlumMat);
      base.position.set(0, -0.72, 0);
      g.add(base);

      // Four rubber feet
      const footGeo = new THREE.CylinderGeometry(0.11, 0.12, 0.06, 16);
      const footMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 });
      [
        [-1.08, -0.79, -0.84],
        [1.08, -0.79, -0.84],
        [-1.08, -0.79, 0.84],
        [1.08, -0.79, 0.84],
      ].forEach(([fx, fy, fz]) => {
        const foot = new THREE.Mesh(footGeo, footMat);
        foot.position.set(fx, fy, fz);
        g.add(foot);
      });

      // Left, Right, Back outer shell walls (front is open for drawer)
      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.38, 2.0), forestShellMat);
      leftWall.position.set(-1.22, -0.02, 0);
      g.add(leftWall);

      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.38, 2.0), forestShellMat);
      rightWall.position.set(1.22, -0.02, 0);
      g.add(rightWall);

      const backWall = new THREE.Mesh(new THREE.BoxGeometry(2.44, 1.38, 0.08), forestShellMat);
      backWall.position.set(0, -0.02, -0.98);
      g.add(backWall);

      // Top bezel frame
      const topHood = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.1, 2.04), forestShellMat);
      topHood.position.set(0, 0.72, 0);
      g.add(topHood);

      // Gold accent trim collar
      const goldBand = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.035, 2.06), goldTrimMat);
      goldBand.position.set(0, 0.65, 0);
      g.add(goldBand);

      // Top carry handle
      const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.12), brushedAlumMat);
      handleBar.position.set(0, 0.86, -0.72);
      g.add(handleBar);
      [-0.42, 0.42].forEach((hx) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.12), brushedAlumMat);
        post.position.set(hx, 0.78, -0.72);
        g.add(post);
      });

      registerPart('enclosure', g);
    }

    // 2. ENCLOSED UV OPTICAL CHAMBER
    {
      const g = selectableGroups.chamber;
      const cLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.92, 1.24), matteBlackChamberMat);
      cLeft.position.set(-0.68, 0.1, 0.16);
      g.add(cLeft);

      const cRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.92, 1.24), matteBlackChamberMat);
      cRight.position.set(0.68, 0.1, 0.16);
      g.add(cRight);

      const cBack = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.92, 0.06), matteBlackChamberMat);
      cBack.position.set(0, 0.1, -0.44);
      g.add(cBack);

      const cRoof = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 1.24), matteBlackChamberMat);
      cRoof.position.set(0, 0.56, 0.16);
      g.add(cRoof);

      registerPart('chamber', g);
    }

    // 3. 365 nm UV LED + WHITE LED RING
    {
      const g = selectableGroups['uv-leds'];
      const mcpcb = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.48, 32), brushedAlumMat);
      mcpcb.rotation.x = Math.PI / 2;
      mcpcb.position.set(0, 0.51, 0.16);
      g.add(mcpcb);

      // 4x UV 365nm LEDs + 4x White LEDs alternating
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const r = 0.38;
        const isUv = i % 2 === 0;
        const emitter = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.05, 0.035, 16),
          isUv ? uvLedMat : whiteLedMat
        );
        emitter.position.set(Math.cos(angle) * r, 0.49, 0.16 + Math.sin(angle) * r);
        g.add(emitter);
      }

      registerPart('uv-leds', g);
    }

    // 4. HIGH-RES CAMERA MODULE
    {
      const g = selectableGroups.camera;
      const sensorBoard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.42), pcbGreenMat);
      sensorBoard.position.set(0, 0.64, 0.16);
      g.add(sensorBoard);

      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.15, 0.16, 24),
        matteBlackChamberMat
      );
      barrel.position.set(0, 0.54, 0.16);
      g.add(barrel);

      const barrierFilter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.02, 24),
        lensGlassMat
      );
      barrierFilter.position.set(0, 0.46, 0.16);
      g.add(barrierFilter);

      registerPart('camera', g);
    }

    // 5. FRONT-LOADING SAMPLE DRAWER
    {
      const g = selectableGroups.drawer;
      const faceplate = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.42, 0.08), brushedAlumMat);
      faceplate.position.set(0, -0.35, 0.88);
      g.add(faceplate);

      const pullHandle = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.07, 0.09), goldTrimMat);
      pullHandle.position.set(0, -0.35, 0.95);
      g.add(pullHandle);

      const cradle = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.08, 1.18), matteBlackChamberMat);
      cradle.position.set(0, -0.49, 0.25);
      g.add(cradle);

      // Left/Right linear rails
      [-0.64, 0.64].forEach((rx) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 1.16), brushedAlumMat);
        rail.position.set(rx, -0.44, 0.25);
        g.add(rail);
      });

      registerPart('drawer', g);
    }

    // 6. CALIBRATED SAMPLE TRAY + MAIZE KERNELS (InstancedMesh)
    {
      const g = selectableGroups.tray;
      const trayBase = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.05, 1.06), traySurfaceMat);
      trayBase.position.set(0, -0.42, 0.24);
      g.add(trayBase);

      // Instanced maize kernels (42 kernels in monolayer)
      const kernelGeo = new THREE.SphereGeometry(0.048, 10, 8);
      kernelGeo.scale(1.1, 0.62, 0.9);
      const kernelMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.42,
        metalness: 0.05,
      });
      const count = 42;
      const instancedKernels = new THREE.InstancedMesh(kernelGeo, kernelMat, count);
      const dummy = new THREE.Object3D();
      const color = new THREE.Color();
      const bgyfIndices = new Set([5, 12, 19, 27, 34]);

      for (let i = 0; i < count; i++) {
        const row = Math.floor(i / 7);
        const col = i % 7;
        const jx = (Math.sin(i * 12.9898) * 0.5) * 0.04;
        const jz = (Math.cos(i * 78.233) * 0.5) * 0.04;
        dummy.position.set(-0.36 + col * 0.12 + jx, -0.37, -0.14 + row * 0.12 + jz);
        dummy.rotation.set(0, (i * 1.1) % Math.PI, 0);
        const s = 0.88 + ((i * 7) % 10) * 0.025;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        instancedKernels.setMatrixAt(i, dummy.matrix);

        if (bgyfIndices.has(i)) {
          color.setHex(0xa3e635); // BGYF UV response highlight
        } else {
          color.setHex(i % 3 === 0 ? 0xfef3c7 : 0xfacc15);
        }
        instancedKernels.setColorAt(i, color);
      }
      instancedKernels.instanceMatrix.needsUpdate = true;
      if (instancedKernels.instanceColor) instancedKernels.instanceColor.needsUpdate = true;
      instancedKernels.computeBoundingSphere();
      instancedKernels.userData.bgyfKernels = true;
      g.add(instancedKernels);

      registerPart('tray', g);
    }

    // 7. MICROCONTROLLER PCB (Left electronics bay)
    {
      const g = selectableGroups.microcontroller;
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.72, 0.85), pcbGreenMat);
      board.position.set(-0.96, 0.08, -0.2);
      g.add(board);

      const mcuChip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.22), matteBlackChamberMat);
      mcuChip.position.set(-0.9, 0.15, -0.2);
      g.add(mcuChip);

      const driverIC = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.16), goldTrimMat);
      driverIC.position.set(-0.9, -0.12, -0.12);
      g.add(driverIC);

      registerPart('microcontroller', g);
    }

    // 8. EMBEDDED COMPUTING MODULE (Right/Rear bay)
    {
      const g = selectableGroups.compute;
      const somBoard = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.74, 0.92), computePcbMat);
      somBoard.position.set(0.95, 0.08, -0.25);
      g.add(somBoard);

      // Anodized finned heatsink
      const heatsinkBase = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.36, 0.38), brushedAlumMat);
      heatsinkBase.position.set(0.89, 0.14, -0.25);
      g.add(heatsinkBase);

      for (let f = -2; f <= 2; f++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.36), brushedAlumMat);
        fin.position.set(0.87, 0.14 + f * 0.065, -0.25);
        g.add(fin);
      }

      registerPart('compute', g);
    }

    // 9. DIGITAL DISPLAY (Top angled bezel)
    {
      const g = selectableGroups.display;
      const bezelGroup = new THREE.Group();
      bezelGroup.position.set(0, 0.79, 0.52);
      bezelGroup.rotation.x = -0.36;

      const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 0.88), matteBlackChamberMat);
      bezelGroup.add(bezel);

      const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.74), screenMat);
      screen.rotation.x = -Math.PI / 2;
      screen.position.y = 0.042;
      bezelGroup.add(screen);

      g.add(bezelGroup);
      registerPart('display', g);
    }

    // 10. BATTERY PACK + USB-C + WI-FI/LTE ANTENNA
    {
      const g = selectableGroups['battery-comms'];
      const pack = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.24, 0.44), batteryMat);
      pack.position.set(0, -0.52, -0.68);
      g.add(pack);

      const bmsStrip = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.06, 0.45), goldTrimMat);
      bmsStrip.position.set(0, -0.4, -0.68);
      g.add(bmsStrip);

      // Wireless antenna mast on rear right
      const antenna = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.032, 0.48, 12),
        matteBlackChamberMat
      );
      antenna.position.set(1.06, 0.42, -0.88);
      g.add(antenna);

      registerPart('battery-comms', g);
    }

    // Explosion offsets per part
    const explodeOffsets: Record<DevicePartId, THREE.Vector3> = {
      enclosure: new THREE.Vector3(0, 0.52, 0),
      chamber: new THREE.Vector3(0, 0.14, 0),
      'uv-leds': new THREE.Vector3(0, 0.58, 0),
      camera: new THREE.Vector3(0, 0.88, 0),
      display: new THREE.Vector3(0, 1.12, 0.22),
      drawer: new THREE.Vector3(0, -0.18, 0.42),
      tray: new THREE.Vector3(0, 0.02, 0.42),
      microcontroller: new THREE.Vector3(-0.62, 0.06, 0),
      compute: new THREE.Vector3(0.62, 0.06, 0),
      'battery-comms': new THREE.Vector3(0, -0.35, -0.45),
    };

    const currentPartPos: Record<DevicePartId, THREE.Vector3> = {
      enclosure: new THREE.Vector3(),
      chamber: new THREE.Vector3(),
      'uv-leds': new THREE.Vector3(),
      camera: new THREE.Vector3(),
      display: new THREE.Vector3(),
      drawer: new THREE.Vector3(),
      tray: new THREE.Vector3(),
      microcontroller: new THREE.Vector3(),
      compute: new THREE.Vector3(),
      'battery-comms': new THREE.Vector3(),
    };

    // Raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverCheck = 0;

    const getPartUnderPointer = (clientX: number, clientY: number): DevicePartId | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(raycastMeshes, false);
      if (hits.length > 0) {
        return (hits[0].object.userData.partId as DevicePartId) || null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // Dragged camera, not clicked
      const hit = getPartUnderPointer(e.clientX, e.clientY);
      if (hit) {
        setSelectedPartId(hit);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      const hit = getPartUnderPointer(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
      setHoveredPartId(hit);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    // Track display texture updates
    let lastUvFlag = stateRef.current.uvActive;
    let lastDrawerFlag = stateRef.current.drawerOpen;
    let lastPresetTrigger = stateRef.current.presetTrigger;
    let cameraAnimating = false;
    const desiredCamPos = new THREE.Vector3(4.1, 2.7, 4.4);
    const desiredTarget = new THREE.Vector3(0, 0.08, 0.15);

    const onControlStart = () => {
      cameraAnimating = false;
    };
    controls.addEventListener('start', onControlStart);

    // Animation / Render Loop
    let frameId = 0;
    let disposed = false;
    let curShellOpacity = 1;
    let curDrawerZ = 0;
    let curUvGlow = 1;
    const clock = new THREE.Clock();

    const updateScreenTextureIfNeeded = () => {
      if (
        lastUvFlag !== stateRef.current.uvActive ||
        lastDrawerFlag !== stateRef.current.drawerOpen
      ) {
        lastUvFlag = stateRef.current.uvActive;
        lastDrawerFlag = stateRef.current.drawerOpen;
        const nextTex = createDisplayTexture(lastUvFlag, lastDrawerFlag);
        nextTex.anisotropy = maxAniso;
        screenMat.map = nextTex;
        screenMat.needsUpdate = true;
        displayTex.dispose();
        displayTex = nextTex;
      }
    };

    const computeProjectedPins = () => {
      if (!stateRef.current.showLabels) return;
      const w = renderer.domElement.clientWidth;
      const h = renderer.domElement.clientHeight;
      const nextPins: ProjectedPin[] = DEVICE_PARTS.map((part) => {
        const grp = selectableGroups[part.id];
        _projVec.set(part.anchor3D[0], part.anchor3D[1], part.anchor3D[2]);
        _projVec.add(grp.position);
        _projVec.project(camera);
        return {
          id: part.id,
          code: part.code,
          name: part.name,
          x: ((_projVec.x + 1) / 2) * w,
          y: ((-_projVec.y + 1) / 2) * h,
          visible: _projVec.z < 1 && _projVec.x > -0.92 && _projVec.x < 0.92 && _projVec.y > -0.92 && _projVec.y < 0.92,
        };
      });
      setPins(nextPins);
    };

    let pinThrottle = 0;

    function stepScene(delta: number) {
      const s = stateRef.current;
      updateScreenTextureIfNeeded();

      // Check camera preset trigger
      if (lastPresetTrigger !== s.presetTrigger) {
        lastPresetTrigger = s.presetTrigger;
        cameraAnimating = true;
        if (s.cameraPreset === 'iso') {
          desiredCamPos.set(4.1, 2.7, 4.4);
          desiredTarget.set(0, 0.08, 0.15);
        } else if (s.cameraPreset === 'front') {
          desiredCamPos.set(0.1, 1.0, 5.2);
          desiredTarget.set(0, -0.05, 0.35);
        } else if (s.cameraPreset === 'top') {
          desiredCamPos.set(0.2, 5.1, 1.4);
          desiredTarget.set(0, 0, 0);
        } else {
          desiredCamPos.set(4.8, 1.25, 0.2);
          desiredTarget.set(0, 0.05, 0);
        }
      }

      if (cameraAnimating) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredCamPos.x, 6, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredCamPos.y, 6, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredCamPos.z, 6, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, desiredTarget.x, 6, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, desiredTarget.y, 6, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, desiredTarget.z, 6, delta);
        if (camera.position.distanceTo(desiredCamPos) < 0.02) {
          cameraAnimating = false;
        }
      }

      // Smoothly damp drawer travel
      const targetDrawerZ = s.drawerOpen ? 0.92 : 0;
      curDrawerZ = THREE.MathUtils.damp(curDrawerZ, targetDrawerZ, 8, delta);

      // Smoothly damp shell cutaway opacity
      const targetOpacity = s.cutawayShell ? 0.26 : 1.0;
      curShellOpacity = THREE.MathUtils.damp(curShellOpacity, targetOpacity, 8, delta);
      forestShellMat.opacity = curShellOpacity;
      forestShellMat.depthWrite = curShellOpacity > 0.92;

      // Smoothly damp UV illumination (safety interlock disables UV if drawer open!)
      const effectiveUv = s.uvActive && !s.drawerOpen;
      const targetUv = effectiveUv ? 1 : 0;
      curUvGlow = THREE.MathUtils.damp(curUvGlow, targetUv, 8, delta);
      uvLedMat.emissiveIntensity = 0.15 + curUvGlow * 2.4;
      uvPointLight.intensity = curUvGlow * 2.8;
      whiteLedMat.emissiveIntensity = s.uvActive ? 0.15 : 1.1;

      // Exploded view offsets
      (Object.keys(selectableGroups) as DevicePartId[]).forEach((pid) => {
        const grp = selectableGroups[pid];
        const offset = explodeOffsets[pid];
        const tx = offset.x * s.explodeLevel;
        const ty = offset.y * s.explodeLevel;
        const tz =
          offset.z * s.explodeLevel +
          (pid === 'drawer' || pid === 'tray' ? curDrawerZ : 0);

        const cur = currentPartPos[pid];
        cur.x = THREE.MathUtils.damp(cur.x, tx, 7, delta);
        cur.y = THREE.MathUtils.damp(cur.y, ty, 7, delta);
        cur.z = THREE.MathUtils.damp(cur.z, tz, 7, delta);
        grp.position.copy(cur);

        // Subtle selection scale highlight
        const isSelected = s.selectedPartId === pid;
        const targetScale = isSelected ? 1.022 : 1.0;
        const nextScale = THREE.MathUtils.damp(grp.scale.x, targetScale, 10, delta);
        grp.scale.set(nextScale, nextScale, nextScale);
      });

      controls.update();
    }

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      stepScene(delta);
      renderer.render(scene, camera);

      pinThrottle += delta;
      if (pinThrottle > 0.06) {
        pinThrottle = 0;
        computeProjectedPins();
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlStart);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        }
      });
      displayTex.dispose();
      trayTex.dispose();
      shadowTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const selectedPart: DevicePartSpec =
    DEVICE_PARTS.find((p) => p.id === selectedPartId) || DEVICE_PARTS[0];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#9D7320]">
            <span>Section 01</span>
            <span aria-hidden="true">·</span>
            <span>Interactive Electromechanical CAD Prototype</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F18] text-balance">
            Physical Portable Device Design
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Inspect the proposed AgroSafe AI portable maize screening unit in interactive 3D. Drag to orbit, explode sub-assemblies, open the light-baffled sample drawer, or click any component pin to examine its engineering specification.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-500 shrink-0">
          Target footprint: 260 × 210 × 195 mm · &lt; 3.2 kg field weight
        </div>
      </div>

      {/* Main 3D Interactive Viewport + Bottom Dock (Zero Mid-Screen Occlusion) */}
      <div className="relative rounded-xl border border-slate-200 bg-[#EDF2EF] overflow-hidden shadow-sm">
        {/* Top-left minimal viewport spec strip */}
        <div className="absolute top-4 left-4 z-10 pointer-events-none flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#0F3D2E] bg-white/95 border border-slate-200 px-3 py-1.5 rounded-md">
          <span className="font-semibold">3D CAD MODEL</span>
          <span aria-hidden="true">·</span>
          <span>
            {drawerOpen
              ? 'Drawer Open (UV Interlock Off)'
              : uvActive
              ? '365 nm UV Excitation Active'
              : 'White-Light Inspection Standby'}
          </span>
        </div>

        {/* Dedicated Three.js Canvas Mount */}
        <div
          ref={mountRef}
          className="w-full h-[460px] sm:h-[540px] lg:h-[580px] select-none"
          aria-label="Interactive 3D model of the AgroSafe AI portable maize testing machine"
        />

        {/* 3D Projected Component Callout Labels */}
        {showLabels && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {pins.map((pin) => {
              if (!pin.visible) return null;
              const isSelected = pin.id === selectedPartId;
              const isHovered = pin.id === hoveredPartId;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setSelectedPartId(pin.id)}
                  style={{
                    transform: `translate3d(${pin.x}px, ${pin.y}px, 0) translate(-50%, -50%)`,
                  }}
                  className={`pointer-events-auto absolute top-0 left-0 px-2 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap border ${
                    isSelected
                      ? 'bg-[#0F3D2E] text-white border-[#D4A843] z-20'
                      : isHovered
                      ? 'bg-white text-[#0F3D2E] border-[#14533C] z-10'
                      : 'bg-white/90 text-slate-700 border-slate-300 hover:border-[#14533C]'
                  }`}
                >
                  <span className="font-semibold mr-1">{pin.code}</span>
                  <span className="hidden sm:inline">{pin.name}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Collapsible Bottom Control Dock */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(940px,94%)] z-20 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setHudCollapsed((c) => !c)}
            className="mb-1.5 px-3 py-1 bg-white border border-slate-300 rounded-t-md text-[11px] font-mono font-medium text-slate-700 hover:text-[#0F3D2E] flex items-center gap-1.5 cursor-pointer"
          >
            {hudCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Show 3D Controls
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Hide Controls
              </>
            )}
          </button>

          {!hudCollapsed && (
            <div className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 shadow-md flex flex-wrap items-center justify-between gap-3">
              {/* Explode Slider */}
              <div className="flex items-center gap-2.5 min-w-[180px]">
                <Layers className="w-4 h-4 text-[#14533C] shrink-0" />
                <label
                  htmlFor="explode-range"
                  className="text-xs font-medium text-slate-700 whitespace-nowrap"
                >
                  Explode
                </label>
                <input
                  id="explode-range"
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={explodeLevel}
                  onChange={(e) => setExplodeLevel(parseFloat(e.target.value))}
                  className="w-24 accent-[#14533C] cursor-pointer"
                />
                <span className="text-xs font-mono tabular-nums text-slate-500 w-9">
                  {Math.round(explodeLevel * 100)}%
                </span>
              </div>

              {/* Mechanism Toggles */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerOpen((d) => !d)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    drawerOpen
                      ? 'bg-[#14533C] text-white border-[#14533C]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {drawerOpen ? 'Close Drawer' : 'Open Drawer'}
                </button>

                <button
                  type="button"
                  onClick={() => setCutawayShell((c) => !c)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    cutawayShell
                      ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  {cutawayShell ? 'Cutaway Shell: On' : 'Solid Shell'}
                </button>

                <button
                  type="button"
                  onClick={() => setUvActive((u) => !u)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    uvActive
                      ? 'bg-[#5B21B6] text-white border-[#5B21B6]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {uvActive ? '365 nm UV LEDs' : 'White LEDs'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowLabels((l) => !l)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    showLabels
                      ? 'bg-[#F9F3E3] text-[#785412] border-[#D4A843]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Labels
                </button>
              </div>

              {/* Camera Presets */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-md">
                {(['iso', 'front', 'top', 'side'] as const).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => applyCameraPreset(preset)}
                    className={`px-2.5 py-1 text-[11px] font-mono uppercase rounded transition-colors cursor-pointer whitespace-nowrap ${
                      cameraPreset === preset
                        ? 'bg-white text-[#0F3D2E] font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-[#0F3D2E]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setExplodeLevel(0.18);
                    setDrawerOpen(true);
                    setCutawayShell(true);
                    applyCameraPreset('iso');
                  }}
                  title="Reset view"
                  aria-label="Reset 3D view"
                  className="p-1 text-slate-600 hover:text-[#0F3D2E] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Component Selector Strip + Selected Subsystem Engineering Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Component Index List */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-sm font-semibold text-[#0F1F18]">
              Interactive Component Directory (10 Assemblies)
            </h2>
            <span className="text-xs font-mono text-slate-500">Click to inspect</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
            {DEVICE_PARTS.map((part) => {
              const active = part.id === selectedPartId;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPartId(part.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#14533C] hover:bg-[#F3F7F5]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-mono font-semibold ${
                          active ? 'text-[#D4A843]' : 'text-[#9D7320]'
                        }`}
                      >
                        {part.code}
                      </span>
                      <span className="text-xs font-semibold truncate">{part.name}</span>
                    </div>
                  </div>
                  <span
                    className={`text-[11px] shrink-0 ${
                      active ? 'text-emerald-200' : 'text-slate-400'
                    }`}
                  >
                    {part.subsystem.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Subsystem Technical Sheet */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-100 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
              <span className="text-[#9D7320] font-semibold">{selectedPart.code}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedPart.subsystem}</span>
              <span aria-hidden="true">·</span>
              <span>Proposed Mechanical/Optical Spec</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0F1F18]">
              {selectedPart.name}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 font-medium">
              {selectedPart.summary}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Engineering Rationale &amp; Construction
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedPart.engineeringDetails}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {selectedPart.specs.map((spec) => (
              <div
                key={spec.label}
                className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-4 space-y-1"
              >
                <div className="text-[11px] font-mono text-slate-500">{spec.label}</div>
                <div className="text-sm font-mono font-semibold text-[#0F3D2E] tabular-nums">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>

          {/* Safety Interlock & Optical Geometry Note */}
          <div className="bg-[#F9F3E3] border border-[#D4A843]/40 rounded-lg p-4 text-xs text-slate-700 leading-relaxed">
            <span className="font-semibold text-[#785412]">Optical &amp; Field Design Note:</span>{' '}
            When the front-loading sample drawer is open, the Hall-effect interlock cuts power to the 365 nm UV LEDs to prevent accidental operator UV eye/skin exposure and ensure fluorescence frames are only captured inside the sealed zero-lux optical chamber.
          </div>
        </div>
      </div>
    </section>
  );
};
