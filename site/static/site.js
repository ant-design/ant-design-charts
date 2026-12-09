const header = document.querySelector('.home-page .site-header');
if (header) {
  const updateHeader = () => header.toggleAttribute('data-scrolled', window.scrollY > 24);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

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
  const sidebar = chapters.closest('.chapter-sidebar');
  const nav = chapters.querySelector('nav');
  const active = nav.querySelector('[aria-current="page"]');
  const narrow = window.matchMedia('(max-width: 720px)');
  const revealActive = () => {
    if (!chapters.open || !active) return;
    const scroller = narrow.matches ? nav : sidebar;
    const { top, bottom, height } = active.getBoundingClientRect();
    const bounds = scroller.getBoundingClientRect();
    if (top < bounds.top || bottom > bounds.bottom) {
      scroller.scrollTop += top - bounds.top - (scroller.clientHeight - height) / 2;
    }
  };
  const updateChapters = () => { chapters.open = !narrow.matches; };
  updateChapters();
  revealActive();
  chapters.addEventListener('toggle', revealActive);
  narrow.addEventListener('change', updateChapters);
}

const gallery = document.querySelector('[data-gallery]');
const filters = gallery?.querySelector('.gallery-filters');
if (filters) {
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const cards = [...gallery.querySelectorAll('[data-category]')];
  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      for (const card of cards) card.hidden = Boolean(button.dataset.filter) && card.dataset.category !== button.dataset.filter;
    });
  }
}

if (navigator.clipboard) {
  for (const button of document.querySelectorAll('[data-copy-markdown], [data-copy-code]')) {
    const label = button.textContent;
    const source = button.closest('.docs-code')?.querySelector('code');
    const markdown = new URL('index.md', location.href);
    let reset;
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        const response = source ? undefined : await fetch(markdown);
        if (response && !response.ok) throw new Error('Markdown source is unavailable.');
        await navigator.clipboard.writeText(source?.textContent ?? await response.text());
        button.textContent = button.dataset.copied;
        clearTimeout(reset);
        reset = setTimeout(() => { button.textContent = label; }, 2000);
      } catch {
        if (!source) location.assign(markdown);
        else window.getSelection()?.selectAllChildren(source);
      }
    });
  }
}
