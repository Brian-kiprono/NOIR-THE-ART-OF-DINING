import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

type LightingMood = 'candlelight' | 'gallery' | 'twilight';

interface MoodPreset {
  label: string;
  keyColor: number;
  keyIntensity: number;
  skyColor: number;
  groundColor: number;
  hemiIntensity: number;
  rimColor: number;
  rimIntensity: number;
  bgColor: number;
  exposure: number;
}

const MOOD_PRESETS: Record<LightingMood, MoodPreset> = {
  candlelight: {
    label: 'Candlelight',
    keyColor: 0xffd29d,
    keyIntensity: 2.6,
    skyColor: 0x3b352d,
    groundColor: 0x16120e,
    hemiIntensity: 0.75,
    rimColor: 0xffb86b,
    rimIntensity: 1.5,
    bgColor: 0x111110,
    exposure: 1.05,
  },
  gallery: {
    label: 'Gallery',
    keyColor: 0xfff7ea,
    keyIntensity: 2.9,
    skyColor: 0xd8d2c7,
    groundColor: 0x2a2621,
    hemiIntensity: 0.9,
    rimColor: 0xe8dfd1,
    rimIntensity: 1.2,
    bgColor: 0x161513,
    exposure: 1.12,
  },
  twilight: {
    label: 'Twilight',
    keyColor: 0xf7cfa0,
    keyIntensity: 2.2,
    skyColor: 0x62738c,
    groundColor: 0x161514,
    hemiIntensity: 0.85,
    rimColor: 0xa3b8d9,
    rimIntensity: 1.45,
    bgColor: 0x0f1114,
    exposure: 1.0,
  },
};

function createStonewareTextures(maxAniso: number) {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  cCtx.fillStyle = '#ddd6c8';
  cCtx.fillRect(0, 0, size, size);

  // Subtle wheel-thrown concentric rings + mineral speckles
  for (let i = 0; i < 60; i++) {
    const y = (i / 60) * size;
    cCtx.fillStyle = i % 2 === 0 ? 'rgba(180,170,154,0.12)' : 'rgba(255,252,245,0.08)';
    cCtx.fillRect(0, y, size, 3);
  }

  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 1600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.5 + rand() * 1.4;
    cCtx.fillStyle = rand() > 0.35 ? 'rgba(62,53,42,0.34)' : 'rgba(122,102,78,0.22)';
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAniso;

  return map;
}

function createCacaoTexture(maxAniso: number) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#2d1a12';
  ctx.fillRect(0, 0, size, size);

  let seed = 91;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 2400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const shade = Math.floor(24 + rand() * 24);
    ctx.fillStyle = `rgba(${shade + 14}, ${shade}, ${Math.max(10, shade - 6)}, 0.35)`;
    ctx.fillRect(x, y, 2, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = maxAniso;
  return texture;
}

function createContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.48,
  );
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl: isSoftware };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

interface Dish3DExperienceProps {
  onSceneReady?: () => void;
}

export function Dish3DExperience({ onSceneReady }: Dish3DExperienceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);

  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [mood, setMood] = useState<LightingMood>('candlelight');
  const [explode, setExplode] = useState(0);
  const [controlsCollapsed, setControlsCollapsed] = useState(false);

  const moodRef = useRef<LightingMood>(mood);
  const explodeRef = useRef<number>(explode);
  const resetTriggerRef = useRef<() => void>(() => {});
  const requestRenderRef = useRef<() => void>(() => {});
  const onSceneReadyRef = useRef(onSceneReady);
  onSceneReadyRef.current = onSceneReady;

  useEffect(() => {
    moodRef.current = mood;
    requestRenderRef.current();
  }, [mood]);

  useEffect(() => {
    explodeRef.current = explode;
    requestRenderRef.current();
  }, [explode]);

  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const { supported, isSoftwareGl } = detectSoftwareWebGL();
    if (!supported) {
      setWebglUnavailable(true);
      onSceneReadyRef.current?.();
      return;
    }

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = MOOD_PRESETS.candlelight.exposure;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(MOOD_PRESETS.candlelight.bgColor);
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(MOOD_PRESETS.candlelight.bgColor, 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    const defaultCamPos = new THREE.Vector3(2.9, 2.15, 3.25);
    const defaultTarget = new THREE.Vector3(0, 0.34, 0);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.0;
    controls.maxDistance = 6.2;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.autoRotate = false;

    // 3-Point Studio Lighting Rig
    const keyLight = new THREE.DirectionalLight(
      MOOD_PRESETS.candlelight.keyColor,
      MOOD_PRESETS.candlelight.keyIntensity,
    );
    keyLight.position.set(3.2, 4.5, 2.4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.5;
    keyLight.shadow.camera.right = 2.5;
    keyLight.shadow.camera.top = 2.5;
    keyLight.shadow.camera.bottom = -2.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(
      MOOD_PRESETS.candlelight.skyColor,
      MOOD_PRESETS.candlelight.groundColor,
      MOOD_PRESETS.candlelight.hemiIntensity,
    );
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(
      MOOD_PRESETS.candlelight.rimColor,
      MOOD_PRESETS.candlelight.rimIntensity,
    );
    rimLight.position.set(-2.8, 2.4, -3.0);
    scene.add(rimLight);

    // Procedural Textures
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const stonewareTex = createStonewareTextures(maxAniso);
    const cacaoTex = createCacaoTexture(maxAniso);
    const contactShadowTex = createContactShadowTexture();

    const disposables: Array<{ dispose: () => void }> = [
      stonewareTex,
      cacaoTex,
      contactShadowTex,
      envTexture,
    ];

    // Grounded Dark Slate Plinth & Contact Shadow
    const plinthGeo = new THREE.CylinderGeometry(2.35, 2.42, 0.14, 64);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x1b1a18,
      roughness: 0.88,
      metalness: 0.05,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -0.07;
    plinthMesh.receiveShadow = true;
    scene.add(plinthMesh);
    disposables.push(plinthGeo, plinthMat);

    const shadowPlaneGeo = new THREE.PlaneGeometry(3.4, 3.4);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.005;
    scene.add(shadowPlane);
    disposables.push(shadowPlaneGeo, shadowPlaneMat);

    // Composite 10-Part Culinary Sculpture (Noire Cacao & Hazelnut Monolith)
    const dishRoot = new THREE.Group();
    scene.add(dishRoot);

    // Layer 0: Hand-thrown Stoneware Charger Plate (LatheGeometry)
    const chargerGroup = new THREE.Group();
    const plateProfile = [
      new THREE.Vector2(0.0, 0.015),
      new THREE.Vector2(0.76, 0.015),
      new THREE.Vector2(0.82, 0.0),
      new THREE.Vector2(0.88, 0.012),
      new THREE.Vector2(1.26, 0.085),
      new THREE.Vector2(1.42, 0.145),
      new THREE.Vector2(1.44, 0.165),
      new THREE.Vector2(1.4, 0.175),
      new THREE.Vector2(1.24, 0.115),
      new THREE.Vector2(0.84, 0.055),
      new THREE.Vector2(0.0, 0.05),
    ];
    const plateGeo = new THREE.LatheGeometry(plateProfile, 72);
    const plateMat = new THREE.MeshStandardMaterial({
      map: stonewareTex,
      roughness: 0.62,
      metalness: 0.04,
    });
    const plateMesh = new THREE.Mesh(plateGeo, plateMat);
    plateMesh.castShadow = true;
    plateMesh.receiveShadow = true;
    chargerGroup.add(plateMesh);
    dishRoot.add(chargerGroup);
    disposables.push(plateGeo, plateMat);

    // Layer 1: Mirror Cacao Sauce Pool + Hazelnut Feuilletine Base
    const baseLayerGroup = new THREE.Group();
    const glazeGeo = new THREE.CylinderGeometry(0.68, 0.72, 0.014, 48);
    const glazeMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a0d08,
      roughness: 0.08,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const glazeMesh = new THREE.Mesh(glazeGeo, glazeMat);
    glazeMesh.position.y = 0.057;
    glazeMesh.receiveShadow = true;
    baseLayerGroup.add(glazeMesh);

    const feuilletineGeo = new THREE.CylinderGeometry(0.5, 0.52, 0.065, 48);
    const feuilletineMat = new THREE.MeshStandardMaterial({
      color: 0x7a4f25,
      roughness: 0.85,
      metalness: 0.04,
    });
    const feuilletineMesh = new THREE.Mesh(feuilletineGeo, feuilletineMat);
    feuilletineMesh.position.y = 0.095;
    feuilletineMesh.castShadow = true;
    feuilletineMesh.receiveShadow = true;
    baseLayerGroup.add(feuilletineMesh);
    dishRoot.add(baseLayerGroup);
    disposables.push(glazeGeo, glazeMat, feuilletineGeo, feuilletineMat);

    // Layer 2: 75% Ecuadorian Cacao Ganache Monolith + Tempered Chocolate Collar
    const ganacheGroup = new THREE.Group();
    const ganacheProfile = [
      new THREE.Vector2(0.0, 0.125),
      new THREE.Vector2(0.45, 0.125),
      new THREE.Vector2(0.47, 0.145),
      new THREE.Vector2(0.47, 0.54),
      new THREE.Vector2(0.445, 0.58),
      new THREE.Vector2(0.39, 0.595),
      new THREE.Vector2(0.0, 0.595),
    ];
    const ganacheGeo = new THREE.LatheGeometry(ganacheProfile, 64);
    const ganacheMat = new THREE.MeshPhysicalMaterial({
      map: cacaoTex,
      color: 0x3b2218,
      roughness: 0.52,
      metalness: 0.03,
      sheen: 0.35,
      sheenRoughness: 0.65,
      sheenColor: new THREE.Color(0x523123),
    });
    const ganacheMesh = new THREE.Mesh(ganacheGeo, ganacheMat);
    ganacheMesh.castShadow = true;
    ganacheMesh.receiveShadow = true;
    ganacheGroup.add(ganacheMesh);

    // Tempered Glossy Chocolate Ribbon Collar
    const collarGeo = new THREE.CylinderGeometry(0.486, 0.486, 0.14, 48, 1, true, 0.4, Math.PI * 1.45);
    const collarMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e100a,
      roughness: 0.12,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      side: THREE.DoubleSide,
    });
    const collarMesh = new THREE.Mesh(collarGeo, collarMat);
    collarMesh.position.y = 0.24;
    collarMesh.castShadow = true;
    ganacheGroup.add(collarMesh);
    dishRoot.add(ganacheGroup);
    disposables.push(ganacheGeo, ganacheMat, collarGeo, collarMat);

    // Layer 3: Praline Tuile Wave, Roasted Piedmont Hazelnuts & Sea Salt
    const garnishGroup = new THREE.Group();

    const tuileCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.34, 0.62, 0.14),
      new THREE.Vector3(-0.12, 0.72, -0.05),
      new THREE.Vector3(0.14, 0.69, 0.08),
      new THREE.Vector3(0.32, 0.63, -0.12),
    ]);
    const tuileGeo = new THREE.TubeGeometry(tuileCurve, 40, 0.022, 10, false);
    const tuileMat = new THREE.MeshStandardMaterial({
      color: 0xb07535,
      roughness: 0.42,
      metalness: 0.08,
    });
    const tuileMesh = new THREE.Mesh(tuileGeo, tuileMat);
    tuileMesh.castShadow = true;
    garnishGroup.add(tuileMesh);
    disposables.push(tuileGeo, tuileMat);

    // Roasted Hazelnuts (on crown and plated around base)
    const nutGeo = new THREE.SphereGeometry(0.068, 24, 24);
    const nutMat = new THREE.MeshStandardMaterial({
      color: 0x8a582e,
      roughness: 0.48,
      metalness: 0.04,
    });
    const nutSpecs: Array<[number, number, number, number]> = [
      [-0.14, 0.635, 0.12, 1.0],
      [0.16, 0.64, -0.06, 0.92],
      [-0.02, 0.645, -0.17, 0.88],
      [0.68, 0.115, 0.22, 0.9],
      [-0.66, 0.11, -0.25, 0.85],
    ];
    for (const [nx, ny, nz, s] of nutSpecs) {
      const nut = new THREE.Mesh(nutGeo, nutMat);
      nut.position.set(nx, ny, nz);
      nut.scale.set(s, s * 0.84, s);
      nut.castShadow = true;
      garnishGroup.add(nut);
    }
    disposables.push(nutGeo, nutMat);

    // Cornish Sea Salt Crystals
    const saltGeo = new THREE.OctahedronGeometry(0.018, 0);
    const saltMat = new THREE.MeshPhysicalMaterial({
      color: 0xf7f5f0,
      roughness: 0.15,
      metalness: 0.0,
      clearcoat: 0.8,
    });
    const saltOffsets: Array<[number, number, number]> = [
      [0.24, 0.605, 0.18],
      [0.28, 0.605, 0.13],
      [0.21, 0.605, 0.22],
      [-0.25, 0.605, -0.14],
    ];
    for (const [sx, sy, sz] of saltOffsets) {
      const crystal = new THREE.Mesh(saltGeo, saltMat);
      crystal.position.set(sx, sy, sz);
      crystal.rotation.set(sx * 4, sy * 2, sz * 3);
      garnishGroup.add(crystal);
    }
    dishRoot.add(garnishGroup);
    disposables.push(saltGeo, saltMat);

    // Layer 4: 24k Champagne Gold Leaf Accent
    const goldGroup = new THREE.Group();
    const goldShape = new THREE.Shape();
    goldShape.moveTo(0, 0);
    goldShape.bezierCurveTo(0.08, 0.09, 0.18, 0.04, 0.2, 0.14);
    goldShape.bezierCurveTo(0.14, 0.22, 0.04, 0.21, -0.02, 0.14);
    goldShape.closePath();

    const goldGeo = new THREE.ExtrudeGeometry(goldShape, {
      depth: 0.008,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 2,
    });
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6c373,
      metalness: 0.96,
      roughness: 0.14,
      anisotropy: 0.85,
      clearcoat: 0.4,
    });
    const goldMesh1 = new THREE.Mesh(goldGeo, goldMat);
    goldMesh1.position.set(-0.07, 0.66, -0.04);
    goldMesh1.rotation.set(0.35, 0.5, -0.2);
    goldMesh1.castShadow = true;
    goldGroup.add(goldMesh1);

    const goldMesh2 = new THREE.Mesh(goldGeo, goldMat);
    goldMesh2.position.set(0.06, 0.69, 0.03);
    goldMesh2.rotation.set(-0.4, -0.8, 0.35);
    goldMesh2.scale.setScalar(0.7);
    goldGroup.add(goldMesh2);

    dishRoot.add(goldGroup);
    disposables.push(goldGeo, goldMat);

    // Pre-compile shaders once on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // State & Coalesced On-Demand Render Loop
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let currentExplode = 0;
    let resettingCamera = false;
    const clock = new THREE.Clock();
    const targetBg = new THREE.Color();
    const targetKeyColor = new THREE.Color();
    const targetSkyColor = new THREE.Color();
    const targetGroundColor = new THREE.Color();
    const targetRimColor = new THREE.Color();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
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

    let firstFrameNotified = false;

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        renderDirty = false;
        const delta = Math.min(clock.getDelta(), 0.05);
        let needsFollowUp = false;

        // Smoothly damp exploded layers
        const targetExplode = explodeRef.current;
        if (Math.abs(currentExplode - targetExplode) > 0.002) {
          currentExplode = isSoftwareGl || prefersReducedMotion
            ? targetExplode
            : THREE.MathUtils.damp(currentExplode, targetExplode, 7, delta);
          needsFollowUp = Math.abs(currentExplode - targetExplode) > 0.002;
        } else {
          currentExplode = targetExplode;
        }

        baseLayerGroup.position.y = currentExplode * 0.24;
        ganacheGroup.position.y = currentExplode * 0.54;
        garnishGroup.position.y = currentExplode * 0.88;
        goldGroup.position.y = currentExplode * 1.15;

        // Smoothly transition lighting mood
        const preset = MOOD_PRESETS[moodRef.current];
        targetBg.setHex(preset.bgColor);
        targetKeyColor.setHex(preset.keyColor);
        targetSkyColor.setHex(preset.skyColor);
        targetGroundColor.setHex(preset.groundColor);
        targetRimColor.setHex(preset.rimColor);

        const dampFactor = isSoftwareGl || prefersReducedMotion ? 1 : 1 - Math.exp(-6 * delta);
        bgColor.lerp(targetBg, dampFactor);
        scene.background = bgColor;
        if (scene.fog instanceof THREE.FogExp2) {
          scene.fog.color.copy(bgColor);
        }
        keyLight.color.lerp(targetKeyColor, dampFactor);
        keyLight.intensity = THREE.MathUtils.lerp(keyLight.intensity, preset.keyIntensity, dampFactor);
        hemiLight.color.lerp(targetSkyColor, dampFactor);
        hemiLight.groundColor.lerp(targetGroundColor, dampFactor);
        hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, preset.hemiIntensity, dampFactor);
        rimLight.color.lerp(targetRimColor, dampFactor);
        rimLight.intensity = THREE.MathUtils.lerp(rimLight.intensity, preset.rimIntensity, dampFactor);
        renderer.toneMappingExposure = THREE.MathUtils.lerp(
          renderer.toneMappingExposure,
          preset.exposure,
          dampFactor,
        );

        const colorDelta =
          Math.abs(bgColor.r - targetBg.r) +
          Math.abs(bgColor.g - targetBg.g) +
          Math.abs(bgColor.b - targetBg.b);
        if (colorDelta > 0.004 && !isSoftwareGl && !prefersReducedMotion) {
          needsFollowUp = true;
        }

        // Smooth camera reset
        if (resettingCamera) {
          if (isSoftwareGl || prefersReducedMotion) {
            camera.position.copy(defaultCamPos);
            controls.target.copy(defaultTarget);
            resettingCamera = false;
          } else {
            camera.position.lerp(defaultCamPos, 1 - Math.exp(-6 * delta));
            controls.target.lerp(defaultTarget, 1 - Math.exp(-6 * delta));
            if (camera.position.distanceTo(defaultCamPos) < 0.02) {
              camera.position.copy(defaultCamPos);
              controls.target.copy(defaultTarget);
              resettingCamera = false;
            } else {
              needsFollowUp = true;
            }
          }
        }

        const controlsMoving = controls.update();
        if (controlsMoving) {
          needsFollowUp = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!firstFrameNotified) {
            firstFrameNotified = true;
            onSceneReadyRef.current?.();
          }
          if (renderDirty || needsFollowUp) {
            requestRender();
          }
        };
        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    requestRenderRef.current = requestRender;
    resetTriggerRef.current = () => {
      resettingCamera = true;
      setExplode(0);
      setMood('candlelight');
      requestRender();
    };

    const onControlsStart = () => {
      resettingCamera = false;
    };
    const onControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    // Initial render
    requestRender();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#111110] text-[#F6F3EC] py-24 lg:py-32 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9AE7E] mb-3">
              03 · Interactive Atelier
            </p>
            <h2 className="font-editorial text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal text-balance">
              Noiré Cacao &amp; Hazelnut Monolith in 3D
            </h2>
          </div>
          <p className="text-sm text-[#B8B2A6] max-w-md leading-relaxed">
            Drag to orbit around our signature dessert, separate its five architectural layers, and shift the dining room lighting.
          </p>
        </div>

        {/* 100% Unobstructed Central 3D Viewport with Unified Bottom Dock */}
        <div className="relative w-full h-[500px] sm:h-[580px] lg:h-[640px] border border-white/12 overflow-hidden bg-[#111110]">
          {webglUnavailable ? (
            <div className="w-full h-full relative">
              <ResilientImage
                src="/src/assets/images/dish_noir_chocolate_1795782789868.webp"
                alt="Noiré Cacao and Hazelnut Monolith plated on dark slate"
                fallbackTitle="Noiré Cacao & Hazelnut Monolith"
                className="w-full h-full"
              />
              <div className="absolute bottom-5 left-5 right-5 bg-[#111110]/90 border border-white/15 px-5 py-4 text-xs text-[#D6D0C4]">
                Photographic fallback displayed because WebGL rendering is unavailable on this device.
              </div>
            </div>
          ) : (
            <>
              {/* Isolated empty mount container for WebGLRenderer */}
              <div
                ref={canvasMountRef}
                aria-label="Interactive 3D view of the Noiré Cacao and Hazelnut Monolith dessert"
                className="w-full h-full cursor-grab active:cursor-grabbing"
              />

              {/* Subtle Top-Left Composition Spec Label (No occlusion) */}
              <div className="pointer-events-none absolute top-5 left-5 z-10">
                <p className="font-editorial text-xl text-[#F6F3EC]">
                  75% Single-Origin Ganache · 24k Gold Leaf
                </p>
                <p className="text-xs text-[#9C968A] mt-0.5">
                  Drag to rotate · Scroll to zoom
                </p>
              </div>

              {/* Unified Collapsible Bottom Control Dock */}
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-2rem)] max-w-[820px] flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setControlsCollapsed((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#181715]/95 border border-b-0 border-white/15 text-[11px] tracking-[0.14em] uppercase text-[#D6D0C4] hover:text-[#C9AE7E] transition-colors"
                >
                  {controlsCollapsed ? (
                    <>
                      <span>Show Controls</span>
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Hide Controls</span>
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>

                {!controlsCollapsed && (
                  <div className="w-full bg-[#181715]/95 border border-white/15 px-4 py-3.5 sm:px-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                    {/* Lighting Mood Selector */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] tracking-[0.14em] uppercase text-[#9C968A] mr-1">
                        Lighting
                      </span>
                      {(Object.keys(MOOD_PRESETS) as LightingMood[]).map((key) => {
                        const active = mood === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setMood(key)}
                            className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 border ${
                              active
                                ? 'bg-[#C9AE7E] text-[#111110] border-[#C9AE7E] font-medium'
                                : 'bg-transparent text-[#D6D0C4] border-white/15 hover:border-white/35'
                            }`}
                          >
                            {MOOD_PRESETS[key].label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Layer Separation Slider */}
                    <div className="flex items-center gap-3 flex-1 max-w-xs">
                      <label
                        htmlFor="dish-layers-slider"
                        className="text-[11px] tracking-[0.14em] uppercase text-[#9C968A] whitespace-nowrap"
                      >
                        Layers
                      </label>
                      <input
                        id="dish-layers-slider"
                        type="range"
                        min={0}
                        max={1}
                        step={0.01}
                        value={explode}
                        onChange={(e) => setExplode(parseFloat(e.target.value))}
                        className="w-full accent-[#C9AE7E] cursor-pointer"
                      />
                      <span className="tabular-figures text-xs text-[#D6D0C4] w-9 text-right">
                        {Math.round(explode * 100)}%
                      </span>
                    </div>

                    {/* Reset Camera & Layers */}
                    <button
                      type="button"
                      onClick={() => resetTriggerRef.current()}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs text-[#D6D0C4] border border-white/15 hover:text-[#F6F3EC] hover:border-[#C9AE7E] transition-colors whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
