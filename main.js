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

// ========================================================
// 2. GPU SHADER ARCHITECTURE (WITH ENGINE PRECISION LOCKS)
// ========================================================

const vertexShader = `
  precision highp float;

  uniform float uTransition;
  uniform float uGalaxyExpand;
  uniform float uGlobalScale;
  uniform float uMotionTime;
  
  attribute vec3 aPositionCloud;
  attribute vec3 aPositionPeople;
  attribute vec3 aPositionGalaxy;
  attribute float aGlowIntensity;
  
  varying vec3 vWorldPos;
  varying float vGlow;

  void main() {
    vec3 mixedPos = mix(aPositionCloud, aPositionPeople, uTransition);
    mixedPos = mix(mixedPos, aPositionGalaxy, uGalaxyExpand);
    
    if (uGalaxyExpand < 0.15) {
      mixedPos.x += sin(mixedPos.y * 2.5 + uMotionTime) * 0.04;
      mixedPos.y += cos(mixedPos.x * 2.5 + uMotionTime) * 0.04;
    }
    
    vWorldPos = mixedPos;
    vGlow = aGlowIntensity;

    vec4 mvPosition = modelViewMatrix * vec4(mixedPos, 1.0);
    
    float sceneMultiplier = mix(75.0, 260.0, uGalaxyExpand);
    float calculatedSize = (sceneMultiplier / -mvPosition.z) * (0.8 + (aGlowIntensity * 1.2));
    
    gl_PointSize = clamp(calculatedSize, 1.0, 300.0) * uGlobalScale;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  precision highp float;

  uniform float uColorPhase;
  varying vec3 vWorldPos;
  varying float vGlow;

  void main() {
    float dist = distance(gl_PointCoord, vec2(0.5, 0.5));
    if (dist > 0.5) discard;
    
    vec3 coolViolet     = vec3(0.35, 0.28, 0.75); 
    vec3 warmTerracotta = vec3(0.88, 0.44, 0.32); 
    vec3 sacredGold     = vec3(1.00, 0.85, 0.55); 
    
    vec3 baseColor;
    if (uColorPhase < 0.1) {
      baseColor = mix(coolViolet, warmTerracotta, vGlow * 2.2);
    } else if (uColorPhase >= 0.1 && uColorPhase < 0.5) {
      baseColor = mix(coolViolet, warmTerracotta, uColorPhase * 2.0);
    } else {
      baseColor = mix(warmTerracotta, sacredGold, (uColorPhase - 0.5) * 2.0);
    }
    
    vec3 radiantColor = mix(baseColor, vec3(1.0, 0.98, 0.95), vGlow * 0.35);
    
    float shineFactor = mix(2.0, 1.5, uColorPhase);
    float glowAlpha = pow(1.0 - (dist * 2.0), shineFactor) * (0.65 + (vGlow * 0.35));
    
    gl_FragColor = vec4(radiantColor, glowAlpha);
  }
`;

// ========================================================
// 3. SCENE GRAPHS & MATHEMATICAL COMPILATION LOOPS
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
const glowIntensity = new Float32Array(PARTICLE_COUNT);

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
geometry.setAttribute('aGlowIntensity', new THREE.BufferAttribute(glowIntensity, 1));

// ========================================================
// 4. RECURSIVE MESH PARSER FLOW ASSET PIPELINE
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
// 5. PIPELINES & HARDWARE INTERPOLATOR SPECIFICATIONS
// ========================================================

const shaderUniforms = {
  uTransition: { value: 0.0 },
  uGalaxyExpand: { value: 0.0 },
  uColorPhase: { value: 0.0 },
  uMotionTime: { value: 0.0 },
  uGlobalScale: { value: 1.0 }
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
// 6. INTERACTION GESTURES & TYPOGRAPHY ENTRANCES
// ========================================================

let targetProgress = 0, currentProgress = 0, touchStartY = 0;

window.addEventListener('wheel', (e) => {
  targetProgress = Math.max(0, Math.min(targetProgress + e.deltaY * 0.00065, 1));
}, { passive: true });

window.addEventListener('touchstart', (e) => {
  if (e.touches && e.touches.length > 0) touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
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
// 7. ENVELOPE CONTROLLER RUNTIME MECHANICAL HOOKS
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
    if (envelopeAnimationRunning) return;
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
            // Pasi fshihet vizualisht, ndryshojmë tekstin në prapaskenë
            if (promptText) promptText.textContent = 'Kliko këtu';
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
            
            // Ndryshojmë tekstin përpara se të fillojë shfaqja
            if (promptText) promptText.textContent = 'Rrëshqitni';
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
        
        // Kur kthehet në fillim, detyrojmë shfaqjen e tekstit bazë "Hape Letrën"
        if (promptText) promptText.textContent = 'Hape Letrën';
        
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
// 8. TICK RENDERING LOOP & LIFECYCLE HANDLERS
// ========================================================

const clock = new THREE.Clock();
let isPageHidden = false;

function loop() {
  if (isPageHidden) return;
  
  const elapsedTime = clock.getElapsedTime();
  currentProgress += (targetProgress - currentProgress) * 0.055;
  
  masterTimeline.seek(currentProgress * 1000);
  updateInterfaceStates(currentProgress);
  
  shaderUniforms.uMotionTime.value = elapsedTime * 1.5;
  
  if (currentProgress > 0.65) {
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

document.addEventListener('DOMContentLoaded', () => {
  initializeEnvelopeEngine();
  
  try {
    const title = document.getElementById('heroTitle');
    if (title && typeof anime !== 'undefined') {
      anime.timeline({ autoplay: true })
        .add({ targets: '#heroTitle', strokeDashoffset: [1600, 0], easing: 'easeOutCubic', duration: 1400 })
        .add({ targets: '#heroTitle', fillOpacity: [0, 1], easing: 'linear', duration: 450, offset: '+=120' });
    }
  } catch (e) { console.warn('Headline animation timeline error bypassed:', e); }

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