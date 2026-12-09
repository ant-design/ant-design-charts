import { disposePreview, observePreview, showDemoError } from './demo-preview.js';

const demoSet = document.querySelector('[data-demo-set]');
if (demoSet) {
  const demos = [...demoSet.querySelectorAll('.live-demo')];
  const links = [...demoSet.querySelectorAll('.demo-tabs a')];
  const language = document.querySelector('[data-language]');
  const translation = language?.href;
  let active;
  const updateDemo = () => {
    const selected = demos.find((demo) => '#' + demo.id === location.hash) ?? demos[0];
    if (selected !== active) {
      if (active) disposePreview(active.querySelector('[data-demo-mount]'));
      active = selected;
      for (const demo of demos) demo.hidden = demo !== selected;
      const mount = selected.querySelector('[data-demo-mount]');
      observePreview(mount);
    }
    for (const link of links) {
      if (link.hash === '#' + selected.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    if (language) language.href = translation + location.hash;
  };
  for (const link of links) {
    link.addEventListener('click', (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.hash !== location.hash) history.pushState(null, '', link.hash);
      updateDemo();
    });
  }
  demoSet.dataset.active = '';
  updateDemo();
  window.addEventListener('hashchange', updateDemo);
}

for (const mount of document.querySelectorAll('[data-demo-mount]')) {
  if (!mount.closest('[data-demo-set]')) observePreview(mount);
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

for (const panel of document.querySelectorAll('[data-demo-editor]')) {
  const mount = panel.closest('.live-demo').querySelector('[data-demo-mount]');
  const edit = panel.querySelector('[data-demo-edit]');
  const pre = panel.querySelector(':scope > pre');
  let readSource = () => pre.querySelector('code').textContent;
  edit.hidden = false;
  edit.addEventListener('click', async () => {
    edit.disabled = true;
    try {
      const { mountEditor } = await import('/assets/demo-editor.js');
      readSource = mountEditor(panel, mount, pre, readSource());
      edit.hidden = true;
    } catch (error) {
      showDemoError(mount, error);
    } finally {
      edit.disabled = false;
    }
  });
  enableCopy(panel.querySelector('[data-demo-copy]'), () => readSource(), (error) => showDemoError(mount, error));
}

for (const button of document.querySelectorAll('[data-copy-url]')) {
  const url = button.dataset.copyUrl;
  enableCopy(button, async () => {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Source is unavailable.');
    return response.text();
  }, () => location.assign(url));
}

for (const gallery of document.querySelectorAll('[data-component-gallery]')) {
  const filters = gallery.querySelector('.gallery-filters');
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const cards = [...gallery.querySelectorAll('[data-category]')];
  const empty = gallery.querySelector('.gallery-empty');
  const selected = new Set();
  filters.hidden = false;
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
    for (const card of cards) {
      const categories = card.dataset.category.split(' ');
      card.hidden = ![...selected].every((value) => categories.includes(value));
    }
    empty.hidden = cards.some((card) => !card.hidden);
  });
}

const search = document.querySelector('[data-search]');
if (search) {
  const toggle = document.querySelector('[data-search-toggle]');
  const input = search.querySelector('[data-search-input]');
  const results = search.querySelector('[data-search-results]');
  let entries;
  toggle.hidden = false;
  search.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      search.close();
    }
  });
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
  });
}
