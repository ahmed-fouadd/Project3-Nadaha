// This file is loaded from index.html after the p5.js library.
// It combines the story data, the opening splash screen, animated image
// dithering, and navigation behavior.

const TitleImage = "NadahaTitle.jpeg";
const GlowImage = "dither-glow.jpeg";
const BLUE_SECTIONS = [
  { start: 4, end: 7 },
  { start: 12, end: 18 }
];
const PULSING_BACKGROUND_START_PAGE = 14;
const PULSING_BACKGROUND_END_PAGE = 18;
const AUDIO_LEVELS = {
  drone: 0.18,
  water: 0.3,
  waterDrop: 0.4,
  button: 0.5,
  siren: 0.1,
  adhan: 0.1
};
const audioTracks = {
  drone: new Audio('audio/ambient-drone.flac'),
  water: new Audio('audio/water-loop.mp3'),
  waterDrop: new Audio('audio/water-drop.wav'),
  button: new Audio('audio/next-button.wav'),
  siren: new Audio('audio/seeing-siren.wav'),
  adhan: new Audio('audio/final-adhan.flac')
};

// Each object below represents one complete story page. English and Arabic
// text that belongs to the same page are stored together as one or more
// paragraphs.
const ScriptPage = [
  {
    en: "Who among us is without secrets?",
    ar: "من منا بلا أسرار..",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "If that exact question had been cast upon my ears a month ago, I would have said with full confidence: “It is I.”\n\nYet conditions do not remain fixed… and just as everything has a beginning, my story had a beginning.",
    ar: "لو كان هذا السؤال بالذات قد ألقي على مسامعي منذ شهر مضى.. لقلت وكلي ثقة.. إنه أنا…\n\nلكن الحال لا يستقر على حال.. وكما لكل شئ بداية كانت لقصتي بداية.",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "I had a place I yearned for to cast off whatever stains of life had clung to me.\n\nTo lay down my worries and pains, wash myself in the blue of the water, and drink my fill from the twilight.",
    ar: "كان لي مكان أهفو إليه لألقي ما علق بي من أدران الحياة.\n\nأودع همومي وآلامي.. أغتسل في زرقة البحر وأرتوي من حمرة الشفق.",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "I used to let my soul rest in that hidden paradise…\n\nuntil I heard faint whispers and saw dim light, knocking at the doors of my eyelids, and I could not turn it away disappointed.",
    ar: "كنت أدع روحي تستكين في ذلك الفردوس الخفي…\n\nإلى أن سمعت دقات هامسة لأرى الضوء الخافت وهو يطرق أبواب جفوني ولم أستطع أن أرده خائبا.",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "A sky-blue hue seeped into me.\n\nIt was her.",
    ar: "سرى اللون السماوي إلى داخلي.\n\nكانت هي.",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "She began stepping across the water… Then I saw her gaze at me.",
    ar: "أخذت تخطو على الماء.. ثم رأيتها ترنو إلي.",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "A thousand questions sprouted in my mind, and before I could wake from my wonder, I found her gliding away as dreams slip by.\n\nAll of my senses went and traveled with her, leaving me standing stunned, without a heart.",
    ar: "نبت في عقلي ألف سؤال وقبل أن أفيق من دهشتي وجدتها تنساب بعيدا كما تسري الأحلام.\n\nذهبت وارتحلت معها كل جوارحي لأقف مشدوها بلا قلب.",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "I waited and waited, hoping she might pull back the curtains of the unknown for me and illuminate existence once more for my sake.\n\nYet my hopes were scattered by the winds and returned to me broken in eye and heart.",
    ar: "انتظرت وانتظرت علها تنزع أستار المجهول لي وتنير الوجود مرة أخرى من أجلي.\n\nلكن آمالي ذهبت بها أدراج الرياح وأعادتها إلي كسيرة العين والفؤاد.",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "I kept coming to the same place time and again until it grew accustomed to me.\n\nI saw the sun setting, grieving for me, and night took me in as it takes in every stranger.",
    ar: "ظللت آتي إلى نفس المكان مرات ومرات حتى اعتادني.\n\nرأيت الشمس تغرب وهي محزونة من أجلي واحتواني الليل كما يحتوي كل غريب.. لم يعد لي سوى أن أرقب",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "Nothing remained for me but to watch\n\nnight and day,\n\nlight and darkness,\n\nhope and heartbreak.",
    ar: "لم يعد لي سوى أن أرقب الليل والنهار\n\nالضوء والظلمات\n\nالأمل والحسرات.",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "Just as the full moon shrinks after its fullness, my soul returned to what it had lived upon and forgot its great secret.",
    ar: "وكما يصغر البدر بعد اكتمال عادت روحي إلى ما كانت تعيش عليه وتناست سرها الكبير.",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "Until that promised day arrived.",
    ar: "حتى جاء ذلك اليوم الموعود.",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "I found her looking at me, speaking to me without sound and without words.\n\nShe gestured for me to follow her, and I did. And did I have a choice at that moment?\n\nI did not know where my feet would take me.",
    ar: "وجدتها تنظر إلي.. تحادثني بلا صوت وبغير كلمات.\n\nأشارت إلي أن أتبعها وقد فعلت.. وهل كان لي ساعتها أن أختار؟\n\nلم أدري إلى أين سوف تأخذني قدماي.",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "I looked at her; she seemed like Al-Naddaha—wrapped in mystery, appearing out of nothingness and calling whomever she wills so they follow her and willingly give her all they possess.\n\nThen she retreats into silence and slips into concealment so the tormented one remains lost among illusions.",
    ar: "نظرت إليها.. بدت كالنداهة.. تلك المرأة التي يلفها الغموض.. تظهر من العدم وتدعو من تريد حتى يتبعها ليعطيها وهو راض كل ما لديه.\n\nثم تلوذ بالصمت وتسري إلى الخفاء ليظل المعذب تائها بين صنوف من الأوهام.",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "The earth was folding beneath me, and then… all forms vanished.\n\nThere was no longer sun or day; rather, she filled space and time.",
    ar: "كانت الأرض تطوى من تحتي ثم.. تلاشت كل الأشكال.\n\nلم يعد هناك شمس ولا نهار بل كانت هي تملأ المكان والزمان.",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "She turned to me, revealing a smile before which all the pearls of the world would feel shy, and cast upon me a question:\n\n“Do you want to share my small world?”",
    ar: "التفتت إلي وأبانت ابتسامة تخجل منها كل لآلئ العالم وألقت علي بسؤال:\n\n\"هل تريد أن تشاركني عالمي الصغير؟\"",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "Everything around me echoed my whispers of acceptance.",
    ar: "حتى كل ما حولي ردد همساتي بالقبول.",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "“That is not what I want. Rather, I ask you surrender to me your old love for yourself. I want to become everything to you, and I will not accept losing a single atom of your being. Do you accept?”",
    ar: "\"ليس ذلك ما أريد.. لكني أطلب أن تسلمني عشقك القديم لذاتك.. أريد أن أصبح لك كل شئ ولا أرضى أن أفقد ذرة واحدة من كيانك.. هل تقبل؟\"",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "And before I began to think, she had gone as she came, in secrecy, and everything returned to what it had been—\n\nnight, earth, and dreams.",
    ar: "وقبل أن أشرع في التفكير كانت قد ذهبت كما جاءت في خفاء وارتد كل شئ إلى ما كان عليه-\n\nالليل والأرض والأحلام.",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "I waited for the new dawn to be born, and it did… yet I was no longer the same.",
    ar: "وانتظرت الفجر الجديد أن يولد وقد فعل.. لكني لم أعد ذلك الشخص الذي كان.",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "I had to think deeply, for I stood on the edge between happiness and misery\n\nasking myself whether I should surrender all that I have\n\nmy hopes and my self\n\nmy mind and my body\n\nto the one who wants only to be obeyed.",
    ar: "كان علي أن أمعن التفكير فقد كنت على حافة الطريق بين السعادة والشقاء\n\nأتساءل هل أسلم كل ما لدي\n\nآمالي ولذاتي\n\nعقلي وجسدي\n\nلتلك التي لا تريد إلا أن تطاع.",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "My mind trembled, yet in the end I had to choose between the embrace of hope and the despair of separation.\n\nShe held everything I desired, and she asked of me what I could not grant to anyone.",
    ar: "كان عقلي يرتعد، لكني في النهاية كان لا بد لي أن أختار بين عناق الأمل ويأس الفراق.\n\nكانت لديها كل ما أرغب به وكانت تطلب مني ما لا أستطيع أن أهبه لأحد.",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "I was supposed to go to that same place so I might give her all I have and she would become all I possess… yet I never saw that place again.\n\nFor I saw that what I have is too precious to lose, even to that nymph who would never be quenched for all eternity.",
    ar: "كان علي أن أذهب إلى نفس المكان حتى أهبها ما لدي كله وتصبح هي كل ما لدي… ولكني لم أر ذلك المكان أبدا.\n\nلأني قد رأيت أن ما لدي أثمن من أن أفقده حتى لتلك الحورية التي لم تكن لترتوي أبد الدهر.",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "I knew I would spend the rest of my life with regret over what I lost, and that I had surrendered what remained of my days to a world through which kinds of pain and despair roam.",
    ar: "كنت أعلم أني سوف أقضي باقي العمر يلتهمني الندم على ما أضعت.. وأني قد أسلمت ما تبقى لي من أيام إلى عالم تجول فيه صنوف الألم واليأس.",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "Yet I had promised my soul that I would not leave her alone, and I whispered to her while holding her tenderly:\n\n“Come, let us walk together in this harsh world until the lights of the end envelop us.”\n\nAnd we did not look back.",
    ar: "لكني قد واعدت نفسي بأني لن أدعها وحيدة وهمست لها وأنا أمسك بها في حنان:\n\n\"هيا بنا نسير سويا في ذلك العالم القاسي حتى تلفنا أنوار النهاية.\"\n\nولم نلتفت إلى وراء.",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  }
];

const BAYER_MATRIX = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];

const BLUE = [34, 211, 238];
const BLUE_DITHER = [14, 132, 190];
const captions = [
  document.getElementById('en-text'),
  document.getElementById('ar-text')
];

let CurrentPage = 0;
let loadedImages = [];
let splashImg;
let glowImg;
let glowBrightness = [];
let blueWashStartedAt = 0;
let blueDitherStartedAt = 0;
let isTransitioning = false;
let audioStarted = false;
let waterLoopStarted = false;
const audioFadeFrames = new WeakMap();

audioTracks.drone.loop = true;
audioTracks.drone.preload = 'auto';
audioTracks.water.loop = true;
audioTracks.water.preload = 'auto';
audioTracks.waterDrop.preload = 'auto';
audioTracks.button.preload = 'auto';
audioTracks.siren.preload = 'auto';
audioTracks.adhan.preload = 'metadata';

Object.entries(audioTracks).forEach(([name, audio]) => {
  audio.addEventListener('error', () => {
    console.error(`Failed to load ${name} audio`, audio.error);
  });
});

startWaterLoop();

function preload() {
  splashImg = loadImage(TitleImage);
  glowImg = loadImage(GlowImage);
  for (let i = 0; i < ScriptPage.length; i++) {
    loadedImages[i] = loadImage(ScriptPage[i].imgFile);
  }
}

function setup() {
  pixelDensity(1);

  const storyCanvas = createCanvas(360, 360);
  storyCanvas.parent('canvas-container');

  cacheGlowBrightness();

  new p5((wash) => {
    wash.setup = () => {
      wash.pixelDensity(1);
      const size = getBlueWashSize(wash);
      const canvas = wash.createCanvas(size.width, size.height);
      canvas.parent('blue-wash');
      wash.frameRate(24);
    };

    wash.draw = () => {
      const state = getBlueWashState();
      if (!state) {
        wash.background(0);
        return;
      }
      renderBlueWash(wash, state);
    };

    wash.windowResized = () => resizeBlueWash(wash);
  });

  new p5((p) => {
    p.setup = () => {
      p.pixelDensity(1);
      const titleCanvas = p.createCanvas(320, 180);
      titleCanvas.parent('splash-canvas-container');
    };

    p.draw = () => {
      p.background(0);
      if (!splashImg || splashImg.width === 0) return;
      if (document.getElementById('splash-screen').classList.contains('hidden')) return;

      const threshold = getThreshold(p);
      renderCyanBayer(p, splashImg, threshold);
    };
  });

  updateTextUI();
}

function getBlueWashSize(p) {
  const scale = Math.min(1, 720 / p.windowWidth);
  return {
    width: Math.max(1, Math.round(p.windowWidth * scale)),
    height: Math.max(1, Math.round(p.windowHeight * scale))
  };
}

function resizeBlueWash(p) {
  const size = getBlueWashSize(p);
  p.resizeCanvas(size.width, size.height);
}

function cacheGlowBrightness() {
  if (!glowImg || glowImg.width === 0) return;

  glowImg.loadPixels();
  glowBrightness = new Float32Array(glowImg.width * glowImg.height);
  for (let i = 0; i < glowBrightness.length; i++) {
    const pixel = i * 4;
    glowBrightness[i] =
      0.299 * glowImg.pixels[pixel] +
      0.587 * glowImg.pixels[pixel + 1] +
      0.114 * glowImg.pixels[pixel + 2];
  }
}

function getThreshold(p) {
  const wave = p.sin(p.frameCount * 0.008) * 65;
  const drift = (p.noise(p.frameCount * 0.003) - 0.5) * 70;
  return p.constrain(128 + wave + drift, 20, 235);
}

function renderCyanBayer(p, image, threshold, blueEngulf = false) {
  const width = p.width;
  const height = p.height;
  const source = p.createGraphics(width, height);
  source.pixelDensity(1);
  source.image(image, 0, 0, width, height);
  source.loadPixels();

  const brightness = new Float32Array(width * height);
  for (let i = 0; i < brightness.length; i++) {
    const pixel = i * 4;
    brightness[i] =
      0.299 * source.pixels[pixel] +
      0.587 * source.pixels[pixel + 1] +
      0.114 * source.pixels[pixel + 2];
  }
  source.remove();

  p.loadPixels();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const pattern = (BAYER_MATRIX[y % 4][x % 4] / 16 - 0.5) * 255;
      const isCyan = brightness[i] + pattern > threshold;
      const pixel = i * 4;
      if (blueEngulf) {
        p.pixels[pixel] = 0;
        p.pixels[pixel + 1] = 0;
        p.pixels[pixel + 2] = 0;
        p.pixels[pixel + 3] = isCyan ? 255 : 0;
      } else {
        p.pixels[pixel] = isCyan ? BLUE[0] : 0;
        p.pixels[pixel + 1] = isCyan ? BLUE[1] : 0;
        p.pixels[pixel + 2] = isCyan ? BLUE[2] : 0;
        p.pixels[pixel + 3] = 255;
      }
    }
  }
  p.updatePixels();
}

function draw() {
  const image = loadedImages[CurrentPage];
  if (!image || image.width === 0) return;
  const blueEngulf = isBlueScenePage();
  if (blueEngulf) clear();
  else background(0);
  renderCyanBayer(window, image, getThreshold(window), blueEngulf);
}

function isBlueScenePage(page = CurrentPage) {
  return BLUE_SECTIONS.some(({ start, end }) => page >= start && page <= end);
}

function isPulsingBackgroundPage(page = CurrentPage) {
  return page >= PULSING_BACKGROUND_START_PAGE && page <= PULSING_BACKGROUND_END_PAGE;
}

function getBlueWashState() {
  if (
    !isBlueScenePage() ||
    !blueWashStartedAt ||
    glowBrightness.length === 0
  ) {
    return null;
  }

  const now = millis();
  const elapsed = now - blueWashStartedAt;
  const progress = constrain(elapsed / 1800, 0, 1);
  return {
    progress,
    pulseBackground: isPulsingBackgroundPage(),
    pulseElapsed: now - blueDitherStartedAt
  };
}

function getBlueDitherThreshold(elapsed) {
  return 135 + Math.sin(elapsed * 0.0025) * 35;
}

function renderBlueWash(p, state) {
  const { width, height } = p;
  const revealThreshold = 367 - state.progress * 495;
  const ditherThreshold = state.pulseBackground
    ? getBlueDitherThreshold(state.pulseElapsed)
    : Infinity;
  const maskScale = glowImg.width / Math.hypot(width, height);

  p.loadPixels();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const pixel = (y * width + x) * 4;
      const pattern = (BAYER_MATRIX[y % 4][x % 4] / 16 - 0.5) * 255;
      const maskX = Math.floor(
        (x - width / 2) * maskScale + glowImg.width / 2
      );
      const maskY = Math.floor(
        (y - height / 2) * maskScale + glowImg.height / 2
      );
      const maskLevel = glowBrightness[maskY * glowImg.width + maskX];
      const isRevealed =
        state.progress === 1 || maskLevel + pattern > revealThreshold;
      const isDitherShade =
        state.pulseBackground &&
        state.progress === 1 &&
        maskLevel + pattern > ditherThreshold;

      if (!isRevealed) {
        p.pixels[pixel] = 0;
        p.pixels[pixel + 1] = 0;
        p.pixels[pixel + 2] = 0;
        p.pixels[pixel + 3] = 255;
        continue;
      }

      const color = isDitherShade ? BLUE_DITHER : BLUE;
      p.pixels[pixel] = color[0];
      p.pixels[pixel + 1] = color[1];
      p.pixels[pixel + 2] = color[2];
      p.pixels[pixel + 3] = 255;
    }
  }
  p.updatePixels();
}

function updateTextUI() {
  document.getElementById('en-text').textContent = ScriptPage[CurrentPage].en;
  document.getElementById('ar-text').textContent = ScriptPage[CurrentPage].ar;
  document.getElementById('experience-screen').classList.toggle('blue-engulf', isBlueScenePage());
  document.getElementById('back-btn').disabled = CurrentPage === 0;
  const nextButton = document.getElementById('next-btn');
  const atEnd = CurrentPage === ScriptPage.length - 1;
  nextButton.textContent = atEnd ? 'The End' : '→';
  nextButton.setAttribute('aria-label', atEnd ? 'Restart story' : 'Next');
}

function playAudio(audio, name) {
  const playback = audio.play();
  if (playback && typeof playback.catch === 'function') {
    playback.catch((error) => {
      if (name === 'water loop' && error.name === 'NotAllowedError') {
        waterLoopStarted = false;
        return;
      }
      console.error(`Unable to play ${name}`, error);
    });
  }
}

function playSoundEffect(audio, name, volume) {
  audio.pause();
  audio.currentTime = 0;
  audio.volume = volume;
  playAudio(audio, name);
}

function playWaterDrop() {
  playSoundEffect(audioTracks.waterDrop, 'water drop', AUDIO_LEVELS.waterDrop);
}

function playButtonSound() {
  playSoundEffect(audioTracks.button, 'button sound', AUDIO_LEVELS.button);
}

function fadeAudio(audio, targetVolume, duration) {
  const existingFrame = audioFadeFrames.get(audio);
  if (existingFrame !== undefined) cancelAnimationFrame(existingFrame);

  if (duration <= 0) {
    audio.volume = targetVolume;
    audioFadeFrames.delete(audio);
    return;
  }

  const startingVolume = audio.volume;
  const startedAt = performance.now();
  const animate = () => {
    const progress = Math.max(0, Math.min((performance.now() - startedAt) / duration, 1));
    audio.volume = startingVolume + (targetVolume - startingVolume) * progress;
    if (progress < 1) {
      audioFadeFrames.set(audio, requestAnimationFrame(animate));
    } else {
      audioFadeFrames.delete(audio);
    }
  };
  audioFadeFrames.set(audio, requestAnimationFrame(animate));
}

function startWaterLoop() {
  if (waterLoopStarted) return;

  waterLoopStarted = true;
  audioTracks.water.volume = 0;
  playAudio(audioTracks.water, 'water loop');
  fadeAudio(audioTracks.water, AUDIO_LEVELS.water, 1800);
}

function startAudioExperience() {
  if (audioStarted) {
    playWaterDrop();
    return;
  }

  audioStarted = true;
  audioTracks.drone.volume = 0;
  playAudio(audioTracks.drone, 'ambient drone');
  fadeAudio(audioTracks.drone, AUDIO_LEVELS.drone, 3500);
  startWaterLoop();
  playWaterDrop();
}

function playFinalAdhan() {
  audioTracks.adhan.pause();
  audioTracks.adhan.currentTime = 0;
  audioTracks.adhan.volume = 0;
  playAudio(audioTracks.adhan, 'final adhan');
  fadeAudio(audioTracks.adhan, AUDIO_LEVELS.adhan, 1800);
}

function stopFinalAdhan() {
  fadeAudio(audioTracks.adhan, 0, 0);
  audioTracks.adhan.pause();
  audioTracks.adhan.currentTime = 0;
}

function transitionCaptions(update) {
  isTransitioning = true;
  captions.forEach((caption) => caption.classList.add('is-changing'));

  window.setTimeout(() => {
    update();
    requestAnimationFrame(() => {
      captions.forEach((caption) => caption.classList.remove('is-changing'));
      isTransitioning = false;
    });
  }, 280);
}

function changeBeat(direction) {
  const splashVisible = !document.getElementById('splash-screen').classList.contains('hidden');
  if (splashVisible || isTransitioning) return;

  const atEnd = CurrentPage === ScriptPage.length - 1;
  const nextBeat = atEnd && direction > 0 ? 0 : CurrentPage + direction;
  if (nextBeat < 0 || nextBeat >= ScriptPage.length) return;
  if (!(atEnd && direction > 0)) playButtonSound();

  transitionCaptions(() => {
    const previousPage = CurrentPage;
    CurrentPage = nextBeat;
    if (!isBlueScenePage(previousPage) && isBlueScenePage()) {
      blueWashStartedAt = millis();
      playSoundEffect(audioTracks.siren, 'blue scene siren', AUDIO_LEVELS.siren);
    } else if (!isBlueScenePage()) {
      blueWashStartedAt = 0;
    }

    if (!isPulsingBackgroundPage(previousPage) && isPulsingBackgroundPage()) {
      blueDitherStartedAt = millis();
    } else if (!isPulsingBackgroundPage()) {
      blueDitherStartedAt = 0;
    }
    updateTextUI();
    if (CurrentPage === ScriptPage.length - 1 && previousPage !== CurrentPage) {
      playFinalAdhan();
    } else if (previousPage === ScriptPage.length - 1) {
      stopFinalAdhan();
    }
    if (atEnd && direction > 0) {
      document.getElementById('splash-screen').classList.remove('hidden');
      playWaterDrop();
    }
  });
}

document.getElementById('begin-btn').addEventListener('click', () => {
  playButtonSound();
  CurrentPage = 0;
  blueWashStartedAt = 0;
  blueDitherStartedAt = 0;
  updateTextUI();
  startAudioExperience();
  captions.forEach((caption) => caption.classList.remove('is-changing'));
  document.getElementById('splash-screen').classList.add('hidden');
});

document.getElementById('next-btn').addEventListener('click', () => changeBeat(1));
document.getElementById('back-btn').addEventListener('click', () => changeBeat(-1));
