import * as THREE from 'three';
import anime from 'animejs';

// ========================================================
// CONFIGURATION Presets & Sharing state
// ========================================================
const TEMPLATES = {
  anniversary: {
    sq: {
      splashTitle: "Për Gjysmën Time",
      splashDate: "28.09.2024",
      headerTitle: "Rrugëtimi Ynë i Bukur",
      headerSubtitle: "Një përvjetor i shkruar në yje, i festuar në tokë.",
      step1: "Fillimi",
      step2: "Ecuria",
      step3: "Përjetësia",
      story1: "Rrugëtimi ynë filloi si një faqe e bardhë, ku çdo ditë që pasoi shkroi rreshtat e një prej historive më të bukura. Takimi me ty hapi një kapitull të ri në jetën time, plot dritë dhe ngrohtësi.",
      story2: "Me kalimin e kohës, ne mësuam të ndajmë jo vetëm gëzimet, por edhe sfidat. Dashuria jote më ka dhënë forcë të rritem, të kuptoj më mirë botën dhe të gjej një strehë paqeje në çdo moment pranë teje.",
      story3Title: "Gëzuar Përvjetorin, Dashuria Ime!",
      none: {
        story3Body: "Sot shënojmë kohën që kemi kaluar bashkë dhe festojmë të gjitha kujtimet që kemi ndërtuar. Uroj që ky rrugëtim të vazhdojë i gjatë dhe i lumtur, duke shkruar faqe të tjera dashurie. Siç thuhet aq bukur:",
        quoteText: "Në të gjithë botën, nuk ka zemër për mua si e jotja. Në të gjithë botën, nuk ka dashuri për ty si e imja.",
        quoteRef: "— Maya Angelou",
        wordTop: "Dashuri",
        wordLeft: "Unë",
        wordRight: "Ti",
        wordBottom: "Përgjithmonë"
      },
      muslim: {
        story3Body: "Falënderoj Allahun që bashkoi rrugët tona dhe lutem që Krijuesi të na bekojë me një dashuri të fortë, duke na afruar më shumë me Të në çdo hap. Ky është vetëm fillimi i një rrugëtimi të gjatë. Siç thotë Allahu në Kuran:",
        quoteText: "Dhe nga shenjat e Tij është që Ai krijoi për ju bashkëshkorte nga vetë lloji juaj, që të gjeni qetësi pranë tyre, dhe midis jush vendosi dashuri dhe mëshirë...",
        quoteRef: "— Kuran, Er-Rum: 21",
        wordTop: "الله",
        wordLeft: "Unë",
        wordRight: "Ti",
        wordBottom: "Mos Harro"
      },
      christian: {
        story3Body: "Lutja ime më e madhe është që Zoti të udhëheqë hapat tanë dhe të bekojë lidhjen tonë me paqe, mirësi dhe besnikëri të pafund. Ky bashkim është një dhuratë e çmuar. Siç thuhet në Shkrimin e Shenjtë:",
        quoteText: "Dashuria është e durueshme, plot mirësi... Ajo mbron çdo gjë, beson çdo gjë, shpreson çdo gjë, duron çdo gjë. Dashuria nuk mbaron kurrë.",
        quoteRef: "— 1 Korintasve 13:4-8",
        wordTop: "Zoti",
        wordLeft: "Unë",
        wordRight: "Ti",
        wordBottom: "Besimi"
      }
    },
    en: {
      splashTitle: "My Golden Star",
      splashDate: "28.09.2024",
      headerTitle: "Our Beautiful Journey",
      headerSubtitle: "An anniversary written in the stars, celebrated on earth.",
      step1: "Beginning",
      step2: "Growth",
      step3: "Eternity",
      story1: "Our journey began as a blank page, where each day that followed wrote the lines of one of the most beautiful stories. Meeting you opened a new chapter in my life, filled with light and warmth.",
      story2: "Over time, we learned to share not only joys but challenges as well. Your love has given me the strength to grow, to understand the world better, and to find a peaceful haven in every moment by your side.",
      story3Title: "Happy Anniversary, My Love!",
      none: {
        story3Body: "Today we mark our time together and celebrate all the memories we have built. I wish that our journey continues long and happy, writing more pages of love. As it is so beautifully said:",
        quoteText: "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.",
        quoteRef: "— Maya Angelou",
        wordTop: "Love",
        wordLeft: "Me",
        wordRight: "You",
        wordBottom: "Forever"
      },
      muslim: {
        story3Body: "I thank Allah for bringing our paths together and pray that the Creator blesses us with a strong love, bringing us closer to Him at every step. This is just the beginning. As Allah says in the Quran:",
        quoteText: "And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy...",
        quoteRef: "— Quran, Ar-Rum: 21",
        wordTop: "Allah",
        wordLeft: "Me",
        wordRight: "You",
        wordBottom: "Always"
      },
      christian: {
        story3Body: "My greatest prayer is that God guides our steps and blesses our union with peace, goodness, and endless faithfulness. This union is a precious gift. As it is written in the Holy Scripture:",
        quoteText: "Love is patient, love is kind. It does not envy, it does not boast... It always protects, always trusts, always hopes, always perseveres. Love never fails.",
        quoteRef: "— 1 Corinthians 13:4-8",
        wordTop: "God",
        wordLeft: "Me",
        wordRight: "You",
        wordBottom: "Faith"
      }
    }
  },
  birthday: {
    sq: {
      splashTitle: "Ditëlindja e të Bukurës Time",
      splashDate: "05.12.2025",
      headerTitle: "Dita kur Linda Jetë",
      headerSubtitle: "Duke festuar prezencën tënde që ndriçon çdo ditë timen.",
      step1: "Ardhja",
      step2: "Ndriçimi",
      step3: "Urimet",
      story1: "Dita e lindjes tënde është një ditë ku bota mori një dritë të re. Që nga momenti kur hyre në jetën time, gjithçka mori ngjyra më të ngrohta dhe ditët e mia u mbushën me kuptim.",
      story2: "Çdo vit që kalon tregon se sa e çmuar është prania jote. Ti sjell buzëqeshje, dashuri dhe një qetësi të rrallë në jetën time. Uroj që çdo ditë e re të të rikthejë gjithë lumturinë që u dhuron të tjerëve.",
      story3Title: "Gëzuar Ditëlindjen, Jeta Ime!",
      none: {
        story3Body: "Sot festojmë ty dhe bukurinë që sjell në këtë botë. Lutem që kjo ditëlindje të të sjellë mbarësi, shëndet dhe realizimin e çdo ëndrre që ke në zemër. Siç shkruhet aq bukur:",
        quoteText: "Nuk po festojmë thjesht vitet e tua, po festojmë çdo ditë që bota është bërë më e mirë sepse ti je në të.",
        quoteRef: "— Anonim",
        wordTop: "Jetë",
        wordLeft: "Unë",
        wordRight: "Ti",
        wordBottom: "Gëzim"
      },
      muslim: {
        story3Body: "Lutem që Allahu të të dhurojë shëndet, jetë të gjatë e të bekuar, dhe të të mbushë zemrën me paqe e udhëzim në çdo rrugë që ndjek. Fatbardhësi e lumturi në të dyja botët. Siç thotë Allahu në Kuran:",
        quoteText: "Dhe nga shenjat e Tij është që Ai krijoi për ju bashkëshkorte nga vetë lloji juaj, që të gjeni qetësi pranë tyre, dhe midis jush vendosi dashuri dhe mëshirë...",
        quoteRef: "— Kuran, Er-Rum: 21",
        wordTop: "الله",
        wordLeft: "Unë",
        wordRight: "Ti",
        wordBottom: "Bekim"
      },
      christian: {
        story3Body: "I kërkoj Zotit të derdhë bekimin e Tij mbi jetën tënde, të të udhëheqë me hir dhe të të dhurojë shëndet e gëzim në këtë vit të ri të jetës. Ti je një bekim i madh. Siç thuhet në Shkrimin e Shenjtë:",
        quoteText: "Zoti të bekoftë dhe të ruajttë; Zoti bëftë që fytyra e Tij të shndritë mbi ty dhe të dhashtë paqe.",
        quoteRef: "— Numrat 6:24-26",
        wordTop: "Zoti",
        wordLeft: "Unë",
        wordRight: "Ti",
        wordBottom: "Hir"
      }
    },
    en: {
      splashTitle: "To My Sunshine",
      splashDate: "05.12.2025",
      headerTitle: "A Day of Light",
      headerSubtitle: "Celebrating your presence that brightens every single day.",
      step1: "Arrival",
      step2: "Brightness",
      step3: "Wishes",
      story1: "The day you were born is the day the world gained a beautiful new light. From the moment you entered my life, everything turned warmer and my days became filled with meaning.",
      story2: "Each passing year shows how precious your presence is. You bring smiles, love, and a rare tranquility to my life. I wish that every new day brings back to you all the happiness you give to others.",
      story3Title: "Happy Birthday, My Life!",
      none: {
        story3Body: "Today we celebrate you and the beauty you bring to this world. I pray that this birthday brings you wellness, health, and the realization of every dream in your heart. As it is so beautifully written:",
        quoteText: "We are not just celebrating your years; we are celebrating every day that the world has been better because you are in it.",
        quoteRef: "— Anonymous",
        wordTop: "Life",
        wordLeft: "Me",
        wordRight: "You",
        wordBottom: "Joy"
      },
      muslim: {
        story3Body: "I pray that Allah grants you health, a long and blessed life, and fills your heart with peace and guidance in every path you follow. Success and happiness in both worlds. As Allah says in the Quran:",
        quoteText: "And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy...",
        quoteRef: "— Quran, Ar-Rum: 21",
        wordTop: "Allah",
        wordLeft: "Me",
        wordRight: "You",
        wordBottom: "Blessing"
      },
      christian: {
        story3Body: "I ask God to pour His blessings upon your life, to guide you with grace, and to grant you health and joy in this new year of life. You are a great blessing. As the Holy Scripture beautifully says:",
        quoteText: "The Lord bless you and keep you; the Lord make His face shine upon you and give you peace.",
        quoteRef: "— Numbers 6:24-26",
        wordTop: "God",
        wordLeft: "Me",
        wordRight: "You",
        wordBottom: "Grace"
      }
    }
  }
};

const UI_TRANSLATIONS = {
  sq: {
    // Navbar & Landing Copy
    navDesc: "Udhëtimi ynë i shkruar në yje",
    heroTitleMain: "Dhuroni një Eksperiencë Magjike 3D",
    heroDescMain: "Krijoni një rrugëtim celestial unik për njeriun tuaj të zemrës. Personalizoni mesazhet, shkruani letrën tuaj sekrete brenda zarfit dhe përcaktoni fjalët e fundit që do të ndriçojnë si yjësi 3D në hapësirë.",
    featTitle1: "Yjësi 3D Ndërvepruese",
    featDesc1: "Fjalët tuaja të dashurisë do të formohen nga mijëra grimca ndriçuese në hapësirën 3D.",
    featTitle2: "Zarf & Letër Sekrete",
    featDesc2: "Një zarf i punuar me detaje që mund të hapet për të zbuluar kapitujt e historisë suaj.",
    featTitle3: "Shpërndarje pa Server",
    featDesc3: "E gjithë dhurata ruhet brenda një linku të thjeshtë që mund t'ia dërgoni partnerit tuaj në WhatsApp apo Instagram.",
    footerText: "© 2026 Udhëtimi Ynë Qiellor. Të gjitha të drejtat të rezervuara.",
    privacyNote: "🔒 Privatësi e plotë: Të dhënat tuaja nuk ruhen në asnjë server.",

    // Editor Form
    title: "Krijo Udhëtimin Tënd",
    subtitle: "Personalizo mesazhet dhe 3D yjësitë për njeriun tënd të zemrës.",
    langLabel: "Gjuha / Language",
    presetLabel: "Zgjidh Shabllonin",
    optAnniversary: "Përvjetor",
    optBirthday: "Ditëlindje",
    themeLabel: "Tema Shpirtërore / Theme",
    tabIntro: "1. Intro",
    tabStory: "2. Story",
    tab3d: "3. 3D & Verse",
    splashTitle: "Titulli në Splash (3D)",
    splashDate: "Data në Splash (3D)",
    headerTitle: "Titulli Kryesor i Faqes",
    headerSubtitle: "Nëntitulli i Faqes",
    step1: "Hapi 1 Dot",
    step2: "Hapi 2 Dot",
    step3: "Hapi 3 Dot",
    story1: "Tregimi - Skena 1 (Fillimi)",
    story2: "Tregimi - Skena 2 (Pjekuria)",
    story3Title: "Letra - Skena 3 Titulli Climax",
    story3Body: "Letra - Skena 3 Mesazhi Climax",
    quoteText: "Teksti i Citimit / Vargut",
    quoteRef: "Referenca e Citimit",
    constTitle: "3D Yjësia (Advice Constellation Shape Words)",
    constDesc: "Këto 4 fjalë do të formojnë formën e fundit yjore 3D. Përdor fjalë të shkurtra (max 10-15 shkronja).",
    wordTop: "Fjala Lart (Top)",
    wordLeft: "Fjala Majtas (Left)",
    wordRight: "Fjala Djathtas (Right)",
    wordBottom: "Fjala Poshtë (Bottom)",
    btnShare: "Kopjo Linkun e Shpërndarjes",
    btnLaunch: "Nis Udhëtimin",
    copied: "U kopjua! Dërgoja këtë link njeriut të zemrës.",
    shareError: "Dështoi kopjimi i linkut."
  },
  en: {
    // Navbar & Landing Copy
    navDesc: "Our journey written in the stars",
    heroTitleMain: "Gift a Magical 3D Experience",
    heroDescMain: "Create a unique celestial journey for your special someone. Customize the messages, write your secret letter inside the envelope, and choose the final words that will shine as 3D constellations in space.",
    featTitle1: "Interactive 3D Constellations",
    featDesc1: "Your words of love will be formed by thousands of glowing particles in 3D space.",
    featTitle2: "Secret Envelope & Letter",
    featDesc2: "A detailed virtual envelope that opens to reveal the beautiful chapters of your love story.",
    featTitle3: "Serverless Sharing",
    featDesc3: "The entire gift is compressed inside a simple share link. Send it via WhatsApp or Instagram directly.",
    footerText: "© 2026 Our Celestial Journey. All rights reserved.",
    privacyNote: "🔒 100% Secure & Private: Your data is never saved on any server.",

    // Editor Form
    title: "Create Your Journey",
    subtitle: "Customize the messages and 3D constellations for your loved one.",
    langLabel: "Gjuha / Language",
    presetLabel: "Choose Preset",
    optAnniversary: "Anniversary",
    optBirthday: "Birthday",
    themeLabel: "Theme Theme / Theme",
    tabIntro: "1. Intro",
    tabStory: "2. Story",
    tab3d: "3. 3D & Verse",
    splashTitle: "Splash Title (3D)",
    splashDate: "Splash Date (3D)",
    headerTitle: "Main Page Title",
    headerSubtitle: "Page Subtitle",
    step1: "Step 1 Dot",
    step2: "Step 2 Dot",
    step3: "Step 3 Dot",
    story1: "Story - Scene 1 (Beginning)",
    story2: "Story - Scene 2 (Maturity)",
    story3Title: "Letter - Scene 3 Climax Title",
    story3Body: "Letter - Scene 3 Climax Message",
    quoteText: "Quote / Verse Text",
    quoteRef: "Quote Reference",
    constTitle: "3D Constellation (Advice Shape Words)",
    constDesc: "These 4 words will form the final 3D star shape. Use short words (max 10-15 chars).",
    wordTop: "Top Word",
    wordLeft: "Left Word",
    wordRight: "Right Word",
    wordBottom: "Bottom Word",
    btnShare: "Copy Shareable Link",
    btnLaunch: "Start Journey",
    copied: "Copied! Send this link to your partner.",
    shareError: "Failed to copy the link."
  }
};

// Encode state to Base64 (Unicode-safe)
function encodeState(stateObj) {
  const jsonStr = JSON.stringify(stateObj);
  return btoa(unescape(encodeURIComponent(jsonStr)));
}

// Decode state from Base64 (Unicode-safe)
function decodeState(base64Str) {
  try {
    const decodedStr = decodeURIComponent(escape(atob(base64Str)));
    return JSON.parse(decodedStr);
  } catch (err) {
    console.error("Failed to decode gift state:", err);
    return null;
  }
}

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
  posGalaxy[i3] = Math.cos(galAngle + galRad * galTwist) * galRad;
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
function generateAdviceCoordinates(totalPoints, topText = "الله", leftText = "Unë", rightText = "Ti", bottomText = "Mos Harro") {
  const coordsStart = new Float32Array(totalPoints * 3);
  const coordsEnd = new Float32Array(totalPoints * 3);
  const isAdviceShape = new Float32Array(totalPoints);

  // Sample text shapes
  const allahFont = "'Amiri', 'Traditional Arabic', 'Sakkal Majalla', 'Microsoft Uighur', 'Arial', serif";
  const albanianFont = "Tropea, serif";

  const isArabic = /[\u0600-\u06FF]/.test(topText);
  const topFont = isArabic ? allahFont : albanianFont;

  const pixelsAllah = sampleTextCoordinates(topText, isArabic ? 110 : 80, topFont);
  const pixelsUne = sampleTextCoordinates(leftText, 80, albanianFont);
  const pixelsTi = sampleTextCoordinates(rightText, 80, albanianFont);
  const pixelsMosHarro = sampleTextCoordinates(bottomText, 75, albanianFont);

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
      coordsStart[i3] = coordsEnd[i3] = posGalaxy[i3];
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

// ========================================================
// CONFIGURATION DYNAMIC BINDINGS & LAYOUT UTILITIES
// ========================================================
let currentConfigState = null;

function applyStateToDOM(state) {
  // Update Header
  const heroTitle = document.getElementById('heroTitle');
  if (heroTitle) heroTitle.textContent = state.headerTitle;

  const navSubtitle = document.querySelector('.nav-subtitle');
  if (navSubtitle) navSubtitle.textContent = state.headerSubtitle;

  // Update timeline nav
  const step1P = document.querySelector('#step-01 p');
  if (step1P) step1P.textContent = state.step1;
  const step2P = document.querySelector('#step-02 p');
  if (step2P) step2P.textContent = state.step2;
  const step3P = document.querySelector('#step-03 p');
  if (step3P) step3P.textContent = state.step3;

  // Update letter contents
  const story1Text = document.querySelector('#text-scene-1 .story-text');
  if (story1Text) story1Text.textContent = state.story1;

  const story2Text = document.querySelector('#text-scene-2 .story-text');
  if (story2Text) story2Text.textContent = state.story2;

  const climaxTitle = document.querySelector('.climax-title');
  if (climaxTitle) climaxTitle.textContent = state.story3Title;

  const story3Text = document.querySelector('#text-scene-3 .story-text');
  if (story3Text) story3Text.textContent = state.story3Body;

  const quranVerse = document.querySelector('.quran-verse');
  if (quranVerse) {
    quranVerse.innerHTML = `${state.quoteText} <br><span class="verse-ref">${state.quoteRef}</span>`;
  }

  // Update open envelope prompt text dynamically based on language
  const promptText = document.querySelector('.prompt-text');
  if (promptText) {
    promptText.textContent = state.lang === 'en' ? 'Open Letter' : 'Hap Letrën';
  }

  // Re-prepare word animation wrappers since text content has been modified
  prepareTextAnimations();
}

function updateGeometriesWithState(state) {
  const freshSplashCoords = generateFontCoordinates(state.splashTitle, state.splashDate, PARTICLE_COUNT);
  geometry.setAttribute('aPositionSplash', new THREE.BufferAttribute(freshSplashCoords, 3));
  geometry.setAttribute('aIsCosmicDust', new THREE.BufferAttribute(isCosmicDust, 1));
  geometry.attributes.aPositionSplash.needsUpdate = true;
  geometry.attributes.aIsCosmicDust.needsUpdate = true;

  // Generate Këshilla e Artë coordinates and set geometry attributes
  const { coordsStart, coordsEnd, isAdviceShape } = generateAdviceCoordinates(
    PARTICLE_COUNT,
    state.wordTop,
    state.wordLeft,
    state.wordRight,
    state.wordBottom
  );
  geometry.setAttribute('aPositionAdviceStart', new THREE.BufferAttribute(coordsStart, 3));
  geometry.setAttribute('aPositionAdviceEnd', new THREE.BufferAttribute(coordsEnd, 3));
  geometry.setAttribute('aIsAdviceShape', new THREE.BufferAttribute(isAdviceShape, 1));
  geometry.attributes.aPositionAdviceStart.needsUpdate = true;
  geometry.attributes.aPositionAdviceEnd.needsUpdate = true;
  geometry.attributes.aIsAdviceShape.needsUpdate = true;
}

function applyPreset(preset, lang, religion) {
  const basePreset = TEMPLATES[preset]?.[lang];
  if (basePreset) {
    // Copy standard fields
    for (const key in basePreset) {
      if (key !== 'none' && key !== 'muslim' && key !== 'christian') {
        currentConfigState[key] = basePreset[key];
      }
    }
    // Copy religion specific fields
    const relFields = basePreset[religion];
    if (relFields) {
      for (const key in relFields) {
        currentConfigState[key] = relFields[key];
      }
    }
    updateInputsFromState();
  }
}

function updateInputsFromState() {
  const fields = [
    'splashTitle', 'splashDate', 'headerTitle', 'headerSubtitle',
    'step1', 'step2', 'step3', 'story1', 'story2', 'story3Title',
    'story3Body', 'quoteText', 'quoteRef', 'wordTop', 'wordLeft',
    'wordRight', 'wordBottom'
  ];

  fields.forEach(field => {
    const input = document.getElementById(`input-${field}`);
    if (input) {
      input.value = currentConfigState[field] || '';

      // Trigger character counter update
      const counter = document.getElementById(`count-${field}`);
      if (counter) {
        counter.textContent = input.value.length;
      }
    }
  });
}

function updateUILabels(lang) {
  const translations = UI_TRANSLATIONS[lang];
  if (!translations) return;

  for (const key in translations) {
    const el = document.getElementById(`lbl-${key}`);
    if (el) {
      if (key === 'btnShare' || key === 'btnLaunch') {
        const textSpan = el.querySelector('.btn-text') || el;
        textSpan.textContent = translations[key];
      } else {
        el.textContent = translations[key];
      }
    }
  }

  // Update open envelope prompt text dynamically based on language
  const promptText = document.querySelector('.prompt-text');
  if (promptText) {
    promptText.textContent = lang === 'en' ? 'Open Letter' : 'Hap Letrën';
  }
}

function showToast(message) {
  const existing = document.querySelector('.share-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'share-toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
}

function handleOrientationHelper(onComplete) {
  const helper = document.getElementById('orientation-helper');
  
  // Bypass immediately if not mobile or element doesn't exist
  if (!isMobileDevice || !helper) {
    onComplete();
    return;
  }

  let bypassed = false;

  function checkOrientation() {
    // Landscape is width > height
    if (window.innerWidth > window.innerHeight) {
      bypass();
    }
  }

  function bypass() {
    if (bypassed) return;
    bypassed = true;

    // Clean up event listeners
    window.removeEventListener('resize', checkOrientation);
    window.removeEventListener('orientationchange', checkOrientation);
    helper.removeEventListener('click', bypass);

    // Fade out helper overlay
    anime({
      targets: helper,
      opacity: 0,
      duration: 400,
      easing: 'linear',
      complete: () => {
        helper.style.display = 'none';
        onComplete();
      }
    });
  }

  // Bind event listeners
  window.addEventListener('resize', checkOrientation);
  window.addEventListener('orientationchange', checkOrientation);
  helper.addEventListener('click', bypass);

  // Initial check
  if (window.innerWidth > window.innerHeight) {
    onComplete(); // Already landscape, skip overlay
  } else {
    helper.style.display = 'flex';
    helper.style.opacity = '1';
  }
}

let scrollTutorialActive = false;

function showScrollTutorialGuide() {
  const tutorial = document.getElementById('scroll-tutorial');
  if (!tutorial) return;

  scrollTutorialActive = true;
  tutorial.style.display = 'flex';
  anime.set(tutorial, { opacity: 0 });
  anime({
    targets: tutorial,
    opacity: 1,
    duration: 800,
    easing: 'easeOutQuad',
    delay: 1500 // Let navigation elements settle first
  });

  // Listener to dismiss guide on first scroll/swipe action
  function dismissTutorial() {
    if (!scrollTutorialActive) return;
    scrollTutorialActive = false;

    // Clean up scroll listeners
    window.removeEventListener('wheel', dismissTutorial);
    window.removeEventListener('touchmove', dismissTutorial);

    anime({
      targets: tutorial,
      opacity: 0,
      duration: 500,
      easing: 'easeInQuad',
      complete: () => {
        tutorial.style.display = 'none';
      }
    });
  }

  // Register listeners on window
  window.addEventListener('wheel', dismissTutorial, { passive: true });
  window.addEventListener('touchmove', dismissTutorial, { passive: true });
}

function initConfigurationOverlay() {
  const overlay = document.getElementById('config-overlay');
  if (!overlay) return;

  // Set default state based on defaults
  currentConfigState = {
    lang: 'sq',
    preset: 'anniversary',
    religion: 'muslim',
    ...TEMPLATES.anniversary.sq.muslim
  };

  // Check localStorage for draft save
  try {
    const savedDraft = localStorage.getItem('celestial_journey_draft');
    if (savedDraft) {
      const parsed = JSON.parse(savedDraft);
      if (parsed && parsed.splashTitle) {
        currentConfigState = { ...currentConfigState, ...parsed };
      }
    }
  } catch (e) {
    console.warn("Could not read draft from localStorage", e);
  }

  // 1. Language Toggle Listeners
  const langButtons = document.querySelectorAll('#lang-toggles .toggle-btn');
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      langButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const selectedLang = btn.dataset.lang;

      // Update state language
      currentConfigState.lang = selectedLang;

      // Apply preset based on lang, preset and current religion
      applyPreset(currentConfigState.preset, selectedLang, currentConfigState.religion);

      // Update UI Labels translation
      updateUILabels(selectedLang);
    });
  });

  // 2. Preset Toggle Listeners
  const presetButtons = document.querySelectorAll('#preset-toggles .toggle-btn');
  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      presetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const selectedPreset = btn.dataset.preset;

      currentConfigState.preset = selectedPreset;

      // Apply preset
      applyPreset(selectedPreset, currentConfigState.lang, currentConfigState.religion);
    });
  });

  // 3. Religion Toggle Listeners
  const religionButtons = document.querySelectorAll('#religion-toggles .toggle-btn');
  religionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      religionButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const selectedReligion = btn.dataset.religion;

      currentConfigState.religion = selectedReligion;

      // Apply preset
      applyPreset(currentConfigState.preset, currentConfigState.lang, selectedReligion);
    });
  });

  // 4. Tab navigation
  const tabButtons = document.querySelectorAll('.tab-nav-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetTab = document.getElementById(btn.dataset.tab);
      if (targetTab) targetTab.classList.add('active');
    });
  });

  // 5. Inputs change and length counter listener
  const fields = [
    'splashTitle', 'splashDate', 'headerTitle', 'headerSubtitle',
    'step1', 'step2', 'step3', 'story1', 'story2', 'story3Title',
    'story3Body', 'quoteText', 'quoteRef', 'wordTop', 'wordLeft',
    'wordRight', 'wordBottom'
  ];

  fields.forEach(field => {
    const input = document.getElementById(`input-${field}`);
    if (input) {
      input.addEventListener('input', (e) => {
        currentConfigState[field] = e.target.value;

        // Update character counter if exists
        const counter = document.getElementById(`count-${field}`);
        if (counter) {
          counter.textContent = e.target.value.length;
        }

        // Save to draft local storage
        try {
          localStorage.setItem('celestial_journey_draft', JSON.stringify(currentConfigState));
        } catch (err) { }
      });
    }
  });

  // Load values into UI
  updateInputsFromState();
  updateUILabels(currentConfigState.lang);

  // Sync toggle buttons with loaded/saved draft states
  langButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentConfigState.lang);
  });
  presetButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.preset === currentConfigState.preset);
  });
  religionButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.religion === currentConfigState.religion);
  });

  // 6. Button click: Launch Experience
  const launchBtn = document.getElementById('btn-launch');
  if (launchBtn) {
    launchBtn.addEventListener('click', () => {
      // Apply configuration
      applyStateToDOM(currentConfigState);
      updateGeometriesWithState(currentConfigState);

      // Reset uSplashDraw value to 0 to ensure it animates from the start (background cloud)
      shaderUniforms.uSplashDraw.value = 0.0;

      // Fade out overlay
      anime({
        targets: overlay,
        opacity: 0,
        translateY: -30,
        duration: 500,
        easing: 'easeInQuad',
        complete: () => {
          overlay.style.display = 'none';

          // Show rotation instruction helper screen before starting morph timelines
          handleOrientationHelper(() => {
            // Morph particles to form splash text & animate the trigger button entrance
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
                  if (btn) {
                    btn.style.display = 'flex';
                    btn.style.opacity = '0';
                    btn.style.pointerEvents = 'auto';
                  }
                }
              }, '-=800');
          });
        }
      });
    });
  }

  // 7. Button click: Generate Link
  const shareBtn = document.getElementById('btn-share');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const encoded = encodeState(currentConfigState);
      const shareUrl = `${window.location.origin}${window.location.pathname}?gift=${encoded}`;

      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast(UI_TRANSLATIONS[currentConfigState.lang].copied);
      }).catch(err => {
        console.error("Failed to copy", err);
        showToast(UI_TRANSLATIONS[currentConfigState.lang].shareError);
      });
    });
  }
}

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

  // Desktop animates word-by-word for .story-text blocks, but first ensure container visibility
  const containers = activeScene.querySelectorAll('.story-text');
  if (containers.length) {
    anime.set(Array.from(containers), { opacity: 1 });
  }

  const words = activeScene.querySelectorAll('.word');
  if (words.length) {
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

  // Also animate desktop blocks that don't use word-by-word splitting (climax title, divider, and verse text)
  const otherBlocks = activeScene.querySelectorAll('.climax-title, .quran-divider, .quran-verse');
  if (otherBlocks.length) {
    anime.remove(Array.from(otherBlocks));
    anime.set(Array.from(otherBlocks), { translateY: 15, opacity: 0 });
    anime({
      targets: Array.from(otherBlocks),
      opacity: [0, 1],
      translateY: [15, 0],
      duration: 600,
      delay: anime.stagger(50),
      easing: 'cubicBezier(0.25, 1, 0.5, 1)'
    });
  }
}

function updateInterfaceStates(progress) {
  let activeIndex = progress >= 0.32 && progress < 0.66 ? 1 : (progress >= 0.66 ? 2 : 0);

  const dots = document.querySelectorAll('.nav-dot');
  dots.forEach((dot, idx) => { if (dot) dot.classList.toggle('active', idx === activeIndex); });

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
            const clearTargets = card.querySelectorAll('.story-text, .climax-title, .quran-divider, .quran-verse, .word');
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
    // Check URL query parameters
    const urlParams = new URLSearchParams(window.location.search);
    const giftParam = urlParams.get('gift');

    if (giftParam) {
      const state = decodeState(giftParam);
      if (state) {
        // Hide config overlay completely
        const overlay = document.getElementById('config-overlay');
        if (overlay) overlay.style.display = 'none';

        // Apply values to DOM
        applyStateToDOM(state);

        // Update Three.js coordinates
        updateGeometriesWithState(state);

        // Defer intro morph drawing and trigger button until orientation helper is bypassed
        handleOrientationHelper(() => {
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
                if (btn) {
                  btn.style.display = 'flex';
                  btn.style.opacity = '0';
                  btn.style.pointerEvents = 'auto';
                }
              }
            }, '-=800');
        });

        return;
      }
    }

    // Initialize config overlay
    initConfigurationOverlay();

    // Hide splash trigger initially
    const splashTriggerBtn = document.getElementById('splash-trigger');
    if (splashTriggerBtn) splashTriggerBtn.style.display = 'none';

    // Initialize standard/saved coordinates
    applyStateToDOM(currentConfigState);
    updateGeometriesWithState(currentConfigState);

    // Ensure config overlay is shown
    const overlay = document.getElementById('config-overlay');
    if (overlay) overlay.style.display = 'flex';
  });

  const triggerBtn = document.getElementById('splash-trigger');
  if (triggerBtn) {
    triggerBtn.addEventListener('click', () => {
      if (!isSplashActive) return;
      triggerBtn.style.pointerEvents = 'none';

      // Request Fullscreen if supported
      const docEl = document.documentElement;
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => { });
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen().catch(() => { });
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

              posPeople[i3] = modelVertices[sampleIndex] * 4.2;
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

              posPeople[i3] = Math.cos(ringAngle) * ringRad;
              posPeople[i3 + 1] = (Math.random() - 0.5) * 0.7 + (Math.sin(ringAngle) * 1.5) - 0.5;
              posPeople[i3 + 2] = Math.sin(ringAngle) * ringRad - 13.0;
              glowIntensity[i] = Math.random() > 0.94 ? 0.85 : 0.25;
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

            // Trigger scroll/swipe guide overlay
            showScrollTutorialGuide();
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

      // Reset scroll tutorial guide
      scrollTutorialActive = false;
      const tutorial = document.getElementById('scroll-tutorial');
      if (tutorial) {
        tutorial.style.display = 'none';
        tutorial.style.opacity = '0';
      }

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

      // Distinguish creator from receiver
      const urlParams = new URLSearchParams(window.location.search);
      const isGift = urlParams.has('gift');

      if (!isGift) {
        // --- SENDER / CREATOR FLOW: Return to Configuration Page ---
        
        // Reset camera position and target
        anime({
          targets: camera.position,
          x: 0,
          y: 0,
          z: 5,
          duration: 1000,
          easing: 'easeInOutQuad'
        });

        // Reset shader uniforms back to start
        anime({
          targets: [
            shaderUniforms.uTransition,
            shaderUniforms.uGalaxyExpand,
            shaderUniforms.uColorPhase,
            shaderUniforms.uSplashToCloud,
            shaderUniforms.uAdviceTransition,
            shaderUniforms.uAdviceCloser,
            shaderUniforms.uSplashDraw
          ],
          value: 0.0,
          duration: 1000,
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

        // Hide splash trigger button completely
        const splashTriggerBtn = document.getElementById('splash-trigger');
        if (splashTriggerBtn) {
          splashTriggerBtn.style.display = 'none';
          splashTriggerBtn.style.opacity = '0';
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

        // Bring back the configuration overlay with a smooth fade in
        const overlay = document.getElementById('config-overlay');
        if (overlay) {
          overlay.style.display = 'flex';
          anime({
            targets: overlay,
            opacity: [0, 1],
            translateY: [-30, 0],
            duration: 800,
            easing: 'easeOutCubic'
          });
        }
      } else {
        // --- RECEIVER FLOW: Standard Replay Transition ---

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
      }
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