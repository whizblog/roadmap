import { read, save, download } from './device.js';
let watched = read('roadmap:watching', []);
if (!Array.isArray(watched)) watched = [];
const buttons = [...document.querySelectorAll('[data-watch]')];
function update() {
  for (const b of buttons) {
    const on = watched.includes(b.dataset.watch);
    b.setAttribute('aria-pressed', String(on));
    b.textContent = on ? 'Watching' : 'Watch feature';
  }
  document.dispatchEvent(new Event('task:filter'));
}
for (const b of buttons)
  b.addEventListener('click', () => {
    watched = watched.includes(b.dataset.watch)
      ? watched.filter((s) => s !== b.dataset.watch)
      : [...watched, b.dataset.watch];
    save('roadmap:watching', watched);
    update();
  });
document.getElementById('roadmap-layout').addEventListener('click', (e) => {
  const on = document
    .querySelector('.roadmap-board')
    .classList.toggle('list-view');
  e.currentTarget.setAttribute('aria-pressed', String(on));
  e.currentTarget.textContent = on ? 'Board view' : 'List view';
});
for (const id of ['feature-search', 'watched-only'])
  document
    .getElementById(id)
    .addEventListener(id === 'feature-search' ? 'input' : 'change', update);
update();
