// Christmas design, revert this whole commit in February 2027
// Also revert this commit
(() => {
  const snow = document.querySelector('.christmas-snow');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!snow || reducedMotion.matches) return;

  // Keep the number of animated layers low on phones, where each flake adds
  // compositing work while the page is scrolling.
  const isMobile = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
  const flakeCount = isMobile ? 20 : 56;
  const flakes = document.createDocumentFragment();

  for (let i = 0; i < flakeCount; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'christmas-snowflake';
    flake.textContent = '❄';
    flake.style.setProperty('--flake-left', `${Math.random() * 100}vw`);
    const flakeSize = isMobile ? 8 + Math.random() * 5 : 12 + Math.random() * 8;
    flake.style.setProperty('--flake-size', `${flakeSize}px`);
    flake.style.setProperty('--fall-duration', `${14 + Math.random() * 19}s`);
    flake.style.setProperty('--fall-delay', `${-Math.random() * 32}s`);
    flake.style.setProperty('--flake-drift', `${-55 + Math.random() * 110}px`);
    flake.style.setProperty('--flake-sway', `${8 + Math.random() * 24}px`);
    flake.style.setProperty('--flake-opacity', `${0.28 + Math.random() * 0.55}`);
    flake.style.setProperty('--flake-blur', `${Math.random() * 1.1}px`);
    flake.style.setProperty('--flake-glow', `${1 + Math.random() * 3}px`);
    flakes.appendChild(flake);
  }

  snow.appendChild(flakes);

  const updateFlakeColors = () => {
    snow.querySelectorAll('.christmas-snowflake').forEach((flake) => {
      const bounds = flake.getBoundingClientRect();
      const x = bounds.left + bounds.width / 2;
      const y = bounds.top + bounds.height / 2;
      const surface = document.elementFromPoint(x, y)?.closest('section, footer');
      const isDarkSurface = surface?.classList.contains('modern-hero')
        || surface?.classList.contains('site-footer');
      flake.style.color = isDarkSurface ? '#fff' : '#2f75bd';
    });
  };

  updateFlakeColors();
  window.setInterval(updateFlakeColors, 350);
})();
