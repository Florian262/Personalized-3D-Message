import * as THREE from 'three';
import anime from 'animejs';

// ========================================================
// 1. HARDWARE PROFILES & CONFIGURATION MATRIX
// ========================================================
const CONFIG = {
  baseParticleCount: 140000,
  mobileParticleCount: 95000,
  cameraCoupleZ: 0.8,
  cameraGalaxyZ: 240.0,
  galaxyCenterZ: -95.0,
  coupleCenterZ: -13.0
};

// Robust capacity-driven mobile assessment layer (bypasses masking browsers)
const isMobileDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
const lowPowerCpu = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
const memoryLimited = navigator.deviceMemory && navigator.deviceMemory < 4;

const PARTICLE_COUNT = (isMobileDevice || lowPowerCpu || memoryLimited) 
  ? CONFIG.mobileParticleCount 
  : CONFIG.baseParticleCount;

// Interaction flag locking global input mechanics during active prologue
let isSplashActive = true;
let isAdviceActive = false;

// Initialize background audio loop
const audio = new Audio('/ambient_piano.mp3');
audio.loop = true;
audio.volume = 0;

// ========================================================
// 2. HIGH PERFORMANCE PROGRAMMATIC ALPHA CIRCLING TEXTURE
// ========================================================
function createCircleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  
  const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.80, 'rgba(255, 255, 255, 1)'); // Holds solid opacity through the core
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');    // Drops off instantly at the perimeter
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 16, 16);
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter; // Clean up interpolation aliases
  return texture;
}

// ========================================================
// 3. GPU SHADER INFRASTRUCTURE (FOG-FREE HIGH RESOLUTION)
// ========================================================
const vertexShader = `
  precision highp float;

  uniform float uSplashDraw;
  uniform float uSplashToCloud;
  uniform float uTransition;
  uniform float uGalaxyExpand;
  uniform float uGlobalScale;
  uniform float uMotionTime;
  uniform float uAmbientTime;
  uniform float uIsMobile;
  uniform vec3 uMousePos;
  uniform float uRotationAngle;
  uniform float uAdviceTransition;
  uniform float uAdviceCloser;
  
  attribute vec3 aPositionCloud;
  attribute vec3 aPositionPeople;
  attribute vec3 aPositionGalaxy;
  attribute vec3 aPositionSplash;
  attribute vec3 aPositionAdviceStart;
  attribute vec3 aPositionAdviceEnd;
  attribute vec3 aExplodeDir;
  attribute float aGlowIntensity;
  attribute float aIsCosmicDust;
  attribute float aIsAdviceShape;
  
  varying vec3 vWorldPos;
  varying float vGlow;
  varying float vIsDust;
  varying float vShineBoost; 
  varying float vFadeScale;

  void main() {
    vIsDust = aIsCosmicDust;
    vShineBoost = 1.0; 

    float density = 1.0;
    if (uSplashToCloud >= 1.0) {
      density = mix(1.0, 0.35, uTransition);
      if (uGalaxyExpand > 0.0) {
        density = mix(0.35, 1.0, uGalaxyExpand);
      }
      if (uAdviceTransition > 0.0) {
        density = mix(density, 1.0, uAdviceTransition);
      }
    }
    float pHash = fract(sin(dot(aExplodeDir.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float fadeScale = smoothstep(0.0, 0.15, density - pHash);

    // Dampen splash text glow to make the particles sharp, distinct, and non-blurry
    float splashBoost = uSplashDraw * (1.0 - uSplashToCloud);
    vGlow = mix(aGlowIntensity, 0.1, splashBoost);
    if (uAdviceTransition > 0.0) {
      vGlow = mix(vGlow, 0.1, uAdviceTransition);
    }

    if (uSplashToCloud > 0.22 && uSplashToCloud < 0.27) {
      gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
      gl_PointSize = 0.0;
      return; 
    }

    vec3 baseSplash = mix(aPositionCloud, aPositionSplash, uSplashDraw);
    vec3 currentPos;
    
    if (uSplashToCloud > 0.0) {
      vec3 targetCenter = vec3(0.0, 0.0, -13.0);
      if (uSplashToCloud <= 0.25) {
        float tComp = uSplashToCloud / 0.25;
        currentPos = mix(aPositionSplash, targetCenter, tComp);
      } else {
        float tExplode = (uSplashToCloud - 0.25) / 0.75;
        float forceCurve = sin(tExplode * 3.14159) * 28.0 * (1.0 - tExplode);
        vec3 explodedTarget = targetCenter + aExplodeDir * forceCurve;
        currentPos = mix(explodedTarget, aPositionCloud, tExplode);

        float pHash = fract(sin(dot(aExplodeDir.xy, vec2(12.9898, 78.233))) * 43758.5453);
        float visibilityThreshold = mix(0.20, 1.0, smoothstep(0.0, 0.4, tExplode));

        if (pHash > visibilityThreshold) {
          gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }

        if (pHash <= 0.20) {
          float coreFade = smoothstep(0.0, 0.5, tExplode);
          vShineBoost = mix(4.0, 1.0, coreFade);
        } else {
          vShineBoost = 1.0;
        }
      }
    } else {
      currentPos = baseSplash;
    }

    if (uSplashToCloud >= 1.0) {
      vec3 mixedPos = mix(aPositionCloud, aPositionPeople, uTransition);
      currentPos = mix(mixedPos, aPositionGalaxy, uGalaxyExpand);
      
      if (uGalaxyExpand < 0.15) {
        currentPos.x += sin(currentPos.y * 2.5 + uMotionTime) * 0.04;
        currentPos.y += cos(currentPos.x * 2.5 + uMotionTime) * 0.04;
      }
      
      if (uAdviceTransition > 0.0) {
        vec3 advicePos = mix(aPositionAdviceStart, aPositionAdviceEnd, uAdviceCloser);
        currentPos = mix(currentPos, advicePos, uAdviceTransition);
      }
      
      if (uRotationAngle != 0.0) {
        float rotFactor = 1.0 - uAdviceTransition;
        if (rotFactor > 0.0) {
          float zCenter = -13.0 - 82.0 * uGalaxyExpand;
          float cosA = cos(uRotationAngle * rotFactor);
          float sinA = sin(uRotationAngle * rotFactor);
          float rx = currentPos.x * cosA - (currentPos.z - zCenter) * sinA;
          float rz = currentPos.x * sinA + (currentPos.z - zCenter) * cosA + zCenter;
          currentPos.x = rx;
          currentPos.z = rz;
        }
      }
      
      // Interactive cursor gravitation wave displacement
      vec3 toMouse = currentPos - uMousePos;
      float distToMouse = length(toMouse);
      if (distToMouse < 4.5) {
        float force = (1.0 - distToMouse / 4.5) * 0.45;
        currentPos += normalize(toMouse) * force;
      }
    }
    
    vWorldPos = currentPos;

    vec4 mvPosition = modelViewMatrix * vec4(currentPos, 1.0);
    float sceneMultiplier = mix(75.0, 260.0, uGalaxyExpand);
    if (uAdviceTransition > 0.0) {
      sceneMultiplier = mix(sceneMultiplier, 75.0, uAdviceTransition);
    }
    
    float compressionGlowBonus = 0.0;
    if (uSplashToCloud > 0.0 && uSplashToCloud < 0.35) {
      compressionGlowBonus = (1.0 - abs(uSplashToCloud - 0.25) / 0.25) * 14.0;
    }

    float splashSizeMultiplier = mix(1.0, 0.70, splashBoost);
    float glowSizeFactor = mix(aGlowIntensity, 0.0, splashBoost);
    if (uAdviceTransition > 0.0) {
      splashSizeMultiplier = mix(splashSizeMultiplier, 0.55, uAdviceTransition);
      glowSizeFactor = mix(glowSizeFactor, 0.0, uAdviceTransition);
    }
    float calculatedSize = (sceneMultiplier / -mvPosition.z) * (0.8 + (glowSizeFactor * 1.2) + compressionGlowBonus) * splashSizeMultiplier;
    
    float sizeReductionFactor = 1.0;
    if (uSplashToCloud > 0.0 && uSplashToCloud < 0.30) {
      sizeReductionFactor = abs(uSplashToCloud - 0.25) / 0.25;
      sizeReductionFactor = max(sizeReductionFactor, 0.15);
    }

    if (uSplashToCloud > 0.25 && uSplashToCloud < 1.0) {
      float tExplode = (uSplashToCloud - 0.25) / 0.75;
      float pHash = fract(sin(dot(aExplodeDir.xy, vec2(12.9898, 78.233))) * 43758.5453);
      
      if (pHash <= 0.20) {
        sizeReductionFactor *= mix(3.5, 1.0, smoothstep(0.0, 0.5, tExplode));
      } else {
        float visibilityThreshold = mix(0.20, 1.0, smoothstep(0.0, 0.4, tExplode));
        sizeReductionFactor *= smoothstep(0.0, 0.2, visibilityThreshold - pHash);
      }
    }

    // Smoothly fade out non-shape background particles during advice transition
    float adviceFade = 1.0;
    if (uAdviceTransition > 0.0) {
      adviceFade = mix(1.0, aIsAdviceShape, uAdviceTransition);
    }
    
    // Smoothly fade out particles that get too close to the camera (near-plane clipping)
    float nearClipFade = smoothstep(0.0, 2.0, -mvPosition.z);
    
    vFadeScale = fadeScale * adviceFade * nearClipFade;

    // Dynamic Mobile Aspect protection sizing clamp
    float maxAllowedSize = (uIsMobile > 0.5) ? 24.0 : ((uSplashToCloud > 0.0 && uSplashToCloud < 1.0) ? 45.0 : 300.0);

    gl_PointSize = clamp(calculatedSize * sizeReductionFactor, 0.0, maxAllowedSize) * uGlobalScale * vFadeScale;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  precision highp float;

  uniform float uColorPhase;
  uniform float uSplashToCloud;
  uniform float uIsMobile; // <-- ADD THIS LINE RIGHT HERE
  uniform sampler2D map;
  
  varying vec3 vWorldPos;
  varying float vGlow;
  varying float vIsDust;
  varying float vFadeScale;

  void main() {
    vec4 texMask = texture2D(map, gl_PointCoord);
    
    vec3 coolViolet     = vec3(0.35, 0.28, 0.75); 
    vec3 warmTerracotta = vec3(0.88, 0.44, 0.32); 
    vec3 sacredGold     = vec3(1.00, 0.85, 0.55); 
    
    float p1 = step(0.1, uColorPhase) * step(uColorPhase, 0.5);
    float p2 = step(0.5, uColorPhase);
    
    vec3 baseColor = mix(coolViolet, warmTerracotta, vGlow * 2.2);
    baseColor = mix(baseColor, mix(coolViolet, warmTerracotta, uColorPhase * 2.0), p1);
    baseColor = mix(baseColor, mix(warmTerracotta, sacredGold, (uColorPhase - 0.5) * 2.0), p2);
    
    baseColor = mix(baseColor, mix(coolViolet, sacredGold, 0.4), vIsDust);
    vec3 radiantColor = mix(baseColor, vec3(1.0, 0.98, 0.95), vGlow * 0.35);
    
    float shineFactor = mix(2.0, 1.5, uColorPhase);
    if (uSplashToCloud > 0.0 && uSplashToCloud < 0.4) {
      shineFactor = 0.8;
    }

    // FIX: Compress the sampled alpha values to slice away fuzzy interpolation boundaries
    float sharpAlphaMask = smoothstep(0.25, 0.75, texMask.a);

    // Softened blending alpha dynamically on mobile screen layers to let individual points breathe
    float mobileAlphaDampener = (uIsMobile > 0.5) ? 0.50 : 1.0;
    
    // Apply the sharpAlphaMask instead of the raw texMask.a
    float finalAlpha = sharpAlphaMask * (0.65 + (vGlow * 0.35)) * mix(1.0, 0.35, vIsDust) * mobileAlphaDampener * vFadeScale;
    
    gl_FragColor = vec4(radiantColor, finalAlpha);
  }
`;

// ========================================================
// 4. SCENE GRAPHS & MATHEMATICAL COMPILATION LOOPS
// ========================================================
const container = document.getElementById('experience-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1200);

const renderer = new THREE.WebGLRenderer({ antialias: !isMobileDevice, alpha: true, powerPreference: "high-performance" });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobileDevice ? 1.5 : 2));
container.appendChild(renderer.domElement);

const geometry = new THREE.BufferGeometry();
const posCloud = new Float32Array(PARTICLE_COUNT * 3);
const posPeople = new Float32Array(PARTICLE_COUNT * 3);
const posGalaxy = new Float32Array(PARTICLE_COUNT * 3);
const posSplash = new Float32Array(PARTICLE_COUNT * 3);
const explodeDirs = new Float32Array(PARTICLE_COUNT * 3);
const glowIntensity = new Float32Array(PARTICLE_COUNT);
const isCosmicDust = new Float32Array(PARTICLE_COUNT);

// Initialize structural noise fields ahead of interaction boundaries
for (let i = 0; i < PARTICLE_COUNT; i++) {
  const i3 = i * 3;
  const isLeftStream = i < (PARTICLE_COUNT * 0.5);
  
  let baseScaleX = (Math.random() - 0.5) * 55.0; 
  posCloud[i3] = baseScaleX + (isLeftStream ? -10.0 : 10.0);
  
  let mainWave = Math.sin(posCloud[i3] * 0.07) * 4.0;
  let chaoticNoiseY = (Math.random() - 0.5) * 6.5 * Math.pow(Math.random(), 1.5);
  posCloud[i3 + 1] = mainWave + chaoticNoiseY;
  posCloud[i3 + 2] = -18.0 + (Math.random() - 0.5) * 12.0;
  
  if (Math.random() > 0.985) {
    glowIntensity[i] = 1.0; 
  } else if (Math.random() < 0.15) {
    glowIntensity[i] = 0.4;
  } else {
    glowIntensity[i] = isLeftStream ? 0.02 : 0.22;
  }

  const burstVector = new THREE.Vector3(
    Math.random() - 0.5,
    Math.random() - 0.5,
    (Math.random() - 0.5) * 0.4
  ).normalize();
  explodeDirs[i3] = burstVector.x;
  explodeDirs[i3 + 1] = burstVector.y;
  explodeDirs[i3 + 2] = burstVector.z;

  const galAngle = Math.random() * Math.PI * 2;
  const galRad = 5.0 + Math.random() * 380.0;
  const galTwist = 0.040;
  posGalaxy[i3]     = Math.cos(galAngle + galRad * galTwist) * galRad;
  posGalaxy[i3 + 1] = (Math.random() - 0.5) * (40.0 - galRad * 0.08); 
  posGalaxy[i3 + 2] = Math.sin(galAngle + galRad * galTwist) * galRad - 95.0;
}

geometry.setAttribute('position', new THREE.BufferAttribute(posCloud, 3));
geometry.setAttribute('aPositionCloud', new THREE.BufferAttribute(posCloud, 3));
geometry.setAttribute('aPositionPeople', new THREE.BufferAttribute(posPeople, 3));
geometry.setAttribute('aPositionGalaxy', new THREE.BufferAttribute(posGalaxy, 3));
geometry.setAttribute('aExplodeDir', new THREE.BufferAttribute(explodeDirs, 3));
geometry.setAttribute('aGlowIntensity', new THREE.BufferAttribute(glowIntensity, 1));
geometry.setAttribute('aIsCosmicDust', new THREE.BufferAttribute(isCosmicDust, 1));
geometry.setAttribute('aPositionSplash', new THREE.BufferAttribute(posSplash, 3));

// ========================================================
// 5. CRISP TEXT RASTERIZER ENGINE (FOG & HAZINESS REMOVAL)
// ========================================================
function generateFontCoordinates(titleText, dateText, totalPoints) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = 800;
  canvas.height = 350;
  
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  ctx.font = '600 56px Tropea, serif';
  ctx.fillText(titleText, canvas.width / 2, canvas.height / 2 - 20);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.strokeText(titleText, canvas.width / 2, canvas.height / 2 - 20);
  
  ctx.font = '600 36px Tropea, serif'; 
  ctx.fillText(dateText, canvas.width / 2, canvas.height / 2 + 45);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.0;
  ctx.strokeText(dateText, canvas.width / 2, canvas.height / 2 + 45);
  
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const validPixels = [];
  
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      const pixelIndex = (y * canvas.width + x) * 4;
      if (imgData.data[pixelIndex] > 130) {
        const spaceScale = isMobileDevice ? 0.028 : 0.034;
        const cx = (x - canvas.width / 2) * spaceScale;
        const cy = -(y - canvas.height / 2) * spaceScale;
        validPixels.push({ x: cx, y: cy });
      }
    }
  }
  
  const mappedArray = new Float32Array(totalPoints * 3);
  for (let i = 0; i < totalPoints; i++) {
    const i3 = i * 3;
    if (validPixels.length > 0) {
      isCosmicDust[i] = 0.0;
      const targetPixel = validPixels[i % validPixels.length];
      mappedArray[i3] = targetPixel.x;
      mappedArray[i3 + 1] = targetPixel.y;
      mappedArray[i3 + 2] = -13.0; 
    } else {
      mappedArray[i3] = 0.0;
      mappedArray[i3 + 1] = 0.0;
      mappedArray[i3 + 2] = -13.0;
    }
  }
  return mappedArray;
}

// Helper to sample coordinates from an offscreen 2D canvas for a text string
function sampleTextCoordinates(text, fontSize, fontFamily) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = 500;
  canvas.height = 160;
  
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  ctx.font = `600 ${fontSize}px ${fontFamily}`;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.2;
  ctx.strokeText(text, canvas.width / 2, canvas.height / 2);
  
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = [];
  
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      const idx = (y * canvas.width + x) * 4;
      if (imgData.data[idx] > 110) {
        pixels.push({
          x: x - canvas.width / 2,
          y: -(y - canvas.height / 2)
        });
      }
    }
  }
  return pixels;
}

// Generate coordinate arrays for State A (Start) and State B (End) for Këshilla e Artë
function generateAdviceCoordinates(totalPoints) {
  const coordsStart = new Float32Array(totalPoints * 3);
  const coordsEnd = new Float32Array(totalPoints * 3);
  const isAdviceShape = new Float32Array(totalPoints);
  
  // Sample text shapes
  const allahFont = "'Amiri', 'Traditional Arabic', 'Sakkal Majalla', 'Microsoft Uighur', 'Arial', serif";
  const albanianFont = "Tropea, serif";
  
  const pixelsAllah = sampleTextCoordinates("الله", 110, allahFont);
  const pixelsUne = sampleTextCoordinates("Unë", 80, albanianFont);
  const pixelsTi = sampleTextCoordinates("Ti", 80, albanianFont);
  const pixelsMosHarro = sampleTextCoordinates("Mos Harro", 75, albanianFont);
  
  // Define layout locations in 3D Space (scaled down)
  const V_top = new THREE.Vector3(0.0, 2.7, -13.0);
  const V_left = new THREE.Vector3(-3.5, -3.0, -13.0);
  const V_right = new THREE.Vector3(3.5, -3.0, -13.0);
  
  const posAllahCenter = new THREE.Vector3(0.0, 4.3, -13.0);
  const posUneCenterA = new THREE.Vector3(-4.0, -4.1, -13.0);
  const posTiCenterA = new THREE.Vector3(4.0, -4.1, -13.0);
  const posMosHarroCenter = new THREE.Vector3(0.0, -5.3, -13.0);
  
  // Calculate State B centers for Une and Ti (moved 60% of the way along the edges towards Allah)
  const vecLeftToTop = new THREE.Vector3().subVectors(V_top, V_left);
  const vecRightToTop = new THREE.Vector3().subVectors(V_top, V_right);
  
  const posUneCenterB = new THREE.Vector3().copy(posUneCenterA).addScaledVector(vecLeftToTop, 0.60);
  const posTiCenterB = new THREE.Vector3().copy(posTiCenterA).addScaledVector(vecRightToTop, 0.60);
  
  // Define particle segments:
  // 40% of particles allocated for shapes, 60% for background ring
  const shapePoints = Math.floor(totalPoints * 0.40);
  
  // Segment shapes:
  // 1. Allah: 28% of shape points
  // 2. Mos Harro: 22% of shape points
  // 3. Une: 13% of shape points
  // 4. Ti: 13% of shape points
  // 5. Triangle outline: 24% of shape points
  const pointsAllah = Math.floor(shapePoints * 0.28);
  const pointsMosHarro = Math.floor(shapePoints * 0.22);
  const pointsUne = Math.floor(shapePoints * 0.13);
  const pointsTi = Math.floor(shapePoints * 0.13);
  const pointsOutline = shapePoints - (pointsAllah + pointsMosHarro + pointsUne + pointsTi);
  
  const scaleAllah = 0.015;
  const scaleUne = 0.0125;
  const scaleTi = 0.0125;
  const scaleMosHarro = 0.0135;
  
  for (let i = 0; i < totalPoints; i++) {
    const i3 = i * 3;
    
    if (i < shapePoints) {
      isAdviceShape[i] = 1.0;
      
      // Form the advice shapes!
      if (i < pointsAllah) {
        // 1. Allah
        const p = pixelsAllah[i % pixelsAllah.length] || { x: 0, y: 0 };
        const x = posAllahCenter.x + p.x * scaleAllah;
        const y = posAllahCenter.y + p.y * scaleAllah;
        const z = posAllahCenter.z;
        coordsStart[i3] = coordsEnd[i3] = x;
        coordsStart[i3 + 1] = coordsEnd[i3 + 1] = y;
        coordsStart[i3 + 2] = coordsEnd[i3 + 2] = z;
      } 
      else if (i < pointsAllah + pointsMosHarro) {
        // 2. Mos Harro
        const idx = i - pointsAllah;
        const p = pixelsMosHarro[idx % pixelsMosHarro.length] || { x: 0, y: 0 };
        const x = posMosHarroCenter.x + p.x * scaleMosHarro;
        const y = posMosHarroCenter.y + p.y * scaleMosHarro;
        const z = posMosHarroCenter.z;
        coordsStart[i3] = coordsEnd[i3] = x;
        coordsStart[i3 + 1] = coordsEnd[i3 + 1] = y;
        coordsStart[i3 + 2] = coordsEnd[i3 + 2] = z;
      } 
      else if (i < pointsAllah + pointsMosHarro + pointsUne) {
        // 3. Une (State A = bottom-left, State B = shifted closer to top)
        const idx = i - (pointsAllah + pointsMosHarro);
        const p = pixelsUne[idx % pixelsUne.length] || { x: 0, y: 0 };
        
        // State A
        coordsStart[i3] = posUneCenterA.x + p.x * scaleUne;
        coordsStart[i3 + 1] = posUneCenterA.y + p.y * scaleUne;
        coordsStart[i3 + 2] = posUneCenterA.z;
        
        // State B (pure translation mapping)
        coordsEnd[i3] = posUneCenterB.x + p.x * scaleUne;
        coordsEnd[i3 + 1] = posUneCenterB.y + p.y * scaleUne;
        coordsEnd[i3 + 2] = posUneCenterB.z;
      } 
      else if (i < pointsAllah + pointsMosHarro + pointsUne + pointsTi) {
        // 4. Ti (State A = bottom-right, State B = shifted closer to top)
        const idx = i - (pointsAllah + pointsMosHarro + pointsUne);
        const p = pixelsTi[idx % pixelsTi.length] || { x: 0, y: 0 };
        
        // State A
        coordsStart[i3] = posTiCenterA.x + p.x * scaleTi;
        coordsStart[i3 + 1] = posTiCenterA.y + p.y * scaleTi;
        coordsStart[i3 + 2] = posTiCenterA.z;
        
        // State B (pure translation mapping)
        coordsEnd[i3] = posTiCenterB.x + p.x * scaleTi;
        coordsEnd[i3 + 1] = posTiCenterB.y + p.y * scaleTi;
        coordsEnd[i3 + 2] = posTiCenterB.z;
      } 
      else {
        // 5. Triangle Outline
        const idx = i - (pointsAllah + pointsMosHarro + pointsUne + pointsTi);
        const segment = idx % 3;
        const segmentProgress = Math.random();
        let pt = new THREE.Vector3();
        
        if (segment === 0) {
          // Left Edge
          pt.lerpVectors(V_left, V_top, segmentProgress);
        } else if (segment === 1) {
          // Right Edge
          pt.lerpVectors(V_right, V_top, segmentProgress);
        } else {
          // Bottom Edge
          pt.lerpVectors(V_left, V_right, segmentProgress);
        }
        
        // Add tiny variance to make the lines look like natural cosmic gas
        const variance = (Math.random() - 0.5) * 0.05;
        coordsStart[i3] = coordsEnd[i3] = pt.x + variance;
        coordsStart[i3 + 1] = coordsEnd[i3 + 1] = pt.y + variance;
        coordsStart[i3 + 2] = coordsEnd[i3 + 2] = pt.z + (Math.random() - 0.5) * 0.05;
      }
    } 
    else {
      isAdviceShape[i] = 0.0;
      
      // Keep background particles in their deep galaxy positions (at Z = -95.0)
      // This leaves them as a quiet, beautiful, distant starfield that doesn't get bloated.
      coordsStart[i3]     = coordsEnd[i3]     = posGalaxy[i3];
      coordsStart[i3 + 1] = coordsEnd[i3 + 1] = posGalaxy[i3 + 1];
      coordsStart[i3 + 2] = coordsEnd[i3 + 2] = posGalaxy[i3 + 2];
    }
  }
  
  return { coordsStart, coordsEnd, isAdviceShape };
}

// ========================================================
// 6. PIPELINES & INTERPOLATOR UNIFORM CONFIGURATIONS
// ========================================================
const shaderUniforms = {
  uTransition: { value: 0.0 },
  uGalaxyExpand: { value: 0.0 },
  uColorPhase: { value: 0.0 },
  uMotionTime: { value: 0.0 },
  uAmbientTime: { value: 0.0 },
  uSplashDraw: { value: 0.0 },
  uSplashToCloud: { value: 0.0 },
  uGlobalScale: { value: 1.0 },
  uIsMobile: { value: isMobileDevice ? 1.0 : 0.0 },
  uMousePos: { value: new THREE.Vector3(9999.0, 9999.0, 9999.0) },
  uRotationAngle: { value: 0.0 },
  uAdviceTransition: { value: 0.0 },
  uAdviceCloser: { value: 0.0 },
  map: { value: createCircleTexture() }
};

const sparkMaterial = new THREE.ShaderMaterial({
  vertexShader: vertexShader,
  fragmentShader: fragmentShader,
  uniforms: shaderUniforms,
  transparent: true,        
  depthWrite: false,         
  blending: THREE.AdditiveBlending 
});

const sparkSystem = new THREE.Points(geometry, sparkMaterial);
scene.add(sparkSystem);

camera.position.z = 5;

const masterTimeline = anime.timeline({ autoplay: false, duration: 1000, easing: 'linear' });

masterTimeline
  .add({ targets: shaderUniforms.uTransition, value: 1.0, duration: 350, easing: 'easeOutCubic' }, 0)
  .add({ targets: shaderUniforms.uColorPhase, value: 0.5, duration: 350, easing: 'easeInOutQuad' }, 0)
  .add({
    targets: camera.position,
    x: 0.0,
    y: 0.0,
    z: CONFIG.cameraCoupleZ,
    duration: 250,
    easing: 'easeOutQuad'
  }, 100)
  .add({ targets: shaderUniforms.uGalaxyExpand, value: 1.0, duration: 320, easing: 'easeInExpo' }, 680)
  .add({ targets: shaderUniforms.uColorPhase, value: 1.0, duration: 320, easing: 'easeOutQuad' }, 680)
  .add({
    targets: camera.position,
    x: 0.0,
    y: 0.0,
    z: CONFIG.cameraGalaxyZ,
    duration: 320,
    easing: 'easeOutExpo'
  }, 680);

// ========================================================
// 7. INTERACTION HANDLERS & NAVIGATION SCROLL LOCKS
// ========================================================
let targetProgress = 0, currentProgress = 0, touchStartY = 0;

// FACT: Removing the 'isEnvelopeOpened' restriction lets scrolling outside work perfectly anytime
window.addEventListener('wheel', (e) => {
  if (isSplashActive || isAdviceActive) return; 
  targetProgress = Math.max(0, Math.min(targetProgress + e.deltaY * 0.00028, 1));
}, { passive: true });

window.addEventListener('touchstart', (e) => {
  if (isSplashActive || isAdviceActive) return;
  if (e.touches && e.touches.length > 0) touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  if (isSplashActive || isAdviceActive) return;
  if (!e.touches || !e.touches.length) return;
  const currentY = e.touches[0].clientY;
  
  const sensoryScale = isMobileDevice ? (0.65 / window.innerHeight) : 0.0006;
  targetProgress = Math.max(0, Math.min(targetProgress + (touchStartY - currentY) * sensoryScale, 1));
  touchStartY = currentY;
}, { passive: true });

function prepareTextAnimations() {
  if (isMobileDevice) return; 
  const textElements = document.querySelectorAll('.letter-sheet .story-text');
  textElements.forEach((textElement) => {
    if (!textElement) return;
    const words = textElement.innerText.split(' ');
    textElement.innerHTML = words.map(w => `<span class='word'>${w}</span>`).join(' ');
  });
}
prepareTextAnimations();

// Animates text panels on demand when their specific phase activates
function triggerUnifiedTextEntrance(activeScene) {
  if (!activeScene) return;
  
  if (isMobileDevice) {
    const textBlocks = activeScene.querySelectorAll('.story-text, .climax-title, .quran-divider, .quran-verse');
    anime.remove(Array.from(textBlocks));
    anime({
      targets: Array.from(textBlocks),
      opacity: [0, 1],
      translateY: [15, 0],
      duration: 600,
      delay: anime.stagger(50),
      easing: 'cubicBezier(0.25, 1, 0.5, 1)'
    });
    return;
  }

  const words = activeScene.querySelectorAll('.word');
  if (!words.length) return;
  anime.remove(Array.from(words));
  anime.set(Array.from(words), { translateY: 15, opacity: 0 });
  anime({
    targets: Array.from(words),
    opacity: [0, 1],
    translateY: [15, 0],
    duration: 600,
    delay: anime.stagger(10),
    easing: 'cubicBezier(0.25, 1, 0.5, 1)'
  });
}

function updateInterfaceStates(progress) {
  let activeIndex = progress >= 0.32 && progress < 0.66 ? 1 : (progress >= 0.66 ? 2 : 0);
  
  const dots = document.querySelectorAll('.nav-dot');
  dots.forEach((dot, idx) => { if(dot) dot.classList.toggle('active', idx === activeIndex); });

  // FACT: Switches the active letter scene instantly based on Three.js progress stages
  const scenes = document.querySelectorAll('.letter-scene');
  scenes.forEach((scene, idx) => {
    if (scene) {
      const wasActive = scene.classList.contains('active');
      const shouldBeActive = idx === activeIndex;
      
      if (shouldBeActive && !wasActive) {
        scene.classList.add('active');
        if (isEnvelopeOpened) {
          triggerUnifiedTextEntrance(scene); // Staggers words for the incoming card scene
        }
      } else if (!shouldBeActive && wasActive) {
        scene.classList.remove('active');
      }
    }
  });
}

// ========================================================
// 8. ENVELOPE CONTROLLER RUNTIME HOOKS
// ========================================================
let isEnvelopeOpened = false;
let envelopeAnimationRunning = false;

function initializeEnvelopeEngine() {
  const envelope = document.getElementById('interactive-envelope');
  const prompt = document.getElementById('scroll-prompt');
  const flap = document.getElementById('envelope-flap');
  const card = document.getElementById('letter-card');
  const letterViewport = card?.querySelector('.letter-content-viewport');
  
  const envelopeBack = envelope?.querySelector('.envelope-back');
  const envelopeFront = envelope?.querySelector('.envelope-front');

  if (!envelope || !flap || !card || !envelopeBack || !envelopeFront || !letterViewport) return;

  // Prevent scrolling gestures on the letter from bubbling up to the window and scrolling the 3D background
  const stopScrollPropagation = (e) => {
    e.stopPropagation();
  };
  letterViewport.addEventListener('wheel', stopScrollPropagation, { passive: true });
  letterViewport.addEventListener('touchstart', stopScrollPropagation, { passive: true });
  letterViewport.addEventListener('touchmove', stopScrollPropagation, { passive: true });

  // Track 1: Click to Open (Only works when envelope is completely closed)
  envelope.addEventListener('click', (e) => {
    if (envelopeAnimationRunning || isSplashActive) return;
    
    if (!isEnvelopeOpened) {
      e.stopPropagation(); 
      envelopeAnimationRunning = true;
      isEnvelopeOpened = true;
      envelope.setAttribute('aria-expanded', 'true');

      if (prompt) {
        anime({
          targets: prompt,
          opacity: 0,
          translateY: -15,
          duration: 300,
          easing: 'easeOutQuad',
          complete: () => { prompt.style.display = 'none'; } // Drops prompt instantly
        });
      }

      envelope.classList.add('is-open');

      const openTimeline = anime.timeline({ easing: 'easeOutCubic' });
      openTimeline
        .add({
          targets: flap,
          rotateX: [0, 180],
          duration: 350,
          changeBegin: () => { flap.style.zIndex = '1'; }
        })
        .add({
          targets: card,
          translateY: ['0px', '-105%'], 
          opacity: [0, 1],
          duration: 500,
          easing: 'easeOutCubic',
          changeBegin: () => { card.style.zIndex = '2'; }
        }, '-=50')
        .add({
          targets: card,
          translateY: '0px',
          duration: 500,
          easing: 'easeOutBack',
          changeBegin: () => { card.style.zIndex = '10'; }
        })
        .add({
          targets: [envelopeBack, envelopeFront, flap],
          opacity: [1, 0],
          duration: 400,
          easing: 'linear',
          complete: () => {
            envelopeAnimationRunning = false;
            const currentActiveScene = document.querySelector('.letter-scene.active');
            if (currentActiveScene) triggerUnifiedTextEntrance(currentActiveScene);
          }
        }, '-=150');
    }
  });

  // Track 2: Global Document Click (Closes envelope ONLY when clicking outside)
  document.addEventListener('click', (e) => {
    if (!isEnvelopeOpened || envelopeAnimationRunning || isSplashActive) return;

    if (!envelope.contains(e.target)) {
      envelopeAnimationRunning = true;

      const closeTimeline = anime.timeline({ easing: 'easeInCubic' });
      closeTimeline
        .add({
          targets: [envelopeBack, envelopeFront, flap],
          opacity: [0, 1],
          duration: 400,
          easing: 'linear',
          changeBegin: () => {
            const clearTargets = card.querySelectorAll('.story-text, .climax-title, .quran-verse, .word');
            anime.set(Array.from(clearTargets), { opacity: 0 });
          }
        })
        .add({
          targets: card,
          translateY: '-105%',
          duration: 450,
          easing: 'easeInCubic',
          changeComplete: () => { card.style.zIndex = '2'; }
        })
        .add({
          targets: card,
          translateY: '0px',
          opacity: [1, 0],
          duration: 450,
          easing: 'easeInCubic'
        }, '-=50')
        .add({
          targets: flap,
          rotateX: [180, 0],
          duration: 350,
          changeComplete: () => { flap.style.zIndex = ''; }
        }, '-=150');

      closeTimeline.finished.then(() => {
        envelope.classList.remove('is-open');
        isEnvelopeOpened = false;
        envelope.setAttribute('aria-expanded', 'false');
        envelopeAnimationRunning = false;
        
        // Progress tracking remains preserved here so the background stays put!
        
        if (currentProgress >= 0.66) {
          const adviceBtn = document.getElementById('advice-trigger');
          if (adviceBtn && adviceBtn.style.display === 'none') {
            if (prompt) {
              anime({
                targets: prompt,
                opacity: 0,
                translateY: -15,
                duration: 300,
                easing: 'easeOutQuad',
                complete: () => { prompt.style.display = 'none'; }
              });
            }
            
            adviceBtn.style.display = 'flex';
            anime({
              targets: adviceBtn,
              opacity: [0, 1],
              scale: [0.4, 1],
              duration: 700,
              easing: 'easeOutBack'
            });
          }
        } else {
          if (prompt) {
            prompt.style.display = 'flex';
            anime({
              targets: prompt,
              opacity: 1,
              translateY: 0,
              duration: 300,
              easing: 'easeOutQuad'
            });
          }
        }
      });
    }
  });
}

// ========================================================
// 9. TICK RENDERING LOOP & LIFECYCLE MANAGEMENT
// ========================================================
const mouse = new THREE.Vector2(0, 0);
const targetMouse3D = new THREE.Vector3(9999, 9999, 9999);
const currentMouse3D = new THREE.Vector3(9999, 9999, 9999);
let mouseActive = false;

window.addEventListener('mousemove', (e) => {
  mouseActive = true;
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

window.addEventListener('touchmove', (e) => {
  if (e.touches && e.touches.length > 0) {
    mouseActive = true;
    mouse.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
  }
}, { passive: true });

const clock = new THREE.Clock();
let isPageHidden = false; // <-- This ensures it is defined cleanly once
let lastRenderTime = 0;


function loop(timestamp) {
  if (isPageHidden) return;
  requestAnimationFrame(loop);

  // Implement deterministic frame-throttling logic over high refresh rate screens
  if (isMobileDevice) {
  const delta = (timestamp - lastRenderTime) / 1000;
  // Target 60 FPS (1/60 ~ 0.0166) instead of 30 FPS
  if (delta < 0.0166) return;
  lastRenderTime = timestamp - (delta % 0.0166);
  }
  
  const elapsedTime = clock.getElapsedTime();
  currentProgress += (targetProgress - currentProgress) * 0.055;
  
  if (!isSplashActive && !isAdviceActive) {
    masterTimeline.seek(currentProgress * 1000);
    updateInterfaceStates(currentProgress);
  }
  
  shaderUniforms.uMotionTime.value = elapsedTime * 1.5;
  shaderUniforms.uAmbientTime.value = elapsedTime;
  
  if (mouseActive) {
    // Project mouse to 3D space at the current camera/particle Z-plane depth
    const tempV = new THREE.Vector3(mouse.x, mouse.y, 0.5);
    tempV.unproject(camera);
    const dir = tempV.sub(camera.position).normalize();
    
    // Interpolate active Z plane depth between couple scene (-13) and galaxy scene (-95)
    const activeZ = THREE.MathUtils.lerp(-13.0, -95.0, shaderUniforms.uGalaxyExpand.value);
    const dist = (activeZ - camera.position.z) / dir.z;
    targetMouse3D.copy(camera.position).add(dir.multiplyScalar(dist));
    
    // Smoothly ease the mouse position (fluid wave motion)
    currentMouse3D.lerp(targetMouse3D, 0.05);
    shaderUniforms.uMousePos.value.copy(currentMouse3D);
  }
  
  if (!isSplashActive) {
    // Calculate rotation angle (scroll-based couple rotation + time-based galaxy spin)
    let rotationAngle = 0;
    if (currentProgress > 0.35 && currentProgress <= 0.68) {
      let t = (currentProgress - 0.35) / 0.33;
      rotationAngle = t * Math.PI * 2; // Full 360 degree spin
    } else if (currentProgress > 0.68) {
      let blend = Math.min(1, (currentProgress - 0.68) / 0.25);
      rotationAngle = Math.PI * 2 + elapsedTime * 0.03 * blend;
    }
    // Wrap rotation angle in 2*PI for numerical stability and high precision in shader
    shaderUniforms.uRotationAngle.value = rotationAngle % (Math.PI * 2);
    
    // Interpolate focus depth between couple (-13) and galaxy (-95) to prevent camera jumps
    let blend = 0;
    if (currentProgress > 0.68) {
      blend = Math.min(1, (currentProgress - 0.68) / 0.25);
    }
    let targetZ = THREE.MathUtils.lerp(CONFIG.coupleCenterZ, CONFIG.galaxyCenterZ, blend);
    if (shaderUniforms.uAdviceTransition.value > 0.0) {
      targetZ = THREE.MathUtils.lerp(targetZ, CONFIG.coupleCenterZ, shaderUniforms.uAdviceTransition.value);
    }
    
    sparkSystem.rotation.y = 0; // Handled dynamically in vertex shader around system center
    camera.lookAt(0, 0, targetZ);
  } else {
    shaderUniforms.uRotationAngle.value = 0;
    sparkSystem.rotation.y = 0; 
    camera.lookAt(0, 0, CONFIG.coupleCenterZ);
  }
  
  renderer.render(scene, camera);
}

document.addEventListener('visibilitychange', () => {
  isPageHidden = document.hidden;
  if (!isPageHidden) { clock.getDelta(); }
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Master Orchestration Lifecycle Hook
document.addEventListener('DOMContentLoaded', () => {
  initializeEnvelopeEngine();

  document.fonts.ready.then(() => {
    const freshSplashCoords = generateFontCoordinates("Për Onën Time", "13.06.2026", PARTICLE_COUNT);
    geometry.setAttribute('aPositionSplash', new THREE.BufferAttribute(freshSplashCoords, 3));
    geometry.setAttribute('aIsCosmicDust', new THREE.BufferAttribute(isCosmicDust, 1));
    geometry.attributes.aPositionSplash.needsUpdate = true;
    geometry.attributes.aIsCosmicDust.needsUpdate = true;

    // Generate Këshilla e Artë coordinates and set geometry attributes
    const { coordsStart, coordsEnd, isAdviceShape } = generateAdviceCoordinates(PARTICLE_COUNT);
    geometry.setAttribute('aPositionAdviceStart', new THREE.BufferAttribute(coordsStart, 3));
    geometry.setAttribute('aPositionAdviceEnd', new THREE.BufferAttribute(coordsEnd, 3));
    geometry.setAttribute('aIsAdviceShape', new THREE.BufferAttribute(isAdviceShape, 1));
    geometry.attributes.aPositionAdviceStart.needsUpdate = true;
    geometry.attributes.aPositionAdviceEnd.needsUpdate = true;
    geometry.attributes.aIsAdviceShape.needsUpdate = true;

      anime.timeline()
        .add({
          targets: shaderUniforms.uSplashDraw,
          value: 1.0,
          duration: 2800,
          easing: 'easeOutCubic'
        })
        .add({
          targets: '#splash-trigger',
          opacity: [0, 1],
          scale: [0.4, 1],
          duration: 700,
          easing: 'easeOutBack',
          begin: () => {
            const btn = document.getElementById('splash-trigger');
            if (btn) btn.style.display = 'flex'; /* 🌟 Changed from 'block' to 'flex' */
          }
        }, '-=800');
  });

  const triggerBtn = document.getElementById('splash-trigger');
  if (triggerBtn) {
    triggerBtn.addEventListener('click', () => {
      if (!isSplashActive) return;
      triggerBtn.style.pointerEvents = 'none';

      // Request Fullscreen if supported
      const docEl = document.documentElement;
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {});
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen().catch(() => {});
      }

      anime({
        targets: triggerBtn,
        opacity: 0,
        scale: 0.3,
        duration: 350,
        easing: 'easeInBack',
        complete: () => { triggerBtn.style.display = 'none'; }
      });

      // Play and fade in ambient audio loop
      audio.play().then(() => {
        anime({
          targets: audio,
          volume: 0.45,
          duration: 3500,
          easing: 'linear'
        });
      }).catch(err => console.warn('Audio auto-play blocked:', err));

      // Defer heavy asset acquisition pipelines completely behind initial explicit interaction triggers
      fetch('/couple_vertices.bin')
        .then(response => response.arrayBuffer())
        .then(buffer => {
          const modelVertices = new Float32Array(buffer);
          const totalMeshPoints = modelVertices.length / 3;

          // Dedicate 75% of your available particle pool directly to forming the characters
          const bodyParticlesTarget = Math.floor(PARTICLE_COUNT * 0.75); 

          for (let i = 0; i < PARTICLE_COUNT; i++) {
            const i3 = i * 3;
            
            if (i < bodyParticlesTarget) {
              // FIX: Calculate a uniform stride to sample from the ENTIRE model array evenly
              // This guarantees both figures receive equal particle density on any screen size!
              const samplePercentage = i / bodyParticlesTarget;
              const sampleIndex = Math.floor(samplePercentage * totalMeshPoints) * 3;
              
              posPeople[i3]     = modelVertices[sampleIndex] * 4.2;        
              posPeople[i3 + 1] = modelVertices[sampleIndex + 1] * 4.2 - 3.2;  
              posPeople[i3 + 2] = modelVertices[sampleIndex + 2] * 4.2 - 13.0; 
              
              // Maintain our sharp mobile glowing core profiles
              if (posPeople[i3 + 1] > -1.2 && posPeople[i3 + 1] < 1.2) {
                glowIntensity[i] = isMobileDevice ? 0.38 : 0.95;
              } else {
                glowIntensity[i] = 0.15;
              }
            } else {
              // The remaining 25% of particles form the beautiful atmospheric cosmic background ring
              const ringAngle = Math.random() * Math.PI * 2;
              const ringRad = 4.0 + Math.pow(Math.random(), 1.5) * 5.0; 
              
              posPeople[i3]     = Math.cos(ringAngle) * ringRad;
              posPeople[i3 + 1] = (Math.random() - 0.5) * 0.7 + (Math.sin(ringAngle) * 1.5) - 0.5; 
              posPeople[i3 + 2] = Math.sin(ringAngle) * ringRad - 13.0;
              glowIntensity[i]  = Math.random() > 0.94 ? 0.85 : 0.25;
            }
          }

          // Push updates directly back onto the GPU layers
          geometry.attributes.aPositionPeople.needsUpdate = true;
          geometry.attributes.aGlowIntensity.needsUpdate = true;
        })
        .catch((error) => {
          console.warn("Binary fallback triggered:", error);
          for (let i = 0; i < PARTICLE_COUNT * 3; i++) { posPeople[i] = posCloud[i]; }
          geometry.attributes.aPositionPeople.needsUpdate = true;
        });
      anime.timeline()
        .add({
          targets: shaderUniforms.uSplashToCloud,
          value: 0.25, 
          duration: 1500,
          easing: 'easeInQuad'
        })
        .add({
          targets: shaderUniforms.uSplashToCloud,
          value: 1.0, 
          duration: 7500,
          easing: 'easeOutCubic',
          complete: () => {
            isSplashActive = false;
            
            const mainUINodes = document.querySelectorAll('.init-hidden');
            mainUINodes.forEach(node => {
              node.style.pointerEvents = 'auto';
              node.style.opacity = '1';
            });

            try {
              anime.timeline({ autoplay: true })
                .add({ targets: '#heroTitle', strokeDashoffset: [1600, 0], easing: 'easeOutCubic', duration: 1400 })
                .add({ targets: '#heroTitle', fillOpacity: [0, 1], easing: 'linear', duration: 450, offset: '+=120' });
            } catch (err) { console.warn('SVG layout blueprint bypass:', err); }
          }
        });
    });
  }

  const adviceTriggerBtn = document.getElementById('advice-trigger');
  if (adviceTriggerBtn) {
    adviceTriggerBtn.addEventListener('click', () => {
      adviceTriggerBtn.style.pointerEvents = 'none';

      // Hide advice button
      anime({
        targets: adviceTriggerBtn,
        opacity: 0,
        scale: 0.3,
        duration: 350,
        easing: 'easeInBack',
        complete: () => { adviceTriggerBtn.style.display = 'none'; }
      });

      // Slide header and top toggles up and fade
      anime({
        targets: ['.main-header', '#quality-toggle', '#audio-toggle'],
        opacity: 0,
        translateY: -25,
        duration: 800,
        easing: 'easeOutQuad',
        complete: (anim) => {
          anim.animatables.forEach(a => a.target.style.display = 'none');
        }
      });

      // Slide timeline nav right and fade
      anime({
        targets: '.timeline-nav',
        opacity: 0,
        translateX: 25,
        duration: 800,
        easing: 'easeOutQuad',
        complete: (anim) => {
          anim.animatables.forEach(a => a.target.style.display = 'none');
        }
      });

      // Slide envelope down and fade
      anime({
        targets: '.envelope-container',
        opacity: 0,
        translateY: 25,
        duration: 800,
        easing: 'easeOutQuad',
        complete: (anim) => {
          anim.animatables.forEach(a => a.target.style.display = 'none');
        }
      });

      // Disable further scroll interaction
      isAdviceActive = true;

      // Morph to advice constellation and fly camera in
      const morphTimeline = anime.timeline({ easing: 'easeInOutCubic' });
      morphTimeline
        .add({
          targets: shaderUniforms.uAdviceTransition,
          value: 1.0,
          duration: 3500,
          easing: 'easeInOutQuad'
        })
        .add({
          // Move camera back to the couple/advice Z plane
          targets: camera.position,
          x: 0.0,
          y: 0.0,
          z: CONFIG.cameraCoupleZ,
          duration: 3000,
          easing: 'easeInOutCubic'
        }, 0)
        .add({
          // Move "Une" and "Ti" up towards Allah
          targets: shaderUniforms.uAdviceCloser,
          value: 1.0,
          duration: 4000,
          easing: 'easeOutQuart',
          complete: () => {
            const restartBtn = document.getElementById('restart-trigger');
            if (restartBtn) {
              restartBtn.style.display = 'flex';
              anime({
                targets: restartBtn,
                opacity: [0, 1],
                scale: [0.4, 1],
                duration: 700,
                easing: 'easeOutBack'
              });
            }
          }
        }, '+=500');
    });
  }

  const restartTriggerBtn = document.getElementById('restart-trigger');
  if (restartTriggerBtn) {
    restartTriggerBtn.addEventListener('click', () => {
      restartTriggerBtn.style.pointerEvents = 'none';

      // Fade out restart button
      anime({
        targets: restartTriggerBtn,
        opacity: 0,
        scale: 0.3,
        duration: 350,
        easing: 'easeInBack',
        complete: () => {
          restartTriggerBtn.style.display = 'none';
          restartTriggerBtn.style.pointerEvents = 'auto';
        }
      });

      // Fade out ambient audio loop
      anime({
        targets: audio,
        volume: 0,
        duration: 1000,
        easing: 'linear',
        complete: () => {
          audio.pause();
          audio.currentTime = 0;
        }
      });

      // Reset camera position and target (slower transition)
      anime({
        targets: camera.position,
        x: 0,
        y: 0,
        z: 5,
        duration: 3000,
        easing: 'easeInOutQuad'
      });

      // Reset shader uniforms back to start (slower transition)
      anime({
        targets: [
          shaderUniforms.uTransition,
          shaderUniforms.uGalaxyExpand,
          shaderUniforms.uColorPhase,
          shaderUniforms.uSplashToCloud,
          shaderUniforms.uAdviceTransition,
          shaderUniforms.uAdviceCloser
        ],
        value: 0.0,
        duration: 3000,
        easing: 'easeInOutQuad'
      });

      anime({
        targets: shaderUniforms.uSplashDraw,
        value: 1.0,
        duration: 3000,
        easing: 'easeInOutQuad'
      });

      // Restore layout elements styles
      const itemsToRestore = ['.main-header', '#quality-toggle', '#audio-toggle', '.timeline-nav', '.envelope-container'];
      itemsToRestore.forEach(sel => {
        const el = document.querySelector(sel);
        if (el) {
          el.style.display = '';
          el.style.opacity = '0';
          el.style.transform = '';
          el.style.pointerEvents = 'none';
        }
      });

      // Reset envelope states
      const prompt = document.getElementById('scroll-prompt');
      if (prompt) {
        prompt.style.display = 'flex';
        prompt.style.opacity = '1';
        prompt.style.transform = '';
      }
      const envelope = document.getElementById('interactive-envelope');
      if (envelope) {
        envelope.classList.remove('is-open');
        envelope.setAttribute('aria-expanded', 'false');
      }
      const card = document.getElementById('letter-card');
      if (card) {
        card.style.transform = '';
        card.style.opacity = '0';
        card.style.zIndex = '';
      }
      const flap = document.getElementById('envelope-flap');
      if (flap) {
        flap.style.transform = '';
        flap.style.zIndex = '';
      }
      const envelopeBack = envelope?.querySelector('.envelope-back');
      const envelopeFront = envelope?.querySelector('.envelope-front');
      if (envelopeBack) envelopeBack.style.opacity = '1';
      if (envelopeFront) envelopeFront.style.opacity = '1';

      // Hide advice button if visible
      const adviceBtn = document.getElementById('advice-trigger');
      if (adviceBtn) {
        adviceBtn.style.display = 'none';
        adviceBtn.style.opacity = '0';
        adviceBtn.style.transform = '';
        adviceBtn.style.pointerEvents = 'auto';
      }

      // Show splash trigger again (delayed to after the slower morph transition completes)
      const splashTriggerBtn = document.getElementById('splash-trigger');
      if (splashTriggerBtn) {
        splashTriggerBtn.style.display = 'flex';
        splashTriggerBtn.style.pointerEvents = 'auto';
        anime.set(splashTriggerBtn, { opacity: 0, scale: 0.4 });
        anime({
          targets: splashTriggerBtn,
          opacity: 1,
          scale: 1,
          duration: 1000,
          easing: 'easeOutBack',
          delay: 2200
        });
      }

      // Reset state variables
      isSplashActive = true;
      isAdviceActive = false;
      isEnvelopeOpened = false;
      envelopeAnimationRunning = false;
      targetProgress = 0;
      currentProgress = 0;

      // Update dot index and letter active class
      updateInterfaceStates(0);
    });
  }

  const qBtn = document.getElementById('quality-toggle');
  if (qBtn) {
    const originalPR = renderer.getPixelRatio();
    qBtn.addEventListener('click', () => {
      const pressed = qBtn.getAttribute('aria-pressed') === 'true';
      if (!pressed) {
        qBtn.setAttribute('aria-pressed', 'true');
        qBtn.textContent = 'Low';
        renderer.setPixelRatio(1);
        shaderUniforms.uGlobalScale.value = 0.55;
      } else {
        qBtn.setAttribute('aria-pressed', 'false');
        qBtn.textContent = 'High';
        renderer.setPixelRatio(originalPR);
        shaderUniforms.uGlobalScale.value = 1.0;
      }
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  const audioBtn = document.getElementById('audio-toggle');
  if (audioBtn) {
    const soundOnIcon = audioBtn.querySelector('.audio-on-svg');
    const soundOffIcon = audioBtn.querySelector('.audio-off-svg');
    
    audioBtn.addEventListener('click', () => {
      const isMuted = audioBtn.getAttribute('aria-pressed') === 'true';
      if (!isMuted) {
        audioBtn.setAttribute('aria-pressed', 'true');
        audio.muted = true;
        if (soundOnIcon) soundOnIcon.style.display = 'none';
        if (soundOffIcon) soundOffIcon.style.display = 'block';
      } else {
        audioBtn.setAttribute('aria-pressed', 'false');
        audio.muted = false;
        if (soundOnIcon) soundOnIcon.style.display = 'block';
        if (soundOffIcon) soundOffIcon.style.display = 'none';
      }
    });
  }
});

// Run loop cycle tracking with timestamp variables initialized
requestAnimationFrame(loop);
// STRAY EXTRA CLOSING BRACKET REMOVED FROM HERE
if ('serviceWorker' in navigator) {
  // Disable service worker in Vite dev server to prevent MIME type mismatch of style.css (served as JS for HMR)
  const isViteDev = !!document.querySelector('script[src="/@vite/client"]');
  if (!isViteDev) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('Service Worker registered successfully.'))
        .catch(err => console.error('Service Worker registration failed:', err));
    });
  } else {
    console.log('Vite Dev Server detected: skipping Service Worker registration to preserve HMR and CSS styling.');
  }
}