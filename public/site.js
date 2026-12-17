document.addEventListener('click', async event => {
  const button = event.target.closest('.copy, .docs-copy');
  if (!button) return;
  const block = button.closest('.code, .docs-code');
  try {
    await navigator.clipboard.writeText(block.querySelector('pre').textContent);
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Copy failed';
  }
  setTimeout(() => { button.textContent = 'Copy'; }, 1500);
});

const search = document.getElementById('theme-search');
if (search) {
  const tone = document.getElementById('theme-tone');
  const count = document.getElementById('theme-count');
  const items = [...document.querySelectorAll('#theme-list > li')];
  const squash = text => text.toLowerCase().replace(/[^a-z0-9+]/g, '');

  const filter = () => {
    const query = squash(search.value);
    let shown = 0;
    for (const item of items) {
      const match = squash(item.textContent).includes(query)
        && (!tone.value || item.dataset.tone === tone.value);
      item.hidden = !match;
      if (match) shown += 1;
    }
    count.textContent = shown ? `${shown} ${shown === 1 ? 'theme' : 'themes'}` : 'No matching themes';
  };

  search.addEventListener('input', filter);
  tone.addEventListener('change', filter);
  search.form.addEventListener('submit', event => event.preventDefault());
  filter();
}
