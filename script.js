const SPLASH_IMAGE = "52b9e2b9-bbf2-4aeb-8e40-963f66c14903.jpeg";

const SCRIPT_BEATS = [
  {
    en: "Who among us is without secrets?",
    ar: "من منا بلا أسرار..",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "I used to let my soul rest in that hidden paradise...",
    ar: "كنت أدع روحي تستكين في ذلك الفردوس الخفي…",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "...my soul returned to what it used to live on and forgot its great secret.",
    ar: "…عادت روحي إلى ماكنت تعيش عليه وتناست سرها الكبير.",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "Then I saw fog as if it were rising from the depths of the water, and behind it a golden light was sparkling...",
    ar: "ثم رأيت ضبابا وكأنه يتصاعد من جوف الماء ومن خلفه ضوء ذهبي يتلألأ…",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "It was her...",
    ar: "كانت هي..",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "The earth seemed to fold beneath me, then... all forms vanished... there was no more sun, no day, only her filling space and time.",
    ar: "كانت الأرض تطوى من تحتي ثم.. تلاشت كل الأشكال.. لم يعد هناك شمس ولا نهار بل كانت هي تملأ المكان والزمان.",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "She gestured for me to follow her, and I did.",
    ar: "أشارت إلي أن اتبعها وقد فعلت..",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "She looked like a siren, the mysterious who drips with charm.",
    ar: "بدت كالنداهة.. تلك المرأة التي يلفها الغموض وهي تقطر فتنة ودلالا..",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "...I want to become everything to you, and I cannot bear to lose a single atom of your being... Will you accept?",
    ar: "…أريد أن أصبح لك كل شئ ولا أرضى أن أفقد ذرة واحدة من كيانك.. هل تقبل؟",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "Should I surrender my future to a dream that would devour everything I possessed...",
    ar: "هل أسلم غدي الى حلم يلتهم كل مالدي…",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  },
  {
    en: "...Because I saw that what I had was too precious to lose, even to that mermaid who would never be satisfied.",
    ar: "…لأني قد رأيت أن مالدي أثمن من أن أفقده حتى لتلك الحورية التي لم تكن لترتوي أبد الدهر.",
    imgFile: "8dc18cd3-25bb-4b07-b80a-484653bbcf5c.jpeg"
  },
  {
    en: "Come, let us walk together in that cruel world until the lights of the end envelop us...",
    ar: "هيا بنا نسير سويا في ذلك العالم القاسي حتى تلفنا أنوار النهاية..",
    imgFile: "9736a363-a66e-4f2a-b129-f6c207c78bc3.jpeg"
  },
  {
    en: "And we did not look back.",
    ar: "ولم نلتفت إلي وراء.",
    imgFile: "22d02d77-5d1d-45c7-89d1-a583fe684e15.jpeg"
  }
];

const BAYER_MATRIX = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];

const BLUE = [34, 211, 238];
const captions = [
  document.getElementById('en-text'),
  document.getElementById('ar-text')
];

let currentBeat = 0;
let loadedImages = [];
let splashImg;
let isTransitioning = false;

function preload() {
  splashImg = loadImage(SPLASH_IMAGE);

  for (let i = 0; i < SCRIPT_BEATS.length; i++) {
    loadedImages[i] = loadImage(SCRIPT_BEATS[i].imgFile);
  }
}

function setup() {
  pixelDensity(1);

  const storyCanvas = createCanvas(360, 360);
  storyCanvas.parent('canvas-container');

  // A separate p5 sketch lets the title image animate independently of the story image.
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

function getThreshold(p) {
  const wave = p.sin(p.frameCount * 0.008) * 65;
  const drift = (p.noise(p.frameCount * 0.003) - 0.5) * 70;
  return p.constrain(128 + wave + drift, 20, 235);
}

function renderCyanBayer(p, image, threshold) {
  const width = p.width;
  const height = p.height;
  const source = p.createGraphics(width, height);
  source.pixelDensity(1);
  source.image(image, 0, 0, width, height);
  source.loadPixels();

  // Convert the photo to brightness values so each pixel can become cyan or black.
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
      // The repeating Bayer pattern spreads dots into a textured image.
      const pattern = (BAYER_MATRIX[y % 4][x % 4] / 16 - 0.5) * 255;
      const isCyan = brightness[i] + pattern > threshold;
      const pixel = i * 4;

      p.pixels[pixel] = isCyan ? BLUE[0] : 0;
      p.pixels[pixel + 1] = isCyan ? BLUE[1] : 0;
      p.pixels[pixel + 2] = isCyan ? BLUE[2] : 0;
      p.pixels[pixel + 3] = 255;
    }
  }
  p.updatePixels();
}

function draw() {
  background(0);

  const image = loadedImages[currentBeat];
  if (!image || image.width === 0) return;

  renderCyanBayer(window, image, getThreshold(window));
}

function updateTextUI() {
  document.getElementById('en-text').textContent = SCRIPT_BEATS[currentBeat].en;
  document.getElementById('ar-text').textContent = SCRIPT_BEATS[currentBeat].ar;
  document.getElementById('back-btn').disabled = currentBeat === 0;
  document.getElementById('next-btn').disabled = currentBeat === SCRIPT_BEATS.length - 1;
}

// Fade the captions out before changing them, then fade them back in.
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

  const nextBeat = currentBeat + direction;
  if (nextBeat < 0 || nextBeat >= SCRIPT_BEATS.length) return;

  transitionCaptions(() => {
    currentBeat = nextBeat;
    updateTextUI();
  });
}

document.getElementById('begin-btn').addEventListener('click', () => {
  currentBeat = 0;
  updateTextUI();
  captions.forEach((caption) => caption.classList.remove('is-changing'));
  document.getElementById('splash-screen').classList.add('hidden');
});

document.getElementById('next-btn').addEventListener('click', () => changeBeat(1));
document.getElementById('back-btn').addEventListener('click', () => changeBeat(-1));
