for (const button of document.querySelectorAll('[data-open]'))
  button.addEventListener('click', () =>
    document.getElementById(button.dataset.open).showModal(),
  );
for (const button of document.querySelectorAll('[data-close]'))
  button.addEventListener('click', () => button.closest('dialog').close());
const filter = document.getElementById('roadmap-filter');
if (filter) {
  function update() {
    let count = 0;
    for (const card of document.querySelectorAll('[data-feature]')) {
      card.hidden =
        (filter.value !== 'all' && card.dataset.theme !== filter.value) ||
        !card.textContent
          .toLowerCase()
          .includes(
            document.getElementById('feature-search').value.toLowerCase(),
          ) ||
        (document.getElementById('watched-only').checked &&
          card.querySelector('[data-watch]').getAttribute('aria-pressed') !==
            'true');
      if (!card.hidden) count++;
    }
    for (const column of document.querySelectorAll('.board-column'))
      column.querySelector('[data-stage-count]').textContent = [
        ...column.querySelectorAll('[data-feature]'),
      ].filter((c) => !c.hidden).length;
    document.getElementById('roadmap-count').textContent = count + ' items';
    document.getElementById('board-empty').hidden = count > 0;
  }
  filter.addEventListener('change', update);
  document.addEventListener('task:filter', update);
  update();
}
