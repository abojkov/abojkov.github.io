// Christmas design, revert this whole commit in February 2027
(() => {
  const snow = document.querySelector('.christmas-snow');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!snow || reducedMotion.matches) return;

  const flakeCount = 32;
  const flakes = document.createDocumentFragment();

  for (let i = 0; i < flakeCount; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'christmas-snowflake';
    flake.style.setProperty('--flake-left', `${Math.random() * 100}vw`);
    flake.style.setProperty('--flake-size', `${2 + Math.random() * 4}px`);
    flake.style.setProperty('--fall-duration', `${12 + Math.random() * 14}s`);
    flake.style.setProperty('--fall-delay', `${-Math.random() * 26}s`);
    flake.style.setProperty('--flake-drift', `${-35 + Math.random() * 70}px`);
    flake.style.setProperty('--flake-opacity', `${0.25 + Math.random() * 0.45}`);
    flakes.appendChild(flake);
  }

  snow.appendChild(flakes);
})();
