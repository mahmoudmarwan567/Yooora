const answers = {
  '1': { text: 'انى بعشق يارا', hearts: 28 },
  '2': { text: 'انى اقدر استغنا عن يارا', hearts: 12 },
};
const invalid = { text: 'اختيار غير صحيح بس برضه بعشق يارا', hearts: 12 };

const answerEl = document.getElementById('answer');
const heartsEl = document.querySelector('.hearts');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function show(choice) {
  const a = answers[choice] ?? invalid;
  answerEl.textContent = a.text;
  answerEl.classList.toggle('invalid', a === invalid);
  answerEl.classList.remove('show');
  void answerEl.offsetWidth; // restart the animation
  answerEl.classList.add('show');
  burst(a.hearts);
}

document.querySelectorAll('[data-choice]').forEach(btn =>
  btn.addEventListener('click', () => show(btn.dataset.choice)));

// Same behaviour as the console app: type 1 / 2, anything else is "invalid".
document.addEventListener('keydown', e => {
  if (!document.getElementById('intro').classList.contains('hidden')) return;
  if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || !e.key.trim()) return;
  const key = e.key.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660)); // Arabic-Indic digits
  show(key);
});

function spawnHeart(fast = false) {
  const h = document.createElement('span');
  h.className = 'heart';
  h.textContent = Math.random() < 0.8 ? '❤\uFE0E' : '♡';
  h.style.left = `${Math.random() * 100}vw`;
  h.style.fontSize = `${12 + Math.random() * 26}px`;
  h.style.animationDuration = `${(fast ? 4 : 8) + Math.random() * 6}s`;
  h.style.setProperty('--drift', `${Math.random() * 120 - 60}px`);
  h.style.setProperty('--spin', `${Math.random() * 60 - 30}deg`);
  h.addEventListener('animationend', () => h.remove());
  heartsEl.append(h);
}

function burst(n) {
  if (reduceMotion) return;
  for (let i = 0; i < n; i++) setTimeout(() => spawnHeart(true), i * 50);
}

if (!reduceMotion) {
  for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 400);
  setInterval(spawnHeart, 900);
}

// Background music: browsers block audible autoplay, so it starts on the first click/key press.
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
const MAX_VOLUME = 0.6;
let userPaused = false;

function setMusicUi(playing) {
  musicBtn.setAttribute('aria-pressed', String(playing));
  musicBtn.setAttribute('aria-label', playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى');
}

async function playMusic() {
  try {
    music.volume = 0;
    await music.play();
    setMusicUi(true);
    const step = setInterval(() => {
      music.volume = Math.min(MAX_VOLUME, music.volume + 0.05);
      if (music.volume >= MAX_VOLUME) clearInterval(step);
    }, 100);
  } catch {
    setMusicUi(false); // autoplay blocked; wait for a gesture
  }
}

musicBtn.addEventListener('click', e => {
  e.stopPropagation();
  if (music.paused) { userPaused = false; playMusic(); }
  else { userPaused = true; music.pause(); setMusicUi(false); }
});

function startOnFirstGesture() {
  if (!userPaused && music.paused) playMusic();
}
document.addEventListener('pointerdown', startOnFirstGesture, { once: true });
document.addEventListener('keydown', startOnFirstGesture, { once: true });

const intro = document.getElementById('intro');
intro.focus();
intro.addEventListener('click', e => {
  e.stopPropagation();
  intro.classList.add('hidden');
  if (music.paused) { userPaused = false; playMusic(); }
  burst(20);
  document.querySelector('.truth').focus({ preventScroll: true });
});
