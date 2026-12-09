import { observePreview, showDemoError } from './demo-preview.js';

for (const mount of document.querySelectorAll('[data-demo-mount]')) observePreview(mount);

const language = document.querySelector('[data-language]');
if (language) {
  const translation = language.href;
  const updateTranslation = () => {
    language.href = translation + (location.hash.startsWith('#example-') ? location.hash : '');
  };
  updateTranslation();
  window.addEventListener('hashchange', updateTranslation);
}

function enableCopy(button, readSource, handleError) {
  if (!navigator.clipboard) return;
  const label = button.textContent;
  let reset;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(await readSource());
      button.textContent = button.dataset.copied;
      clearTimeout(reset);
      reset = setTimeout(() => { button.textContent = label; }, 2000);
    } catch (error) {
      handleError(error);
    }
  });
}

const demoDialog = document.querySelector('[data-demo-dialog]');
const dialogBody = demoDialog?.querySelector('[data-demo-dialog-body]');
// G2's autoFit listens for window resize, including when only the workbench changes size.
const fitPreview = () => requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));

for (const panel of document.querySelectorAll('[data-demo-editor]')) {
  const workbench = panel.closest('.demo-workbench');
  const mount = workbench.querySelector('[data-demo-mount]');
  const details = panel.closest('details');
  const toolbar = workbench.querySelector('.demo-card-toolbar');
  const toggle = toolbar.querySelector('[data-demo-toggle]');
  const expandLabel = toggle.textContent;
  const run = toolbar.querySelector('[data-demo-run]');
  const wide = toolbar.querySelector('[data-demo-wide]');
  const pre = panel.querySelector(':scope > pre');
  let editor;
  let loading;
  const readSource = () => editor?.readSource() ?? pre.querySelector('code').textContent;
  const loadEditor = () => loading ??= import('/assets/demo-editor.js').then(({ mountEditor }) => {
    editor = mountEditor(panel, mount, pre, readSource(), run);
    return editor;
  }).catch((error) => {
    loading = undefined;
    showDemoError(mount, error);
  });
  const updateToggle = () => {
    toggle.setAttribute('aria-expanded', String(details.open));
    toggle.textContent = details.open ? toggle.dataset.collapseLabel : expandLabel;
    if (details.open) loadEditor();
  };
  details.querySelector('summary').hidden = true;
  toolbar.hidden = false;
  toggle.addEventListener('click', () => { details.open = !details.open; });
  details.addEventListener('toggle', updateToggle);
  run.addEventListener('click', async () => {
    if (!editor) details.open = true;
    const ready = await loadEditor();
    ready?.runCode();
  });
  updateToggle();
  enableCopy(toolbar.querySelector('[data-demo-copy]'), readSource, (error) => showDemoError(mount, error));
  wide.addEventListener('click', () => {
    if (demoDialog.open) return;
    const wasOpen = details.open;
    const spacer = document.createElement('div');
    spacer.style.height = `${workbench.getBoundingClientRect().height}px`;
    workbench.before(spacer);
    dialogBody.append(workbench);
    details.open = true;
    demoDialog.showModal();
    fitPreview();
    demoDialog.addEventListener('close', () => {
      spacer.replaceWith(workbench);
      details.open = wasOpen;
      wide.focus({ preventScroll: true });
      fitPreview();
    }, { once: true });
  });
}

for (const gallery of document.querySelectorAll('[data-component-gallery]')) {
  const filters = gallery.querySelector('.gallery-filters');
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const cards = [...gallery.querySelectorAll('[data-category]')];
  const searchInput = gallery.querySelector('[data-gallery-search]');
  const empty = gallery.querySelector('.gallery-empty');
  const selected = new Set();
  filters.hidden = false;
  const filterCards = () => {
    const query = searchInput?.value.trim().toLowerCase();
    for (const card of cards) {
      const categories = card.dataset.category.split(' ');
      const matchingCategory = !selected.size || categories.some((value) => selected.has(value));
      card.hidden = !matchingCategory || Boolean(query && !card.textContent.toLowerCase().includes(query));
    }
    empty.hidden = cards.some((card) => !card.hidden);
  };
  if (searchInput) {
    searchInput.closest('label').hidden = false;
    searchInput.addEventListener('input', filterCards);
  }
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    const category = button.dataset.filter;
    if (!category) selected.clear();
    else if (selected.has(category)) selected.delete(category);
    else selected.add(category);
    for (const item of buttons) {
      const value = item.dataset.filter;
      item.setAttribute('aria-pressed', String(value ? selected.has(value) : !selected.size));
    }
    filterCards();
  });
}

const search = document.querySelector('[data-search]');
if (search) {
  const toggle = document.querySelector('[data-search-toggle]');
  const input = search.querySelector('[data-search-input]');
  const results = search.querySelector('[data-search-results]');
  let entries;
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    search.showModal();
    entries ??= fetch(search.dataset.index).then((response) => response.json()).catch(() => {
      entries = undefined;
      return [];
    });
  });
  input.addEventListener('input', async () => {
    const value = input.value;
    const query = value.trim().toLowerCase();
    const choices = await entries;
    if (value !== input.value) return;
    const matches = query ? choices?.filter(({ title, detail }) =>
      `${title} ${detail ?? ''}`.toLowerCase().includes(query)).slice(0, 12) : [];
    results.replaceChildren(...(matches ?? []).map(({ title, href, detail }) => {
      const result = document.createElement('li');
      const link = document.createElement('a');
      link.href = href;
      link.textContent = title;
      if (detail) {
        const group = document.createElement('small');
        group.textContent = detail;
        link.append(group);
      }
      link.addEventListener('click', () => search.close());
      result.append(link);
      return result;
    }));
    results.scrollTop = 0;
  });
}
