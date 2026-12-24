/**
 * PromoClicks — Helpers compartilhados pelos renderizadores de página
 * (marca, datas, ícones, hero editorial e seção de FAQ com Schema.org FAQPage).
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { getCommercialWhatsappUrl } from '../config/siteConfig.mjs';
import { PAGE_FAQS } from '../config/faqConfig.mjs';

export const BRAND_HTML = '<span class="brand-name"><span class="brand-promo">Promo</span><span class="brand-clicks">Clicks</span></span>';

export function formatIsoDatePtBr(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || '';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

export function renderTimeStampBar(publishedAt, updatedAt, extraHtml = '') {
  const pubFormatted = formatIsoDatePtBr(publishedAt);
  const updFormatted = formatIsoDatePtBr(updatedAt || publishedAt);
  return `<div class="content-date-meta">
            <span>Publicado em <time datetime="${publishedAt}">${pubFormatted}</time></span>
            <span aria-hidden="true">·</span>
            <span>Atualizado em <time datetime="${updatedAt || publishedAt}">${updFormatted}</time></span>${extraHtml ? `\n            <span aria-hidden="true">·</span>\n            <span>${extraHtml}</span>` : ''}
          </div>`;
}

export const SERVICE_CARD_MEDIA = {
  'campanhas-coletivas': {
    slug: 'servicos-coletivas-comercio-local',
    alt: 'Galeria comercial com lojistas locais e clientes participando de campanha promocional coletiva'
  },
  'campanhas-exclusivas': {
    slug: 'servicos-exclusivas-flagship-store',
    alt: 'Loja flagship com atendimento consultivo e campanha promocional exclusiva para grande marca'
  },
  'inteligencia-de-dados': {
    slug: 'servicos-dados-analytics-varejo',
    alt: 'Painel analítico com métricas de participação, cadastro de cupons e ticket médio no varejo'
  }
};

export function renderBenefitIcon(name, { dark = false } = {}) {
  const icons = {
    trending: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    store: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/><path d="M10 20v-5h4v5"/></svg>',
    receipt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>',
    fileCheck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>',
    calculator: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/><line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/><line x1="8" y1="18" x2="12" y2="18"/><line x1="16" y1="18" x2="16.01" y2="18"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    target: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    qr: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M20 14v7"/><path d="M14 20h3"/></svg>',
    percent: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
    gift: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    chart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>'
  };
  const cls = dark ? 'benefit-icon-badge benefit-icon-badge--dark' : 'benefit-icon-badge';
  return `<span class="${cls}" aria-hidden="true">${icons[name] || icons.shield}</span>`;
}

export function renderEditorialHero({
  slug,
  alt,
  bodyHtml,
  extraClasses = '',
  belowCopyHtml = '',
  tag = 'section',
  width = 1200,
  height = 675
}) {
  return `
    <${tag} class="page-hero page-hero--centered${extraClasses ? ` ${extraClasses}` : ''}">
      <div class="hero-bg-media" aria-hidden="true">
        <picture>
          <source type="image/webp" srcset="/assets/images/editorial/${slug}-480w.webp 480w, /assets/images/editorial/${slug}-800w.webp 800w, /assets/images/editorial/${slug}-1200w.webp 1200w" sizes="100vw">
          <img src="/assets/images/editorial/${slug}.jpg" alt="${alt}" width="${width}" height="${height}" loading="eager" fetchpriority="high" class="hero-bg-media__img">
        </picture>
        <div class="hero-bg-scrim"></div>
      </div>
      <div class="container hero-centered-stack">
        <div class="hero-centered-copy">
          ${bodyHtml}
        </div>${belowCopyHtml ? `\n        ${belowCopyHtml}` : ''}
      </div>
    </${tag}>`;
}

export function renderPageFaqSection(routeKey, { surface = 'surface-light' } = {}) {
  const faq = PAGE_FAQS[routeKey];
  if (!faq || !Array.isArray(faq.items) || !faq.items.length) return '';

  const itemsHtml = faq.items
    .map(
      (item, idx) => `
        <details class="faq-item"${idx === 0 ? ' open' : ''}>
          <summary>${item.question}</summary>
          <div class="faq-answer">
            <p>${item.answer}</p>
          </div>
        </details>`
    )
    .join('');

  const waFaqUrl = getCommercialWhatsappUrl(
    `Olá! Estava lendo as perguntas frequentes (${routeKey}) e quero tirar uma dúvida com a equipe da PromoClicks.`
  );

  return `
    <!-- Perguntas Frequentes (FAQ com Schema.org FAQPage) -->
    <section class="section ${surface} faq-section" id="perguntas-frequentes" aria-labelledby="faq-heading">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="faq-heading">${faq.title}</h2>
          </div>
          <p>${faq.subtitle}</p>
        </div>

        <div class="faq-shell">
          <div class="faq-list">
            ${itemsHtml}
          </div>

          <div class="faq-cta-strip">
            <div class="faq-cta-strip__copy">
              <strong>Ainda tem alguma dúvida regulatória ou comercial?</strong>
              <span>Fale diretamente com nossos especialistas pelo WhatsApp ou consulte os termos técnicos no Glossário SPA/MF.</span>
            </div>
            <div class="cta-group">
              <a href="${waFaqUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm" data-track="faq_whatsapp_cta" data-track-label="${routeKey}">
                Tirar dúvida no WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a href="/glossario/" class="btn btn--outline btn--sm">Consultar Glossário SPA/MF</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
