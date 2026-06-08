import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import anime from 'animejs';

// ========================================================
// 1. HARDWARE PROFILES & CONFIGURATION MATRIX
// ========================================================
const CONFIG = {
  baseParticleCount: 140000,
  mobileParticleCount: 50000,
  cameraCoupleZ: 0.8,
  cameraGalaxyZ: 240.0,
  galaxyCenterZ: -95.0,
  coupleCenterZ: -13.0
};

const isMobileDevice = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
const lowPowerCpu = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
const memoryLimited = navigator.deviceMemory && navigator.deviceMemory < 4;

const PARTICLE_COUNT = (isMobileDevice || lowPowerCpu || memoryLimited) 
  ? CONFIG.mobileParticleCount 
  : CONFIG.baseParticleCount;

// Interaction flag locking global input mechanics during active prologue
let isSplashActive = true;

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
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 16, 16);
  return new THREE.CanvasTexture(canvas);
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
  
  attribute vec3 aPositionCloud;
  attribute vec3 aPositionPeople;
  attribute vec3 aPositionGalaxy;
  attribute vec3 aPositionSplash;
  attribute vec3 aExplodeDir;
  attribute float aGlowIntensity;
  attribute float aIsCosmicDust;
  
  varying vec3 vWorldPos;
  varying float vGlow;
  varying float vIsDust;
  varying float vShineBoost; // Added to pass the extra shine brightness to the fragment shader

  void main() {
    vIsDust = aIsCosmicDust;
    vGlow = aGlowIntensity;
    vShineBoost = 1.0; // Default brightness factor

    // 1. THE PERFECT CRUNCH DEAD-ZONE
    // Completely stops drawing when the text is squashed into an undistinguishable point
    if (uSplashToCloud > 0.22 && uSplashToCloud < 0.27) {
      gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
      gl_PointSize = 0.0;
      return; 
    }

    vec3 baseSplash = mix(aPositionCloud, aPositionSplash, uSplashDraw);
    vec3 currentPos;
    
    // Advanced transition tracking math: Splash text -> Cloud layout
    if (uSplashToCloud > 0.0) {
      vec3 targetCenter = vec3(0.0, 0.0, -13.0);
      if (uSplashToCloud <= 0.25) {
        // Phase A: Rapid inward structural collapse toward central focal coordinate
        float tComp = uSplashToCloud / 0.25;
        currentPos = mix(aPositionSplash, targetCenter, tComp);
      } else {
        // Phase B: Explosive outward kinetic bloom easing safely into target Cloud Line
        float tExplode = (uSplashToCloud - 0.25) / 0.75;
        float forceCurve = sin(tExplode * 3.14159) * 28.0 * (1.0 - tExplode);
        vec3 explodedTarget = targetCenter + aExplodeDir * forceCurve;
        currentPos = mix(explodedTarget, aPositionCloud, tExplode);

        // 2. DETERMINISTIC GPU HASH GENERATOR (Dynamic Particle Culler)
        float pHash = fract(sin(dot(aExplodeDir.xy, vec2(12.9898, 78.233))) * 43758.5453);

        // As the explosion expands (tExplode shifts from 0.0 to 0.4), scale the threshold from 20% to 100%
        float visibilityThreshold = mix(0.20, 1.0, smoothstep(0.0, 0.4, tExplode));

        if (pHash > visibilityThreshold) {
          // Drops computational overhead instantly for 80% of particles at blast-off
          gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }

        // Adjust properties for active particles
        if (pHash <= 0.20) {
          // Core Shockwave Sparks: Make early particles 3.5x larger and 4x brighter, then fade to normal
          float coreFade = smoothstep(0.0, 0.5, tExplode);
          vShineBoost = mix(4.0, 1.0, coreFade);
        } else {
          vShineBoost = 1.0;
        }
      }
    } else {
      currentPos = baseSplash;
    }

    // Switch focus matrices cleanly onto primary layout timelines after splash exit
    if (uSplashToCloud >= 1.0) {
      vec3 mixedPos = mix(aPositionCloud, aPositionPeople, uTransition);
      currentPos = mix(mixedPos, aPositionGalaxy, uGalaxyExpand);
      
      if (uGalaxyExpand < 0.15) {
        currentPos.x += sin(currentPos.y * 2.5 + uMotionTime) * 0.04;
        currentPos.y += cos(currentPos.x * 2.5 + uMotionTime) * 0.04;
      }
    }
    
    vWorldPos = currentPos;

    vec4 mvPosition = modelViewMatrix * vec4(currentPos, 1.0);
    float sceneMultiplier = mix(75.0, 260.0, uGalaxyExpand);
    
    // Incandescent light burst amplification calculated right at the focal center
    float compressionGlowBonus = 0.0;
    if (uSplashToCloud > 0.0 && uSplashToCloud < 0.35) {
      compressionGlowBonus = (1.0 - abs(uSplashToCloud - 0.25) / 0.25) * 14.0;
    }

    float calculatedSize = (sceneMultiplier / -mvPosition.z) * (0.8 + (aGlowIntensity * 1.2) + compressionGlowBonus);
    
    // OVERDRAW CRISIS PROTECTION FIX: Dynamically handles sizing states based on visibility grouping
    float sizeReductionFactor = 1.0;
    if (uSplashToCloud > 0.0 && uSplashToCloud < 0.30) {
      sizeReductionFactor = abs(uSplashToCloud - 0.25) / 0.25;
      sizeReductionFactor = max(sizeReductionFactor, 0.15);
    }

    // Apply scaling multipliers safely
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

    // Cap performance scaling to prevent filling mobile displays with massive particle squares
    float maxAllowedSize = (uSplashToCloud > 0.0 && uSplashToCloud < 1.0) ? 45.0 : 300.0;

    gl_PointSize = clamp(calculatedSize * sizeReductionFactor, 0.0, maxAllowedSize) * uGlobalScale;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  precision highp float;

  uniform float uColorPhase;
  uniform float uSplashToCloud;
  uniform sampler2D map;
  
  varying vec3 vWorldPos;
  varying float vGlow;
  varying float vIsDust;

  void main() {
    // High performance native texture sampling - zero branches/discards executed
    vec4 texMask = texture2D(map, gl_PointCoord);
    
    vec3 coolViolet     = vec3(0.35, 0.28, 0.75); 
    vec3 warmTerracotta = vec3(0.88, 0.44, 0.32); 
    vec3 sacredGold     = vec3(1.00, 0.85, 0.55); 
    
    // Performance Optimization: Replace dynamic if/else branching with hardware mix steps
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

    float finalAlpha = texMask.a * (0.65 + (vGlow * 0.35)) * mix(1.0, 0.35, vIsDust);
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
  ctx.fillText(titleText, canvas.width / 2, canvas.height / 2 - 35);
  
  ctx.font = '600 36px Tropea, serif'; 
  ctx.fillText(dateText, canvas.width / 2, canvas.height / 2 + 45);
  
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
    
    // FOG REMOVAL DETECTOR: 100% of particles are now assigned directly to text glyph paths
    if (validPixels.length > 0) {
      isCosmicDust[i] = 0.0; // background fog particles completely disabled
      const targetPixel = validPixels[i % validPixels.length];
      
      // CRISP FIX: Removed all Math.random Jitter. Particles map perfectly onto the vector lines.
      mappedArray[i3] = targetPixel.x;
      mappedArray[i3 + 1] = targetPixel.y;
      mappedArray[i3 + 2] = -13.0; // Completely flat, perfect planar focal alignment
    } else {
      mappedArray[i3] = 0.0;
      mappedArray[i3 + 1] = 0.0;
      mappedArray[i3 + 2] = -13.0;
    }
  }
  return mappedArray;
}

// Map scene base positions across structural data loops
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

  // Generate 3D Normalized Explosion Direction Vectors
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
// 6. RECURSIVE MESH PARSER FLOW ASSET PIPELINE
// ========================================================
const gltfLoader = new GLTFLoader();

gltfLoader.load('holding_hands_couple_in_a_casual_walk.glb', 
  (gltf) => {
    let modelVertices = [];
    gltf.scene.traverse((child) => {
      if (child.isMesh) {
        child.updateMatrixWorld(true);
        const positionAttribute = child.geometry.attributes.position;
        if (positionAttribute) {
          const localVertex = new THREE.Vector3();
          for (let i = 0; i < positionAttribute.count; i++) {
            localVertex.fromBufferAttribute(positionAttribute, i);
            localVertex.applyMatrix4(child.matrixWorld);
            modelVertices.push(localVertex.x, localVertex.y, localVertex.z);
          }
        }
      }
    });

    const totalMeshPoints = modelVertices.length / 3;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      
      if (i < totalMeshPoints) {
        posPeople[i3]     = modelVertices[i3] * 4.2;        
        posPeople[i3 + 1] = modelVertices[i3 + 1] * 4.2 - 3.2;  
        posPeople[i3 + 2] = modelVertices[i3 + 2] * 4.2 - 13.0; 
        if (posPeople[i3 + 1] > -1.2 && posPeople[i3 + 1] < 1.2) {
          glowIntensity[i] = glowIntensity[i] > 0.0 ? glowIntensity[i] : 0.95;
        }
      } else if (i >= totalMeshPoints && i < PARTICLE_COUNT * 0.70) {
        const targetSourceIndex = Math.floor(Math.random() * totalMeshPoints) * 3;
        const scatterRadius = (Math.random() - 0.5) * 1.8;
        posPeople[i3]     = modelVertices[targetSourceIndex] * 4.2 + scatterRadius * (Math.random() * 1.2);
        posPeople[i3 + 1] = modelVertices[targetSourceIndex + 1] * 4.2 - 3.2 + scatterRadius * (Math.random() * 1.2);
        posPeople[i3 + 2] = modelVertices[targetSourceIndex + 2] * 4.2 - 13.0 + scatterRadius * (Math.random() * 1.2);
        glowIntensity[i]  = Math.random() * 0.5; 
      } else {
        const ringAngle = Math.random() * Math.PI * 2;
        const ringRad = 4.0 + Math.pow(Math.random(), 1.5) * 5.0; 
        posPeople[i3]     = Math.cos(ringAngle) * ringRad;
        posPeople[i3 + 1] = (Math.random() - 0.5) * 0.7 + (Math.sin(ringAngle) * 1.5) - 0.5; 
        posPeople[i3 + 2] = Math.sin(ringAngle) * ringRad - 13.0;
        glowIntensity[i]  = Math.random() > 0.94 ? 0.85 : 0.25;
      }
    }
    geometry.attributes.aPositionPeople.needsUpdate = true;
    geometry.attributes.aGlowIntensity.needsUpdate = true;
  },
  undefined,
  (error) => {
    console.warn("GLTF backup failure pipeline activated:", error);
    for (let i = 0; i < PARTICLE_COUNT * 3; i++) { posPeople[i] = posCloud[i]; }
    geometry.attributes.aPositionPeople.needsUpdate = true;
  }
);

// ========================================================
// 7. PIPELINES & INTERPOLATOR UNIFORM CONFIGURATIONS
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
  .add({ targets: shaderUniforms.uTransition, value: 1.0, duration: 380, easing: 'easeOutCubic' }, 0)
  .add({ targets: shaderUniforms.uColorPhase, value: 0.5, duration: 380, easing: 'easeInOutQuad' }, 0)
  .add({ targets: camera.position, z: CONFIG.cameraCoupleZ, x: 0.0, duration: 300, easing: 'easeInOutQuad' }, 250)
  .add({ targets: shaderUniforms.uGalaxyExpand, value: 1.0, duration: 370, easing: 'easeInExpo' }, 630)
  .add({ targets: shaderUniforms.uColorPhase, value: 1.0, duration: 370, easing: 'easeOutQuad' }, 630)
  .add({ targets: camera.position, z: CONFIG.cameraGalaxyZ, x: 0, duration: 370, easing: 'easeOutExpo' }, 630);

// ========================================================
// 8. INTERACTION HANDLERS & NAVIGATION SCROLL LOCKS
// ========================================================

let targetProgress = 0, currentProgress = 0, touchStartY = 0;

window.addEventListener('wheel', (e) => {
  if (isSplashActive) return; 
  targetProgress = Math.max(0, Math.min(targetProgress + e.deltaY * 0.00065, 1));
}, { passive: true });

window.addEventListener('touchstart', (e) => {
  if (isSplashActive) return;
  if (e.touches && e.touches.length > 0) touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  if (isSplashActive) return;
  if (!e.touches || !e.touches.length) return;
  const currentY = e.touches[0].clientY;
  targetProgress = Math.max(0, Math.min(targetProgress + (touchStartY - currentY) * 0.0013, 1));
  touchStartY = currentY;
}, { passive: true });

const letterScenes = document.querySelectorAll('.letter-scene');
const dots = [document.getElementById('step-01'), document.getElementById('step-02'), document.getElementById('step-03')];

function prepareTextAnimations() {
  letterScenes.forEach((sceneCard) => {
    if (!sceneCard) return;
    const textElement = sceneCard.querySelector('.story-text');
    if (!textElement) return;
    const words = textElement.innerText.split(' ');
    textElement.innerHTML = words.map(w => `<span class='word'>${w}</span>`).join(' ');
  });
}
prepareTextAnimations();

let lastActiveIndex = -1;

function triggerWordEntranceAnimation(cardElement) {
  const words = cardElement.querySelectorAll('.word');
  if (!words.length) return;
  anime.remove(words);
  anime.set(words, { translateY: 15, opacity: 0 });
  anime({
    targets: words,
    opacity: [0, 1],
    translateY: [15, 0],
    duration: 1000,
    delay: anime.stagger(40),
    easing: 'cubicBezier(0.25, 1, 0.5, 1)'
  });
}

function updateInterfaceStates(progress) {
  let activeIndex = progress >= 0.32 && progress < 0.66 ? 1 : (progress >= 0.66 ? 2 : 0);
  
  if (activeIndex !== lastActiveIndex) {
    lastActiveIndex = activeIndex;
    letterScenes.forEach((sceneCard, idx) => { 
      if (sceneCard) {
        const isCurrent = idx === activeIndex;
        sceneCard.classList.toggle('active', isCurrent); 
        if (isCurrent && isEnvelopeOpened) triggerWordEntranceAnimation(sceneCard);
      }
    });
    dots.forEach((dot, idx) => { if(dot) dot.classList.toggle('active', idx === activeIndex); });
  }
}

// ========================================================
// 9. ENVELOPE CONTROLLER RUNTIME HOOKS
// ========================================================
let isEnvelopeOpened = false;
let envelopeAnimationRunning = false;

function initializeEnvelopeEngine() {
  const envelope = document.getElementById('interactive-envelope');
  const prompt = document.getElementById('scroll-prompt');
  const flap = document.getElementById('envelope-flap');
  const card = document.getElementById('letter-card');
  
  const envelopeBack = envelope?.querySelector('.envelope-back');
  const envelopeFront = envelope?.querySelector('.envelope-front');

  if (!envelope || !flap || !card || !envelopeBack || !envelopeFront) return;

  const promptText = prompt?.querySelector('.prompt-text');

  envelope.addEventListener('click', () => {
    if (envelopeAnimationRunning || isSplashActive) return;
    envelopeAnimationRunning = true;

    if (!isEnvelopeOpened) {
      isEnvelopeOpened = true;
      envelope.setAttribute('aria-expanded', 'true');

      if (prompt) {
        anime({
          targets: prompt,
          opacity: 0,
          translateY: -15,
          duration: 300,
          easing: 'easeOutQuad',
          complete: () => {
            if (promptText) promptText.textContent = 'Click Here';
          }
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
          bottom: ['5px', '105%'],
          opacity: [0, 1],
          duration: 500,
          easing: 'easeOutCubic',
          changeBegin: () => { card.style.zIndex = '2'; }
        }, '-=50')
        .add({
          targets: card,
          bottom: '0px',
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
            const activeCard = document.querySelector('.letter-scene.active');
            if (activeCard) triggerWordEntranceAnimation(activeCard);
          }
        }, '-=150');

    } else {
      const closeTimeline = anime.timeline({ easing: 'easeInCubic' });
      closeTimeline
        .add({
          targets: [envelopeBack, envelopeFront, flap],
          opacity: [0, 1],
          duration: 400,
          easing: 'linear',
          changeBegin: () => {
            const activeWords = card.querySelectorAll('.word');
            if (activeWords.length) anime.set(activeWords, { opacity: 0 });
            if (promptText) promptText.textContent = 'Scroll';
          }
        })
        .add({
          targets: card,
          bottom: '105%',
          duration: 450,
          easing: 'easeInCubic',
          changeComplete: () => { card.style.zIndex = '2'; }
        })
        .add({
          targets: card,
          bottom: ['105%', '5px'],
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
        if (promptText) promptText.textContent = 'Open the Letter';
        
        anime({
          targets: prompt,
          opacity: 1,
          translateY: 0,
          duration: 300,
          easing: 'easeOutQuad'
        });
      });
    }
  });
}

// ========================================================
// 10. TICK RENDERING LOOP & LIFECYCLE MANAGEMENT
// ========================================================

const clock = new THREE.Clock();
let isPageHidden = false;

function loop() {
  if (isPageHidden) return;
  
  const elapsedTime = clock.getElapsedTime();
  currentProgress += (targetProgress - currentProgress) * 0.055;
  
  if (!isSplashActive) {
    masterTimeline.seek(currentProgress * 1000);
    updateInterfaceStates(currentProgress);
  }
  
  shaderUniforms.uMotionTime.value = elapsedTime * 1.5;
  shaderUniforms.uAmbientTime.value = elapsedTime;
  
  if (!isSplashActive && currentProgress > 0.65) {
    sparkSystem.rotation.y = elapsedTime * 0.03; 
    camera.lookAt(0, 0, CONFIG.galaxyCenterZ);
  } else {
    sparkSystem.rotation.y = 0; 
    camera.lookAt(0, 0, CONFIG.coupleCenterZ);
  }
  
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}

document.addEventListener('visibilitychange', () => {
  isPageHidden = document.hidden;
  if (!isPageHidden) { clock.getDelta(); loop(); }
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Master Orchestration Lifecycle Hook
document.addEventListener('DOMContentLoaded', () => {
  initializeEnvelopeEngine();

  // Safely await local custom typography layout confirmation before sampling coordinate loops
  document.fonts.ready.then(() => {
    const freshSplashCoords = generateFontCoordinates("Për Onën Time", "08.06.2026", PARTICLE_COUNT);
    geometry.setAttribute('aPositionSplash', new THREE.BufferAttribute(freshSplashCoords, 3));
    geometry.setAttribute('aIsCosmicDust', new THREE.BufferAttribute(isCosmicDust, 1));
    geometry.attributes.aPositionSplash.needsUpdate = true;
    geometry.attributes.aIsCosmicDust.needsUpdate = true;

    // Cinematic Entrance: Draw in text shapes out of star dust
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
          if (btn) btn.style.display = 'block';
        }
      }, '-=800');
  });

  // Handle master explosion timeline transition events on trigger interaction
  const triggerBtn = document.getElementById('splash-trigger');
  if (triggerBtn) {
    triggerBtn.addEventListener('click', () => {
      if (!isSplashActive) return;
      triggerBtn.style.pointerEvents = 'none';

      anime({
        targets: triggerBtn,
        opacity: 0,
        scale: 0.3,
        duration: 350,
        easing: 'easeInBack',
        complete: () => { triggerBtn.style.display = 'none'; }
      });

      // Master Sequence: Crunch -> Explode -> Re-align into Cloud stream
      anime.timeline()
        .add({
          targets: shaderUniforms.uSplashToCloud,
          value: 0.25, // Compress tightly to central focal coordinate point
          duration: 1500,
          easing: 'easeInQuad'
        })
        .add({
          targets: shaderUniforms.uSplashToCloud,
          value: 1.0, // Kinetic bloom outward and linear dampening down into Cloud layout
          duration: 7500,
          easing: 'easeOutCubic',
          complete: () => {
            isSplashActive = false;
            
            // Fade main app interface overlays cleanly into view
            const mainUINodes = document.querySelectorAll('.init-hidden');
            mainUINodes.forEach(node => {
              node.style.pointerEvents = 'auto';
              node.style.opacity = '1';
            });

            // Trigger original SVG title drawing timeline smoothly
            try {
              anime.timeline({ autoplay: true })
                .add({ targets: '#heroTitle', strokeDashoffset: [1600, 0], easing: 'easeOutCubic', duration: 1400 })
                .add({ targets: '#heroTitle', fillOpacity: [0, 1], easing: 'linear', duration: 450, offset: '+=120' });
            } catch (err) { console.warn('SVG layout outline timeline bypass:', err); }
          }
        });
    });
  }

  // Graphics Quality Resolution Toggling Module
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
});

loop();