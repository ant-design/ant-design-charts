import { escapeHtml as h } from './routes.ts';
import type { Labels } from './types.ts';

interface Category {
  id: string;
  label: string;
}

interface GalleryCard {
  title: string;
  href: string;
  category: string;
  image?: string;
  description?: string;
  tags?: string[];
  anchor?: string;
  linkAnchor?: string;
}

export function renderGallery(labels: Labels, categories: Category[], cards: GalleryCard[], empty?: string) {
  return `<section class="chart-gallery" ${empty ? 'data-component-gallery' : 'data-gallery'}>
  <div class="gallery-filters" role="group" aria-label="${h(labels.categories)}" hidden>
    <button type="button" data-filter="" aria-pressed="true">${h(labels.all)}</button>
    ${categories.map(({ id, label }) => `<button type="button" data-filter="${h(id)}" aria-pressed="false">${h(label)}</button>`).join('')}
  </div>
  <div class="gallery-grid">${cards.map((card) => `<article class="gallery-card" data-category="${h(card.category)}"${card.anchor ? ` id="${h(card.anchor)}"` : ''}>
    <a href="${h(card.href)}"${card.linkAnchor ? ` id="${h(card.linkAnchor)}"` : ''}>
      <div class="gallery-copy"><h2>${h(card.title)}</h2>${card.description ? `<p>${h(card.description)}</p>` : ''}</div>
      ${card.image ? `<img src="${h(card.image)}" alt="" width="640" height="400" loading="lazy" decoding="async">` : ''}
      ${card.tags?.length ? `<ul class="gallery-tags">${card.tags.map((tag) => `<li>${h(tag)}</li>`).join('')}</ul>` : ''}
    </a>
  </article>`).join('')}</div>
  ${empty ? `<p class="gallery-empty" role="status" hidden>${h(empty)}</p>` : ''}
</section>`;
}
