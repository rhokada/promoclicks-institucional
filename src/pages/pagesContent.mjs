/**
 * PromoClicks — Conteúdo Editorial e Arquitetura de Conversão de Todas as Páginas
 * Rigorosamente alinhado ao Manual de Marca (Documento 1) e à Textualização (Documento 2).
 */

import { SITE_CONFIG, getCommercialWhatsappUrl } from '../config/siteConfig.mjs';
import { PRESS_ARTICLES } from '../config/pressConfig.mjs';
import { PAGE_FAQS } from '../config/faqConfig.mjs';
import { NATAL_PREMIADO_2026, getCampaignPhase } from '../config/campaignConfig.mjs';
import { ROI_DEFAULTS, ROI_SEGMENTS, calculateRoiScenario } from '../config/roiCalculatorConfig.mjs';
import { BLOG_CATEGORIES, BLOG_POSTS, CLIENT_LOGOS, getBlogPostBySlug } from '../config/blogConfig.mjs';
import { GLOSSARY_TERMS, GLOSSARY_FAQS } from '../config/glossaryConfig.mjs';
import { CASES_CATALOG, getCaseBySlug } from '../config/casesConfig.mjs';
import {
  renderResponsiveImage,
  renderClientLogosTrustStrip
} from '../components/layoutComponents.mjs';
import {
  renderArchitecturePipeline,
  renderAuthorityPillars,
  renderCaseMetricsComparison,
  renderNatalTimeline,
  renderSolutionsMatrix,
  renderVisualHowItWorks,
} from '../components/interactiveComponents.mjs';

export const BRAND_HTML = '<span class="brand-name"><span class="brand-promo">Promo</span><span class="brand-clicks">Clicks</span></span>';

const SERVICE_CARD_MEDIA = {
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

function renderBenefitIcon(name, { dark = false } = {}) {
  const icons = {
    trending: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    store: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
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

function renderPageFaqSection(routeKey, { surface = 'surface-light' } = {}) {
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

export function renderRoiSimulatorSection({ isHome = false } = {}) {
  const fmtCurrency = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  });
  const fmtInt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

  const initialSeg = ROI_SEGMENTS[0];
  const initialCalc = calculateRoiScenario({
    monthlyRevenue: initialSeg.monthlyRevenue,
    averageTicket: initialSeg.averageTicket,
    ...ROI_DEFAULTS
  });
  const initialMultiple = initialCalc.planCost > 0
    ? (initialCalc.extraMargin / initialCalc.planCost).toFixed(1).replace('.', ',')
    : '0,0';
  const initialBarMax = Math.max(initialCalc.revenueIncrease, initialCalc.extraMargin, initialCalc.planCost, 1);
  const initialPlanPct = Math.max(8, Math.round((initialCalc.planCost / initialBarMax) * 100));
  const initialMarginPct = Math.max(8, Math.round((initialCalc.extraMargin / initialBarMax) * 100));
  const initialRevPct = Math.max(8, Math.round((initialCalc.revenueIncrease / initialBarMax) * 100));

  const segmentOptions = ROI_SEGMENTS.map(
    (seg, idx) => `<option value="${seg.id}"${idx === 0 ? ' selected' : ''}>${seg.name}</option>`
  ).join('\n                ');

  const quickPresets = [
    { id: 'minimercado', label: 'Minimercado' },
    { id: 'supermercado', label: 'Supermercado' },
    { id: 'farmacia', label: 'Farmácia' },
    { id: 'posto-de-combustiveis', label: 'Posto' },
    { id: 'loja-de-roupas', label: 'Moda' },
    { id: 'pet-shop', label: 'Pet Shop' }
  ];

  const quickPresetButtons = quickPresets
    .map(
      (preset, idx) =>
        `<button type="button" class="roi-preset-chip${idx === 0 ? ' is-selected' : ''}" data-roi-load="${preset.id}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${preset.label}</button>`
    )
    .join('\n                ');

  const embeddedConfig = JSON.stringify({
    defaults: ROI_DEFAULTS,
    segments: ROI_SEGMENTS
  }).replace(/</g, '\\u003c');

  const sectionSurface = isHome ? 'surface-warm' : 'surface-light';
  const headingTitle = isHome
    ? 'Simule o ROI estimado da campanha para o seu segmento'
    : 'Simule os resultados estimados para o seu estabelecimento';
  const headingDesc = isHome
    ? 'Selecione um dos 24 segmentos de referência ou personalize faturamento, ticket médio e margem para projetar o impacto financeiro da campanha na sua loja.'
    : 'Altere qualquer campo para recalcular instantaneamente em seu navegador. Nenhuma informação digitada é enviada para servidores externos.';
  const secondaryCta = isHome
    ? '<a href="/calculadora-roi/" class="btn btn--outline" data-track="home_roi_table_cta">Ver tabela completa dos 24 segmentos <span aria-hidden="true">→</span></a>'
    : '<a href="/servicos/campanhas-coletivas/" class="btn btn--outline">Ver Campanhas Coletivas</a>';

  return `
    <!-- Simulador Interativo de ROI -->
    <section class="section ${sectionSurface}" id="roi-calculator-app">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>${headingTitle}</h2>
          </div>
          <p>${headingDesc}</p>
        </div>

        <script type="application/json" id="roi-segments-data">${embeddedConfig}</script>

        <div class="roi-quick-presets" role="group" aria-label="Atalhos rápidos de segmento para simulação">
          <span class="roi-quick-presets__label">Simulação rápida:</span>
          ${quickPresetButtons}
        </div>

        <div class="roi-layout">
          <!-- Coluna de Entradas -->
          <div class="roi-panel">
            <div class="roi-panel__header">
              <h3>Premissas da simulação</h3>
              <button type="button" class="btn btn--outline btn--sm" id="roi-reset-btn">Restaurar padrão</button>
            </div>

            <div class="roi-form-section">
              <p class="roi-form-section__title">1. Perfil do seu negócio</p>
              <div class="form-grid">
                <div class="form-field form-field--full">
                  <label for="roi-segment">Segmento comercial de referência</label>
                  <select id="roi-segment" class="form-control">
                    ${segmentOptions}
                    <option value="personalizado">Personalizado (valores editados manualmente)</option>
                  </select>
                </div>

                <div class="form-field">
                  <label for="roi-revenue">Faturamento mensal (R$)</label>
                  <input type="number" id="roi-revenue" class="form-control" min="0" step="1000" value="${initialSeg.monthlyRevenue}">
                </div>

                <div class="form-field">
                  <label for="roi-ticket">Ticket médio atual (R$)</label>
                  <input type="number" id="roi-ticket" class="form-control" min="1" step="1" value="${initialSeg.averageTicket}">
                </div>
              </div>
            </div>

            <div class="roi-form-section">
              <p class="roi-form-section__title">2. Premissas da campanha e investimento</p>
              <div class="form-grid">
                <div class="form-field">
                  <label for="roi-sales-lift">Aumento estimado de vendas (%)</label>
                  <div class="roi-range-wrap">
                    <input type="range" id="roi-sales-lift-range" class="roi-range-input" min="1" max="30" step="0.5" value="${ROI_DEFAULTS.salesLiftPct}" aria-label="Controle deslizante de aumento estimado de vendas em porcentagem">
                    <input type="number" id="roi-sales-lift" class="form-control" min="0" step="0.5" value="${ROI_DEFAULTS.salesLiftPct}">
                  </div>
                </div>

                <div class="form-field">
                  <label for="roi-margin">Margem de contribuição estimada (%)</label>
                  <div class="roi-range-wrap">
                    <input type="range" id="roi-margin-range" class="roi-range-input" min="5" max="70" step="1" value="${ROI_DEFAULTS.contributionMarginPct}" aria-label="Controle deslizante de margem de contribuição em porcentagem">
                    <input type="number" id="roi-margin" class="form-control" min="0" max="100" step="1" value="${ROI_DEFAULTS.contributionMarginPct}">
                  </div>
                </div>

                <div class="form-field">
                  <label for="roi-plan-cost">Valor simulado do plano / ação (R$)</label>
                  <input type="number" id="roi-plan-cost" class="form-control" min="1" step="10" value="${ROI_DEFAULTS.planCost}">
                </div>

                <div class="form-field">
                  <label for="roi-ticket-activation">Transações com aumento do ticket (%)</label>
                  <input type="number" id="roi-ticket-activation" class="form-control" min="0" max="100" step="1" value="${ROI_DEFAULTS.ticketActivationPct}">
                </div>

                <div class="form-field form-field--full">
                  <label for="roi-ticket-lift">Aumento percentual no ticket médio (%)</label>
                  <input type="number" id="roi-ticket-lift" class="form-control" min="0" step="0.5" value="${ROI_DEFAULTS.ticketLiftPct}">
                </div>
              </div>
            </div>

            <p class="roi-inline-disclosure">
              Estimativa matemática editável com premissas ilustrativas (${ROI_DEFAULTS.salesLiftPct}% de aumento de vendas, ${ROI_DEFAULTS.contributionMarginPct}% de margem e investimento simulado de ${fmtCurrency.format(ROI_DEFAULTS.planCost)}). Não constitui garantia de retorno financeiro.
            </p>
          </div>

          <!-- Coluna de Resultados -->
          <div class="roi-results-col">
            <div class="roi-results-card roi-results-card--primary">
              <div class="roi-live-bar">
                <span class="roi-live-dot" aria-hidden="true"></span>
                <span>Simulação ao vivo · <strong id="roi-out-segment-name">${initialSeg.name}</strong></span>
              </div>
              <h3>Impacto estimado em vendas e ROI</h3>

              <div class="roi-highlight-box">
                <div>
                  <span class="roi-highlight-label">ROI Estimado sobre o Investimento</span>
                  <span class="roi-multiple-pill" id="roi-out-multiple">${initialMultiple}x retorno sobre o plano</span>
                </div>
                <strong class="roi-highlight-value" id="roi-out-roi-pct">${fmtInt.format(Math.round(initialCalc.roiPct))}%</strong>
              </div>

              <div class="roi-visual-bars" aria-label="Comparativo proporcional entre investimento, margem extra e faturamento adicional">
                <div class="roi-bar-row">
                  <div class="roi-bar-head">
                    <span>Investimento simulado</span>
                    <strong id="roi-bar-plan-val">${fmtCurrency.format(initialCalc.planCost)}</strong>
                  </div>
                  <div class="roi-bar-track">
                    <div class="roi-bar-fill roi-bar-fill--plan" id="roi-bar-plan" style="width: ${initialPlanPct}%;"></div>
                  </div>
                </div>
                <div class="roi-bar-row">
                  <div class="roi-bar-head">
                    <span>Margem extra estimada</span>
                    <strong id="roi-bar-margin-val">${fmtCurrency.format(initialCalc.extraMargin)}</strong>
                  </div>
                  <div class="roi-bar-track">
                    <div class="roi-bar-fill roi-bar-fill--margin" id="roi-bar-margin" style="width: ${initialMarginPct}%;"></div>
                  </div>
                </div>
                <div class="roi-bar-row">
                  <div class="roi-bar-head">
                    <span>Aumento de faturamento</span>
                    <strong id="roi-bar-revenue-val">${fmtCurrency.format(initialCalc.revenueIncrease)}</strong>
                  </div>
                  <div class="roi-bar-track">
                    <div class="roi-bar-fill roi-bar-fill--revenue" id="roi-bar-revenue" style="width: ${initialRevPct}%;"></div>
                  </div>
                </div>
              </div>

              <div class="roi-kpi-grid">
                <div class="roi-kpi-item">
                  <span class="roi-kpi-label">Aumento de faturamento</span>
                  <strong class="roi-kpi-val" id="roi-out-revenue-increase">${fmtCurrency.format(initialCalc.revenueIncrease)}</strong>
                </div>
                <div class="roi-kpi-item">
                  <span class="roi-kpi-label">Margem extra estimada</span>
                  <strong class="roi-kpi-val" id="roi-out-extra-margin">${fmtCurrency.format(initialCalc.extraMargin)}</strong>
                </div>
                <div class="roi-kpi-item">
                  <span class="roi-kpi-label">Investimento simulado</span>
                  <strong class="roi-kpi-val" id="roi-out-plan-cost">${fmtCurrency.format(initialCalc.planCost)}</strong>
                </div>
              </div>
            </div>

            <div class="roi-results-card roi-results-card--ticket">
              <h3>Impacto adicional no ticket médio</h3>

              <div class="roi-kpi-grid roi-kpi-grid--2">
                <div class="roi-kpi-item roi-kpi-item--light">
                  <span class="roi-kpi-label roi-kpi-label--dark">Qtd média de transações</span>
                  <strong class="roi-kpi-val roi-kpi-val--dark" id="roi-out-transactions">${fmtInt.format(Math.round(initialCalc.avgTransactions))}</strong>
                </div>
                <div class="roi-kpi-item roi-kpi-item--light">
                  <span class="roi-kpi-label roi-kpi-label--dark">Transações com aumento do ticket</span>
                  <strong class="roi-kpi-val roi-kpi-val--dark" id="roi-out-ticket-activated">${fmtInt.format(Math.round(initialCalc.ticketActivatedTransactions))}</strong>
                </div>
                <div class="roi-kpi-item roi-kpi-item--light">
                  <span class="roi-kpi-label roi-kpi-label--dark">Valor médio de incremento</span>
                  <strong class="roi-kpi-val roi-kpi-val--dark" id="roi-out-ticket-increment">${fmtCurrency.format(initialCalc.ticketAvgIncrement)}</strong>
                </div>
                <div class="roi-kpi-item roi-kpi-item--light">
                  <span class="roi-kpi-label roi-kpi-label--dark">Aumento extra no faturamento</span>
                  <strong class="roi-kpi-val roi-kpi-val--dark" id="roi-out-ticket-extra-rev">${fmtCurrency.format(initialCalc.ticketExtraRevenue)}</strong>
                </div>
              </div>

              <div class="roi-combined-banner">
                <span>Potencial combinado (vendas + alavanca de ticket):</span>
                <strong id="roi-out-total-combined">${fmtCurrency.format(initialCalc.totalCombinedRevenueIncrease)}</strong>
              </div>
            </div>

            <div class="cta-group">
              <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="roi_cta_contato">
                Solicitar proposta para minha loja <span aria-hidden="true">→</span>
              </a>
              ${secondaryCta}
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

function renderPressPreviewMedia(item, trackContext) {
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

export function getHomeContent() {
  const h1 = SITE_CONFIG.routes['/'].h1;
  const offerWhatsappUrl = getCommercialWhatsappUrl(
    'Olá! Quero ativar o mês grátis de teste da PromoClicks válido até Janeiro de 2027.'
  );
  const homeWhatsappHeroUrl = getCommercialWhatsappUrl(
    'Olá! Quero planejar minha campanha e aproveitar o mês grátis de teste da PromoClicks em Janeiro.'
  );

  const pressCardsHtml = PRESS_ARTICLES.map((item) => `
    <article class="home-press-card">
      ${renderPressPreviewMedia(item, 'home_press_click')}
      <div class="home-press-card__body">
        <div class="home-press-card__meta">
          <span class="home-press-card__outlet">${item.outlet} · ${item.location}</span>
          <span class="home-press-card__date">${item.publishedLabel}</span>
        </div>
        <h3 class="home-press-card__title">
          <a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.title}</a>
        </h3>
        <p class="press-preview-snippet">${item.previewExcerpt}</p>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="home-press-card__link" data-track="home_press_click" data-track-label="${item.id}">
          Ler prévia e matéria completa no ${item.outlet} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `).join('');

  return `
    <!-- Banner de Topo: Foco Exclusivo no Mês Grátis de Teste -->
    <section class="home-offer-banner" aria-label="Oferta especial de mês grátis de teste">
      <div class="container home-offer-banner__inner">
        <div class="home-offer-banner__copy">
          <span class="home-offer-banner__badge">Mês grátis de teste · Válido até Janeiro de 2027</span>
          <p class="home-offer-banner__title">
            <strong>Experimente a PromoClicks de graça!</strong>
          </p>
          <p class="home-offer-banner__desc">
            Valide 1 mês grátis em campanha regulamentada pela SPA/MF, com página própria e QR Code sem integração com ERP.
          </p>
        </div>
        <a href="${offerWhatsappUrl}" target="_blank" rel="noopener noreferrer" class="home-offer-banner__cta" data-track="banner_top_whatsapp_free">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.07c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.69-.17 1.37z"/>
          </svg>
          <span>Garantir mês grátis no WhatsApp</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <!-- Hero Principal Enxuto com Fundo Editorial Fotográfico -->
    <section class="hero-section hero-section--centered">
      <div class="hero-bg-media" aria-hidden="true">
        <picture>
          <source type="image/webp" srcset="/assets/images/editorial/hero-bg-promoclicks-480w.webp 480w, /assets/images/editorial/hero-bg-promoclicks-800w.webp 800w, /assets/images/editorial/hero-bg-promoclicks-1200w.webp 1200w, /assets/images/editorial/hero-bg-promoclicks-1600w.webp 1600w" sizes="100vw">
          <img src="/assets/images/editorial/hero-bg-promoclicks.jpg" alt="Interior moderno de shopping brasileiro ao entardecer com iluminação ambiente para campanhas promocionais no varejo" width="1600" height="900" loading="eager" fetchpriority="high" class="hero-bg-media__img">
        </picture>
        <div class="hero-bg-scrim"></div>
      </div>

      <div class="container hero-centered-stack">
        <div class="hero-centered-copy">
          <h1>${h1}</h1>
          <p class="lead">
            Participe de <strong>campanhas coletivas regulamentadas pela SPA/MF</strong> investindo menos que o próprio prêmio — com regulamento, QR Code da loja e auditoria de cupons prontos para ativar no caixa.
          </p>
          <div class="hero-quick-chips" role="list" aria-label="Destaques operacionais">
            <span class="hero-quick-chip" role="listitem">✓ Autorizado SPA/MF</span>
            <span class="hero-quick-chip" role="listitem">✓ QR Code da sua loja</span>
            <span class="hero-quick-chip" role="listitem">✓ Zero integração ERP</span>
          </div>
          <div class="cta-group cta-group--centered">
            <a href="${homeWhatsappHeroUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="hero_cta_whatsapp" data-track-label="Home Hero: Testar 1 mês grátis no WhatsApp">
              Testar 1 mês grátis no WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a href="/participe/#consumidor" class="btn btn--secondary" data-track="hero_cta_secondary" data-track-label="Home Hero: Participar de uma promoção">
              Participar (Natal Premiado 2026)
            </a>
          </div>
        </div>

        <div class="trust-strip trust-strip--centered" role="list" aria-label="Pilares estratégicos da PromoClicks">
          <div class="trust-pill trust-pill--icon" role="listitem">
            ${renderBenefitIcon('trending', { dark: true })}
            <div>
              <strong>Mais Giro e Ticket Médio</strong>
              <span>Incentivo direto em cada compra fiscal</span>
            </div>
          </div>
          <div class="trust-pill trust-pill--icon" role="listitem">
            ${renderBenefitIcon('store', { dark: true })}
            <div>
              <strong>Página Própria da Loja</strong>
              <span>Link /SUALOJA e QR Code de balcão</span>
            </div>
          </div>
          <div class="trust-pill trust-pill--icon" role="listitem">
            ${renderBenefitIcon('shield', { dark: true })}
            <div>
              <strong>100% Legalizado SPA/MF</strong>
              <span>Lei nº 5.768/71 e prestação de contas</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Faixa de Autoridade e Marcas com Operações Realizadas -->
    ${renderClientLogosTrustStrip({
      title: 'Marcas e Redes com Operações Realizadas',
      subtitle: 'Filtre por objetivo ou cenário comercial e veja o que foi realizado em cada marca.',
      light: true,
      enableFilter: true
    })}

    <!-- Proposta Explícita: Campanhas Coletivas Regulamentadas -->
    <section class="section surface-warm collective-spotlight" id="campanhas-coletivas-destaque">
      <div class="container collective-spotlight__grid">
        <div>
          <h2>Campanhas coletivas: estrutura de grande rede investindo menos que o prêmio</h2>
          <p class="lead">
            Sua empresa divide premiação, taxas SPA/MF e tecnologia com outros participantes, entrando no próximo ciclo sem burocracia.
          </p>

          <ul class="collective-benefits-list">
            <li class="collective-benefit-item">
              ${renderBenefitIcon('shield')}
              <div>
                <strong>Homologação SPA/MF inclusa</strong>
                <span>Regulamento, taxas e prestação de contas sob a Lei nº 5.768/71.</span>
              </div>
            </li>
            <li class="collective-benefit-item">
              ${renderBenefitIcon('qr')}
              <div>
                <strong>QR Code e página /SUALOJA</strong>
                <span>Captura de cupons no celular sem instalar sistemas no caixa.</span>
              </div>
            </li>
            <li class="collective-benefit-item">
              ${renderBenefitIcon('percent')}
              <div>
                <strong>Custo rateado abaixo do prêmio</strong>
                <span>Você divide o investimento total e ativa rápido no balcão.</span>
              </div>
            </li>
            <li class="collective-benefit-item">
              ${renderBenefitIcon('store')}
              <div>
                <strong>Validação antifraude em tempo real</strong>
                <span>Conferência automatizada de NFC-e, NF-e e CF-e-SAT.</span>
              </div>
            </li>
          </ul>

          <div class="cta-group">
            <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="home_coletiva_cta">
              Solicitar adesão coletiva <span aria-hidden="true">→</span>
            </a>
            <a href="#roi-calculator-app" class="btn btn--outline">Simular ROI ↓</a>
            <a href="/servicos/campanhas-coletivas/" class="btn btn--outline">Saiba mais</a>
          </div>
        </div>

        <div class="collective-spotlight__side">
          <div class="collective-compare-card" role="region" aria-label="Comparativo entre fazer promoção sozinho e Campanha Coletiva PromoClicks">
            <div class="collective-compare-head">
              <strong>Fazer sozinho vs. Campanha Coletiva</strong>
              <span>Economia real e segurança jurídica no rateio</span>
            </div>

            <div class="collective-compare-row">
              <div class="collective-compare-col collective-compare-col--alone">
                <span>Fazer sozinho</span>
                <strong>Paga 100% do prêmio e taxas</strong>
              </div>
              <div class="collective-compare-col collective-compare-col--promo">
                <span>Coletiva PromoClicks</span>
                <strong>Custo rateado menor que o prêmio</strong>
              </div>
            </div>

            <div class="collective-compare-row">
              <div class="collective-compare-col collective-compare-col--alone">
                <span>Fazer sozinho</span>
                <strong>Burocracia SPA/MF por sua conta</strong>
              </div>
              <div class="collective-compare-col collective-compare-col--promo">
                <span>Coletiva PromoClicks</span>
                <strong>Homologação e auditoria prontas</strong>
              </div>
            </div>

            <div class="collective-compare-row">
              <div class="collective-compare-col collective-compare-col--alone">
                <span>Fazer sozinho</span>
                <strong>Contratar site, OCR e antifraude</strong>
              </div>
              <div class="collective-compare-col collective-compare-col--promo">
                <span>Coletiva PromoClicks</span>
                <strong>Página /SUALOJA e QR Code ativos</strong>
              </div>
            </div>

            <div class="collective-compare-row">
              <div class="collective-compare-col collective-compare-col--alone">
                <span>Fazer sozinho</span>
                <strong>Meses de projeto antes de lançar</strong>
              </div>
              <div class="collective-compare-col collective-compare-col--promo">
                <span>Coletiva PromoClicks</span>
                <strong>Entrada rápida no próximo ciclo</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Apresentação das Soluções (Hub de Serviços) -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Escolha o formato ideal para sua meta comercial</h2>
          </div>
          <p>
            Da adesão rápida para lojistas locais a projetos nacionais sob medida para marcas e redes.
          </p>
        </div>

        <div class="cards-grid cards-grid--3 mobile-swipe-row">
          ${SITE_CONFIG.serviceItems
            .map((srv) => {
              const media = SERVICE_CARD_MEDIA[srv.slug];
              const mediaHtml = media
                ? `<div class="card-media">${renderResponsiveImage({
                    slug: media.slug,
                    alt: media.alt,
                    priority: false,
                    lightCard: true,
                    sizes: '(max-width: 640px) 85vw, (max-width: 960px) 50vw, 33vw'
                  })}</div>`
                : '';
              return `
          <article class="card ${srv.featured ? 'card--featured' : ''}">
            ${mediaHtml}
            <h3>${srv.title}</h3>
            <p>${srv.summary}</p>
            <a class="card-link" href="${srv.path}" data-track="service_card_click" data-track-label="${srv.title}">
              ${srv.ctaLabel} <span aria-hidden="true">→</span>
            </a>
          </article>`;
            })
            .join('')}
        </div>

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/servicos/" class="btn btn--outline">Comparar modalidades de serviço</a>
        </div>
      </div>
    </section>

    <!-- Pilares de Execução -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Por que grandes redes e comércios escolhem a ${BRAND_HTML}</h2>
          </div>
          <p>
            Estrutura profissional no PDV sem atrito para o caixa e com conformidade integral.
          </p>
        </div>

        <div class="cards-grid cards-grid--4 mobile-swipe-row">
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('target')}</div>
            <h3>Estímulo real à compra</h3>
            <p>Motivo imediato para o cliente fechar o carrinho na sua loja e elevar o ticket médio.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('qr')}</div>
            <h3>Identidade da sua loja</h3>
            <p>Endereço próprio (<code>/SUALOJA</code>) e peças de balcão prontas para divulgar no PDV.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('percent')}</div>
            <h3>Rateio acessível</h3>
            <p>Taxas, prêmios e tecnologia divididos, custando menos que o próprio prêmio.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Segurança jurídica SPA/MF</h3>
            <p>Autorização oficial pela Lei nº 5.768/71 com validação antifraude e suporte LGPD.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Como Funciona na Prática (Fluxo Visual Intuitivo: Lojista → Cliente → Escala) -->
    <section class="section surface-light" id="como-funciona">
      <div class="container">
        <div class="section-header section-header--centered">
          <div>
            <h2>Como funciona em 3 etapas simples</h2>
          </div>
          <p class="section-lede">
            Você ativa seu plano, entrega um benefício oficial no caixa e escala recorrência e faturamento.
          </p>
        </div>

        ${renderVisualHowItWorks()}

        <div class="cta-group" style="justify-content: center; margin-top: 2rem;">
          <a href="${offerWhatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="hiw_visual_cta">
            Testar grátis em Janeiro no WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <a href="#roi-calculator-app" class="btn btn--outline" data-track="hiw_roi_cta">Simular ROI da minha loja ↓</a>
        </div>
      </div>
    </section>

    ${renderRoiSimulatorSection({ isHome: true })}

    <!-- Destaque Comercial: Campanha Natal Premiado 2026 -->
    <section class="section surface-dark">
      <div class="container split-layout">
        <div>
          <h2>Natal Premiado 2026: ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes e cadastro ativo.</h2>
          <p class="lead">
            Compras a partir de ${NATAL_PREMIADO_2026.rules.minimumPurchaseValue} até <strong>25/12/2026</strong> concorrem ao <span class="badge-prize">Cartão Pré-Pago de ${NATAL_PREMIADO_2026.prizes.mainPrizeValue}</span> (sem saque ou transferência) + Prêmio Extra do regulamento.
          </p>
          <div class="notice-banner notice-banner--dark" role="note" style="margin-bottom: 1.5rem;">
            <strong>Status Oficial (${NATAL_PREMIADO_2026.certificateFull}):</strong>
            Adesão de empresas encerrada. Consumidores cadastram comprovantes de <strong>${NATAL_PREMIADO_2026.dates.purchaseShortLabel}</strong>; extração pela Loteria Federal em <strong>30/12/2026</strong> e apuração em <strong>04/01/2027 às 18h00</strong>. Confira o <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" style="color: #fff; text-decoration: underline;">regulamento oficial</a>.
          </div>
          <div class="cta-group">
            <a href="/natal-premiado/" class="btn btn--primary" data-track="home_natal_cta" data-track-label="Home: Ver Natal Premiado 2026">
              Ver Natal Premiado 2026 <span aria-hidden="true">→</span>
            </a>
            <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary" data-track="home_natal_regulamento" data-track-label="Home: Regulamento oficial Natal Premiado">
              Regulamento oficial <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: 'home-natal-destaque-vitrine',
            alt: 'Vitrine iluminada de loja elegante com decoração festiva de fim de ano atraindo consumidores no varejo',
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <!-- PromoClicks na Mídia (Autoridade Editorial Verificada) -->
    <section class="section surface-warm home-press-strip">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>PromoClicks na Mídia</h2>
          </div>
          <p>Reportagens recentes sobre como democratizamos promoções comerciais regulamentadas para PMEs brasileiras.</p>
        </div>

        <div class="home-press-grid">
          ${pressCardsHtml}
        </div>

        <div class="cta-group" style="margin-top: 1.75rem;">
          <a href="/na-midia/" class="btn btn--outline" data-track="home_press_page_cta">
            Ver página PromoClicks na Mídia <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Conteúdo Editorial e Guias Práticos (Blog) -->
    <section class="section surface-light home-blog-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Guias práticos de estratégia promocional</h2>
          </div>
          <p>
            Legislação SPA/MF, campanhas coletivas, adimplência premiada e aplicações por setor do varejo.
          </p>
        </div>

        <div class="home-blog-grid mobile-swipe-row">
          ${[BLOG_POSTS[0], BLOG_POSTS[4], BLOG_POSTS[5], BLOG_POSTS[8]].map((post) => `
          <article class="home-blog-card">
            <a href="${post.path}" class="card-media card-media--compact" tabindex="-1" aria-hidden="true">
              ${renderResponsiveImage({
                slug: post.coverImage.slug,
                alt: post.coverImage.alt,
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 85vw, 50vw'
              })}
            </a>
            <div class="home-blog-meta">
              <span>${post.category}</span>
              <span>${post.readingTime}</span>
            </div>
            <h3><a href="${post.path}">${post.title.replace(' | PromoClicks', '')}</a></h3>
            <p>${post.excerpt}</p>
            <a href="${post.path}" class="card-link" data-track="home_blog_click" data-track-label="${post.slug}">
              Ler guia completo <span aria-hidden="true">→</span>
            </a>
          </article>`).join('')}
        </div>

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/blog/" class="btn btn--outline">Ver todos os ${BLOG_POSTS.length} artigos <span aria-hidden="true">→</span></a>
          <a href="/glossario/" class="btn btn--secondary">Glossário SPA/MF (${GLOSSARY_TERMS.length} termos)</a>
        </div>
      </div>
    </section>

    <!-- Bifurcação de Jornadas: Lojistas vs. Consumidores -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Qual é o seu objetivo hoje?</h2>
          </div>
          <p>
            Acesse o fluxo ideal para cadastrar sua empresa em campanhas ou registrar um cupom de compra.
          </p>
        </div>

        <div class="cards-grid cards-grid--2">
          <article class="card card--featured">
            <div class="card-media card-media--compact">
              ${renderResponsiveImage({
                slug: 'blog-campanhas-coletivas-vs-exclusivas',
                alt: 'Gestores de varejo e indústria avaliando formatos de campanha promocional coletiva e exclusiva',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 100vw, 50vw'
              })}
            </div>
            <div class="card-icon-top">${renderBenefitIcon('store')}</div>
            <h3>Sou Lojista, Gestor ou Indústria</h3>
            <p>
              Quero testar 1 mês grátis em Janeiro ou estruturar uma campanha promocional regulamentada para minha rede.
            </p>
            <div class="cta-group">
              <a href="${offerWhatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="home_fork_lojista" data-track-label="Home Fork: WhatsApp Lojista">
                Falar no WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a href="/participe/#lojista" class="btn btn--outline">Passo a passo para empresas</a>
            </div>
          </article>

          <article class="card">
            <div class="card-media card-media--compact">
              ${renderResponsiveImage({
                slug: 'participe-jornada-mobile-comprovante',
                alt: 'Consumidor fotografando cupom fiscal pelo celular para cadastrar participação em promoção',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 100vw, 50vw'
              })}
            </div>
            <div class="card-icon-top">${renderBenefitIcon('gift')}</div>
            <h3>Sou Consumidor Participante</h3>
            <p>
              Comprei a partir de ${NATAL_PREMIADO_2026.rules.minimumPurchaseValue} em uma loja aderente ao Natal Premiado 2026 (${NATAL_PREMIADO_2026.certificateFull}) e quero cadastrar meu cupom.
            </p>
            <div class="cta-group">
              <a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="home_fork_consumidor" data-track-label="Home Fork: Cadastrar comprovante">
                Cadastrar comprovante <span aria-hidden="true">↗</span>
              </a>
              <a href="/participe/#consumidor" class="btn btn--outline">Regras e suporte</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/', { surface: 'surface-light' })}
  `;
}

export function getQuemSomosContent() {
  const h1 = SITE_CONFIG.routes['/quem-somos/'].h1;
  return `
    <!-- Hero Institucional -->
    <section class="page-hero">
      <div class="container hero-grid">
        <div>
          <h1>${h1}</h1>
          <p class="lead">
            A ${BRAND_HTML} não é apenas uma plataforma: é uma empresa capacitada e habilitada para estruturar promoções comerciais legalizadas completas. Nossa razão social é <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ: 26.702.873/0001-30). Levamos a experiência obtida na operação de grandes promoções nacionais para empresas de diversos portes e segmentos, com segurança jurídica e clareza operacional.
          </p>
          <div class="cta-group">
            <a href="/servicos/" class="btn btn--primary">Conhecer nossas soluções <span aria-hidden="true">→</span></a>
            <a href="/contato/?assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--secondary">Falar com nossa equipe</a>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: 'quem-somos-governanca-estrategia-dados',
            alt: 'Lideranças estratégicas analisando fluxo de jornada promocional e indicadores de dados em sala de reunião executiva',
            priority: true,
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <!-- Faixa de Clientes e Autoridade Corporativa -->
    ${renderClientLogosTrustStrip({
      title: 'Marcas e Redes com Operações Realizadas',
      subtitle: 'Operações conduzidas com governança e rigor regulatório para empresas e redes que demandam segurança jurídica e tratamento adequado de dados.',
      light: true
    })}

    <!-- Liderança Executiva: Fundador e CEO -->
    <section class="section surface-warm" id="lideranca">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Quem está à frente da PromoClicks</h2>
          </div>
          <p class="section-lede">
            À frente da operação da ${BRAND_HTML} e da <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (fundada em 2016 em São Paulo), unindo engenharia de dados, tecnologia promocional e rigor regulatório.
          </p>
        </div>

        <article class="ceo-profile-card">
          <div class="ceo-photo-frame">
            <picture>
              <source srcset="${SITE_CONFIG.ceo.photoWebp}" type="image/webp">
              <img
                src="${SITE_CONFIG.ceo.photoJpg}"
                alt="${SITE_CONFIG.ceo.name} — ${SITE_CONFIG.ceo.jobTitle} da PromoClicks"
                width="${SITE_CONFIG.ceo.photoWidth}"
                height="${SITE_CONFIG.ceo.photoHeight}"
                loading="lazy"
                decoding="async"
                class="ceo-photo-img">
            </picture>
          </div>
          <div class="ceo-profile-body">
            <h3>${SITE_CONFIG.ceo.name}</h3>
            <p class="ceo-role-subtitle">${SITE_CONFIG.ceo.jobTitle} · ${SITE_CONFIG.ceo.organization}</p>
            <p>
              Fundador da <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ: 26.702.873/0001-30), constituída em dezembro de 2016 em São Paulo – SP para desenvolver sistemas de alta disponibilidade e soluções de análise de dados (Big Data) voltadas ao mercado promocional brasileiro.
            </p>
            <p>
              Como CEO da ${BRAND_HTML}, lidera a arquitetura tecnológica de validação de cupons fiscais, a inteligência comercial de campanhas coletivas e exclusivas e a governança perante a Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF) — experiência validada em operações de marcas como Urbano Alimentos, Ultrafarma, L'Oréal Paris, Seara, SIG Combibloc, TCL, Sococo e Sicoob.
            </p>
            <ul class="ceo-expertise-tags" aria-label="Áreas de especialidade de ${SITE_CONFIG.ceo.name}">
              ${SITE_CONFIG.ceo.knowsAbout.map((item) => `<li class="ceo-expertise-tag">${item}</li>`).join('\n              ')}
            </ul>
            <div class="cta-group">
              <a href="${SITE_CONFIG.ceo.authorPath}" class="btn btn--primary" data-track="quem_somos_ceo_author">
                Ver página de autor e especialidades <span aria-hidden="true">→</span>
              </a>
              <a href="${SITE_CONFIG.ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="quem_somos_ceo_linkedin">
                Perfil no LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Manifesto e Tese Institucional -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Usamos nossa expertise de grandes campanhas nacionais ao alcance de empresas de todos os portes.</h2>
          </div>
          <p class="section-lede">
            Muitas empresas acreditam que realizar uma promoção comercial legalizada perante a SPA/MF é algo inacessível ou restrito a grandes conglomerados. A ${BRAND_HTML} foi criada para transformar essa realidade. Reunimos a bagagem de operações que movimentaram centenas de milhares de consumidores em todo o Brasil para entregar campanhas promocionais estruturadas, acessíveis e 100% legalizadas.
          </p>
        </div>

        ${renderAuthorityPillars()}
      </div>
    </section>

    <!-- Missão, Visão e Valores -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Missão, Visão e Valores que sustentam nossa entrega.</h2>
          </div>
          <p>
            Nossa cultura combina a disciplina de quem protege o investimento do lojista com a agilidade tecnológica necessária para engajar o consumidor moderno.
          </p>
        </div>

        <div class="cards-grid cards-grid--2" style="margin-bottom: 2rem;">
          <article class="card card--featured">
            <h3>Democratizar promoções legalizadas de alto impacto</h3>
            <p>
              Conectar nossa expertise na operação de grandes promoções a empresas e comércios de todos os segmentos e portes, impulsionando vendas com segurança jurídica inequívoca e excelente relação custo-benefício.
            </p>
          </article>
          <article class="card">
            <h3>Referência em promoções acessíveis e de alto impacto</h3>
            <p>
              Consolidar-se como a principal empresa no Brasil em soluções de promoções comerciais acessíveis e seguras para o varejo e indústrias, reconhecida pela excelência técnica, conformidade regulatória e geração de resultados.
            </p>
          </article>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card">
            <h3>Obsessão pela venda</h3>
            <p>Nossas campanhas são meios para um fim comercial concreto: aumentar o fluxo de clientes, estimular o giro de estoque e favorecer a recompra.</p>
          </article>
          <article class="card">
            <h3>Rigor regulatório SPA</h3>
            <p>Atuamos com total respeito às normas vigentes de promoções comerciais da Secretaria de Prêmios e Apostas (SPA/MF) e à proteção de dados pessoais (LGPD).</p>
          </article>
          <article class="card">
            <h3>Relação custo/benefício e viabilidade</h3>
            <p>Estruturamos modelos inteligentes com excelente relação custo-benefício para que empresas de diversos portes tenham acesso ao mesmo padrão promocional de grandes redes.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Como Estruturamos e Operamos Campanhas -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>O que torna uma campanha PromoClicks diferente no dia a dia da loja.</h2>
          </div>
          <p>
            Sabemos que o varejista não pode perder tempo com processos burocráticos no caixa. Por isso, estruturamos a operação em três camadas operacionais.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('qr')}</div>
            <h3>Identificação imediata por loja</h3>
            <p>Cada estabelecimento participante conta com página customizada (ex.: <code>natalpremiado.promoclicks.com.br/SUALOJA</code>) e QR Code próprio, facilitando a divulgação no balcão e nas redes sociais.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('gift')}</div>
            <h3>Captação fluida via mobile</h3>
            <p>O consumidor realiza o cadastro e o envio do comprovante fiscal diretamente pelo smartphone, sem filas na loja e com regras de participação apresentadas de forma transparente.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Acompanhamento e conformidade</h3>
            <p>Monitoramos os registros de participação, validamos os critérios previstos no regulamento e entregamos conformidade e segurança jurídica do início ao fim.</p>
          </article>
        </div>

        <div class="editorial-duo-grid">
          <article class="editorial-visual-card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'cases-sucesso-crescimento-comercial',
                alt: 'Equipe de varejo acompanhando crescimento comercial e indicadores de campanhas em operação',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 100vw, 50vw'
              })}
            </div>
            <div class="editorial-visual-card__body">
              <h3>Escala operacional validada em grandes campanhas nacionais</h3>
              <p>Conheça as operações já conduzidas com marcas líderes em alimentos, varejo farmacêutico e bens de consumo.</p>
            </div>
          </article>

          <article class="editorial-visual-card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'blog-regulamentacao-spa-compliance',
                alt: 'Processo regulatório e prestação de contas em conformidade com a SPA/MF',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 100vw, 50vw'
              })}
            </div>
            <div class="editorial-visual-card__body">
              <h3>Governança jurídica integral em todas as frentes</h3>
              <p>Da elaboração do regulamento oficial à validação dos comprovantes fiscais e entrega dos prêmios com total transparência.</p>
            </div>
          </article>
        </div>

        <div class="cta-group" style="margin-top: 2.5rem;">
          <a href="/natal-premiado/" class="btn btn--primary">Ver aplicação prática no Natal Premiado 2026 <span aria-hidden="true">→</span></a>
          <a href="/cases/" class="btn btn--outline">Consultar indicadores e referências de campanhas</a>
          <a href="/na-midia/" class="btn btn--outline">PromoClicks na Mídia</a>
        </div>
      </div>
    </section>
  `;
}

export function getServicosContent() {
  const h1 = SITE_CONFIG.routes['/servicos/'].h1;
  return `
    <!-- Hero de Serviços -->
    <section class="page-hero">
      <div class="container hero-grid">
        <div>
          <h1>${h1}</h1>
          <p class="lead">
            Estruturamos soluções promocionais legalizadas para diferentes necessidades: campanhas coletivas com custos compartilhados, projetos exclusivos sob medida para marcas e indústrias, além de campanhas inovadoras desenvolvidas pela ${BRAND_HTML}.
          </p>
          <div class="cta-group">
            <a href="/contato/?assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--primary">Solicitar recomendação para minha empresa <span aria-hidden="true">→</span></a>
            <a href="/natal-premiado/" class="btn btn--secondary">Ver Natal Premiado 2026 (Case em andamento)</a>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: 'servicos-ecossistema-campanhas-varejo',
            alt: 'Corredor de estabelecimento comercial moderno com iluminação arquitetônica quente simbolizando ecossistema de campanhas para varejo',
            priority: true,
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <!-- As Modalidades de Soluções -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Soluções dimensionadas para diferentes portes e objetivos comerciais.</h2>
          </div>
          <p>
            Explore os formatos disponíveis ou acesse a página dedicada de cada modalidade para avaliar o formato ideal para as suas metas de vendas.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card card--featured">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'servicos-coletivas-comercio-local',
                alt: 'Galeria comercial com lojistas locais em campanha coletiva',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw'
              })}
            </div>
            <h3>Campanhas Coletivas</h3>
            <p>
              Seu estabelecimento participa de uma promoção compartilhada legalizada perante a SPA/MF. Custos legais, impostos, burocracia e premiação são rateados, permitindo que sua loja ofereça uma grande campanha com investimento menor que o próprio prêmio.
            </p>
            <ul class="check-list">
              <li>Investimento menor que o próprio prêmio</li>
              <li>Custos legais, impostos e burocracia SPA rateados</li>
              <li>Página customizada e QR Code exclusivo para sua loja</li>
              <li>Total legalidade e aprovação na SPA/MF</li>
            </ul>
            <a href="/servicos/campanhas-coletivas/" class="btn btn--primary">Explorar Campanhas Coletivas <span aria-hidden="true">→</span></a>
          </article>

          <article class="card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'servicos-exclusivas-flagship-store',
                alt: 'Loja flagship com campanha promocional exclusiva sob medida',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw'
              })}
            </div>
            <h3>Campanhas Exclusivas para Marcas e Indústrias</h3>
            <p>
              Projetos desenhados sob medida para indústrias, redes varejistas e marcas. Modelos de participação dos consumidores exclusivos e inovadores, voltados ao alcance de objetivos estratégicos mais amplos e avançados.
            </p>
            <ul class="check-list">
              <li>Projetos sob medida para marcas e INDÚSTRIAS</li>
              <li>Modelos de participação inovadores e exclusivos</li>
              <li>Alcance de objetivos estratégicos amplos e avançados</li>
              <li>Gestão integral da homologação e prestação de contas na SPA/MF</li>
            </ul>
            <a href="/servicos/campanhas-exclusivas/" class="btn btn--outline">Conhecer Campanhas Exclusivas <span aria-hidden="true">→</span></a>
          </article>

          <article class="card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'servicos-dados-analytics-varejo',
                alt: 'Painel de inteligência de dados promocionais no varejo',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw'
              })}
            </div>
            <h3>Campanhas Inovadoras PromoClicks</h3>
            <p>
              Formatos originais e dinâmicas proprietárias desenvolvidas pela ${BRAND_HTML} que combinam tecnologia, engajamento sem atrito na sua loja e visibilidade estruturada de adesão.
            </p>
            <ul class="check-list">
              <li>Dinâmicas inovadoras e exclusivas PromoClicks</li>
              <li>Jornada mobile sem fricção no ponto de venda</li>
              <li>Acompanhamento de participação por unidade e região</li>
            </ul>
            <a href="/servicos/inteligencia-de-dados/" class="btn btn--outline">Ver Inteligência Aplicada <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </div>
    </section>

    <!-- Matriz Comparativa Visual -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Qual modalidade faz mais sentido para o seu momento?</h2>
          </div>
          <p>
            Compare o formato de contratação, o nível de personalização e a aplicação recomendada entre campanhas coletivas e exclusivas.
          </p>
        </div>

        ${renderSolutionsMatrix()}

        <p class="table-scroll-hint"><span>← Deslize horizontalmente para comparar todos os critérios →</span></p>
        <div class="table-wrapper" role="region" aria-label="Tabela comparativa de campanhas coletivas e exclusivas" tabindex="0">
          <table class="comparison-table">
            <thead>
              <tr>
                <th scope="col">Critério</th>
                <th scope="col">Campanhas Coletivas</th>
                <th scope="col">Campanhas Exclusivas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Público indicado</strong></td>
                <td>Lojas de rua, pequenos e médios varejos, supermercados e serviços</td>
                <td>Indústrias de bens de consumo, grandes redes varejistas, marcas e shoppings</td>
              </tr>
              <tr>
                <td><strong>Estrutura de custos</strong></td>
                <td>Custos legais, impostos, burocracia e premiação rateados (investimento menor que o próprio prêmio)</td>
                <td>Orçamento dimensionado sob medida para o escopo e objetivos estratégicos da marca/indústria</td>
              </tr>
              <tr>
                <td><strong>Identidade e ambiente</strong></td>
                <td>Página customizada para sua loja (ex.: <code>natalpremiado.promoclicks.com.br/SUALOJA</code>) e QR Code próprio</td>
                <td>Ambiente digital 100% exclusivo com a identidade da marca ou indústria</td>
              </tr>
              <tr>
                <td><strong>Modelos de participação</strong></td>
                <td>Mecânica padronizada de compras elegíveis e cadastro ágil de comprovante fiscal</td>
                <td>Modelos de participação dos consumidores exclusivos e inovadores, com metas estratégicas avançadas</td>
              </tr>
              <tr>
                <td><strong>Legalidade e SPA/MF</strong></td>
                <td>Promoção autorizada e gerenciada pela PromoClicks perante a SPA/MF</td>
                <td>Condução jurídica integral (autorização, auditoria e prestação de contas) pela PromoClicks perante a SPA/MF</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/contato/?assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--primary">Falar com um especialista em campanhas <span aria-hidden="true">→</span></a>
          <a href="/calculadora-roi/" class="btn btn--outline">Simular ROI por segmento comercial →</a>
          <a href="/participe/#lojista" class="btn btn--outline">Ver jornada de adesão do lojista</a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/', { surface: 'surface-light' })}
  `;
}

export function getServicoColetivasContent() {
  const h1 = SITE_CONFIG.routes['/servicos/campanhas-coletivas/'].h1;
  return `
    <section class="page-hero">
      <div class="container hero-grid">
        <div>
          <h1>${h1}</h1>
          <p class="lead">
            Nosso objetivo: oferecer promoções de sorteios, com a mesma qualidade de entrega de grandes marcas, para empresas de qualquer tamanho e segmento, a um custo inferior ao valor do próprio prêmio.<br>
            Participe de promoções comerciais compartilhadas e legalizadas. Custos legais, impostos, burocracia e premiação são rateados entre os participantes, permitindo que seu estabelecimento ofereça uma grande campanha com investimento menor que o próprio prêmio.
          </p>
          <div class="cta-group">
            <a href="/natal-premiado/" class="btn btn--primary">Veja nosso case de sucesso: Natal Premiado 2026 <span aria-hidden="true">→</span></a>
            <a href="/contato/?perfil=Lojista&amp;assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--secondary">Solicitar atendimento comercial</a>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: 'servicos-coletivas-comercio-local',
            alt: 'Galeria comercial com lojistas locais e consumidores participando de campanha promocional coletiva',
            priority: true,
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Por que aderir a uma campanha promocional coletiva?</h2>
          </div>
          <p>
            Para muitos estabelecimentos comerciais, criar uma promoção individual do zero exige tempo, assessoria jurídica, plataforma tecnológica e verba integral de premiação. Na modalidade coletiva, a ${BRAND_HTML} entrega essa estrutura pronta para uso.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('percent')}</div>
            <h3>Investimento menor que o prêmio</h3>
            <p>Custos legais, impostos, burocracia e premiação são rateados entre os participantes. Na edição Natal Premiado 2026, por exemplo, a estrutura atende 14 estabelecimentos participantes com premiação principal em <span class="badge-prize">Cartão Pré-Pago de ${NATAL_PREMIADO_2026.prizes.mainPrizeValue}</span> (sem saque ou transferência).</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('qr')}</div>
            <h3>Identidade visual e QR Code exclusivo</h3>
            <p>Seu estabelecimento recebe identidade visual própria, página exclusiva dentro do portal (<code>natalpremiado.promoclicks.com.br/SUALOJA</code>) e QR Code individual para o balcão.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Total legalidade perante a SPA/MF</h3>
            <p>A ${BRAND_HTML} cuida de todo o processo regulatório junto à Secretaria de Prêmios e Apostas do Ministério da Fazenda (a exemplo do ${NATAL_PREMIADO_2026.certificateFull}), protegendo sua operação contra irregularidades.</p>
          </article>
        </div>

        <div class="editorial-duo-grid">
          <article class="editorial-visual-card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'blog-natal-premiado-estrategia-lojistas',
                alt: 'Vitrine decorada de fim de ano em campanha coletiva para atração de clientes no varejo',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 100vw, 50vw'
              })}
            </div>
            <div class="editorial-visual-card__body">
              <h3>Atração qualificada no ponto de venda físico e digital</h3>
              <p>Campanhas sazonais coletivas elevam o fluxo de loja e estimulam compras de maior valor para acumular números da sorte.</p>
            </div>
          </article>

          <article class="editorial-visual-card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'blog-gamificacao-pdv-ticket-medio',
                alt: 'Consumidor utilizando QR Code de promoção no balcão da loja após realizar compra',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 100vw, 50vw'
              })}
            </div>
            <div class="editorial-visual-card__body">
              <h3>Cadastro instantâneo do comprovante direto pelo celular</h3>
              <p>Seus atendentes não perdem tempo no caixa: o cliente aponta a câmera para o QR Code da sua loja e conclui o cadastro sozinho.</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Natal Premiado 2026: exemplo real de campanha coletiva para o comércio.</h2>
          </div>
          <p class="section-lede">
            Nesta edição com ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas aderentes (adesão 2026 encerrada), os consumidores compram a partir de ${NATAL_PREMIADO_2026.rules.minimumPurchaseValue} de 01 a 25/12/2026 e concorrem ao <span class="badge-prize">Cartão Pré-Pago de ${NATAL_PREMIADO_2026.prizes.mainPrizeValue}</span> (sem saque ou transferência).
          </p>
        </div>

        ${renderNatalTimeline()}

        <div class="exclusive-cta-callout" role="complementary" aria-label="Campanhas Exclusivas">
          <div class="exclusive-cta-callout__content">
            <h3 class="exclusive-cta-callout__title">Deseja uma campanha exclusiva apenas para a sua rede?</h3>
            <p class="exclusive-cta-callout__desc">Caso sua empresa busque um projeto individual fora do calendário coletivo, desenhamos mecânicas inovadoras, identidade própria e inteligência de dados dedicada.</p>
          </div>
          <a href="/servicos/campanhas-exclusivas/" class="btn btn--primary">Acessar Campanhas Exclusivas <span aria-hidden="true">→</span></a>
        </div>

        <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; margin-top: 1.5rem;">
          <a href="/calculadora-roi/" class="btn btn--primary">Simular ROI para o meu segmento <span aria-hidden="true">→</span></a>
          <a href="/natal-premiado/" class="btn btn--outline">Acessar página do Natal Premiado</a>
          <a href="/servicos/" class="btn btn--outline">Voltar para todas as soluções</a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/campanhas-coletivas/', { surface: 'surface-light' })}
  `;
}

export function getServicoExclusivasContent() {
  const h1 = SITE_CONFIG.routes['/servicos/campanhas-exclusivas/'].h1;
  return `
    <section class="page-hero">
      <div class="container hero-grid">
        <div>
          <h1>${h1}</h1>
          <p class="lead">
            Planejamos e operamos campanhas promocionais exclusivas para indústrias, marcas, redes varejistas e centros comerciais. Desenvolvemos modelos de participação dos consumidores exclusivos e inovadores, voltados ao alcance de objetivos estratégicos mais amplos e avançados.
          </p>
          <div class="cta-group">
            <a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" class="btn btn--primary">Solicitar proposta sob medida <span aria-hidden="true">→</span></a>
            <a href="/cases/" class="btn btn--secondary">Ver referências de escala e participação</a>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: 'servicos-exclusivas-flagship-store',
            alt: 'Flagship store de grande rede varejista com atendimento exclusivo e experiência de compra personalizada',
            priority: true,
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Quando optar por uma campanha exclusiva da PromoClicks?</h2>
          </div>
          <p>
            Quando sua indústria ou rede comercial possui múltiplas unidades, metas específicas por categoria de produto ou necessita de modelos de participação inovadores e alinhados a objetivos corporativos avançados.
          </p>
        </div>

        <div class="cards-grid cards-grid--4">
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('target')}</div>
            <h3>Modelos inovadores e exclusivos</h3>
            <p>Criamos dinâmicas de participação customizadas para produtos aceleradores, ticket médio e sell-out de indústrias e redes em múltiplos pontos de venda.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Homologação integral SPA/MF</h3>
            <p>Conduzimos todo o processo regulatório perante a Secretaria de Prêmios e Apostas do Ministério da Fazenda, da submissão inicial à prestação final de contas.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('layers')}</div>
            <h3>Hotsite e jornada dedicados</h3>
            <p>Disponibilizamos ambiente digital responsivo com a identidade visual da sua marca ou indústria para cadastro de participantes e upload de notas fiscais.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('chart')}</div>
            <h3>Apuração e metas avançadas</h3>
            <p>Validamos os ganhadores com base no sorteio oficial e consolidamos os indicadores de adesão para orientar futuras decisões de expansão e recompra.</p>
          </article>
        </div>

        <!-- Matriz de Entregáveis e Insumos da Campanha Exclusiva -->
        <div style="margin-top: 3rem;">
          <div class="section-header">
            <div>
              <h2>O que está incluído na operação de uma campanha exclusiva.</h2>
            </div>
            <p class="section-lede">
              Transparência em cada etapa: veja exatamente o que a equipe PromoClicks entrega e quais são as dependências operacionais da sua empresa.
            </p>
          </div>

          <div class="cards-grid cards-grid--3">
            <article class="card">
              <h3>Assessoria Regulatória SPA</h3>
              <ul class="check-list">
                <li>Redação do regulamento oficial e plano de operação</li>
                <li>Submissão e acompanhamento no SCPC / SPA do Ministério da Fazenda</li>
                <li>Recolhimento de taxas de fiscalização e emissão do Certificado de Autorização</li>
                <li>Auditoria de conformidade e prestação de contas legal ao término</li>
              </ul>
            </article>

            <article class="card">
              <h3>Plataforma e Motor de Validação</h3>
              <ul class="check-list">
                <li>Hotsite mobile-first sob domínio ou subdomínio exclusivo da sua marca</li>
                <li>Motor de captura e auditoria de comprovantes fiscais (NFC-e / SAT / ECF)</li>
                <li>Algoritmo antifraude com validação de duplicidade de chave fiscal</li>
                <li>Geração automática de números da sorte vinculados à Loteria Federal</li>
              </ul>
            </article>

            <article class="card">
              <h3>O que a sua empresa fornece</h3>
              <ul class="check-list">
                <li>Definição da premiação ou verba total destinada aos prêmios</li>
                <li>Relação de produtos participantes (linhas padrão ou aceleradoras)</li>
                <li>Manual de aplicação da identidade visual e guia de marca</li>
                <li>Prazos de protocolo: recomenda-se início de 40 a 60 dias antes da veiculação</li>
              </ul>
            </article>
          </div>
        </div>

        <div class="notice-banner" role="note" style="margin-top: 2.5rem;">
          <strong>Referência de Escala em Operações Dedicadas:</strong>
          Operações como <a href="/cases/urbano-alimentos/" style="color: var(--color-brand-red); font-weight: 700;">Urbano Alimentos</a> (180 mil usuários únicos e 91 mil cadastros em 3 meses) e <a href="/cases/ultrafarma/" style="color: var(--color-brand-red); font-weight: 700;">Ultrafarma</a> (163 mil acessos e 101 mil cadastros em 3 meses) ilustram estruturas dedicadas operadas pela PromoClicks. Confira também a visão geral em <a href="/cases/" style="color: var(--color-brand-red); font-weight: 700;">Cases e Resultados</a>.
        </div>

        <div class="cta-group" style="margin-top: 2.5rem;">
          <a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" class="btn btn--primary">Solicitar orçamento de campanha exclusiva <span aria-hidden="true">→</span></a>
          <a href="/cases/urbano-alimentos/" class="btn btn--outline">Ver case Urbano Alimentos</a>
          <a href="/cases/ultrafarma/" class="btn btn--outline">Ver case Ultrafarma</a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/campanhas-exclusivas/', { surface: 'surface-warm' })}
  `;
}

export function getServicoDadosContent() {
  const h1 = SITE_CONFIG.routes['/servicos/inteligencia-de-dados/'].h1;
  return `
    <section class="page-hero">
      <div class="container hero-grid">
        <div>
          <h1>${h1}</h1>
          <p class="lead">
            Campanhas tradicionais terminam no dia do sorteio. Na PromoClicks, cada participação registrada gera aprendizado estruturado sobre alcance, conversão de cadastro e comportamento de compra no seu negócio.
          </p>
          <div class="cta-group">
            <a href="/contato/?assunto=Inteligencia+de+Dados+Promocionais" class="btn btn--primary">Conversar sobre inteligência promocional <span aria-hidden="true">→</span></a>
            <a href="/cases/" class="btn btn--secondary">Ver aplicação nos cases de referência</a>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: 'servicos-dados-analytics-varejo',
            alt: 'Painel operacional com métricas e analytics de campanhas promocionais de varejo em tablet corporativo',
            priority: true,
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>O que medimos — e por que não confundimos métricas diferentes.</h2>
          </div>
          <p class="section-lede">
            Nossa metodologia organiza os indicadores em três níveis auditáveis: Alcance (topo), Participação (meio) e Compras Fiscais Elegíveis (fundo), garantindo clareza total para diretores e gestores de rede.
          </p>
        </div>

        ${renderArchitecturePipeline({
          title: 'Ciclo Dedicado para Inteligência Promocional',
          subtitle: 'Operação analítica desenhada para medir sell-out, ticket médio e comportamento de compra.',
          actionLink: '/contato/?assunto=Inteligencia+de+Dados+Promocionais',
          actionLabel: 'Falar com especialista em inteligência de dados'
        })}

        <!-- Dicionário Metodológico e Entregáveis de BI -->
        <div style="margin-top: 3rem;">
          <div class="section-header">
            <div>
              <h2>Como estruturamos os indicadores de campanha.</h2>
            </div>
            <p class="section-lede">
              Para orientar decisões gerenciais sem distorções, separamos rigorosamente cada métrica do funil promocional:
            </p>
          </div>

          <div class="cards-grid cards-grid--3">
            <article class="card">
              <h3>Alcance e Visitas Únicas</h3>
              <p>Mede o volume de acessos ao hotsite ou leituras de QR Code no PDV. Indica a atratividade visual das peças e a curiosidade inicial gerada pela premiação no consumidor.</p>
              <div class="pipeline-card__footer" style="margin-top: 1rem;">
                <span class="pipeline-metric-tag">Atratividade de Marca</span>
              </div>
            </article>

            <article class="card">
              <h3>Cadastros com Consentimento LGPD</h3>
              <p>Consumidores reais que completaram seus dados de identificação e contato de forma consentida, gerando uma base proprietária e qualificada para a empresa promotora.</p>
              <div class="pipeline-card__footer" style="margin-top: 1rem;">
                <span class="pipeline-metric-tag">Base Própria de Contatos</span>
              </div>
            </article>

            <article class="card">
              <h3>Cupons e Compras Fiscais Válidas</h3>
              <p>Notas fiscais autenticadas que cumpriram todos os critérios de valor mínimo e período. Mede diretamente o engajamento comercial e a conversão em vendas na loja.</p>
              <div class="pipeline-card__footer" style="margin-top: 1rem;">
                <span class="pipeline-metric-tag">Auditoria Fiscal Concluída</span>
              </div>
            </article>
          </div>

          <div class="cards-grid cards-grid--2" style="margin-top: 1.5rem;">
            <article class="card">
              <h3>Relatórios e Painéis Executivos</h3>
              <ul class="check-list">
                <li>Painel dinâmico para acompanhamento diário de participações</li>
                <li>Curva horária e dias da semana com maior registro de compras</li>
                <li>Distribuição geográfica por filial, cidade ou estabelecimento parceiro</li>
                <li>Mapeamento de ticket médio apurado nos comprovantes fiscais participantes</li>
              </ul>
            </article>

            <article class="card">
              <h3>Limites Metodológicos e Segurança LGPD</h3>
              <ul class="check-list">
                <li>Total conformidade com a Lei nº 13.709/2018 (LGPD) e finalidade promocional específica</li>
                <li>Auditoria eletrônica de cupons impedindo duplicidades e fraudes na emissão de números da sorte</li>
                <li>Métricas analisadas com notas conceituais (distinção entre acessos brutos e compras fiscais)</li>
                <li>Relatório final entregue pronto para auditoria da Secretaria de Prêmios e Apostas (SPA/MF)</li>
              </ul>
            </article>
          </div>
        </div>

        <div class="cta-group" style="justify-content: center; margin-top: 2.5rem;">
          <a href="/cases/sig-combibloc/" class="btn btn--outline">Ver case SIG Combibloc (Rastreamento Unitário) <span aria-hidden="true">→</span></a>
          <a href="/cases/urbano-alimentos/" class="btn btn--outline">Ver case Urbano Alimentos</a>
          <a href="/cases/ultrafarma/" class="btn btn--outline">Ver case Ultrafarma</a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/inteligencia-de-dados/', { surface: 'surface-warm' })}
  `;
}

export function getNatalPremiadoContent() {
  const h1 = SITE_CONFIG.routes['/natal-premiado/'].h1;
  const phase = getCampaignPhase(NATAL_PREMIADO_2026);
  return `
    <!-- Hero Natal Premiado -->
    <section class="page-hero">
      <div class="container hero-grid">
        <div>
          <h1>${h1}</h1>
          <p class="lead">
            Nesta edição, 14 empresas aderiram à nossa campanha Natal Premiado. A oferta foi muito clara, simples e efetiva para seus clientes, a cada R$ 50,00 em compras concorrerem ao sorteio do <span class="badge-prize">Prêmio de R$ 1.000</span>! <br>O estímulo que faltava para aumentar as vendas e engajar seus clientes.
          </p>
          <div class="cta-group">
            <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="natal_hero_comercial" data-track-label="Natal Hero: Quero testar sem compromisso">
              Quero testar sem compromisso <span aria-hidden="true">→</span>
            </a>
            <a href="${NATAL_PREMIADO_2026.portalUrl}?utm=institucional" target="_blank" rel="noopener noreferrer" class="btn btn--secondary" data-track="natal_hero_consumidor" data-track-label="Natal Hero: Acessar portal Natal Premiado">
              Quero ver o portal da campanha <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div class="trust-strip" role="list" aria-label="Resumo das condições oficiais do Natal Premiado 2026">
            <div class="trust-pill" role="listitem">
              <strong class="badge-prize" style="font-size: 0.95rem; padding: 2px 10px;">Prêmio R$ 1.000</strong>
              <span>Cartão Pré-Pago sem saque ou transferência · ${NATAL_PREMIADO_2026.certificateNumber} · ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas</span>
            </div>
            <div class="trust-pill" role="listitem">
              <strong class="trust-pill__badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                Aumento de Receita
              </strong>
              <ul class="trust-pill__list">
                <li>Aumento do ticket médio</li>
                <li>Novas vendas</li>
              </ul>
            </div>
            <div class="trust-pill trust-pill--gold" role="listitem">
              <strong class="trust-pill__badge trust-pill__badge--gold">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                Engajamento de Clientes
              </strong>
              <ul class="trust-pill__list">
                <li>Aquecimento de leads frios</li>
                <li>Cobrança: redução de inadimplência</li>
              </ul>
            </div>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: 'natal-premiado-experiencia-varejo-sazonal',
            alt: 'Experiência de compra natalina em loja participante do Natal Premiado com entrega de comprovante fiscal e sacola de presentes',
            priority: true,
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <!-- Regras Oficiais, Status e Acesso para Consumidores e Empresas -->
    <section class="section surface-light">
      <div class="container">
        <div class="notice-banner" role="region" aria-label="Status oficial do Natal Premiado 2026" style="margin-bottom: 1.75rem;">
          <strong>${phase.badgeLabel}:</strong>
          A edição 2026 já teve a adesão de estabelecimentos encerrada (${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes). Para consumidores, as compras elegíveis e o cadastro de comprovantes acontecem de <strong>${NATAL_PREMIADO_2026.dates.purchaseAndRegistrationLabel}</strong> sob o <strong>${NATAL_PREMIADO_2026.certificateFull}</strong>.
        </div>

        <figure class="natal-official-banner">
          <picture>
            <source srcset="/assets/images/cases/banner-natal-premiado-2026-480w.webp 480w, /assets/images/cases/banner-natal-premiado-2026-800w.webp 800w, /assets/images/cases/banner-natal-premiado-2026-1200w.webp 1200w" sizes="(max-width: 760px) 100vw, 1000px" type="image/webp">
            <img src="/assets/images/cases/banner-natal-premiado-2026.jpg" alt="Banner oficial da campanha coletiva Natal Premiado 2026 operada pela PromoClicks" width="1000" height="616" loading="lazy" decoding="async" class="natal-official-banner__img">
          </picture>
        </figure>

        <div class="cards-grid cards-grid--2">
          <article class="card card--featured">
            <h2>Cadastrar comprovante fiscal e ler o regulamento oficial.</h2>
            <ul class="check-list">
              <li><strong>Regra oficial:</strong> ${NATAL_PREMIADO_2026.rules.luckyNumberRule}, conforme limites por CPF de cada aderente definidos no regulamento.</li>
              <li><strong>Documentos aceitos:</strong> ${NATAL_PREMIADO_2026.rules.acceptedDocuments}.</li>
              <li><strong>Premiação:</strong> ${NATAL_PREMIADO_2026.prizes.mainPrizeDescription}. ${NATAL_PREMIADO_2026.rules.extraPrizeNote}</li>
              <li><strong>Sorteio e apuração:</strong> Loteria Federal em <strong>30/12/2026</strong> e apuração em <strong>04/01/2027 às 18h00</strong>; resultado divulgado no portal após confirmação do contemplado.</li>
              <li><strong>Suporte ao consumidor:</strong> <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a></li>
            </ul>
            <div class="cta-group" style="margin-top: 1.25rem;">
              <a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
                Cadastrar compra no portal <span aria-hidden="true">↗</span>
              </a>
              <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">
                Regulamento oficial (SPA/MF) <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article class="card">
            <h2>Quer levar uma campanha como esta para a sua empresa?</h2>
            <p>
              A turma de 2026 do Natal Premiado foi fechada com ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas aderentes sob coordenação da <strong>${NATAL_PREMIADO_2026.promoterLegalName}</strong> (CNPJ ${NATAL_PREMIADO_2026.promoterCnpj}).
            </p>
            <p>
              Sua loja, rede ou marca pode planejar a participação nos próximos ciclos coletivos ou estruturar uma campanha exclusiva sob medida para sua base de clientes.
            </p>
            <div class="cta-group" style="margin-top: 1.25rem;">
              <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary">
                Planejar próxima campanha <span aria-hidden="true">→</span>
              </a>
              <a href="${NATAL_PREMIADO_2026.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">
                Baixar PDF do regulamento <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Cronograma Oficial SPA/MF -->
    <section class="section surface-warm">
      <div class="container">
        ${renderNatalTimeline()}
      </div>
    </section>
  `;
}

export function getCasesContent() {
  const h1 = SITE_CONFIG.routes['/cases/'].h1;
  return `
    <!-- Hero Cases -->
    <section class="page-hero">
      <div class="container hero-grid">
        <div>
          <h1>${h1}</h1>
          <p class="lead">
            Conheça operações promocionais realizadas com foco em conformidade perante a SPA/MF e mensuração clara de funil: <strong>Urbano Alimentos</strong> (180 mil usuários únicos e 91 mil cadastros em 3 meses), <strong>Ultrafarma</strong> (163 mil acessos e 101 mil clientes cadastrados em 3 meses) e <strong>SIG Combibloc</strong>.
          </p>
          <div class="cta-group">
            <a href="/contato/?assunto=Campanha+Exclusiva" class="btn btn--primary">Planejar campanha para minha marca ou loja <span aria-hidden="true">→</span></a>
            <a href="/servicos/" class="btn btn--secondary">Conhecer Soluções PromoClicks</a>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: 'cases-sucesso-crescimento-comercial',
            alt: 'Equipe executiva celebrando resultados comerciais auditados e crescimento de vendas no varejo',
            priority: true,
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <!-- Faixa de Marcas -->
    ${renderClientLogosTrustStrip({
      title: 'Marcas e Redes com Operações Realizadas',
      subtitle: 'Filtre por objetivo comercial ou explore grandes marcas, cooperativas e redes atendidas pela PromoClicks.',
      light: true,
      enableFilter: true
    })}

    <!-- Nota Metodológica Obrigatória -->
    <section class="section surface-light" style="padding-bottom: 1.5rem;">
      <div class="container">
        <div class="notice-banner" role="region" aria-label="Nota metodológica sobre métricas dos cases">
          <strong>Nota Metodológica — Distinção entre Acessos, Usuários Únicos e Cadastros</strong>
          Os totais apresentados abaixo refletem operações registradas em janelas de 3 meses e separam métricas de alcance/tráfego (como acessos e usuários únicos) de cadastros efetivados na promoção. Taxas percentuais compostas e variações de vendas só são publicadas quando acompanhadas de definição matemática, base comparável e período formalmente validados.
        </div>
      </div>
    </section>

    <!-- Cases Reais e Indicadores Verificados -->
    <section class="section surface-light" style="padding-top: 1rem;">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Cases Desafiadores e Indicadores Documentados</h2>
          </div>
          <p class="section-lede">
            Observe como mecânicas promocionais claras, tecnologia proprietária e governança jurídica SPA/MF sustentam operações de alto volume no varejo e na indústria.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card card--featured">
            <h3>Urbano Alimentos</h3>
            <p>
              Campanha promocional de abrangência nacional com foco em atração de visitantes para o ambiente digital e registro de participantes e cupons fiscais.
            </p>
            <div class="case-detail-block">
              <span class="case-detail-label">Desafio</span>
              <p class="case-detail-text">Realizar uma promoção comercial de grande escala durante o período desafiador da pandemia de COVID-19.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Ações</span>
              <p class="case-detail-text">Integração da campanha com mídias digitais, lives e shows digitais, engajando os consumidores no ambiente online.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Resultados registrados</span>
              <p class="case-detail-text">180 mil usuários únicos no ambiente digital e 91 mil cadastros concluídos em janela de 3 meses (serviço: <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas</a>).</p>
            </div>
            <a href="/cases/urbano-alimentos/" class="card-link" style="margin-top: 1rem;">Ver análise completa do case Urbano <span aria-hidden="true">→</span></a>
          </article>

          <article class="card">
            <h3>Ultrafarma</h3>
            <p>
              Ação promocional orientada ao engajamento no varejo farmacêutico e integração com os canais digitais de compra.
            </p>
            <div class="case-detail-block">
              <span class="case-detail-label">Desafio</span>
              <p class="case-detail-text">Ampliar o engajamento promocional da marca nos canais digitais de compra.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Ações</span>
              <p class="case-detail-text">Aplicação de mecânica de gamificação com roleta digital interativa integrada à jornada de participação.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Resultados registrados</span>
              <p class="case-detail-text">163 mil acessos ao ambiente da campanha e 101 mil clientes cadastrados em janela de 3 meses (métricas de acesso e cadastro separadas; variação comercial de vendas sujeita a verificação por canal).</p>
            </div>
            <a href="/cases/ultrafarma/" class="card-link" style="margin-top: 1rem;">Ver análise completa do case Ultrafarma <span aria-hidden="true">→</span></a>
          </article>

          <article class="card">
            <h3>SIG (Embalagens Longa Vida)</h3>
            <p>
              Projeto pioneiro conectando inovação industrial, tecnologia de validação promocional e rastreamento unitário de produtos.
            </p>
            <div class="case-detail-block">
              <span class="case-detail-label">Desafio</span>
              <p class="case-detail-text">Lançar uma promoção utilizando inovação desenvolvida pela SIG: rastreamento total da cadeia de produção de cada unidade de leite longa-vida, do mercado até a casa do consumidor.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Ações</span>
              <p class="case-detail-text">Desenvolvimento de integrações na arquitetura do sistema promocional PromoClicks para validação ponta a ponta de códigos únicos.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Resultados registrados</span>
              <p class="case-detail-text">Rastreabilidade operacional dos códigos na cadeia produtiva e captura estruturada de dados de participação (serviço: <a href="/servicos/inteligencia-de-dados/" style="text-decoration: underline;">Inteligência de Dados</a>).</p>
            </div>
            <a href="/cases/sig-combibloc/" class="card-link" style="margin-top: 1rem;">Ver análise completa do case SIG <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </div>
    </section>

    <!-- Metodologia de Avaliação de Campanhas -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Como avaliamos uma campanha promocional no seu negócio.</h2>
          </div>
          <p>
            Seja uma campanha coletiva ou uma operação exclusiva, organizamos a leitura em três níveis distintos para evitar confusão entre tráfego e compra validada.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card">
            <h3>A comunicação atraiu atenção dos clientes?</h3>
            <p>Medimos acessos e leituras de QR Code na página dedicada da loja (ex.: <code>natalpremiado.promoclicks.com.br/SUALOJA</code>) sem misturar tráfego bruto com clientes únicos.</p>
          </article>
          <article class="card">
            <h3>Quantos consumidores concluíram o cadastro?</h3>
            <p>Contabilizamos cadastros individuais concluídos com consentimento LGPD ao longo da vigência oficial da ação.</p>
          </article>
          <article class="card">
            <h3>Qual foi o volume de cupons fiscais validados?</h3>
            <p>Analisamos comprovantes fiscais válidos registrados e o cumprimento das regras de premiação aprovadas pela SPA/MF.</p>
          </article>
        </div>

        <div class="cta-group" style="margin-top: 2.25rem;">
          <a href="/servicos/campanhas-exclusivas/" class="btn btn--primary">Conhecer Campanhas Exclusivas <span aria-hidden="true">→</span></a>
          <a href="/contato/?assunto=Campanha+Exclusiva" class="btn btn--outline">Solicitar apresentação comercial</a>
        </div>
      </div>
    </section>

    <!-- Índice Completo dos Cases Individuais -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Explore os ${CASES_CATALOG.length} cases individuais por marca</h2>
          </div>
          <p class="section-lede">
            Acesse a página dedicada de cada empresa para conhecer o segmento atendido, os banners oficiais das campanhas, a solução PromoClicks aplicada e os critérios de governança regulatória.
          </p>
        </div>

        <div class="case-portfolio-grid">
          ${CASES_CATALOG.map((item) => {
            const thumb = item.banners && item.banners[0];
            return `
          <article class="case-portfolio-card">
            ${thumb ? `<div class="case-portfolio-thumb">
              <picture>
                <source srcset="/assets/images/cases/${thumb.slug}-480w.webp 480w, /assets/images/cases/${thumb.slug}-800w.webp 800w" sizes="(max-width: 720px) 100vw, 340px" type="image/webp">
                <img src="/assets/images/cases/${thumb.slug}.jpg" alt="${thumb.alt}" width="${thumb.width}" height="${thumb.height}" loading="lazy" decoding="async" class="case-portfolio-thumb__img">
              </picture>
            </div>` : ''}
            <div class="case-portfolio-body">
              <div class="case-portfolio-logo">
                <picture>
                  <source srcset="${item.logoImage}" type="image/webp">
                  <img src="${item.logoImage.replace('.webp', '.png')}" alt="Logotipo ${item.brandName}" width="${item.logoWidth}" height="${item.logoHeight}" loading="lazy" decoding="async">
                </picture>
              </div>
              <h3>${item.brandName}</h3>
              <p class="case-portfolio-segment">${item.segment}</p>
              <p>${item.markdownSummary}</p>
              <a href="/cases/${item.slug}/" class="card-link" data-track="case_portfolio_click" data-track-label="${item.brandName}">
                Abrir página do case <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>`;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

export function getParticipeContent() {
  const h1 = SITE_CONFIG.routes['/participe/'].h1;
  return `
    <!-- Hero Participe -->
    <section class="page-hero">
      <div class="container hero-grid">
        <div>
          <h1>${h1}</h1>
          <p class="lead">
            Para consumidores que compraram em uma das 14 empresas participantes do <strong>Natal Premiado 2026</strong>, o cadastro de comprovantes está aberto até <strong>25/12/2026</strong>. Para empresas, nossa equipe planeja as próximas campanhas coletivas e exclusivas.
          </p>
          <div class="cta-group">
            <a href="#consumidor" class="btn btn--primary" data-track="participe_anchor_consumidor" data-track-label="Participe: Sou Consumidor">
              Jornada do Consumidor (B2C) <span aria-hidden="true">↓</span>
            </a>
            <a href="#lojista" class="btn btn--secondary" data-track="participe_anchor_lojista" data-track-label="Participe: Sou Empresa">
              Jornada da Empresa (B2B) <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: 'participe-jornada-mobile-comprovante',
            alt: 'Consumidor segurando smartphone ao lado de comprovante fiscal de compra e sacola de varejo para registro na campanha',
            priority: true,
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <!-- Seletor Interativo Acessível (Tabs WAI-ARIA + Fallback completo) -->
    <section class="section surface-light">
      <div class="container">
        <div class="tabs-container" data-tabs>
          <div class="tabs-list" role="tablist" aria-label="Escolha seu perfil de participação">
            <button
              type="button"
              class="tab-trigger"
              role="tab"
              id="tab-btn-consumidor"
              aria-selected="true"
              aria-controls="consumidor"
              data-tab-target="consumidor">
              1. Quero participar da promoção (Consumidor)
            </button>
            <button
              type="button"
              class="tab-trigger"
              role="tab"
              id="tab-btn-lojista"
              aria-selected="false"
              aria-controls="lojista"
              tabindex="-1"
              data-tab-target="lojista">
              2. Quero planejar uma campanha (Empresa / Lojista)
            </button>
          </div>

          <!-- Painel 1: Jornada do Consumidor (Prioritária) -->
          <div class="tab-panel" id="consumidor" role="tabpanel" aria-labelledby="tab-btn-consumidor">
            <div class="split-layout">
              <div>
                <h2>Como cadastrar seu comprovante e concorrer no Natal Premiado 2026.</h2>
                <p>
                  Se você realizou compras a partir de <strong>${NATAL_PREMIADO_2026.rules.minimumPurchaseValue}</strong> em uma das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes entre <strong>01/12/2026 e 25/12/2026</strong>, siga as etapas oficiais abaixo:
                </p>

                <ol class="step-timeline">
                  <li class="step-item">
                    <span class="step-badge">1</span>
                    <div class="step-body">
                      <h3>Faça compras a partir de R$ 50,00 em empresa participante</h3>
                      <p>${NATAL_PREMIADO_2026.rules.luckyNumberRule}. Documentos fiscais/pagamento aceitos: <strong>${NATAL_PREMIADO_2026.rules.acceptedDocuments}</strong>.</p>
                    </div>
                  </li>
                  <li class="step-item">
                    <span class="step-badge">2</span>
                    <div class="step-body">
                      <h3>Acesse o portal oficial ou QR Code da loja</h3>
                      <p>Escaneie o QR Code no balcão ou acesse diretamente <a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;">natalpremiado.promoclicks.com.br/novo-cadastro</a>.</p>
                    </div>
                  </li>
                  <li class="step-item">
                    <span class="step-badge">3</span>
                    <div class="step-body">
                      <h3>Cadastre seus dados e o comprovante até 25/12/2026</h3>
                      <p>As inscrições permanecem abertas até às <strong>23h59 do dia 25/12/2026</strong> (horário de Brasília), observando os limites por CPF por empresa descritos no regulamento.</p>
                    </div>
                  </li>
                  <li class="step-item">
                    <span class="step-badge">4</span>
                    <div class="step-body">
                      <h3>Acompanhe a extração (30/12) e a apuração (04/01/2027)</h3>
                      <p>Extração da Loteria Federal em <strong>30/12/2026</strong> e apuração oficial em <strong>04/01/2027 às 18h00</strong>. O resultado é divulgado no portal após confirmação do contemplado.</p>
                    </div>
                  </li>
                </ol>

                <div class="cta-group" style="margin-top: 2rem;">
                  <a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Cadastrar comprovante no portal <span aria-hidden="true">↗</span></a>
                  <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">Ler regulamento oficial (SPA/MF) <span aria-hidden="true">↗</span></a>
                  <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">Suporte ao consumidor <span aria-hidden="true">↗</span></a>
                </div>
              </div>

              <div>
                <article class="card card--featured">
                  <h3>O que observar antes de cadastrar</h3>
                  <ul class="check-list">
                    <li><strong>Guarde o comprovante original:</strong> o documento fiscal ou comprovante POS original pode ser exigido na validação de entrega do prêmio.</li>
                    <li><strong>Formato da premiação:</strong> ${NATAL_PREMIADO_2026.prizes.mainPrizeDescription} (${NATAL_PREMIADO_2026.rules.extraPrizeNote}).</li>
                    <li><strong>Limites por CPF por estabelecimento:</strong> ${NATAL_PREMIADO_2026.rules.cpfLimitsNote}</li>
                    <li><strong>Atendimento oficial ao participante:</strong> dúvidas e solicitações devem ser enviadas para <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a> ou pelo <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Fale Conosco do portal</a>.</li>
                  </ul>
                </article>
              </div>
            </div>
          </div>

          <!-- Painel 2: Jornada da Empresa / Lojista -->
          <div class="tab-panel" id="lojista" role="tabpanel" aria-labelledby="tab-btn-lojista" hidden>
            <div class="split-layout">
              <div>
                <h2>Como planejar sua próxima campanha promocional com a PromoClicks.</h2>
                <p>
                  A edição <strong>Natal Premiado 2026</strong> já teve a adesão de empresas encerrada com ${NATAL_PREMIADO_2026.participatingCompaniesCount} participantes autorizados. Para futuros ciclos coletivos ou campanhas exclusivas sob medida, veja como funciona a contratação:
                </p>

                <ol class="step-timeline">
                  <li class="step-item">
                    <span class="step-badge">1</span>
                    <div class="step-body">
                      <h3>Definição do formato (coletivo ou exclusivo)</h3>
                      <p>Avalie com nossa equipe se o objetivo do seu negócio pede ingresso em uma campanha coletiva compartilhada ou um projeto exclusivo para sua marca/rede.</p>
                    </div>
                  </li>
                  <li class="step-item">
                    <span class="step-badge">2</span>
                    <div class="step-body">
                      <h3>Alinhamento jurídico e protocolo SPA/MF</h3>
                      <p>Estruturamos o plano de operação, redigimos o regulamento e conduzimos o protocolo regulatório perante a Secretaria de Prêmios e Apostas do Ministério da Fazenda.</p>
                    </div>
                  </li>
                  <li class="step-item">
                    <span class="step-badge">3</span>
                    <div class="step-body">
                      <h3>Ativação do portal e QR Code exclusivo</h3>
                      <p>Após a aprovação regulatória e validação cadastral, configuramos o hotsite da campanha, a URL dedicada da loja e os kits de divulgação com QR Code.</p>
                    </div>
                  </li>
                  <li class="step-item">
                    <span class="step-badge">4</span>
                    <div class="step-body">
                      <h3>Operação, auditoria e prestação de contas</h3>
                      <p>Acompanhamento de registros de participantes, auditoria de comprovantes vinculados à Loteria Federal e fechamento regulatório pós-campanha.</p>
                    </div>
                  </li>
                </ol>

                <div class="cta-group" style="margin-top: 2rem;">
                  <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="participe_lojista_cta" data-track-label="Participe: Solicitar proposta comercial">
                    Solicitar proposta comercial <span aria-hidden="true">→</span>
                  </a>
                  <a href="/natal-premiado/" class="btn btn--outline">Ver case Natal Premiado 2026</a>
                </div>
              </div>

              <div>
                <article class="card card--featured">
                  <h3>O que preparar para o briefing da sua campanha</h3>
                  <ul class="check-list">
                    <li>CNPJ ativo e Razão Social da empresa promotora ou aderente</li>
                    <li>Nome Fantasia e endereço dos estabelecimentos participantes</li>
                    <li>Objetivo principal (aumento de ticket médio, fluxo ou giro de produtos)</li>
                    <li>E-mail e contato do responsável comercial</li>
                    <li>Previsão de janela promocional (considerando prazos legais na SPA/MF)</li>
                    <li>Identidade visual e logotipo para aplicação no ambiente digital</li>
                  </ul>
                </article>

                <div class="exclusive-cta-callout" role="complementary" aria-label="Campanhas Exclusivas" style="margin-top: 1.5rem;">
                  <div class="exclusive-cta-callout__content">
                    <h4 class="exclusive-cta-callout__title">Deseja uma campanha exclusiva apenas para a sua rede?</h4>
                    <p class="exclusive-cta-callout__desc">Desenvolvemos mecânicas exclusivas sob medida, tecnologia dedicada e gestão integral SPA para marcas e indústrias.</p>
                  </div>
                  <a href="/servicos/campanhas-exclusivas/" class="btn btn--primary" style="margin-top: 0.75rem;">Acessar Campanhas Exclusivas <span aria-hidden="true">→</span></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function getContatoContent() {
  const h1 = SITE_CONFIG.routes['/contato/'].h1;
  return `
    <!-- Hero Contato -->
    <section class="page-hero" style="padding-bottom: 3rem;">
      <div class="container">
        <h1>${h1}</h1>
        <p class="lead">
          Preencha os dados abaixo de acordo com o seu perfil (Lojista, Marca/Rede, Parceiro ou Consumidor). Nossa estrutura organiza automaticamente seu resumo de atendimento para agilizar o retorno da equipe PromoClicks.
        </p>
      </div>
    </section>

    <!-- Seção Principal de Contato e Formulário Inteligente -->
    <section class="section surface-light">
      <div class="container contact-layout">
        <!-- Coluna de Informações e Governança de Atendimento -->
        <div>
          <h2>Atendimento segmentado por objetivo.</h2>
          <p>
            Para garantir agilidade tanto aos estabelecimentos que desejam aderir às campanhas quanto aos consumidores que buscam informações, estruturamos nosso atendimento por frente:
          </p>

          <div class="cards-grid" style="margin: 1.5rem 0;">
            <article class="card">
              <h3>Lojistas e Campanhas Coletivas</h3>
              <p>Planejamento de próximas campanhas coletivas com custos rateados e orientação sobre prazos regulatórios na SPA/MF (adesão da edição Natal Premiado 2026 encerrada).</p>
            </article>

            <article class="card">
              <h3>Marcas, Redes e Associações</h3>
              <p>Diagnóstico estratégico para campanhas promocionais exclusivas, mecânicas dedicadas e inteligência de dados em múltiplas unidades.</p>
            </article>

            <article class="card">
              <h3>Participantes do Natal Premiado 2026</h3>
              <p>
                Dúvidas sobre cupons, cadastro ou regras do <strong>${NATAL_PREMIADO_2026.certificateFull}</strong> são atendidas diretamente no <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;">Fale Conosco do portal oficial</a> ou pelo e-mail <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a>.
              </p>
            </article>
          </div>

          <div class="card" style="margin-top: 1.5rem; background: var(--color-surface); border-left: 4px solid var(--color-brand-red);">
            <h3 style="font-size: 1.15rem; margin-bottom: 0.75rem;">Canais Oficiais Validados</h3>
            <p style="font-size: 0.95rem; margin-bottom: 0.5rem;">
              <strong>Telefone / WhatsApp comercial:</strong>
              <a href="${getCommercialWhatsappUrl('Olá! Vim pela página de Contato da PromoClicks e gostaria de atendimento comercial.')}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;">${SITE_CONFIG.channels.whatsappCommercialDisplay} (WhatsApp)</a>
              · <a href="tel:${SITE_CONFIG.channels.commercialPhoneTel}" style="text-decoration: underline;">Ligar agora</a>
            </p>
            <p style="font-size: 0.95rem; margin-bottom: 0.5rem;">
              <strong>E-mail comercial (B2B):</strong> <a href="mailto:${SITE_CONFIG.channels.commercialEmail}" style="color: var(--color-brand-red); font-weight: 600;">${SITE_CONFIG.channels.commercialEmail}</a>
            </p>
            <p style="font-size: 0.95rem; margin-bottom: 0.5rem;">
              <strong>Suporte ao consumidor (Natal Premiado 2026):</strong> <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a> · <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Regulamento oficial</a>
            </p>
            <p style="font-size: 0.95rem; margin-bottom: 0.5rem;">
              <strong>Horário operacional:</strong> ${SITE_CONFIG.channels.commercialHours}.
            </p>
            <p style="font-size: 0.95rem; margin-bottom: 0;">
              <strong>Instagram oficial:</strong> <a href="${SITE_CONFIG.socialInstagramUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;">${SITE_CONFIG.socialInstagram}</a>
            </p>
          </div>

          <div class="notice-banner" role="note" style="margin-top: 1.5rem;">
            <strong>Presença Digital e Transparência:</strong>
            Acompanhe as atualizações oficiais pelo Instagram <strong>${SITE_CONFIG.socialInstagram}</strong>. Nenhuma taxa é cobrada de consumidores para recebimento de prêmios contemplados.
          </div>
        </div>

        <!-- Coluna do Formulário Estruturado (Sem falso envio) -->
        <div class="form-card">
          <h2 style="font-size: 1.65rem; margin-bottom: 0.35rem;">Formulário de Solicitação e Briefing Comercial</h2>
          <p style="font-size: 1rem; margin-bottom: 1.5rem;">
            Os campos marcados com <strong>*</strong> são obrigatórios. Este formulário prepara seu resumo estruturado para encaminhamento ao canal oficial por e-mail (<a href="mailto:${SITE_CONFIG.channels.commercialEmail}" style="color: var(--color-brand-red); font-weight: 600;">${SITE_CONFIG.channels.commercialEmail}</a>), sem envio automático em segundo plano.
          </p>

          <form id="contact-form" novalidate
            toolname="solicitar_proposta_campanha"
            tooldescription="Prepara resumo de solicitação comercial para campanhas promocionais coletivas ou exclusivas da PromoClicks.">
            <div class="form-grid">
              <div class="form-field">
                <label for="field-nome">Nome completo <span class="req" aria-hidden="true">*</span></label>
                <input type="text" id="field-nome" name="nome" class="form-control" placeholder="Seu nome e sobrenome" autocomplete="name" required toolparamdescription="Nome completo do responsável comercial, lojista ou contato">
              </div>

              <div class="form-field">
                <label for="field-perfil">Seu perfil <span class="req" aria-hidden="true">*</span></label>
                <select id="field-perfil" name="perfil" class="form-control" required toolparamdescription="Perfil do interessado: Lojista, Marca ou Rede, Parceiro ou Consumidor">
                  <option value="Lojista" selected>Lojista / Estabelecimento Comercial</option>
                  <option value="Marca ou Rede">Gestor de Marca / Rede / Shopping / Indústria</option>
                  <option value="Parceiro">Agência / Associação / Parceiro Comercial</option>
                  <option value="Consumidor">Consumidor Participante</option>
                </select>
              </div>

              <div class="form-field">
                <label for="field-email">E-mail profissional ou de contato <span class="req" aria-hidden="true">*</span></label>
                <input type="email" id="field-email" name="email" class="form-control" placeholder="voce@empresa.com.br" autocomplete="email" required toolparamdescription="E-mail profissional ou corporativo para recebimento da proposta e contato">
              </div>

              <div class="form-field">
                <label for="field-telefone">Telefone / WhatsApp com DDD <span class="req" aria-hidden="true">*</span></label>
                <input type="tel" id="field-telefone" name="telefone" class="form-control" placeholder="(00) 00000-0000" autocomplete="tel" required toolparamdescription="Telefone celular ou WhatsApp com DDD para contato direto">
              </div>

              <div class="form-field form-field--full">
                <label for="field-assunto">Assunto principal <span class="req" aria-hidden="true">*</span></label>
                <select id="field-assunto" name="assunto" class="form-control" required toolparamdescription="Assunto da solicitação: Experimente Gratis, Campanha Coletiva, Campanha Exclusiva, Inteligência de Dados, Parceria Comercial ou Dúvida de Consumidor">
                  <option value="Quero incluir minha empresa / loja em uma campanha" selected>Quero incluir minha empresa / loja em uma campanha</option>
                  <option value="Experimente Gratis">Experimente a PromoClicks de graça (válido até Janeiro de 2027)</option>
                  <option value="Campanha Coletiva">Interesse em próximas Campanhas Coletivas</option>
                  <option value="Campanha Exclusiva">Orçamento de Campanha Exclusiva para Marca ou Indústria</option>
                  <option value="Inteligencia de Dados">Inteligência de Dados Aplicada ao Varejo</option>
                  <option value="Parceria Comercial">Parceria com Associação Comercial / Agência / Advocacia</option>
                  <option value="Duvida de Consumidor">Dúvida de Consumidor sobre participação (Natal Premiado 2026)</option>
                  <option value="Outro Assunto">Outro assunto institucional</option>
                </select>
              </div>

              <!-- Campos Condicionais B2B (Empresa e Cidade) -->
              <div class="form-field conditional-group" id="group-empresa">
                <label for="field-empresa">Nome da Empresa / Loja</label>
                <input type="text" id="field-empresa" name="empresa" class="form-control" placeholder="Nome fantasia do estabelecimento" autocomplete="organization" toolparamdescription="Nome fantasia ou razão social da empresa ou estabelecimento">
              </div>

              <div class="form-field conditional-group" id="group-cidade">
                <label for="field-cidade">Cidade / UF</label>
                <input type="text" id="field-cidade" name="cidade" class="form-control" placeholder="Ex.: São Paulo / SP" toolparamdescription="Cidade e Estado (UF) do estabelecimento comercial">
              </div>

              <div class="form-field form-field--full">
                <label for="field-mensagem">Mensagem ou objetivos da campanha <span class="req" aria-hidden="true">*</span></label>
                <textarea id="field-mensagem" name="mensagem" class="form-control" placeholder="Conte brevemente sobre o seu estabelecimento, segmento ou dúvida para direcionarmos o atendimento..." required toolparamdescription="Detalhes do briefing, número de pontos de venda, dúvidas sobre regulamentação SPA ou solicitação"></textarea>
              </div>

              <div class="form-field form-field--full">
                <label class="checkbox-row" for="field-consentimento">
                  <input type="checkbox" id="field-consentimento" name="consentimento" required>
                  <span>
                    Concordo em preparar os dados acima para encaminhar minha solicitação ao atendimento oficial da PromoClicks, conforme as diretrizes da <a href="/politica-de-privacidade/" style="text-decoration: underline; font-weight: 600;">Política de Privacidade (LGPD)</a>. <span class="req" aria-hidden="true">*</span>
                  </span>
                </label>
              </div>
            </div>

            <div class="cta-group" style="margin-top: 1.5rem;">
              <button type="submit" class="btn btn--primary" style="width: 100%;">
                Preparar resumo da solicitação <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>

          <!-- Painel de Retorno Transparente e Canais Oficiais Validados -->
          <div class="form-feedback" id="form-feedback" role="status" aria-live="polite" tabindex="-1" hidden>
            <h3>Resumo preparado localmente para envio</h3>
            <p id="feedback-intro" style="font-size: 1rem; margin-bottom: 0.75rem;"></p>
            <div class="cta-group" style="margin-bottom: 1.25rem;">
              <a href="mailto:${SITE_CONFIG.channels.commercialEmail}" class="btn btn--primary" id="email-summary-btn" data-track="contact_mailto_click">
                Enviar por E-mail (${SITE_CONFIG.channels.commercialEmail}) <span aria-hidden="true">→</span>
              </a>
              <button type="button" class="btn btn--outline" id="copy-summary-btn" data-track="contact_copy_summary" data-track-label="Copiar resumo do contato">
                Copiar texto do resumo
              </button>
            </div>
            <p id="consumer-support-note" style="font-size: 0.9rem; margin-bottom: 0.75rem;" hidden>
              Para suporte do Natal Premiado 2026, utilize também o portal <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">natalpremiado.promoclicks.com.br/contato</a> (${NATAL_PREMIADO_2026.consumerSupportEmail}).
            </p>
            <p style="font-size: 0.9rem; margin-bottom: 0.5rem; color: var(--color-text-muted);">
              <strong>Resumo estruturado gerado (nenhum dado foi transmitido automaticamente pela web):</strong>
            </p>
            <pre class="summary-box" id="form-summary-box"></pre>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function getPoliticaPrivacidadeContent() {
  const h1 = SITE_CONFIG.routes['/politica-de-privacidade/'].h1;
  return `
    <section class="page-hero" style="padding-bottom: 2.5rem;">
      <div class="container">
        <h1>${h1}</h1>
        <p class="lead">
          Estrutura institucional dedicada à transparência sobre o tratamento de dados pessoais no site da PromoClicks e nos ambientes de campanhas promocionais.
        </p>
      </div>
    </section>

    <section class="section surface-light">
      <div class="container">
        <div class="legal-document">
          <h2>1. Identificação do Controlador e Escopo</h2>
          <p>
            Esta Política de Privacidade aplica-se ao site institucional da <strong>PromoClicks</strong> (<code>promoclicks.com.br</code>) e estabelece a arquitetura de governança para os subdomínios de campanhas promocionais operados pela marca (incluindo o ambiente previsto <code>natalpremiado.promoclicks.com.br</code>).
          </p>
          <ul>
            <li><strong>Controlador de Dados:</strong> <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong>, inscrita no CNPJ sob o nº 26.702.873/0001-30, com sede na Alameda Afonso Schmidt, nº 264, sala 143, CEP 02450-000, São Paulo/SP.</li>
            <li><strong>Encarregado pelo Tratamento de Dados Pessoais (DPO):</strong> Canal oficial de atendimento e requisições LGPD via e-mail corporativo ou formulário institucional.</li>
          </ul>

          <h2>2. Categorias de Dados Tratados</h2>
          <p>
            A arquitetura do portal separa estritamente os dados coletados em duas jornadas distintas:
          </p>
          <ul>
            <li><strong>Jornada Institucional e Comercial (B2B):</strong> nome, perfil profissional, e-mail, telefone/WhatsApp, nome da empresa, cidade/UF e mensagem informados voluntariamente no formulário de contato para fins de atendimento comercial e envio de propostas.</li>
            <li><strong>Jornada de Participação em Campanhas Promocionais (B2C):</strong> dados cadastrais do consumidor participante (como nome completo, CPF, contato e dados do comprovante fiscal de compra elegível), coletados exclusivamente no ambiente específico de cada campanha e regidos pelo respectivo Regulamento Oficial.</li>
          </ul>

          <h2>3. Finalidades e Bases Legais de Tratamento</h2>
          <p>
            O tratamento de dados pessoais observa as hipóteses legais do art. 7º da Lei nº 13.709/2018 (LGPD):
          </p>
          <ul>
            <li><strong>Atendimento a solicitações comerciais e pré-contratuais:</strong> execução de procedimentos preliminares relacionados a contrato do qual seja parte o titular ou a empresa representada.</li>
            <li><strong>Execução de campanhas promocionais e apuração de sorteios:</strong> cumprimento de obrigação legal/regulatória perante os órgãos fiscalizadores (como a Secretaria de Prêmios e Apostas — SPA/MF) e execução do regulamento aceito pelo participante.</li>
            <li><strong>Prevenção à fraude e auditoria de comprovantes fiscais:</strong> garantia da lisura das participações e respeito aos limites de números da sorte por CPF.</li>
          </ul>

          <h2>4. Direitos dos Titulares (Art. 18 da LGPD)</h2>
          <p>
            É assegurado ao titular dos dados pessoais, a qualquer momento e mediante requisição formal ao canal oficial de privacidade da PromoClicks, o direito de solicitar: confirmação da existência de tratamento, acesso aos dados, correção de dados incompletos ou desatualizados, anonimização ou eliminação de dados desnecessários e informações sobre compartilhamento.
          </p>

          <div class="cta-group" style="margin-top: 2rem;">
            <a href="/contato/?assunto=Outro+Assunto" class="btn btn--outline">Entrar em contato com a equipe</a>
            <a href="/" class="card-link">Voltar para a página inicial <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function getTermosUsoContent() {
  const h1 = SITE_CONFIG.routes['/termos-de-uso/'].h1;
  return `
    <section class="page-hero" style="padding-bottom: 2.5rem;">
      <div class="container">
        <h1>${h1}</h1>
        <p class="lead">
          Regras de utilização, propriedade intelectual da marca PromoClicks e limites de responsabilidade sobre informações preliminares de campanhas.
        </p>
      </div>
    </section>

    <section class="section surface-light">
      <div class="container">
        <div class="legal-document">
          <div class="notice-banner" role="note" style="margin-bottom: 2rem;">
            <strong>Estrutura Institucional de Termos de Uso:</strong>
            Este documento consolida as diretrizes de navegação e proteção de marca do portal institucional da PromoClicks, reservando o espaço para averbação de foro e qualificação societária definitiva pelo setor jurídico da empresa.
          </div>

          <h2>1. Finalidade do Portal Institucional</h2>
          <p>
            O site institucional da <strong>PromoClicks</strong> (mantido pela <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong>, CNPJ: 26.702.873/0001-30) tem por finalidade apresentar suas soluções de inteligência promocional e aceleração de vendas, bem como divulgar informações comerciais e operacionais sobre campanhas coletivas e exclusivas para lojistas, indústrias, marcas e consumidores.
          </p>

          <h2>2. Distinção entre Conteúdo Institucional e Regulamento Oficial</h2>
          <p>
            Este site institucional tem caráter informativo e de atendimento empresarial. As regras oficiais, datas, prêmios, limites por CPF e critérios de sorteio de qualquer campanha autorizada constam exclusivamente no respectivo <strong>Regulamento Oficial</strong> homologado perante a SPA/MF — como ocorre com o <strong>Natal Premiado 2026 (${NATAL_PREMIADO_2026.certificateFull})</strong> no portal <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">natalpremiado.promoclicks.com.br/regulamento</a>.
          </p>

          <h2>3. Propriedade Intelectual e Manual de Marca</h2>
          <p>
            O nome empresarial, a marca <strong>PromoClicks</strong>, o logotipo oficial (cursor e sacola de compras em gradiente vermelho e laranja), os infográficos, textos, códigos-fonte e elementos visuais deste portal são protegidos pela legislação de propriedade intelectual. É vedada a reprodução, modificação ou utilização indevida do logotipo fora dos padrões estabelecidos no Manual de Marca da PromoClicks.
          </p>

          <h2>4. Responsabilidades do Visitante</h2>
          <p>
            Ao utilizar os formulários de contato deste portal, o usuário compromete-se a fornecer informações verídicas e atualizadas, respondendo pela exatidão dos dados informados em nome próprio ou do estabelecimento comercial que representa.
          </p>

          <div class="cta-group" style="margin-top: 2rem;">
            <a href="/regulamento/" class="btn btn--outline">Consultar Status do Regulamento de Campanhas</a>
            <a href="/politica-de-privacidade/" class="card-link">Ver Política de Privacidade <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function getRegulamentoContent() {
  const h1 = SITE_CONFIG.routes['/regulamento/'].h1;
  return `
    <section class="page-hero" style="padding-bottom: 2.5rem;">
      <div class="container">
        <h1>${h1}</h1>
        <p class="lead">
          Página de encaminhamento ao documento oficial do Natal Premiado 2026, autorizado perante a Secretaria de Prêmios e Apostas do Ministério da Fazenda (${NATAL_PREMIADO_2026.certificateFull}).
        </p>
        <div class="cta-group">
          <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
            Abrir Regulamento Oficial no Portal <span aria-hidden="true">↗</span>
          </a>
          <a href="${NATAL_PREMIADO_2026.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
            Acessar PDF Oficial do Regulamento <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>

    <section class="section surface-light">
      <div class="container">
        <div class="legal-document">
          <div class="notice-banner" role="region" aria-label="Autorização oficial SPA/MF" style="margin-bottom: 2rem;">
            <strong>Documento Oficial Publicado — ${NATAL_PREMIADO_2026.certificateFull}</strong>
            O regulamento integral, a relação das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas aderentes (CNPJ/endereço), os limites individuais de números da sorte por CPF e as regras de apuração estão disponíveis no portal oficial <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 600;">${NATAL_PREMIADO_2026.regulationUrl}</a> (e em <a href="${NATAL_PREMIADO_2026.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 600;">Regulamento.pdf</a>). Esta página institucional mantém marcação <code>noindex</code> por atuar como resumo de encaminhamento ao portal oficial.
          </div>

          <h2>Quadro Resumido da Edição Oficial (Natal Premiado 2026)</h2>
          <p>
            Principais parâmetros conferidos no regulamento oficial em <strong>${NATAL_PREMIADO_2026.lastReviewedAt}</strong>:
          </p>

          <p class="table-scroll-hint"><span>← Deslize horizontalmente para comparar os parâmetros da campanha →</span></p>
          <div class="table-wrapper" style="margin: 1.5rem 0;">
            <table class="comparison-table">
              <thead>
                <tr>
                  <th scope="col">Item da Campanha</th>
                  <th scope="col">Informação Oficial Confirmada</th>
                  <th scope="col">Referência</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Autorização SPA/MF</strong></td>
                  <td>${NATAL_PREMIADO_2026.certificateFull} (${NATAL_PREMIADO_2026.modality}, ${NATAL_PREMIADO_2026.territory})</td>
                  <td>Cláusula 17.8 / Portal Oficial</td>
                </tr>
                <tr>
                  <td><strong>Promotora e Aderentes</strong></td>
                  <td>${NATAL_PREMIADO_2026.promoterLegalName} (CNPJ ${NATAL_PREMIADO_2026.promoterCnpj}) + ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas aderentes (adesão B2B encerrada)</td>
                  <td>Cláusulas 1.1 e 1.2</td>
                </tr>
                <tr>
                  <td><strong>Vigência da Promoção</strong></td>
                  <td>${NATAL_PREMIADO_2026.dates.validityLabel}</td>
                  <td>Cláusula 4.1</td>
                </tr>
                <tr>
                  <td><strong>Compras Elegíveis e Cadastro</strong></td>
                  <td>${NATAL_PREMIADO_2026.dates.purchaseAndRegistrationLabel}</td>
                  <td>Cláusulas 4.2, 8.2.5.2 e 10.1</td>
                </tr>
                <tr>
                  <td><strong>Valor Mínimo e Números da Sorte</strong></td>
                  <td>${NATAL_PREMIADO_2026.rules.luckyNumberRule}. ${NATAL_PREMIADO_2026.rules.cpfLimitsNote}</td>
                  <td>Cláusulas 8.2 e 8.2.1.1</td>
                </tr>
                <tr>
                  <td><strong>Documentos Aceitos</strong></td>
                  <td>${NATAL_PREMIADO_2026.rules.acceptedDocuments}</td>
                  <td>Cláusula 8.2.5.1</td>
                </tr>
                <tr>
                  <td><strong>Premiação Oficial</strong></td>
                  <td>${NATAL_PREMIADO_2026.prizes.mainPrizeDescription}. ${NATAL_PREMIADO_2026.rules.extraPrizeNote} Total distribuído: ${NATAL_PREMIADO_2026.prizes.totalValue}.</td>
                  <td>Cláusula 5.1</td>
                </tr>
                <tr>
                  <td><strong>Extração da Loteria Federal e Apuração</strong></td>
                  <td>Extração prevista em <strong>30/12/2026</strong>; apuração em <strong>04/01/2027 às 18h00</strong>; ${NATAL_PREMIADO_2026.dates.resultDisclosureLabel}</td>
                  <td>Cláusulas 10.1, 10.2 e 11.2</td>
                </tr>
                <tr>
                  <td><strong>Suporte ao Participante</strong></td>
                  <td><a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="text-decoration: underline;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a> · <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Fale Conosco no portal</a></td>
                  <td>Cláusula 11.4</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="cta-group" style="margin-top: 2rem;">
            <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Ler Regulamento Completo no Portal <span aria-hidden="true">↗</span></a>
            <a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">Ir para Cadastro de Comprovantes <span aria-hidden="true">↗</span></a>
            <a href="/natal-premiado/" class="btn btn--outline">Voltar para Natal Premiado 2026</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function get404Content() {
  const h1 = SITE_CONFIG.routes['/404.html'].h1;
  return `
    <section class="page-hero">
      <div class="container">
        <h1>${h1}</h1>
        <p class="lead">
          O link que você acessou pode ter sido movido ou digitado incorretamente. Utilize os atalhos abaixo para continuar navegando pelas páginas oficiais da PromoClicks.
        </p>
        <div class="cta-group">
          <a href="/" class="btn btn--primary">Voltar para a Página Inicial <span aria-hidden="true">→</span></a>
          <a href="/natal-premiado/" class="btn btn--secondary">Ver Natal Premiado 2026</a>
          <a href="/contato/" class="btn btn--outline" style="color: #fff; border-color: rgba(255,255,255,0.3);">Falar com a PromoClicks</a>
        </div>
      </div>
    </section>
  `;
}

export function getBlogHubContent() {
  const h1 = (SITE_CONFIG.routes['/blog/'] || SITE_CONFIG.inactiveRoutes['/blog/']).h1;

  const cardsHtml = BLOG_POSTS.map((post, idx) => {
    const isFeatured = idx === 0;
    const cardClass = isFeatured ? 'blog-card blog-card--featured' : 'blog-card';
    return `
      <article class="${cardClass}" data-blog-category="${post.categorySlug}">
        <a href="${post.path}" class="blog-card__thumb-link" tabindex="-1" aria-hidden="true">
          <div class="blog-card__thumb">
            <picture>
              <source type="image/webp" srcset="/assets/images/editorial/${post.coverImage.slug}-480w.webp 480w, /assets/images/editorial/${post.coverImage.slug}-800w.webp 800w, /assets/images/editorial/${post.coverImage.slug}-1200w.webp 1200w" sizes="${isFeatured ? '(max-width: 880px) 100vw, 560px' : '(max-width: 820px) 100vw, 560px'}">
              <img src="/assets/images/editorial/${post.coverImage.slug}.jpg" alt="${post.coverImage.alt}" width="1376" height="768" loading="${idx === 0 ? 'eager' : 'lazy'}" ${idx === 0 ? 'fetchpriority="high"' : 'decoding="async"'} class="blog-card__thumb-img">
            </picture>
          </div>
        </a>
        <div class="blog-card__content">
          <div class="blog-card__header">
            <span class="blog-card__category">${post.category}</span>
            <span class="blog-card__meta">${post.readingTime} · Atualizado em ${post.updatedAt.split('-').reverse().join('/')}</span>
          </div>
          <h2 class="blog-card__title">
            <a href="${post.path}">${post.h1}</a>
          </h2>
          <p class="blog-card__excerpt">${post.excerpt}</p>
        </div>
        <div class="blog-card__footer">
          <a href="${post.author.url || SITE_CONFIG.ceo.authorPath}" class="blog-card__author">Por ${post.author.name}</a>
          <a href="${post.path}" class="blog-card__readmore" aria-label="Ler artigo: ${post.title}">
            Ler artigo completo <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    `;
  }).join('');

  return `
    <!-- Hero do Blog -->
    <section class="blog-hero">
      <div class="container">
        <h1>${h1}</h1>
        <p class="lead" style="max-width: 840px;">
          Artigos técnicos e análises aprofundadas sobre o mercado de promoções comerciais no Brasil: regulamentação SPA/MF, campanhas comunitárias e coletivas, psicologia dos jogos no varejo, adimplência premiada e aplicação por segmento.
        </p>

        <div class="blog-filter-bar" role="group" aria-label="Filtrar artigos do blog por categoria">
          <button type="button" class="blog-filter-pill is-active" data-blog-filter="todos" aria-pressed="true">Todos (${BLOG_POSTS.length})</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="segmentos" aria-pressed="false">Por Segmento (${BLOG_POSTS.filter((p) => p.categorySlug === 'segmentos').length})</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="compliance" aria-pressed="false">Legislação &amp; SPA/MF</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="estrategia" aria-pressed="false">Coletivas &amp; Comunitárias</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="gamificacao" aria-pressed="false">Gamificação &amp; Psicologia</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="varejo" aria-pressed="false">Adimplência &amp; Varejo</button>
        </div>
      </div>
    </section>

    <!-- Grid de Artigos -->
    <section class="section surface-light">
      <div class="container">
        <div class="blog-hub-tools">
          <p class="blog-hub-count" data-blog-count>Exibindo ${BLOG_POSTS.length} guias editoriais completos</p>
          <a href="/glossario/" class="btn btn--outline btn--sm">Abrir Glossário SPA/MF (${GLOSSARY_TERMS.length} termos) <span aria-hidden="true">→</span></a>
        </div>

        <aside class="blog-glossary-banner" aria-label="Glossário de termos promocionais">
          <div class="blog-glossary-banner__content">
            <h2>Precisa consultar definições rápidas da SPA/MF, Lei nº 5.768/71, SCPC ou GRU?</h2>
            <p>Acesse nosso glossário com ${GLOSSARY_TERMS.length} entidades estruturadas para esclarecer dúvidas frequentes sobre legislação, bets vs. promoções e operação no PDV.</p>
          </div>
          <a href="/glossario/" class="btn btn--primary btn--sm">Explorar Glossário <span aria-hidden="true">→</span></a>
        </aside>

        <div class="blog-grid" role="feed" aria-label="Lista de artigos de inteligência promocional">
          ${cardsHtml}
        </div>

        <div class="article-cta-box" style="margin: 0 auto;">
          <h2>Deseja desenhar uma campanha sob medida para sua marca?</h2>
          <p>
            Nossa equipe analisa a viabilidade técnica, o volume de compras e o enquadramento regulatório perante a SPA/MF.
          </p>
          <a href="/contato/?assunto=Quero+planejar+uma+campanha+promocional" class="btn btn--primary">Conversar com Especialistas da PromoClicks <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <!-- Faixa de Marcas (Prévia de Rascunho) -->
    ${renderClientLogosTrustStrip({
      title: 'Marcas e Redes com Operações Realizadas',
      subtitle: 'Operações conduzidas com rigor regulatório em promoções comerciais no Brasil.',
      light: true
    })}
  `;
}

function renderArticleEntitiesStrip(post) {
  const entities = post.definedEntities || [];
  if (!entities.length) return '';

  return `
    <div class="article-entities" role="region" aria-label="Entidades e conceitos-chave deste guia">
      <p class="article-entities__title">Conceitos-chave abordados neste guia</p>
      <div class="article-entities__list">
        ${entities.map((e) => `<a href="/glossario/#${e.id}" class="article-entity-chip">${e.label}</a>`).join('')}
      </div>
      <p class="article-glossary-cta">Quer ver a definição rápida de cada conceito? Confira o <a href="/glossario/">Glossário Técnico PromoClicks</a>.</p>
    </div>
  `;
}

function renderAiSummaryBar(post) {
  const canonicalUrl = `${SITE_CONFIG.baseUrl}${post.path}`;
  const promptText = `Resuma em tópicos objetivos este artigo da PromoClicks e destaque as recomendações práticas para gestores de varejo: "${post.h1}" (${canonicalUrl})`;
  const encodedPrompt = encodeURIComponent(promptText);
  const escapedAttrPrompt = promptText.replace(/"/g, '&quot;');

  return `
    <div class="article-ai-summary" role="region" aria-label="Resumir este artigo com Inteligência Artificial">
      <div class="article-ai-summary__head">
        <p class="article-ai-summary__title">Resumir este artigo com IA</p>
        <p class="article-ai-summary__desc">Escolha sua IA preferida para gerar um resumo executivo ou tirar dúvidas sobre o conteúdo.</p>
      </div>
      <div class="article-ai-buttons">
        <a href="https://chatgpt.com/?q=${encodedPrompt}" target="_blank" rel="noopener noreferrer" class="ai-summary-btn" aria-label="Resumir artigo no ChatGPT" data-track="blog_ai_summary" data-track-label="ChatGPT">
          <svg class="ai-summary-btn__icon" viewBox="0 0 24 24" fill="none" stroke="#10A37F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3a4.5 4.5 0 0 1 4.1 2.64A4.5 4.5 0 0 1 19.5 13a4.5 4.5 0 0 1-3.4 6.36A4.5 4.5 0 0 1 7.9 20a4.5 4.5 0 0 1-3.4-7.36A4.5 4.5 0 0 1 7.9 5.64 4.5 4.5 0 0 1 12 3z"/>
            <circle cx="12" cy="12" r="2.2" fill="#10A37F" stroke="none"/>
          </svg>
          <span>ChatGPT</span>
        </a>
        <a href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer" class="ai-summary-btn" aria-label="Resumir artigo no Google Gemini" data-ai-copy-prompt="${escapedAttrPrompt}" data-track="blog_ai_summary" data-track-label="Gemini">
          <svg class="ai-summary-btn__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2.5C12.7 7.6 16.4 11.3 21.5 12C16.4 12.7 12.7 16.4 12 21.5C11.3 16.4 7.6 12.7 2.5 12C7.6 11.3 11.3 7.6 12 2.5Z" fill="#1A73E8"/>
          </svg>
          <span>Gemini</span>
        </a>
        <a href="https://claude.ai/new?q=${encodedPrompt}" target="_blank" rel="noopener noreferrer" class="ai-summary-btn" aria-label="Resumir artigo no Claude" data-track="blog_ai_summary" data-track-label="Claude">
          <svg class="ai-summary-btn__icon" viewBox="0 0 24 24" fill="none" stroke="#C96442" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <line x1="12" y1="3" x2="12" y2="21"/>
            <line x1="4.2" y1="7.5" x2="19.8" y2="16.5"/>
            <line x1="19.8" y1="7.5" x2="4.2" y2="16.5"/>
          </svg>
          <span>Claude</span>
        </a>
        <a href="https://www.perplexity.ai/search/new?q=${encodedPrompt}" target="_blank" rel="noopener noreferrer" class="ai-summary-btn" aria-label="Resumir artigo no Perplexity" data-track="blog_ai_summary" data-track-label="Perplexity">
          <svg class="ai-summary-btn__icon" viewBox="0 0 24 24" fill="none" stroke="#1F8A9C" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3v18"/>
            <path d="M5 7l7 5 7-5"/>
            <path d="M5 17l7-5 7 5"/>
            <rect x="6" y="4" width="12" height="16" rx="2"/>
          </svg>
          <span>Perplexity</span>
        </a>
        <a href="https://grok.com/?q=${encodedPrompt}" target="_blank" rel="noopener noreferrer" class="ai-summary-btn" aria-label="Resumir artigo no Grok" data-track="blog_ai_summary" data-track-label="Grok">
          <svg class="ai-summary-btn__icon" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5"/>
            <path d="M8.5 15.5L17.5 6.5"/>
          </svg>
          <span>Grok</span>
        </a>
      </div>
      <p class="article-ai-status" role="status" aria-live="polite" hidden></p>
    </div>
  `;
}

function renderArticleExternalReferences(post) {
  const refs = post.externalReferences || [];
  if (!refs.length) return '';

  const itemsHtml = refs
    .map(
      (ref) => `
      <li>
        <a href="${ref.url}" target="_blank" rel="noopener noreferrer" class="article-references__link">${ref.label} ↗</a>
        <span class="article-references__source">— ${ref.source}</span>
      </li>`
    )
    .join('');

  return `
    <aside class="article-references" aria-labelledby="referencias-oficiais">
      <h2 id="referencias-oficiais" class="article-references__title">Fontes oficiais e referências externas</h2>
      <ul class="article-references__list">${itemsHtml}</ul>
    </aside>
  `;
}

function renderArticleShareBox(post) {
  const canonicalUrl = `${SITE_CONFIG.baseUrl}${post.path}`;
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(post.h1);
  const whatsappText = encodeURIComponent(`${post.h1} — Leia o guia da PromoClicks: ${canonicalUrl}`);
  const mailBody = encodeURIComponent(`Recomendo a leitura deste guia da PromoClicks:\n\n${post.h1}\n${canonicalUrl}`);

  return `
    <section class="article-share-box" aria-labelledby="compartilhar-artigo">
      <div class="article-share-box__head">
        <h2 id="compartilhar-artigo" class="article-share-box__title">Compartilhe este guia</h2>
        <p class="article-share-box__desc">Envie para sua equipe de marketing, trade, jurídico ou lojistas parceiros.</p>
      </div>
      <div class="article-share-buttons">
        <a href="https://api.whatsapp.com/send?text=${whatsappText}" target="_blank" rel="noopener noreferrer" class="share-btn share-btn--whatsapp" aria-label="Compartilhar no WhatsApp" data-track="blog_share" data-track-label="WhatsApp">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
          <span>WhatsApp</span>
        </a>
        <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}" target="_blank" rel="noopener noreferrer" class="share-btn share-btn--linkedin" aria-label="Compartilhar no LinkedIn" data-track="blog_share" data-track-label="LinkedIn">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
          </svg>
          <span>LinkedIn</span>
        </a>
        <a href="https://twitter.com/intent/tweet?text=${encodedTitle}&amp;url=${encodedUrl}" target="_blank" rel="noopener noreferrer" class="share-btn share-btn--x" aria-label="Compartilhar no X" data-track="blog_share" data-track-label="X">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
          <span>X (Twitter)</span>
        </a>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}" target="_blank" rel="noopener noreferrer" class="share-btn share-btn--facebook" aria-label="Compartilhar no Facebook" data-track="blog_share" data-track-label="Facebook">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z"/>
          </svg>
          <span>Facebook</span>
        </a>
        <a href="mailto:?subject=${encodedTitle}&amp;body=${mailBody}" class="share-btn share-btn--email" aria-label="Compartilhar por E-mail" data-track="blog_share" data-track-label="Email">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          <span>E-mail</span>
        </a>
        <button type="button" class="share-btn share-btn--copy" data-share-copy="${canonicalUrl}" aria-label="Copiar link do artigo">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
          <span>Copiar link</span>
        </button>
      </div>
      <p class="article-share-status" role="status" aria-live="polite" hidden></p>
    </section>
  `;
}

function renderArticlePagination(slug) {
  const index = BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (index === -1 || BLOG_POSTS.length < 2) return '';
  const prevPost = BLOG_POSTS[(index - 1 + BLOG_POSTS.length) % BLOG_POSTS.length];
  const nextPost = BLOG_POSTS[(index + 1) % BLOG_POSTS.length];

  return `
    <nav class="article-pagination" aria-label="Navegação entre artigos do blog">
      <a href="${prevPost.path}" class="article-pagination__link">
        <span class="article-pagination__label">← Artigo anterior</span>
        <span class="article-pagination__title">${prevPost.h1}</span>
      </a>
      <a href="${nextPost.path}" class="article-pagination__link">
        <span class="article-pagination__label">Próximo artigo →</span>
        <span class="article-pagination__title">${nextPost.h1}</span>
      </a>
    </nav>
  `;
}

function renderArticleComments(post) {
  const canonicalUrl = `${SITE_CONFIG.baseUrl}${post.path}`;
  return `
    <section class="article-comments" id="comentarios" aria-labelledby="comentarios-titulo" data-comments-slug="${post.slug}" data-comments-title="${post.h1.replace(/"/g, '&quot;')}" data-comments-url="${canonicalUrl}">
      <div class="article-comments__header">
        <h2 id="comentarios-titulo" class="article-comments__title">Comentários e dúvidas sobre este artigo</h2>
        <span class="article-comments__count" data-comments-count>0 comentários</span>
      </div>
      <p class="article-comments__note">
        Deixe sua dúvida técnica ou comentário sobre o tema. O registro fica salvo imediatamente nesta sessão do seu navegador e você pode encaminhá-lo à nossa equipe editorial para resposta e moderação.
      </p>
      <form class="article-comment-form" data-comment-form novalidate>
        <div class="article-comment-form__row">
          <div class="article-comment-field">
            <label for="comment-name">Nome completo *</label>
            <input type="text" id="comment-name" name="nome" required minlength="2" maxlength="80" autocomplete="name" placeholder="Seu nome">
          </div>
          <div class="article-comment-field">
            <label for="comment-role">Empresa ou cargo (opcional)</label>
            <input type="text" id="comment-role" name="empresa" maxlength="80" autocomplete="organization" placeholder="Ex.: Gerente de Marketing · Rede Varejo">
          </div>
        </div>
        <div class="article-comment-field">
          <label for="comment-email">E-mail para resposta * (não exibido publicamente — LGPD)</label>
          <input type="email" id="comment-email" name="email" required maxlength="120" autocomplete="email" placeholder="voce@suaempresa.com.br">
        </div>
        <div class="article-comment-field">
          <label for="comment-message">Seu comentário ou pergunta *</label>
          <textarea id="comment-message" name="mensagem" rows="4" required minlength="10" maxlength="1000" placeholder="Escreva sua dúvida sobre regulamentação SPA/MF, campanha coletiva, PDV ou ROI..."></textarea>
          <span class="article-comment-field__hint">Mínimo de 10 caracteres. Ao enviar, você concorda com nossa <a href="/politica-de-privacidade/">Política de Privacidade</a>.</span>
        </div>
        <div class="article-comment-actions">
          <button type="submit" class="btn btn--primary btn--sm">Publicar comentário</button>
        </div>
      </form>
      <div class="article-comment-feedback" data-comments-feedback role="status" aria-live="polite" hidden></div>
      <div class="article-comment-list" data-comments-list>
        <p class="article-comment-empty">Nenhum comentário registrado nesta sessão ainda. Seja o primeiro a iniciar a conversa acima.</p>
      </div>
    </section>
  `;
}

function extractArticleSections(contentHtml) {
  const sections = [];
  const matches = contentHtml.matchAll(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi);
  for (const m of matches) {
    const attrs = m[1] || '';
    const idMatch = attrs.match(/\bid="([^"]+)"/i);
    if (!idMatch) continue;
    const rawLabel = (m[2] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (rawLabel) {
      sections.push({ id: idMatch[1], label: rawLabel });
    }
  }
  return sections;
}

function renderArticleStickySidebar(post, sections) {
  const hasRefs = Array.isArray(post.externalReferences) && post.externalReferences.length > 0;
  const navItems = [
    ...sections,
    ...(hasRefs ? [{ id: 'referencias-oficiais', label: 'Fontes oficiais e referências' }] : []),
    { id: 'comentarios', label: 'Comentários e dúvidas' }
  ];

  const listHtml = navItems
    .map(
      (item, idx) => `
      <li>
        <a href="#${item.id}" class="article-sticky-toc__link${idx === 0 ? ' is-active' : ''}" data-sticky-toc-link="${item.id}">
          ${item.label}
        </a>
      </li>`
    )
    .join('');

  const waUrl = getCommercialWhatsappUrl(
    `Olá! Estava lendo o artigo "${post.h1}" no blog e quero experimentar a PromoClicks de graça em Janeiro.`
  );

  return `
    <aside class="blog-article-sidebar" aria-label="Navegação do artigo e oferta especial">
      <div class="blog-article-sidebar__sticky">
        <nav class="article-sticky-toc" aria-label="Sumário rápido do artigo">
          <p class="article-sticky-toc__title">Neste artigo</p>
          <ol class="article-sticky-toc__list">
            ${listHtml}
          </ol>
          <div class="article-sticky-toc__footer">
            <a href="/blog/" class="article-sticky-toc__back">← Todos os artigos</a>
            <a href="/glossario/" class="article-sticky-toc__back">Glossário SPA/MF</a>
          </div>
        </nav>

        <div class="article-sticky-promo">
          <span class="article-sticky-promo__badge">Oferta de Janeiro · Grátis</span>
          <p class="article-sticky-promo__title">Experimente a PromoClicks de graça em Janeiro!</p>
          <p class="article-sticky-promo__desc">
            Valide 1 mês grátis em campanha regulamentada pela SPA/MF, com página /SUALOJA e QR Code pronto. Expira em Fevereiro de 2027.
          </p>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="article-sticky-promo__cta" data-track="blog_sidebar_whatsapp_cta" data-track-label="${post.slug}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.07c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.69-.17 1.37z"/>
            </svg>
            <span>Garantir grátis no WhatsApp</span>
          </a>
          <span class="article-sticky-promo__meta">WhatsApp comercial · ${SITE_CONFIG.channels.whatsappCommercialDisplay}</span>
        </div>
      </div>
    </aside>
  `;
}

export function getBlogPostContent(slug) {
  const post = getBlogPostBySlug(slug);
  if (!post) throw new Error(`Artigo de blog não encontrado para o slug: ${slug}`);

  const sections = extractArticleSections(post.contentHtml || '');
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);
  const relatedCardsHtml = relatedPosts.map((rel) => `
    <article class="blog-card blog-card--compact">
      <a href="${rel.path}" class="blog-card__thumb-link" tabindex="-1" aria-hidden="true">
        <div class="blog-card__thumb">
          <picture>
            <source type="image/webp" srcset="/assets/images/editorial/${rel.coverImage.slug}-480w.webp 480w, /assets/images/editorial/${rel.coverImage.slug}-800w.webp 800w" sizes="(max-width: 768px) 100vw, 420px">
            <img src="/assets/images/editorial/${rel.coverImage.slug}.jpg" alt="${rel.coverImage.alt}" width="1376" height="768" loading="lazy" decoding="async" class="blog-card__thumb-img">
          </picture>
        </div>
      </a>
      <div>
        <div class="blog-card__header">
          <span class="blog-card__category">${rel.category}</span>
          <span class="blog-card__meta">${rel.readingTime}</span>
        </div>
        <h3 class="blog-card__title">
          <a href="${rel.path}">${rel.h1}</a>
        </h3>
        <p class="blog-card__excerpt">${rel.excerpt}</p>
      </div>
      <div class="blog-card__footer">
        <a href="${rel.path}" class="blog-card__readmore">Ler artigo <span aria-hidden="true">→</span></a>
      </div>
    </article>
  `).join('');

  return `
    <!-- Hero do Artigo -->
    <article class="blog-article">
      <header class="blog-article-hero">
        <div class="container blog-article-hero__header">
          <h1>${post.h1}</h1>
          <p class="lead">${post.lead}</p>

          <div class="blog-article-meta">
            <div>
              <span>Publicado por: </span>
              <strong><a href="${post.author.url || SITE_CONFIG.ceo.authorPath}">${post.author.name}</a></strong>
            </div>
            <div>
              <span>Tema: </span>
              <span>${post.category}</span>
            </div>
            <div>
              <span>Leitura e atualização: </span>
              <strong>${post.readingTime} · ${post.updatedAt.split('-').reverse().join('/')}</strong>
            </div>
          </div>

          <!-- Capa Editorial de Alta Resolução -->
          <div class="blog-article__cover">
            <picture>
              <source type="image/webp" srcset="/assets/images/editorial/${post.coverImage.slug}-480w.webp 480w, /assets/images/editorial/${post.coverImage.slug}-800w.webp 800w, /assets/images/editorial/${post.coverImage.slug}-1200w.webp 1200w" sizes="(max-width: 920px) 100vw, 920px">
              <img src="/assets/images/editorial/${post.coverImage.slug}.jpg" alt="${post.coverImage.alt}" width="1376" height="768" loading="eager" fetchpriority="high" class="blog-article__cover-img">
            </picture>
          </div>
        </div>
      </header>

      <!-- Conteúdo do Artigo com Menu Sticky e Banner Lateral -->
      <section class="section surface-light">
        <div class="container blog-article-layout">
          <div class="blog-article-main">
            ${renderAiSummaryBar(post)}
            ${renderArticleEntitiesStrip(post)}
            ${post.contentHtml}
            ${renderArticleExternalReferences(post)}
            ${renderArticleShareBox(post)}

            <aside class="article-author-box" aria-label="Sobre o autor do artigo">
              <picture>
                <source srcset="${SITE_CONFIG.ceo.photoWebp}" type="image/webp">
                <img src="${SITE_CONFIG.ceo.photoJpg}" alt="${SITE_CONFIG.ceo.name} — ${SITE_CONFIG.ceo.jobTitle}" width="${SITE_CONFIG.ceo.photoWidth}" height="${SITE_CONFIG.ceo.photoHeight}" loading="lazy" decoding="async" class="article-author-avatar">
              </picture>
              <div class="article-author-body">
                <strong>Escrito por ${SITE_CONFIG.ceo.name} · ${SITE_CONFIG.ceo.jobTitle} da PromoClicks</strong>
                <p>${SITE_CONFIG.ceo.shortBio}</p>
                <div class="cta-group" style="margin-top: 0.75rem;">
                  <a href="${SITE_CONFIG.ceo.authorPath}" class="btn btn--outline btn--sm">Ver perfil e artigos do autor</a>
                  <a href="${SITE_CONFIG.ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">LinkedIn ↗</a>
                </div>
              </div>
            </aside>

            ${renderArticlePagination(slug)}
            ${renderArticleComments(post)}
          </div>

          ${renderArticleStickySidebar(post, sections)}
        </div>
      </section>

      <!-- Artigos Relacionados -->
      <section class="section surface-warm" style="border-top: 1px solid var(--pc-border-light);">
        <div class="container">
          <div class="section-header" style="margin-bottom: 2rem;">
            <div>
              <h2>Artigos recomendados sobre estratégia promocional</h2>
            </div>
            <a href="/blog/" class="btn btn--secondary btn--sm">Ver todos os artigos <span aria-hidden="true">→</span></a>
          </div>

          <div class="cards-grid cards-grid--3">
            ${relatedCardsHtml}
          </div>
        </div>
      </section>
    </article>

    <!-- Faixa de Clientes Recomendados -->
    ${renderClientLogosTrustStrip({
      title: 'Empresas que Recomendam a PromoClicks',
      subtitle: 'A mesma tecnologia e conformidade jurídica utilizada por grandes referências industriais e do varejo brasileiro.',
      light: true
    })}
  `;
}

export function getGlossarioContent() {
  const h1 = SITE_CONFIG.routes['/glossario/'].h1;
  const letters = [...new Set(GLOSSARY_TERMS.map((t) => t.letter))];

  const cardsHtml = GLOSSARY_TERMS.map((item) => `
    <article id="${item.id}" class="glossary-card" data-glossary-letter="${item.letter}" data-glossary-term="${item.term} ${item.category} ${item.shortDefinition} ${item.detailedDefinition}">
      <div class="glossary-card__head">
        <span class="glossary-card__cat">${item.category}</span>
      </div>
      <h2 class="glossary-card__term">${item.term}</h2>
      <p class="glossary-card__short">${item.shortDefinition}</p>
      <p class="glossary-card__detail">${item.detailedDefinition}</p>
      <div class="glossary-card__links">
        <a href="${item.relatedArticlePath}">${item.relatedArticleLabel} →</a>
        <a href="${item.relatedServicePath}">${item.relatedServiceLabel} →</a>
        ${item.externalUrl ? `<a href="${item.externalUrl}" target="_blank" rel="noopener noreferrer">Fonte oficial ↗</a>` : ''}
      </div>
    </article>
  `).join('');

  return `
    <section class="glossary-hero">
      <div class="container">
        <h1>${h1}</h1>
        <p class="lead">
          Definições diretas e fundamentadas para as dúvidas mais pesquisadas sobre Secretaria de Prêmios e Apostas (SPA/MF), Lei nº 5.768/71, SCPC, campanhas coletivas, comunitárias, gamificação ética no PDV e adimplência premiada.
        </p>
        <div class="glossary-search-bar">
          <label for="glossary-search" class="sr-only">Buscar conceito no glossário</label>
          <input type="search" id="glossary-search" class="glossary-search-input" data-glossary-search placeholder="Buscar termo (ex.: SPA/MF, GRU, Comunitária, Adimplência, LGPD)...">
        </div>
        <div class="glossary-alpha-nav" role="group" aria-label="Filtrar termos por letra inicial">
          <button type="button" class="glossary-alpha-link is-active" data-glossary-alpha="ALL" aria-pressed="true">Todos (${GLOSSARY_TERMS.length})</button>
          ${letters.map((l) => `<button type="button" class="glossary-alpha-link" data-glossary-alpha="${l}" aria-pressed="false">${l}</button>`).join('')}
        </div>
      </div>
    </section>

    <section class="section surface-light">
      <div class="container">
        <div class="blog-hub-tools">
          <p class="blog-hub-count" data-glossary-count>${GLOSSARY_TERMS.length} entidades exibidas</p>
          <a href="/blog/" class="btn btn--outline btn--sm">Explorar os ${BLOG_POSTS.length} artigos do Blog <span aria-hidden="true">→</span></a>
        </div>

        <p class="glossary-empty" data-glossary-empty hidden>Nenhum termo corresponde ao filtro digitado. Limpe a busca ou selecione "Todos" acima.</p>

        <div class="glossary-grid">
          ${cardsHtml}
        </div>

        <div class="glossary-faq-wrap">
          <h2>Dúvidas frequentes sobre definições da SPA/MF e promoções comerciais</h2>
          <div class="article-faq">
            ${GLOSSARY_FAQS.map((faq) => `
              <div class="article-faq-item">
                <h3>${faq.question}</h3>
                <p>${faq.answer}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="article-cta-box" style="margin: 0 auto;">
          <h2>Quer aplicar esses mecanismos na prática com segurança jurídica?</h2>
          <p>Simule o retorno do seu segmento na Calculadora de ROI ou converse com os especialistas da PromoClicks.</p>
          <div class="cta-group">
            <a href="/calculadora-roi/" class="btn btn--primary">Simular ROI do meu segmento <span aria-hidden="true">→</span></a>
            <a href="/contato/?assunto=Planejar+Campanha" class="btn btn--outline">Falar com Especialista</a>
          </div>
        </div>
      </div>
    </section>

    ${renderClientLogosTrustStrip({
      title: 'Empresas Atendidas com Conformidade SPA/MF',
      subtitle: 'Operações conduzidas com rigor documental e validação antifraude.',
      light: true
    })}
  `;
}

export function getAuthorRobertoOkadaContent() {
  const ceo = SITE_CONFIG.ceo;
  const h1 = SITE_CONFIG.routes['/blog/autor/roberto-okada/'].h1;
  const editorialGuides = BLOG_POSTS.map((post) => ({
    title: post.title.replace(' | PromoClicks', ''),
    excerpt: post.excerpt,
    href: post.path,
    ctaLabel: 'Ler artigo completo'
  }));

  return `
    <!-- Hero do Autor / Perfil Executivo -->
    <section class="page-hero">
      <div class="container author-hero-grid">
        <div class="author-avatar-wrap">
          <picture>
            <source srcset="${ceo.photoWebp}" type="image/webp">
            <img
              src="${ceo.photoJpg}"
              alt="${ceo.name} — ${ceo.jobTitle} da PromoClicks"
              width="${ceo.photoWidth}"
              height="${ceo.photoHeight}"
              loading="eager"
              fetchpriority="high"
              class="author-avatar-img">
          </picture>
        </div>

        <div>
          <h1>${h1}</h1>
          <p class="author-hero-role">${ceo.jobTitle} da ${BRAND_HTML} · BIG DATA HELIX TECNOLOGIA LTDA</p>
          <p class="lead">
            ${ceo.shortBio}
          </p>
          <div class="author-meta-pills" role="list" aria-label="Credenciais corporativas de ${ceo.name}">
            <span class="author-meta-pill" role="listitem">${ceo.location}</span>
            <span class="author-meta-pill" role="listitem">Fundador desde ${ceo.foundedYear}</span>
            <span class="author-meta-pill" role="listitem">CNPJ 26.702.873/0001-30</span>
          </div>
          <div class="cta-group">
            <a href="${ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="author_linkedin_click">
              Conectar no LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href="/quem-somos/" class="btn btn--secondary">Sobre a PromoClicks</a>
            <a href="/contato/?assunto=Quero+falar+com+a+diretoria+PromoClicks" class="btn btn--secondary">Contato comercial</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Áreas de Especialidade e Atuação Executiva -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Áreas de atuação em promoções regulamentadas, Big Data e varejo.</h2>
          </div>
          <p class="section-lede">
            A condução técnica e estratégica de ${ceo.name} integra infraestrutura de software, conformidade regulatória e inteligência de consumo.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card card--featured">
            <h3>Promoções Comerciais Legalizadas</h3>
            <p>
              Estruturação operacional e documental em conformidade com a Lei nº 5.768/71 e as diretrizes da Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF), com apurações vinculadas à Loteria Federal.
            </p>
          </article>
          <article class="card">
            <h3>Plataforma Web Mobile e Dados</h3>
            <p>
              Arquitetura pela Big Data Helix Tecnologia Ltda. (fundada em 2016) para captura ágil de cupons fiscais via QR Code, validação antifraude e geração de indicadores de conversão em conformidade com a LGPD.
            </p>
          </article>
          <article class="card">
            <h3>Aceleração de Vendas e Ticket Médio</h3>
            <p>
              Desenho de mecânicas coletivas com custos rateados para lojistas e projetos exclusivos sob medida para indústrias, redes de varejo e grandes marcas nacionais.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Pautas e Guias Editoriais Assinados -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Conteúdos estratégicos e frentes editoriais de ${ceo.name}.</h2>
          </div>
          <p class="section-lede">
            Temas técnicos conduzidos pela liderança da ${BRAND_HTML} para apoiar lojistas, gestores comerciais e departamentos de marketing em todo o Brasil.
          </p>
        </div>

        <div class="cards-grid cards-grid--2">
          ${editorialGuides
            .map(
              (guide) => `
          <article class="card">
            <h3>${guide.title}</h3>
            <p>${guide.excerpt}</p>
            <a href="${guide.href}" class="card-link">
              ${guide.ctaLabel} <span aria-hidden="true">→</span>
            </a>
          </article>`
            )
            .join('')}
        </div>

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/cases/" class="btn btn--primary">Ver cases e big numbers da PromoClicks <span aria-hidden="true">→</span></a>
          <a href="/contato/" class="btn btn--outline">Falar com nossa equipe</a>
        </div>
      </div>
    </section>

    <!-- Marcas Atendidas -->
    ${renderClientLogosTrustStrip({
      title: 'Marcas e Redes com Operações Realizadas',
      subtitle: 'Operações conduzidas pela Big Data Helix Tecnologia / PromoClicks em bens de consumo, varejo farmacêutico, eletroeletrônicos e cooperativas.',
      light: true
    })}
  `;
}

export function getCasePageContent(slug) {
  const item = getCaseBySlug(slug);
  if (!item) return '';
  const currentIdx = CASES_CATALOG.findIndex((c) => c.slug === slug);
  const nextCase = CASES_CATALOG[(currentIdx + 1) % CASES_CATALOG.length];
  const relatedCases = [1, 2, 3].map((offset) => CASES_CATALOG[(currentIdx + offset) % CASES_CATALOG.length]);
  const metricIcons = ['layers', 'target', 'shield'];
  const banners = Array.isArray(item.banners) ? item.banners : [];
  const hasBanners = banners.length > 0;

  return `
    <section class="page-hero">
      <div class="container hero-grid">
        <div>
          <div class="case-hero-brand-pill">
            <picture>
              <source srcset="${item.logoImage}" type="image/webp">
              <img
                src="${item.logoImage.replace('.webp', '.png')}"
                alt="Logotipo oficial ${item.brandName}"
                width="${item.logoWidth}"
                height="${item.logoHeight}"
                loading="eager"
                decoding="async"
                class="case-hero-logo">
            </picture>
          </div>
          <h1>${item.h1}</h1>
          <p class="lead">${item.lead}</p>
          <div class="cta-group">
            <a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" class="btn btn--primary">Solicitar proposta para minha marca <span aria-hidden="true">→</span></a>
            <a href="${item.servicePath}" class="btn btn--secondary">Conhecer ${item.serviceName}</a>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: item.heroImageSlug,
            alt: item.heroImageAlt,
            priority: true,
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Arquitetura promocional e pilares aplicados</h2>
          </div>
          <p class="section-lede">
            Operação estruturada na solução <strong>${item.serviceName}</strong> para o segmento de <strong>${item.segment}</strong>, com foco em aderência comercial e segurança jurídica perante a SPA/MF.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          ${item.featuredMetrics
            .map(
              (m, idx) => `
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon(metricIcons[idx % metricIcons.length])}</div>
            <h3>${m.value}</h3>
            <p>${m.note}</p>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    ${hasBanners ? `<section class="section surface-light case-banners-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Peças e Banners Promocionais da Campanha</h2>
          </div>
          <p class="section-lede">
            Material promocional aplicado na divulgação da campanha da <strong>${item.brandName}</strong>, acompanhado do desafio comercial e dos resultados alcançados em operação.
          </p>
        </div>

        <div class="case-banners-grid${banners.length === 1 ? ' case-banners-grid--single' : ''}">
          ${banners
            .map(
              (banner) => `
          <article class="case-banner-card">
            <div class="case-banner-card__media">
              <picture>
                <source srcset="/assets/images/cases/${banner.slug}-480w.webp 480w, /assets/images/cases/${banner.slug}-800w.webp 800w, /assets/images/cases/${banner.slug}-1200w.webp 1200w" sizes="(max-width: 760px) 100vw, ${banners.length === 1 ? '920px' : '560px'}" type="image/webp">
                <img src="/assets/images/cases/${banner.slug}.jpg" alt="${banner.alt}" width="${banner.width}" height="${banner.height}" loading="lazy" decoding="async" class="case-banner-card__img">
              </picture>
            </div>
            <div class="case-banner-card__body">
              <h3 class="case-banner-card__title">${banner.title}</h3>
              <p class="case-banner-card__detail"><strong>Desafio:</strong> ${banner.challenge}</p>
              <p class="case-banner-card__detail"><strong>Resultados:</strong> ${banner.result}</p>
            </div>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>` : ''}

    <section class="section ${hasBanners ? 'surface-warm' : 'surface-light'}">
      <div class="container">
        <div class="cards-grid cards-grid--2">
          <article class="card card--featured">
            <h2>${item.challengeTitle}</h2>
            <ul class="check-list">
              ${item.challengeItems.map((li) => `<li>${li}</li>`).join('\n              ')}
            </ul>
          </article>

          <article class="card">
            <h2>${item.evidenceTitle}</h2>
            <ul class="check-list">
              ${item.evidenceItems.map((li) => `<li>${li}</li>`).join('\n              ')}
            </ul>
          </article>
        </div>

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/cases/" class="btn btn--outline">← Voltar para todos os cases</a>
          <a href="/cases/${nextCase.slug}/" class="btn btn--outline">Ver próximo case: ${nextCase.brandName} →</a>
          <a href="/calculadora-roi/" class="btn btn--primary">Simular ROI do meu segmento →</a>
        </div>
      </div>
    </section>

    <section class="section ${hasBanners ? 'surface-light' : 'surface-warm'}">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Conheça outros cases do portfólio por marca</h2>
          </div>
          <p class="section-lede">
            Navegue pelas operações individuais realizadas em varejo, indústria de consumo, cooperativismo e iniciativas sociais.
          </p>
        </div>

        <div class="case-portfolio-grid">
          ${relatedCases
            .map(
              (other) => `
          <article class="case-portfolio-card">
            <div class="case-portfolio-logo">
              <picture>
                <source srcset="${other.logoImage}" type="image/webp">
                <img src="${other.logoImage.replace('.webp', '.png')}" alt="Logotipo ${other.brandName}" width="${other.logoWidth}" height="${other.logoHeight}" loading="lazy" decoding="async">
              </picture>
            </div>
            <h3>${other.brandName}</h3>
            <p class="case-portfolio-segment">${other.segment}</p>
            <p>${other.markdownSummary}</p>
            <a href="/cases/${other.slug}/" class="card-link">Abrir case ${other.brandName} <span aria-hidden="true">→</span></a>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function getDraftServiceContent(routeKey) {
  const draft = SITE_CONFIG.draftRoutes?.[routeKey];
  if (!draft) return '';
  return `
    <section class="page-hero">
      <div class="container">
        <h1>${draft.h1}</h1>
        <p class="lead">${draft.description}</p>
        <div class="notice-banner notice-banner--dark" role="note" style="margin-top: 1.5rem;">
          <strong>Página em rascunho (noindex):</strong> Conteúdo reservado para revisão editorial após confirmação do escopo de contratação avulsa pelo responsável da PromoClicks.
        </div>
        <div class="cta-group" style="margin-top: 1.5rem;">
          <a href="/servicos/" class="btn btn--primary">Voltar para Visão Geral de Serviços →</a>
          <a href="/contato/" class="btn btn--secondary">Solicitar atendimento comercial</a>
        </div>
      </div>
    </section>
  `;
}

export function getCalculadoraRoiContent() {
  const h1 = SITE_CONFIG.routes['/calculadora-roi/'].h1;
  const fmtCurrency = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  });
  const fmtInt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

  const tableRows = ROI_SEGMENTS.map((seg) => {
    const r = calculateRoiScenario({
      monthlyRevenue: seg.monthlyRevenue,
      averageTicket: seg.averageTicket,
      ...ROI_DEFAULTS
    });
    return `<tr>
                  <td><strong>${seg.name}</strong></td>
                  <td>${fmtCurrency.format(r.monthlyRevenue)}</td>
                  <td>${fmtCurrency.format(r.averageTicket)}</td>
                  <td>${fmtInt.format(Math.round(r.avgTransactions))}</td>
                  <td>${fmtCurrency.format(r.revenueIncrease)}</td>
                  <td>${fmtCurrency.format(r.extraMargin)}</td>
                  <td>${fmtCurrency.format(r.planCost)}</td>
                  <td><strong>${fmtInt.format(Math.round(r.roiPct))}%</strong></td>
                  <td>${fmtInt.format(Math.round(r.ticketActivatedTransactions))}</td>
                  <td>${fmtCurrency.format(r.ticketAvgIncrement)}</td>
                  <td>${fmtCurrency.format(r.ticketExtraRevenue)}</td>
                  <td>
                    <button type="button" class="roi-load-btn" data-roi-load="${seg.id}" data-roi-scroll="true">Simular</button>
                  </td>
                </tr>`;
  }).join('\n                ');

  return `
    <!-- Hero Calculadora de ROI -->
    <section class="page-hero" style="padding-bottom: 3rem;">
      <div class="container">
        <h1>${h1}</h1>
        <p class="lead">
          Escolha o seu segmento ou informe o faturamento mensal, ticket médio e margem do seu negócio para simular o impacto estimado de vendas, margem extra, ROI e incremento de ticket médio.
        </p>
        <div class="notice-banner notice-banner--dark" role="note" style="margin-top: 1.5rem;">
          <strong>Transparência Metodológica:</strong>
          Os valores iniciais correspondem a cenários ilustrativos por segmento com premissas editáveis (aumento de vendas padrão de ${ROI_DEFAULTS.salesLiftPct}%, margem de ${ROI_DEFAULTS.contributionMarginPct}%, valor simulado de ${fmtCurrency.format(ROI_DEFAULTS.planCost)}, ativações de ${ROI_DEFAULTS.ticketActivationPct}% e incremento no ticket de ${ROI_DEFAULTS.ticketLiftPct}%). O resultado é uma estimativa matemática que não garante faturamento futuro nem substitui proposta comercial formal.
        </div>
      </div>
    </section>

    ${renderRoiSimulatorSection({ isHome: false })}

    <!-- Tabela Completa dos 24 Segmentos -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Tabela de referência por segmento comercial</h2>
          </div>
          <p>
            Valores calculados com as premissas padrão editáveis acima (${ROI_DEFAULTS.salesLiftPct}% aumento de vendas, ${ROI_DEFAULTS.contributionMarginPct}% margem, ${fmtCurrency.format(ROI_DEFAULTS.planCost)} plano simulado, ${ROI_DEFAULTS.ticketActivationPct}% ativações e ${ROI_DEFAULTS.ticketLiftPct}% incremento de ticket). Clique em <strong>Simular</strong> para carregar qualquer segmento.
          </p>
        </div>

        <p class="table-scroll-hint"><span>← Deslize horizontalmente para visualizar todas as colunas da simulação →</span></p>
        <div class="table-wrapper" role="region" aria-label="Tabela de simulação de ROI para 24 segmentos comerciais" tabindex="0">
          <table class="comparison-table roi-table">
            <thead>
              <tr>
                <th scope="col">Segmento comercial</th>
                <th scope="col">Faturamento mensal</th>
                <th scope="col">Ticket médio</th>
                <th scope="col">Qtd média transações</th>
                <th scope="col">Aumento faturamento</th>
                <th scope="col">Margem extra</th>
                <th scope="col">Valor do plano</th>
                <th scope="col">ROI</th>
                <th scope="col">Transações c/ aumento</th>
                <th scope="col">Incremento ticket</th>
                <th scope="col">Aumento extra ticket</th>
                <th scope="col">Ação</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

export function getNaMidiaContent() {
  const h1 = SITE_CONFIG.routes['/na-midia/'].h1;
  const pressWaUrl = getCommercialWhatsappUrl(
    'Olá! Vi as reportagens da PromoClicks na Mídia e gostaria de conversar com a equipe.'
  );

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
            <span class="press-card__category">${item.category}</span>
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
            Ler reportagem completa no ${item.outlet} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  `).join('');

  return `
    <!-- Hero Institucional: PromoClicks na Mídia -->
    <section class="page-hero">
      <div class="container hero-grid">
        <div>
          <h1>${h1}</h1>
          <p class="lead">
            Acompanhe matérias, entrevistas e colunas publicadas na imprensa regional e nacional sobre como a ${BRAND_HTML} democratiza campanhas promocionais regulamentadas pela SPA/MF para pequenas e médias empresas brasileiras.
          </p>
          <div class="cta-group">
            <a href="${pressWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="press_hero_whatsapp">
              Falar no WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a href="/quem-somos/" class="btn btn--secondary">Conhecer a PromoClicks</a>
          </div>
        </div>
        <div>
          ${renderResponsiveImage({
            slug: 'quem-somos-governanca-estrategia-dados',
            alt: 'Executivo e equipe da PromoClicks analisando resultados de campanhas promocionais e cobertura de imprensa',
            priority: true,
            lightCard: false
          })}
        </div>
      </div>
    </section>

    <!-- Reportagens Publicadas -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Reportagens e entrevistas publicadas</h2>
          </div>
          <p>
            Publicações independentes com citações oficiais sobre campanhas coletivas, adimplência premiada e regulamentação pela Lei nº 5.768/71.
          </p>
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
                <a href="mailto:${SITE_CONFIG.channels.commercialEmail}?subject=Imprensa%20e%20Entrevistas%20-%20PromoClicks" class="btn btn--primary">
                  Enviar e-mail para imprensa
                </a>
                <a href="${SITE_CONFIG.ceo.authorPath}" class="btn btn--outline">Biografia de ${SITE_CONFIG.ceo.name}</a>
                <a href="/cases/" class="btn btn--outline">Cases operacionais</a>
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

export function getLinksBioContent() {
  const bioWhatsappUrl = getCommercialWhatsappUrl(
    'Olá! Vim pelo Link na Bio da PromoClicks (@promoclicks.oficial) e quero ativar o mês grátis de teste em Janeiro.'
  );
  const bioWhatsappDirect = getCommercialWhatsappUrl(
    'Olá! Vim pelo Link na Bio da PromoClicks e gostaria de conversar com a equipe comercial.'
  );

  const bioIcon = (name) => {
    const map = {
      roi: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
      users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      spark: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      chart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>',
      mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
      trophy: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
      news: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',
      shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
      user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      gift: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
      receipt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>',
      book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      glossary: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
      globe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
    };
    return map[name] || map.globe;
  };

  const groups = [
    {
      title: 'Para Empresas & Lojistas',
      links: [
        {
          href: '/calculadora-roi/',
          icon: 'roi',
          title: 'Simulador / Calculadora de ROI',
          sub: 'Projete faturamento extra e margem em 24 segmentos do varejo',
          track: 'bio_roi'
        },
        {
          href: '/servicos/campanhas-coletivas/',
          icon: 'users',
          title: 'Campanhas Coletivas Regulamentadas',
          sub: 'Divida prêmios e taxas SPA/MF com QR Code e página /SUALOJA',
          track: 'bio_coletivas'
        },
        {
          href: '/servicos/campanhas-exclusivas/',
          icon: 'spark',
          title: 'Campanhas Exclusivas para Marcas & Indústrias',
          sub: 'Projetos sob medida com gamificação, embalagem e auditoria',
          track: 'bio_exclusivas'
        },
        {
          href: '/servicos/inteligencia-de-dados/',
          icon: 'chart',
          title: 'Inteligência de Dados & Mapeamento de PDV',
          sub: 'Cupons fiscais, análise de preços e rastreamento via QR Code',
          track: 'bio_dados'
        },
        {
          href: '/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva',
          icon: 'mail',
          title: 'Solicitar Proposta Comercial',
          sub: `Atendimento consultivo B2B · ${SITE_CONFIG.channels.whatsappCommercialDisplay}`,
          track: 'bio_contato'
        }
      ]
    },
    {
      title: 'Cases, Portfólio & Imprensa',
      links: [
        {
          href: '/cases/',
          icon: 'trophy',
          title: `${CASES_CATALOG.length} Cases de Sucesso por Marca`,
          sub: 'Urbano, Ultrafarma, L\'Oréal, Seara, TCL, Sicoob, Nissin e mais',
          track: 'bio_cases'
        },
        {
          href: '/na-midia/',
          icon: 'news',
          title: 'PromoClicks na Mídia',
          sub: 'Reportagens em O Vigilante Online e Araraquara News',
          track: 'bio_na_midia'
        },
        {
          href: '/quem-somos/',
          icon: 'shield',
          title: 'Quem Somos & Governança',
          sub: 'Big Data Helix Tecnologia (desde 2016) · SPA/MF e LGPD',
          track: 'bio_quem_somos'
        },
        {
          href: SITE_CONFIG.ceo.authorPath,
          icon: 'user',
          title: 'CEO Roberto Okada — Perfil & Artigos',
          sub: 'Fundador da PromoClicks e especialista em promoções legais',
          track: 'bio_ceo'
        }
      ]
    },
    {
      title: 'Natal Premiado 2026 & Consumidores',
      links: [
        {
          href: '/natal-premiado/',
          icon: 'gift',
          title: 'Natal Premiado 2026 — Página Oficial',
          sub: `${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas · Prêmio R$ 1.000 · ${NATAL_PREMIADO_2026.certificateNumber}`,
          track: 'bio_natal'
        },
        {
          href: NATAL_PREMIADO_2026.registrationUrl,
          external: true,
          icon: 'receipt',
          title: 'Cadastrar Cupom Fiscal no Portal',
          sub: 'Participe com compras a partir de R$ 50 nas lojas aderentes',
          track: 'bio_natal_cadastro'
        },
        {
          href: '/participe/',
          icon: 'shield',
          title: 'Como Participar, Regulamento & Suporte',
          sub: 'Passo a passo do consumidor e datas oficiais da Loteria Federal',
          track: 'bio_participe'
        }
      ]
    },
    {
      title: 'Conteúdo, Guias & Site Completo',
      links: [
        {
          href: '/blog/',
          icon: 'book',
          title: 'Blog & Guias de Promoções por Segmento',
          sub: `${BLOG_POSTS.length} artigos sobre SPA/MF, gamificação, varejo e adimplência`,
          track: 'bio_blog'
        },
        {
          href: '/glossario/',
          icon: 'glossary',
          title: 'Glossário Promocional SPA/MF',
          sub: `${GLOSSARY_TERMS.length} termos essenciais de legislação e sorteios comerciais`,
          track: 'bio_glossario'
        },
        {
          href: '/',
          icon: 'globe',
          title: 'Acessar Site Institucional Completo',
          sub: 'promoclicks.com.br — Conheça todas as soluções e filtros',
          track: 'bio_home'
        }
      ]
    }
  ];

  const groupsHtml = groups
    .map(
      (group) => `
      <section class="bio-group" aria-label="${group.title}">
        <h2 class="bio-group__title">${group.title}</h2>
        <div class="bio-list">
          ${group.links
            .map((link) => {
              const externalAttrs = link.external ? ' target="_blank" rel="noopener noreferrer"' : '';
              const arrowChar = link.external ? '↗' : '→';
              return `
          <a class="bio-link-card" href="${link.href}"${externalAttrs} data-track="${link.track}">
            <span class="bio-link-card__icon">${bioIcon(link.icon)}</span>
            <span class="bio-link-card__body">
              <strong class="bio-link-card__title">${link.title}</strong>
              <span class="bio-link-card__sub">${link.sub}</span>
            </span>
            <span class="bio-link-card__arrow" aria-hidden="true">${arrowChar}</span>
          </a>`;
            })
            .join('')}
        </div>
      </section>`
    )
    .join('\n');

  return `
    <div class="bio-shell">
      <header class="bio-header">
        <a href="/" class="bio-logo-link" aria-label="PromoClicks — Ir para o site oficial">
          <picture>
            <source srcset="/assets/images/brand/promoclicks-logo-horizontal-dark.webp" type="image/webp">
            <img
              src="/assets/images/brand/promoclicks-logo-horizontal-dark.png"
              alt="Logotipo oficial PromoClicks"
              width="175"
              height="60"
              loading="eager"
              fetchpriority="high"
              class="bio-logo">
          </picture>
        </a>
        <p class="bio-handle">${SITE_CONFIG.socialInstagram}</p>
        <h1 class="bio-title">PromoClicks — Links Oficiais</h1>
        <p class="bio-tagline">
          Promoções comerciais e sorteios regulamentados na SPA/MF para aumentar vendas, ticket médio e recorrência — sem burocracia.
        </p>
        <div class="bio-badges" aria-label="Diferenciais oficiais">
          <span class="bio-badge">100% Legal SPA/MF</span>
          <span class="bio-badge">${CASES_CATALOG.length} Cases Documentados</span>
          <span class="bio-badge">Desde 2016</span>
        </div>

        <nav class="bio-social-row" aria-label="Canais diretos e redes sociais">
          <a href="${bioWhatsappDirect}" target="_blank" rel="noopener noreferrer" class="bio-social-btn" aria-label="Falar no WhatsApp Comercial" data-track="bio_social_whatsapp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.07c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.69-.17 1.37z"/></svg>
          </a>
          <a href="${SITE_CONFIG.socialInstagramUrl}" target="_blank" rel="noopener noreferrer" class="bio-social-btn" aria-label="Instagram oficial @promoclicks.oficial" data-track="bio_social_instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="${SITE_CONFIG.ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="bio-social-btn" aria-label="LinkedIn do CEO Roberto Okada" data-track="bio_social_linkedin">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a href="mailto:${SITE_CONFIG.channels.commercialEmail}" class="bio-social-btn" aria-label="Enviar e-mail comercial para ${SITE_CONFIG.channels.commercialEmail}" data-track="bio_social_email">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </a>
          <button type="button" class="bio-social-btn" data-bio-copy="${SITE_CONFIG.baseUrl}/links/" aria-label="Copiar link desta página de bio">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </nav>
        <p class="bio-copy-status" data-bio-copy-status aria-live="polite" hidden></p>
      </header>

      <a href="${bioWhatsappUrl}" target="_blank" rel="noopener noreferrer" class="bio-featured" data-track="bio_featured_offer">
        <span class="bio-featured__badge">Oferta Especial · Válida até Janeiro de 2027</span>
        <span class="bio-featured__body">
          <strong class="bio-featured__title">Experimente a PromoClicks de graça em Janeiro</strong>
          <span class="bio-featured__desc">Ative sua condição de teste direto no WhatsApp comercial (${SITE_CONFIG.channels.whatsappCommercialDisplay}).</span>
        </span>
        <span class="bio-featured__arrow" aria-hidden="true">↗</span>
      </a>

      ${groupsHtml}

      <footer class="bio-footer">
        <nav class="bio-footer__links" aria-label="Links institucionais e privacidade">
          <a href="/politica-de-privacidade/">Privacidade</a>
          <span aria-hidden="true">·</span>
          <a href="/termos-de-uso/">Termos</a>
          <span aria-hidden="true">·</span>
          <a href="/regulamento/">Regulamento</a>
          <span aria-hidden="true">·</span>
          <button type="button" class="bio-footer__cookie-btn" data-open-cookie-prefs>Cookies</button>
        </nav>
        <p class="bio-footer__legal">
          © 2026 PromoClicks · BIG DATA HELIX TECNOLOGIA LTDA (CNPJ 26.702.873/0001-30)
        </p>
      </footer>
    </div>
  `;
}

export const PAGE_RENDERERS = {
  '/': getHomeContent,
  '/quem-somos/': getQuemSomosContent,
  '/na-midia/': getNaMidiaContent,
  '/blog/autor/roberto-okada/': getAuthorRobertoOkadaContent,
  '/servicos/': getServicosContent,
  '/servicos/campanhas-coletivas/': getServicoColetivasContent,
  '/servicos/campanhas-exclusivas/': getServicoExclusivasContent,
  '/servicos/inteligencia-de-dados/': getServicoDadosContent,
  '/calculadora-roi/': getCalculadoraRoiContent,
  '/natal-premiado/': getNatalPremiadoContent,
  '/cases/': getCasesContent,
  ...Object.fromEntries(CASES_CATALOG.map((c) => [`/cases/${c.slug}/`, () => getCasePageContent(c.slug)])),
  '/participe/': getParticipeContent,
  '/contato/': getContatoContent,
  '/links/': getLinksBioContent,
  '/blog/': getBlogHubContent,
  '/glossario/': getGlossarioContent,
  ...Object.fromEntries(BLOG_POSTS.map((post) => [post.path, () => getBlogPostContent(post.slug)])),
  '/politica-de-privacidade/': getPoliticaPrivacidadeContent,
  '/termos-de-uso/': getTermosUsoContent,
  '/regulamento/': getRegulamentoContent,
  '/404.html': get404Content
};
