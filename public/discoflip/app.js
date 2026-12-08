// App walk-through. Builds three step buttons in #walk-controls, which comes
// after the three phone screens in the page: under the phone on narrow
// screens, and placed beside it by the stylesheet on wide ones. Shows one
// screen at a time and marks the active button. It reads the page and writes
// the page; it keeps nothing, sends nothing, moves no focus and never
// advances by itself.
(() => {
  const walk = document.getElementById('app-walk');
  const controls = document.getElementById('walk-controls');
  if (!walk || !controls) {
    return;
  }

  const figures = Array.from(walk.querySelectorAll('.walk-figure'));
  if (figures.length === 0) {
    return;
  }

  const buttons = [];
  const select = (active) => {
    figures.forEach((figure, i) => {
      figure.hidden = i !== active;
    });
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === active ? 'true' : 'false');
    });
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
    button.addEventListener('click', () => select(i));
    buttons.push(button);
    item.append(button);
    list.append(item);
  });
  controls.append(list);

  walk.classList.add('is-enhanced');
  select(0);
})();
