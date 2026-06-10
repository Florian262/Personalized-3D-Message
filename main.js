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
  varying float vShineBoost; 

  void main() {
    vIsDust = aIsCosmicDust;
    vGlow = aGlowIntensity;
    vShineBoost = 1.0; 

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
    }
    
    vWorldPos = currentPos;

    vec4 mvPosition = modelViewMatrix * vec4(currentPos, 1.0);
    float sceneMultiplier = mix(75.0, 260.0, uGalaxyExpand);
    
    float compressionGlowBonus = 0.0;
    if (uSplashToCloud > 0.0 && uSplashToCloud < 0.35) {
      compressionGlowBonus = (1.0 - abs(uSplashToCloud - 0.25) / 0.25) * 14.0;
    }

    float calculatedSize = (sceneMultiplier / -mvPosition.z) * (0.8 + (aGlowIntensity * 1.2) + compressionGlowBonus);
    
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

    // Dynamic Mobile Aspect protection sizing clamp
    float maxAllowedSize = (uIsMobile > 0.5) ? 24.0 : ((uSplashToCloud > 0.0 && uSplashToCloud < 1.0) ? 45.0 : 300.0);

    gl_PointSize = clamp(calculatedSize * sizeReductionFactor, 0.0, maxAllowedSize) * uGlobalScale;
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
    float finalAlpha = sharpAlphaMask * (0.65 + (vGlow * 0.35)) * mix(1.0, 0.35, vIsDust) * mobileAlphaDampener;
    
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
// 7. INTERACTION HANDLERS & NAVIGATION SCROLL LOCKS
// ========================================================
let targetProgress = 0, currentProgress = 0, touchStartY = 0;

// FACT: Removing the 'isEnvelopeOpened' restriction lets scrolling outside work perfectly anytime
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
  
  const sensoryScale = isMobileDevice ? (1.5 / window.innerHeight) : 0.0013;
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
      });
    }
  });
}

// ========================================================
// 9. TICK RENDERING LOOP & LIFECYCLE MANAGEMENT
// ========================================================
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
    const freshSplashCoords = generateFontCoordinates("Për Onën Time", "08.06.2026", PARTICLE_COUNT);
    geometry.setAttribute('aPositionSplash', new THREE.BufferAttribute(freshSplashCoords, 3));
    geometry.setAttribute('aIsCosmicDust', new THREE.BufferAttribute(isCosmicDust, 1));
    geometry.attributes.aPositionSplash.needsUpdate = true;
    geometry.attributes.aIsCosmicDust.needsUpdate = true;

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