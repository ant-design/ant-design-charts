import { escapeHtml as h } from './routes.ts';
import type { Labels } from './types.ts';

interface Category {
  id: string;
  label: string;
}

export interface GalleryCard {
  title: string;
  href: string;
  category: string;
  image?: string;
  tags?: string[];
}

function renderGrid(cards: GalleryCard[], titleLevel: 'h2' | 'h3') {
  const grouped = titleLevel === 'h3';
  return `<div class="gallery-grid">${cards.map((card) => {
    const cover = card.image ? `<img src="${h(card.image)}" alt="" width="640" height="400" loading="lazy" decoding="async">` : '';
    return `<article class="gallery-card" data-category="${h(card.category)}">
    <a href="${h(card.href)}">
      ${grouped && cover ? `<div class="gallery-media">${cover}</div>` : ''}
      <div class="gallery-copy"><${titleLevel}>${h(card.title)}</${titleLevel}></div>
      ${grouped ? '' : cover}
      ${card.tags?.length ? `<ul class="gallery-tags">${card.tags.map((tag) => `<li>${h(tag)}</li>`).join('')}</ul>` : ''}
    </a>
  </article>`;
  }).join('')}</div>`;
}

export function renderGroupedGallery(categories: Category[], cards: GalleryCard[]) {
  const groups = categories.map((category) => ({
    ...category, items: cards.filter((card) => card.category === category.id),
  })).filter(({ items }) => items.length);
  return `<div class="chart-gallery chart-gallery-grouped">${groups.map(({ id, label, items }) =>
    `<section class="gallery-group" aria-labelledby="gallery-${h(id)}">
      <h2 id="gallery-${h(id)}">${h(label)} <span>${items.length}</span></h2>
      ${renderGrid(items, 'h3')}
    </section>`).join('')}</div>`;
}

export function renderGallery(labels: Labels, categories: Category[], cards: GalleryCard[], empty: string) {
  return `<section class="chart-gallery" data-component-gallery>
  <div class="gallery-filters" role="group" aria-label="${h(labels.categories)}" hidden>
    <button type="button" data-filter="" aria-pressed="true">${h(labels.all)}</button>
    ${categories.map(({ id, label }) => `<button type="button" data-filter="${h(id)}" aria-pressed="false">${h(label)}</button>`).join('')}
  </div>
  ${renderGrid(cards, 'h2')}
  <p class="gallery-empty" role="status" hidden>${h(empty)}</p>
</section>`;
}
