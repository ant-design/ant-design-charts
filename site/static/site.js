for (const menu of document.querySelectorAll('.mobile-nav, .language-menu')) {
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });
}

const chapters = document.querySelector('[data-chapters]');
if (chapters) {
  const narrow = window.matchMedia('(max-width: 720px)');
  const updateChapters = () => { chapters.open = !narrow.matches; };
  updateChapters();
  narrow.addEventListener('change', updateChapters);
  chapters.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
}

const demoSet = document.querySelector('[data-demo-set]');
if (demoSet) {
  const demos = [...demoSet.querySelectorAll('.live-demo')];
  const links = [...demoSet.querySelectorAll('.demo-tabs a')];
  const language = document.querySelector('[data-language]');
  const translation = language?.href;
  const updateDemo = () => {
    const selected = demos.find((demo) => '#' + demo.id === location.hash) ?? demos[0];
    for (const demo of demos) demo.hidden = demo !== selected;
    for (const link of links) {
      if (link.hash === '#' + selected.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    if (language) language.href = translation + location.hash;
  };
  updateDemo();
  window.addEventListener('hashchange', updateDemo);
}

for (const frame of document.querySelectorAll('[data-fit-preview]')) {
  frame.addEventListener('load', () => {
    const container = frame.contentDocument?.getElementById('container');
    if (!container) return;
    const size = new ResizeObserver(([entry]) => { frame.style.height = `${entry.contentRect.height + 12}px`; });
    const observe = () => {
      if (!container.firstElementChild) return;
      size.observe(container.firstElementChild);
      mount.disconnect();
    };
    const mount = new MutationObserver(observe);
    mount.observe(container, { childList: true });
    observe();
  });
}

if (navigator.clipboard) {
  for (const button of document.querySelectorAll('[data-copy-markdown], [data-copy-code], [data-copy-url]')) {
    const label = button.textContent;
    const source = button.closest('.docs-code')?.querySelector('code');
    const url = button.dataset.copyUrl ?? 'index.md';
    let reset;
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        const response = source ? undefined : await fetch(url);
        if (response && !response.ok) throw new Error('Source is unavailable.');
        await navigator.clipboard.writeText(source?.textContent ?? await response.text());
        button.textContent = button.dataset.copied;
        clearTimeout(reset);
        reset = setTimeout(() => { button.textContent = label; }, 2000);
      } catch {
        if (source) window.getSelection()?.selectAllChildren(source);
        else location.assign(url);
      }
    });
  }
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
  });
}
