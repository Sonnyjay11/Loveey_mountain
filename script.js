(() => {
  'use strict';
  const pages = [...document.querySelectorAll('.page')];
  const count = document.getElementById('chapterCount');
  const fill = document.getElementById('progressFill');
  const prev = document.getElementById('prevPage');
  const next = document.getElementById('nextPage');
  const jump = document.getElementById('pageJump');
  const audio = document.getElementById('bgMusic');
  const soundToggle = document.getElementById('soundToggle');
  const soundLabel = document.getElementById('soundLabel');
  const soundIcon = document.getElementById('soundIcon');
  const hint = document.getElementById('musicHint');
  const video = document.getElementById('greetingVideo');
  const videoError = document.getElementById('videoError');
  let current = 0, musicStarted = false, musicWanted = true, musicPausedForVideo = false;
  const total = pages.length;
  const pad = n => String(n).padStart(2, '0');

  function showHint(message) {
    if (!hint) return;
    if (message) hint.textContent = message;
    hint.classList.add('show');
    window.setTimeout(() => hint.classList.remove('show'), 2600);
  }
  function updateSound() {
    if (!audio) return;
    const playing = !audio.paused;
    soundLabel.textContent = playing ? 'SOUND ON' : 'SOUND OFF';
    soundIcon.textContent = playing ? '♪' : '♫';
    soundToggle.setAttribute('aria-pressed', String(playing));
  }
  async function startMusic() {
    if (!audio || !musicWanted || musicPausedForVideo) return;
    audio.volume = 0.38;
    try { await audio.play(); musicStarted = true; updateSound(); }
    catch (_) { showHint('Tap SOUND to play our song ♡'); }
  }
  async function resumeMusic() {
    if (!audio || !musicWanted || !musicStarted || current === 0) return;
    musicPausedForVideo = false;
    try { await audio.play(); updateSound(); } catch (_) { /* user can resume with sound button */ }
  }
  function go(index) {
    const target = Math.max(0, Math.min(total - 1, index));
    if (target === current) return;
    if (video && current === 8 && !video.paused) video.pause();
    pages[current].classList.remove('active');
    current = target;
    pages[current].classList.add('active');
    pages[current].scrollTop = 0;
    count.textContent = `${pad(current + 1)} / ${pad(total)}`;
    fill.style.width = `${((current + 1) / total) * 100}%`;
    prev.disabled = current === 0;
    next.disabled = current === total - 1;
    if (jump) jump.value = String(current);
    if (!musicStarted && current > 0) startMusic();
    if (current > 0 && musicWanted && musicStarted && audio.paused && !musicPausedForVideo) resumeMusic();
    window.dispatchEvent(new CustomEvent('loveey:pagechange', { detail: { page: current + 1 } }));
  }
  document.querySelectorAll('.next').forEach(button => button.addEventListener('click', () => go(current + 1)));
  next.addEventListener('click', () => go(current + 1));
  prev.addEventListener('click', () => go(current - 1));
  document.getElementById('restart').addEventListener('click', () => go(0));
  document.getElementById('homeLink').addEventListener('click', event => { event.preventDefault(); go(0); });
  if (jump) jump.addEventListener('change', () => go(Number(jump.value)));
  soundToggle.addEventListener('click', () => {
    if (audio.paused) { musicWanted = true; startMusic(); }
    else { musicWanted = false; audio.pause(); updateSound(); }
  });
  audio.addEventListener('play', updateSound);
  audio.addEventListener('pause', updateSound);
  document.addEventListener('keydown', event => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (event.key === 'ArrowRight' || event.key === 'PageDown') go(current + 1);
    if (event.key === 'ArrowLeft' || event.key === 'PageUp') go(current - 1);
    if (event.key === 'Home') go(0);
    if (event.key === 'End') go(total - 1);
  });

  // Horizontal swipes navigate; vertical page scrolling remains native on phones and iPads.
  let touchStart = null;
  document.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) { touchStart = null; return; }
    const target = event.target;
    if (target.closest('button, a, video, select, input, textarea')) { touchStart = null; return; }
    const t = event.touches[0]; touchStart = { x: t.clientX, y: t.clientY };
  }, { passive: true });
  document.addEventListener('touchend', event => {
    if (!touchStart) return;
    const t = event.changedTouches[0], dx = t.clientX - touchStart.x, dy = t.clientY - touchStart.y;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.35) go(current + (dx < 0 ? 1 : -1));
    touchStart = null;
  }, { passive: true });

  document.querySelectorAll('.postcard').forEach(card => card.addEventListener('click', () => {
    document.getElementById('postcardMessage').textContent = card.dataset.note;
    document.querySelectorAll('.postcard').forEach(item => item.classList.toggle('picked', item === card));
  }));
  const secret = 'Loveeey, I know two days can pass quickly, but I still found myself missing you in the smallest moments. I hope you had fun, made beautiful memories, and came home with a happy heart. I am so proud of you for going on this adventure. Now that you are back, let me have my favorite view again: you, right in front of me. I love you. ♡';
  const envelope = document.getElementById('envelope');
  document.getElementById('openSecret').addEventListener('click', () => {
    envelope.classList.add('open');
    document.getElementById('secretText').textContent = secret;
    document.getElementById('openSecret').textContent = 'NOTE OPENED ♡';
  });
  if (video) {
    video.addEventListener('loadedmetadata', () => { if (videoError) videoError.hidden = true; });
    video.addEventListener('error', () => {
      if (!videoError) return;
      const code = video.error ? video.error.code : 0;
      videoError.textContent = (code === 4 ? 'Video format or file is unsupported. ' : 'Video could not be loaded. ') + 'Make sure Greetings_under_25MB.mp4 is beside index.html.';
      videoError.hidden = false;
    });
    video.addEventListener('play', () => { if (audio && !audio.paused) { musicPausedForVideo = true; audio.pause(); } });
    video.addEventListener('pause', () => { if (musicPausedForVideo) resumeMusic(); });
    video.addEventListener('ended', () => { if (musicPausedForVideo) resumeMusic(); });
    video.load();
  }

  document.querySelectorAll('.trail-stop').forEach(button => button.addEventListener('click', () => {
    document.getElementById('trailMessage').textContent = button.dataset.trail;
    document.querySelectorAll('.trail-stop').forEach(item => item.classList.toggle('visited', item === button || item.classList.contains('visited')));
  }));
  document.querySelectorAll('.choice-card').forEach(button => button.addEventListener('click', () => {
    document.getElementById('choiceAnswer').textContent = button.dataset.answer;
    document.querySelectorAll('.choice-card').forEach(item => item.classList.toggle('chosen', item === button));
  }));
  document.querySelectorAll('.memory-node').forEach(button => button.addEventListener('click', () => {
    document.getElementById('memoryText').textContent = button.dataset.memory;
    document.querySelectorAll('.memory-node').forEach(item => item.classList.toggle('chosen', item === button));
  }));
  document.querySelectorAll('.promise-leaf').forEach(button => button.addEventListener('click', () => {
    document.getElementById('promiseText').textContent = button.dataset.promise;
    button.classList.toggle('kept');
  }));

  const hugButton = document.getElementById('hugButton');
  let hugTimer = null, hugDone = false;
  function beginHug(event) {
    event.preventDefault(); hugDone = false;
    hugButton.classList.add('holding');
    document.getElementById('hugMessage').textContent = 'Squeezing you gently… ♡';
    hugTimer = window.setTimeout(() => {
      hugDone = true;
      document.getElementById('hugHeart').classList.add('hug-beat');
      document.getElementById('hugMessage').textContent = 'HUG DELIVERED! I missed you, Loveeey. One more, please. 🥹♡';
      hugButton.textContent = 'HUG SENT ♡';
      for (let i = 0; i < 12; i++) {
        const heart = document.createElement('span'); heart.className = 'floating-heart'; heart.textContent = i % 2 ? '♡' : '✦';
        heart.style.setProperty('--drift', `${(Math.random() - .5) * 180}px`);
        heart.style.setProperty('--delay', `${Math.random() * .4}s`);
        document.querySelector('.hug-stage').appendChild(heart);
        window.setTimeout(() => heart.remove(), 2200);
      }
    }, 1100);
  }
  function endHug() {
    window.clearTimeout(hugTimer); hugButton.classList.remove('holding');
    if (!hugDone) document.getElementById('hugMessage').textContent = "That is a tiny hug. Hold a little longer next time. ♡";
  }
  hugButton.addEventListener('pointerdown', beginHug);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(type => hugButton.addEventListener(type, endHug));
  hugButton.addEventListener('contextmenu', event => event.preventDefault());

  prev.disabled = true;
  fill.style.width = `${100 / total}%`;
  if (jump) jump.value = '0';
  count.textContent = `01 / ${pad(total)}`;
  updateSound();
})();
