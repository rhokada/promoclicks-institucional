/**
 * PromoClicks — Bloco de leituras relacionadas (links internos por cluster)
 * Renderiza as leituras definidas em src/config/contentClusters.mjs para páginas comerciais e cases.
 */

import { getPageReading } from '../config/contentClusters.mjs';

export function renderRelatedReading(path) {
  const reading = getPageReading(path);
  if (!reading || !reading.links.length) return '';

  const itemsHtml = reading.links
    .map(
      (link) => `
            <li>
              <a class="related-reading__item" href="${link.href}">
                <span class="related-reading__kind">${link.kind}</span>
                <strong class="related-reading__name">${link.title}</strong>
                <span class="related-reading__desc">${link.desc}</span>
              </a>
            </li>`
    )
    .join('');

  const chipsHtml = reading.chips && reading.chips.length
    ? `
          <div class="related-reading__chips">
            <span class="related-reading__chips-label">${reading.chipsLabel}</span>
            ${reading.chips.map((chip) => `<a class="related-reading__chip" href="${chip.href}">${chip.label}</a>`).join('\n            ')}
          </div>`
    : '';

  return `
    <!-- Leituras relacionadas (cluster de conteúdo) -->
    <section class="section surface-warm related-reading-section" aria-labelledby="related-reading-title">
      <div class="container">
        <div class="related-reading">
          <h2 class="related-reading__title" id="related-reading-title">${reading.heading}</h2>
          <p class="related-reading__intro">${reading.intro}</p>
          <ul class="related-reading__list">${itemsHtml}
          </ul>${chipsHtml}
        </div>
      </div>
    </section>
  `;
}
