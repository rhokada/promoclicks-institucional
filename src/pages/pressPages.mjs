/**
 * PromoClicks — PromoClicks na Mídia (prévias de reportagens e página /na-midia/)
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG, getCommercialWhatsappUrl } from '../config/siteConfig.mjs';
import { PRESS_ARTICLES } from '../config/pressConfig.mjs';
import { BRAND_HTML, renderEditorialHero } from './pageHelpers.mjs';

export function renderPressPreviewMedia(item, trackContext) {
  const logoBadgeClass =
    item.logoTheme === 'dark'
      ? 'press-logo-badge press-logo-badge--dark'
      : 'press-logo-badge press-logo-badge--light';

  return `
    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="press-preview-media" aria-label="Prévia da matéria no ${item.outlet}: ${item.title}" data-track="${trackContext}" data-track-label="${item.id}-media">
      <picture>
        <source type="image/webp" srcset="/assets/images/press/${item.previewSlug}-480w.webp 480w, /assets/images/press/${item.previewSlug}-800w.webp 800w" sizes="(max-width: 900px) 100vw, 50vw">
        <img src="/assets/images/press/${item.previewSlug}.jpg" alt="${item.previewAlt}" width="800" height="450" loading="lazy" decoding="async" class="press-preview-media__img">
      </picture>
      <div class="press-preview-media__overlay" aria-hidden="true"></div>
      <div class="press-preview-media__meta">
        <span class="press-preview-media__badge">${item.category} · ${item.publishedLabel}</span>
      </div>
      <div class="${logoBadgeClass}">
        <picture>
          <source type="image/webp" srcset="${item.logoWebp}">
          <img src="${item.logoFallback}" alt="${item.logoAlt}" width="${item.logoWidth}" height="${item.logoHeight}" loading="lazy" decoding="async" class="press-logo-badge__img">
        </picture>
      </div>
    </a>
  `;
}

export function getNaMidiaContent() {
  const h1 = SITE_CONFIG.routes['/na-midia/'].h1;
  const pressWaUrl = getCommercialWhatsappUrl(
    'Olá! Vi as reportagens da PromoClicks na Mídia e gostaria de conversar com a equipe.'
  );

  const pressDirectoryRows = PRESS_ARTICLES.map((item) => `
    <tr>
      <td><strong>${item.outlet}</strong><br><span style="font-size: 0.85rem; color: var(--color-text-muted);">${item.location}</span></td>
      <td><time datetime="${item.publishedAt}">${item.publishedLabel}</time></td>
      <td><span class="client-evidence-badge">${item.editorialNature || 'Publicação editorial'}</span></td>
      <td>${item.title}</td>
      <td><a href="${item.url}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;" data-track="press_external_click" data-track-label="${item.id}-table">Ler matéria ↗</a></td>
    </tr>`).join('');

  const pressCardsHtml = PRESS_ARTICLES.map((item) => `
    <article class="press-card">
      ${renderPressPreviewMedia(item, 'press_external_click')}
      <div class="press-card__body">
        <div class="press-card__head">
          <div>
            <span class="press-card__outlet">${item.outlet}</span>
            <span class="press-card__location">${item.location}</span>
          </div>
          <div class="press-card__meta">
            <span class="press-card__category">${item.editorialNature || item.category}</span>
            <time class="press-card__date" datetime="${item.publishedAt}">${item.publishedLabel}</time>
          </div>
        </div>

        <h3 class="press-card__title">
          <a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.title}</a>
        </h3>

        <p class="press-card__summary">${item.summary}</p>
        <p class="press-preview-snippet"><strong>Prévia da matéria:</strong> ${item.previewExcerpt}</p>

        <blockquote class="press-card__quote">
          “${item.quote}”
          <footer class="press-card__quote-author">— ${item.quoteAuthor}</footer>
        </blockquote>

        <ul class="press-card__highlights">
          ${item.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>

        <div class="press-card__actions">
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm" data-track="press_external_click" data-track-label="${item.id}">
            Ler publicação completa no ${item.outlet} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  `).join('');

  return `
    <!-- Hero Institucional: PromoClicks na Mídia -->
    ${renderEditorialHero({
      slug: 'hero-na-midia',
      alt: 'Redação e estúdio editorial de imprensa cobrindo iniciativas de marketing promocional da PromoClicks',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Acompanhe matérias, entrevistas e colunas publicadas na imprensa regional e nacional sobre como a ${BRAND_HTML} democratiza campanhas promocionais regulamentadas pela SPA/MF para pequenas e médias empresas brasileiras.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="${pressWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="press_hero_whatsapp">
              Falar no WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a href="/quem-somos/" class="btn btn--secondary">Conhecer a PromoClicks</a>
          </div>`
    })}

    <!-- Ficha Resumida e Reportagens Publicadas -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Registro de publicações na imprensa</h2>
          </div>
          <p>
            Identificamos claramente o veículo, a data, a natureza editorial de cada publicação (reportagem jornalística ou coluna editorial) e o link direto de origem.
          </p>
        </div>

        <div class="table-wrapper" style="margin-bottom: 2rem;">
          <table class="comparison-table">
            <thead>
              <tr>
                <th scope="col">Veículo</th>
                <th scope="col">Data</th>
                <th scope="col">Natureza</th>
                <th scope="col">Manchete</th>
                <th scope="col">Acesso</th>
              </tr>
            </thead>
            <tbody>
              ${pressDirectoryRows}
            </tbody>
          </table>
        </div>

        <div class="press-grid">
          ${pressCardsHtml}
        </div>
      </div>
    </section>

    <!-- Assessoria de Imprensa e Referências Oficiais -->
    <section class="section surface-warm">
      <div class="container">
        <div class="press-kit-card">
          <div class="press-kit-grid">
            <div>
              <h2>Assessoria de imprensa e informações institucionais</h2>
              <p>
                Jornalistas, colunistas e veículos de comunicação interessados em dados sobre o mercado de promoções comerciais legalizadas (SPA/MF), campanhas coletivas para PMEs ou entrevistas com o fundador e CEO <strong>${SITE_CONFIG.ceo.name}</strong> podem utilizar nossos canais oficiais.
              </p>
              <div class="cta-group" style="margin-top: 1.5rem;">
                <a href="mailto:${SITE_CONFIG.channels.commercialEmail}?subject=Imprensa%20e%20Entrevistas%20-%20PromoClicks" class="btn btn--primary" data-track="mailto_proposal_click" data-track-label="press_kit_email">
                  Enviar e-mail para imprensa <span aria-hidden="true">↗</span>
                </a>
                <a href="${SITE_CONFIG.ceo.authorPath}" class="btn btn--outline">Biografia de ${SITE_CONFIG.ceo.name} <span aria-hidden="true">→</span></a>
                <a href="/cases/" class="btn btn--outline">Cases operacionais <span aria-hidden="true">→</span></a>
              </div>
            </div>
            <div>
              <article class="card">
                <h3>Dados corporativos verificados</h3>
                <ul class="press-card__highlights">
                  <li><strong>Marca:</strong> PromoClicks (BIG DATA HELIX TECNOLOGIA LTDA)</li>
                  <li><strong>CNPJ:</strong> 26.702.873/0001-30 · Fundada em 2016</li>
                  <li><strong>Porta-voz oficial:</strong> ${SITE_CONFIG.ceo.name} (${SITE_CONFIG.ceo.jobTitle})</li>
                  <li><strong>E-mail oficial:</strong> ${SITE_CONFIG.channels.commercialEmail}</li>
                  <li><strong>WhatsApp comercial:</strong> ${SITE_CONFIG.channels.whatsappCommercialDisplay}</li>
                </ul>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
