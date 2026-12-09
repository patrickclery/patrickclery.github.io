// Phone walk-through. Builds three step buttons in #walk-controls, which comes
// after the three phone screens in the page: under the phone on narrow
// screens, and placed beside it by the stylesheet on wide ones. Shows one
// screen at a time and marks the active button. Pressing a button announces
// the new screen in a polite live line and, below 800px where the buttons sit
// under the phone, scrolls the phone into view. It reads the page and writes
// the page; it keeps nothing, sends nothing, moves no focus and never
// advances by itself.
(() => {
  const walk = document.getElementById('mobile-walk');
  const controls = document.getElementById('walk-controls');
  if (!walk || !controls) {
    return;
  }

  const figures = Array.from(walk.querySelectorAll('.walk-figure'));
  if (figures.length === 0) {
    return;
  }

  // The queries are read when a button is pressed, not cached.
  const below800 = () => window.matchMedia('(max-width: 799px)').matches;
  const scrollBehavior = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';

  // Written empty first and then filled, so a repeat is announced too.
  const live = document.createElement('p');
  live.className = 'sr-only';
  live.setAttribute('aria-live', 'polite');

  const buttons = [];
  const select = (active, pressed) => {
    figures.forEach((figure, i) => {
      figure.hidden = i !== active;
    });
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === active ? 'true' : 'false');
    });
    if (!pressed) return;
    live.textContent = '';
    live.textContent = `Screen ${active + 1} of ${figures.length}: ${
      figures[active].getAttribute('data-label') ?? ''
    }`;
    if (below800()) {
      figures[active].scrollIntoView({
        block: 'nearest',
        behavior: scrollBehavior(),
      });
    }
  };

  const list = document.createElement('ol');
  list.className = 'walk-steps';
  figures.forEach((figure, i) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-controls', figure.id);
    const num = document.createElement('span');
    num.className = 'walk-num';
    num.textContent = String(i + 1);
    button.append(num, ` ${figure.getAttribute('data-label') ?? ''}`);
    button.addEventListener('click', () => select(i, true));
    buttons.push(button);
    item.append(button);
    list.append(item);
  });
  controls.append(list, live);

  walk.classList.add('is-enhanced');
  select(0, false);
})();
