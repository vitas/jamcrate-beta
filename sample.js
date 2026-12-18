(() => {
  const panel = document.querySelector('.sampler');
  const audio = panel.querySelector('audio');
  const toggle = panel.querySelector('.listen');
  const speed = panel.querySelector('.speed');
  const video = document.querySelector('#demo video');
  const rates = [1, 0.75, 0.5];
  panel.hidden = false;
  toggle.addEventListener('click', async () => {
    if (!audio.paused) return audio.pause();
    video.pause();
    try {
      await audio.play();
    } catch (error) {
      if (error.name !== 'AbortError') {
        panel.querySelector('output').textContent = '—';
        audio.controls = true;
        panel.replaceChildren(audio);
      }
    }
  });
  video.addEventListener('play', () => audio.pause());
  document.querySelector('.watch').addEventListener('click', () => {
    video.play().catch(() => video.focus());
  });
  speed.addEventListener('click', () => {
    audio.playbackRate = rates[(rates.indexOf(audio.playbackRate) + 1) % rates.length];
    speed.textContent = audio.playbackRate + '×';
  });
  audio.addEventListener('play', () => toggle.setAttribute('aria-pressed', 'true'));
  audio.addEventListener('pause', () => toggle.setAttribute('aria-pressed', 'false'));
  const time = panel.querySelector('output');
  audio.addEventListener('timeupdate', () => {
    time.textContent = '0:' + String(Math.floor(audio.currentTime)).padStart(2, '0');
    if (audio.duration) panel.style.setProperty('--pos', 100 * audio.currentTime / audio.duration + '%');
  });
})();
