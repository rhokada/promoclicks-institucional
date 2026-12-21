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
import {
  GLOSSARY_TERMS,
  GLOSSARY_FAQS,
  GLOSSARY_PUBLISHED_AT,
  GLOSSARY_UPDATED_AT,
  GLOSSARY_DEDICATED_TERMS,
  getDedicatedGlossaryTermBySlug
} from '../config/glossaryConfig.mjs';
import {
  CASES_CATALOG,
  getCaseBySlug,
  getCaseDates,
  getCaseResultsTableRows
} from '../config/casesConfig.mjs';
import { CASE_DECISION_NOTES } from '../config/casesGovernance.mjs';
import { BLOG_SUPPLEMENTS } from '../config/blogSupplements.mjs';
import {
  renderResponsiveImage,
  renderCompactBrandsStrip,
  renderClientLogosTrustStrip,
  getCaseSectorForSegment,
  DOCUMENTED_METRIC_CASE_IDS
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

function formatIsoDatePtBr(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || '';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

function renderTimeStampBar(publishedAt, updatedAt, extraHtml = '') {
  const pubFormatted = formatIsoDatePtBr(publishedAt);
  const updFormatted = formatIsoDatePtBr(updatedAt || publishedAt);
  return `<div class="content-date-meta">
            <span>Publicado em <time datetime="${publishedAt}">${pubFormatted}</time></span>
            <span aria-hidden="true">·</span>
            <span>Atualizado em <time datetime="${updatedAt || publishedAt}">${updFormatted}</time></span>${extraHtml ? `\n            <span aria-hidden="true">·</span>\n            <span>${extraHtml}</span>` : ''}
          </div>`;
}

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

function renderEditorialHero({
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
  const fmtCurrencyDec = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const fmtInt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

  const initialSeg = ROI_SEGMENTS[0];
  const initialCalc = calculateRoiScenario({
    monthlyRevenue: initialSeg.monthlyRevenue,
    averageTicket: initialSeg.averageTicket,
    ...ROI_DEFAULTS
  });
  const initialNetIncrement = initialCalc.extraMargin - initialCalc.planCost;
  const initialMarginPerReal = initialCalc.planCost > 0
    ? initialCalc.extraMargin / initialCalc.planCost
    : 0;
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
              <div class="roi-results-heading">
                ${renderBenefitIcon('calculator', { dark: true })}
                <h3>Impacto estimado em vendas, margem e ROI líquido</h3>
              </div>

              <div class="roi-highlight-box">
                <div>
                  <span class="roi-highlight-label">ROI líquido estimado</span>
                  <span class="roi-multiple-pill" id="roi-out-multiple">${fmtCurrencyDec.format(initialMarginPerReal)} de margem adicional para cada R$ 1 investido</span>
                </div>
                <strong class="roi-highlight-value" id="roi-out-roi-pct">${fmtInt.format(Math.round(initialCalc.roiPct))}%</strong>
              </div>

              <p class="roi-formula-box" id="roi-out-formula">
                Cálculo do ROI líquido: (${fmtCurrency.format(initialCalc.extraMargin)} − ${fmtCurrency.format(initialCalc.planCost)}) ÷ ${fmtCurrency.format(initialCalc.planCost)} = ${fmtInt.format(Math.round(initialCalc.roiPct))}% (incremento líquido estimado: ${fmtCurrency.format(initialNetIncrement)}).
              </p>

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
                    <span>Margem adicional estimada</span>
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

              <div class="roi-kpi-grid roi-kpi-grid--4">
                <div class="roi-kpi-item">
                  <span class="roi-kpi-label">Aumento de faturamento</span>
                  <strong class="roi-kpi-val" id="roi-out-revenue-increase">${fmtCurrency.format(initialCalc.revenueIncrease)}</strong>
                </div>
                <div class="roi-kpi-item">
                  <span class="roi-kpi-label">Margem adicional</span>
                  <strong class="roi-kpi-val" id="roi-out-extra-margin">${fmtCurrency.format(initialCalc.extraMargin)}</strong>
                </div>
                <div class="roi-kpi-item">
                  <span class="roi-kpi-label">Investimento simulado</span>
                  <strong class="roi-kpi-val" id="roi-out-plan-cost">${fmtCurrency.format(initialCalc.planCost)}</strong>
                </div>
                <div class="roi-kpi-item">
                  <span class="roi-kpi-label">Incremento líquido</span>
                  <strong class="roi-kpi-val" id="roi-out-net-increment">${fmtCurrency.format(initialNetIncrement)}</strong>
                </div>
              </div>

              <p class="roi-scenario-note">
                Cenário ilustrativo baseado exclusivamente nas premissas acima — não é previsão nem garantia de vendas.
              </p>
            </div>

            <div class="roi-results-card roi-results-card--ticket">
              <h3>Simulação isolada de efeito no ticket médio</h3>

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
                  <span class="roi-kpi-label roi-kpi-label--dark">Receita estimada pelo efeito ticket</span>
                  <strong class="roi-kpi-val roi-kpi-val--dark" id="roi-out-ticket-extra-rev">${fmtCurrency.format(initialCalc.ticketExtraRevenue)}</strong>
                </div>
              </div>

              <div class="roi-combined-banner">
                <span><strong>Nota metodológica:</strong> não some este efeito ao aumento geral de vendas acima se o ganho de ticket já estiver contemplado no percentual de alta das vendas.</span>
              </div>
            </div>

            <div class="cta-group">
              <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="roi_cta_contato">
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
  const phase = getCampaignPhase(NATAL_PREMIADO_2026);
  const isRegistrationOpen = phase.phase === 'participation_active';
  const offerWhatsappUrl = getCommercialWhatsappUrl(
    'Olá! Quero solicitar o mês grátis de teste da PromoClicks (condição de Janeiro/2027).'
  );
  const homeWhatsappHeroUrl = getCommercialWhatsappUrl(
    'Olá! Quero planejar minha campanha e aproveitar o mês grátis de teste da PromoClicks (solicitações até 31/01/2027).'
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
          Ler matéria completa no ${item.outlet} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `).join('');

  return `
    <!-- 1. Oferta: Hero Principal com Linha de Condição Junto ao Botão -->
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
            Participe de <strong>campanhas coletivas regulamentadas pela SPA/MF</strong> — onde a estrutura e a premiação são compartilhadas entre as empresas participantes — ou estruture uma ação exclusiva para sua marca, com QR Code e auditoria de cupons sem integração com ERP.
          </p>
          <div class="hero-quick-chips" role="list" aria-label="Destaques operacionais">
            <span class="hero-quick-chip" role="listitem">✓ Autorizado SPA/MF</span>
            <span class="hero-quick-chip" role="listitem">✓ QR Code e página /SUALOJA</span>
            <span class="hero-quick-chip" role="listitem">✓ Zero integração ERP</span>
          </div>
          <div class="cta-group cta-group--centered">
            <a href="${homeWhatsappHeroUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="whatsapp_click" data-track-label="home_hero_whatsapp_free">
              Testar 1 mês grátis no WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--secondary" data-track="commercial_cta_click" data-track-label="home_hero_proposta">
              Solicitar proposta <span aria-hidden="true">→</span>
            </a>
          </div>
          <p class="hero-offer-condition" role="note">
            <strong>Condição do mês grátis:</strong> válido para solicitações comerciais feitas em Janeiro de 2027 (expira em Fevereiro de 2027), garantindo 1 mês gratuito de teste na plataforma. Após o teste, a adesão a planos pagos é opcional e sem cobrança automática.
          </p>
          <div class="hero-consumer-bar" role="region" aria-label="Acesso direto para consumidores participantes">
            <span class="hero-consumer-bar__text">
              ${renderBenefitIcon('receipt', { dark: true })}
              <span>${isRegistrationOpen ? 'Comprou no Natal Premiado 2026 até 25/12 às 23h59?' : 'Participou do Natal Premiado 2026?'}</span>
            </span>
            <span class="hero-consumer-bar__links">
              <a href="${isRegistrationOpen ? NATAL_PREMIADO_2026.registrationUrl : NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" data-track="portal_access_click" data-track-label="home_hero_consumer_portal">${isRegistrationOpen ? 'Cadastrar minha compra ↗' : 'Acompanhar apuração ↗'}</a>
              <span aria-hidden="true">·</span>
              <a href="/natal-premiado/">Ver regras e prazos →</a>
            </span>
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
            ${renderBenefitIcon('fileCheck', { dark: true })}
            <div>
              <strong>100% Legalizado SPA/MF</strong>
              <span>Lei nº 5.768/71 e prestação de contas</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Faixa Compacta de Marcas (Antecipa prova de experiência sem alongar a Home) -->
    ${renderCompactBrandsStrip({
      title: 'Marcas e redes que já operaram com a PromoClicks',
      ctaHref: '/cases/',
      ctaLabel: `Ver catálogo completo (${CASES_CATALOG.length} cases)`
    })}

    <!-- 2. Como Funciona na Prática (3 etapas visuais) -->
    <section class="section surface-warm" id="como-funciona">
      <div class="container">
        <div class="section-header section-header--centered">
          <div>
            <h2>Como funciona em 3 etapas simples</h2>
          </div>
          <p class="section-lede">
            Você ativa a campanha da sua loja, entrega um benefício oficial no comprovante de compra e acompanha participação e recompra sem integração no caixa.
          </p>
        </div>

        ${renderVisualHowItWorks()}

        <div class="cta-group" style="justify-content: center; margin-top: 2rem;">
          <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="home_hiw_proposta">
            Planejar minha campanha <span aria-hidden="true">→</span>
          </a>
          <a href="#roi-calculator-app" class="btn btn--outline" data-track="commercial_cta_click" data-track-label="home_hiw_roi">
            Simular cenário de ROI <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 3. Comparação de Modelos: Coletivas vs. Exclusivas -->
    <section class="section surface-light collective-spotlight" id="campanhas-coletivas-destaque">
      <div class="container">
        <div class="collective-spotlight__grid">
          <div>
            <h2>Campanhas coletivas vs. exclusivas: escolha o modelo ideal</h2>
            <p class="lead">
              Na modalidade <strong>coletiva</strong>, a estrutura jurídica, tecnológica e a premiação são compartilhadas entre as empresas participantes — com investimento abaixo do valor do prêmio. Na <strong>exclusiva</strong>, desenhamos mecânica e identidade 100% dedicadas para sua rede ou indústria.
            </p>

            <ul class="collective-benefits-list">
              <li class="collective-benefit-item">
                ${renderBenefitIcon('fileCheck')}
                <div>
                  <strong>Homologação SPA/MF inclusa</strong>
                  <span>Regulamento, taxas de fiscalização e prestação de contas sob a Lei nº 5.768/71.</span>
                </div>
              </li>
              <li class="collective-benefit-item">
                ${renderBenefitIcon('qr')}
                <div>
                  <strong>QR Code e página /SUALOJA</strong>
                  <span>Captura de comprovantes no celular sem instalar software no caixa.</span>
                </div>
              </li>
              <li class="collective-benefit-item">
                ${renderBenefitIcon('store')}
                <div>
                  <strong>Estrutura compartilhada ou exclusiva</strong>
                  <span>Comece em ciclos coletivos acessíveis ou crie um projeto proprietário nacional.</span>
                </div>
              </li>
              <li class="collective-benefit-item">
                ${renderBenefitIcon('receipt')}
                <div>
                  <strong>Validação antifraude de comprovantes</strong>
                  <span>Conferência automatizada de NFC-e, NF-e, CF-e-SAT e comprovantes elegíveis.</span>
                </div>
              </li>
            </ul>

            <div class="cta-group">
              <a href="/servicos/" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="home_compare_servicos">
                Comparar modelos em Serviços <span aria-hidden="true">→</span>
              </a>
              <a href="/servicos/campanhas-coletivas/" class="btn btn--outline">Campanhas Coletivas <span aria-hidden="true">→</span></a>
              <a href="/servicos/campanhas-exclusivas/" class="btn btn--outline">Campanhas Exclusivas <span aria-hidden="true">→</span></a>
            </div>
          </div>

          <div class="collective-spotlight__side">
            <div class="collective-compare-card" role="region" aria-label="Comparativo entre fazer sozinho, Campanha Coletiva e Campanha Exclusiva">
              <div class="collective-compare-head">
                <strong>Fazer sozinho vs. Coletiva PromoClicks</strong>
                <span>A estrutura e a premiação são compartilhadas entre as empresas participantes</span>
              </div>

              <div class="collective-compare-row">
                <div class="collective-compare-col collective-compare-col--alone">
                  <span>Fazer sozinho</span>
                  <strong>Arque com 100% do prêmio e taxas</strong>
                </div>
                <div class="collective-compare-col collective-compare-col--promo">
                  <span>Coletiva PromoClicks</span>
                  <strong>Cota compartilhada abaixo do prêmio</strong>
                </div>
              </div>

              <div class="collective-compare-row">
                <div class="collective-compare-col collective-compare-col--alone">
                  <span>Fazer sozinho</span>
                  <strong>Protocolo SCPC / SPA por sua conta</strong>
                </div>
                <div class="collective-compare-col collective-compare-col--promo">
                  <span>Coletiva PromoClicks</span>
                  <strong>Autorização e auditoria já conduzidas</strong>
                </div>
              </div>

              <div class="collective-compare-row">
                <div class="collective-compare-col collective-compare-col--alone">
                  <span>Fazer sozinho</span>
                  <strong>Desenvolver hotsite e antifraude</strong>
                </div>
                <div class="collective-compare-col collective-compare-col--promo">
                  <span>Coletiva PromoClicks</span>
                  <strong>Página /SUALOJA e QR Code prontos</strong>
                </div>
              </div>

              <div class="collective-compare-row">
                <div class="collective-compare-col collective-compare-col--alone">
                  <span>Fazer sozinho</span>
                  <strong>40 a 60 dias antes da ativação</strong>
                </div>
                <div class="collective-compare-col collective-compare-col--promo">
                  <span>Coletiva PromoClicks</span>
                  <strong>Entrada ágil no próximo ciclo aberto</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Três Cases em Destaque (Demais 18 marcas preservadas no catálogo /cases/) -->
    <section class="section surface-warm" id="cases-destaque">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Três operações de referência para avaliar nossa entrega</h2>
          </div>
          <p>
            Separamos claramente os cases com <strong>métricas operacionais documentadas</strong> de projetos com foco em <strong>arquitetura tecnológica</strong>. O portfólio completo com ${CASES_CATALOG.length} marcas está no catálogo.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card card--featured">
            <span class="client-evidence-badge client-evidence-badge--metrics">Métricas documentadas · 3 meses</span>
            <h3 style="margin-top: 0.65rem;">Urbano Alimentos</h3>
            <p>
              <strong>180 mil usuários únicos</strong> no ambiente digital e <strong>91 mil cadastros concluídos</strong> em janela de 3 meses, unindo lives digitais e divulgação na embalagem.
            </p>
            <p style="font-size: 0.88rem; color: var(--color-text-muted);">
              Solução aplicada: Campanhas Exclusivas · Usuários únicos e cadastros medidos separadamente.
            </p>
            <a class="card-link" href="/cases/urbano-alimentos/" data-track="home_case_click" data-track-label="urbano-alimentos">
              Ler análise do case Urbano <span aria-hidden="true">→</span>
            </a>
          </article>

          <article class="card">
            <span class="client-evidence-badge client-evidence-badge--metrics">Métricas documentadas · 3 meses</span>
            <h3 style="margin-top: 0.65rem;">Ultrafarma</h3>
            <p>
              <strong>163 mil acessos</strong> ao ambiente promocional e <strong>101 mil clientes cadastrados</strong> em 3 meses com mecânica gamificada de roleta digital em lojas e e-commerce.
            </p>
            <p style="font-size: 0.88rem; color: var(--color-text-muted);">
              Solução aplicada: Campanhas Exclusivas · Acessos (sessões) e cadastros reportados de forma independente.
            </p>
            <a class="card-link" href="/cases/ultrafarma/" data-track="home_case_click" data-track-label="ultrafarma">
              Ler análise do case Ultrafarma <span aria-hidden="true">→</span>
            </a>
          </article>

          <article class="card">
            <span class="client-evidence-badge">Arquitetura e mecânica</span>
            <h3 style="margin-top: 0.65rem;">SIG Combibloc</h3>
            <p>
              Integração da plataforma PromoClicks ao sistema de <strong>rastreamento unitário de embalagens longa vida</strong> por código único, do ponto de venda até a casa do consumidor.
            </p>
            <p style="font-size: 0.88rem; color: var(--color-text-muted);">
              Solução aplicada: Inteligência de Dados · Validação ponta a ponta contra duplicidade sob LGPD e SPA/MF.
            </p>
            <a class="card-link" href="/cases/sig-combibloc/" data-track="home_case_click" data-track-label="sig-combibloc">
              Ler análise do case SIG <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/cases/" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="home_cases_catalog">
            Explorar catálogo completo (${CASES_CATALOG.length} cases com filtros) <span aria-hidden="true">→</span>
          </a>
          <a href="/na-midia/" class="btn btn--outline">Ver PromoClicks na Mídia <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <!-- 5. Simulação (Calculadora Interativa de ROI) -->
    ${renderRoiSimulatorSection({ isHome: true })}

    <!-- 6. Imprensa & Guias Técnicos -->
    <section class="section surface-warm home-press-strip">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>PromoClicks na Mídia e Guias Práticos</h2>
          </div>
          <p>Cobertura na imprensa brasileira e artigos técnicos sobre legislação SPA/MF, campanhas coletivas e aplicações por setor.</p>
        </div>

        <div class="home-press-grid">
          ${pressCardsHtml}
        </div>

        <div class="cta-group" style="margin-top: 1.75rem;">
          <a href="/na-midia/" class="btn btn--outline" data-track="home_press_page_cta">
            Ver página PromoClicks na Mídia <span aria-hidden="true">→</span>
          </a>
          <a href="/blog/" class="btn btn--outline">
            Ler os ${BLOG_POSTS.length} guias do Blog <span aria-hidden="true">→</span>
          </a>
          <a href="/glossario/" class="btn btn--outline">
            Glossário SPA/MF (${GLOSSARY_TERMS.length} termos) <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 7. Perguntas Frequentes (FAQ com Schema.org FAQPage) -->
    ${renderPageFaqSection('/', { surface: 'surface-light' })}

    <!-- 8. Contato Comercial vs. Acesso do Consumidor (Separação Clara) -->
    <section class="section surface-warm" id="contato-e-participacao">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Próximo passo: empresa ou participante?</h2>
          </div>
          <p>
            Escolha o canal correspondente ao seu objetivo para evitar redirecionamentos desnecessários.
          </p>
        </div>

        <div class="cards-grid cards-grid--2">
          <article class="card card--featured">
            <div class="card-icon-top">${renderBenefitIcon('store')}</div>
            <h3>Para Empresas, Lojistas e Marcas</h3>
            <p>
              Solicite uma proposta para a próxima campanha coletiva, um projeto exclusivo sob medida ou ative a condição de 1 mês grátis de teste (solicitações até 31/01/2027; contratação opcional após o teste).
            </p>
            <div class="cta-group">
              <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="home_footer_fork_proposta">
                Solicitar proposta <span aria-hidden="true">→</span>
              </a>
              <a href="${offerWhatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="whatsapp_click" data-track-label="home_footer_fork_whatsapp">
                WhatsApp comercial <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
            <h3>Para Consumidores (Natal Premiado 2026)</h3>
            <p>
              ${isRegistrationOpen
                ? `Comprou a partir de ${NATAL_PREMIADO_2026.rules.minimumPurchaseValue} em uma das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes até 25/12/2026 às 23h59 (${NATAL_PREMIADO_2026.certificateFull})? Cadastre sua compra no portal oficial.`
                : `Acompanhe a extração da Loteria Federal (30/12/2026), a apuração (04/01/2027 às 18h00) e o regulamento oficial do ${NATAL_PREMIADO_2026.certificateFull}.`}
            </p>
            <div class="cta-group">
              <a href="${isRegistrationOpen ? NATAL_PREMIADO_2026.registrationUrl : NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="home_footer_fork_consumidor">
                ${isRegistrationOpen ? 'Cadastrar minha compra' : 'Acompanhar apuração'} <span aria-hidden="true">↗</span>
              </a>
              <a href="/natal-premiado/" class="btn btn--outline">Ver regulamento e prazos <span aria-hidden="true">→</span></a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}

export function getQuemSomosContent() {
  const h1 = SITE_CONFIG.routes['/quem-somos/'].h1;
  return `
    <!-- Hero Institucional -->
    ${renderEditorialHero({
      slug: 'quem-somos-governanca-estrategia-dados',
      alt: 'Lideranças estratégicas analisando fluxo de jornada promocional e indicadores de dados em sala de reunião executiva',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            A ${BRAND_HTML} não é apenas uma plataforma: é uma empresa capacitada e habilitada para estruturar promoções comerciais legalizadas completas. Nossa razão social é <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ: 26.702.873/0001-30). Levamos a experiência obtida na operação de grandes promoções nacionais para empresas de diversos portes e segmentos, com segurança jurídica e clareza operacional.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/servicos/" class="btn btn--primary">Conhecer nossas soluções <span aria-hidden="true">→</span></a>
            <a href="/contato/?assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--secondary">Falar com nossa equipe</a>
          </div>`
    })}

    <!-- Quem Opera e o que a Equipe Assume (Abertura Operacional) -->
    <section class="section surface-light" id="quem-opera">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Quem opera a plataforma e o que nossa equipe assume na prática</h2>
          </div>
          <p class="section-lede">
            A <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ 26.702.873/0001-30, fundada em dezembro de 2016 em São Paulo) opera integralmente a plataforma ${BRAND_HTML} — da engenharia de validação fiscal à governança perante a SPA/MF.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card card--featured">
            <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
            <h3>Jurídico e protocolo SPA/MF</h3>
            <p>Elaboração do regulamento oficial, submissão no SCPC, acompanhamento da autorização, apuração vinculada à Loteria Federal e prestação final de contas.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
            <h3>Plataforma e validação antifraude</h3>
            <p>Hotsite mobile, geração de páginas individuais por loja (<code>/SUALOJA</code>) e QR Code de balcão, conferência de chaves fiscais e bloqueio de duplicidades sob a LGPD.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Operação e atendimento ao participante</h3>
            <p>Canal dedicado de suporte ao consumidor (ex.: <code>natalpremiado@promoclicks.com.br</code>), auditoria dos ganhadores e relatórios executivos pós-campanha.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Liderança Executiva: Fundador e CEO (Com Marcos Datados) -->
    <section class="section surface-warm" id="lideranca">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Quem está à frente da PromoClicks</h2>
          </div>
          <p class="section-lede">
            Trajetória executiva de ${SITE_CONFIG.ceo.name} ligada a marcos verificáveis de fundação, operações nacionais documentadas e artigos técnicos publicados.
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
              Fundador da <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ: 26.702.873/0001-30), constituída em dezembro de 2016 em São Paulo – SP para desenvolver sistemas de alta disponibilidade e soluções de análise de dados voltadas ao mercado promocional brasileiro.
            </p>
            <ul class="check-list" style="margin: 0.75rem 0 1rem;">
              <li><strong>Dez/2016:</strong> fundação da Big Data Helix Tecnologia Ltda. em São Paulo/SP.</li>
              <li><strong>Operações nacionais documentadas (janelas de 3 meses):</strong> condução técnica de campanhas para <a href="/cases/urbano-alimentos/" style="text-decoration: underline;">Urbano Alimentos</a> (180 mil usuários únicos e 91 mil cadastros), <a href="/cases/ultrafarma/" style="text-decoration: underline;">Ultrafarma</a> (163 mil acessos e 101 mil cadastros) e <a href="/cases/sig-combibloc/" style="text-decoration: underline;">SIG Combibloc</a> (rastreamento unitário).</li>
              <li><strong>Dez/2026:</strong> coordenação da campanha coletiva <a href="/natal-premiado/" style="text-decoration: underline;">Natal Premiado 2026</a> (${NATAL_PREMIADO_2026.certificateFull}, 14 empresas participantes) e autoria dos ${BLOG_POSTS.length} guias técnicos do blog.</li>
            </ul>
            <ul class="ceo-expertise-tags" aria-label="Áreas de especialidade de ${SITE_CONFIG.ceo.name}">
              ${SITE_CONFIG.ceo.knowsAbout.map((item) => `<li class="ceo-expertise-tag">${item}</li>`).join('\n              ')}
            </ul>
            <div class="cta-group">
              <a href="${SITE_CONFIG.ceo.authorPath}" class="btn btn--primary" data-track="quem_somos_ceo_author">
                Ver página de autor e artigos assinados <span aria-hidden="true">→</span>
              </a>
              <a href="${SITE_CONFIG.ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="quem_somos_ceo_linkedin">
                Perfil no LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Faixa Compacta de Clientes e Autoridade Corporativa -->
    ${renderCompactBrandsStrip({
      title: 'Marcas e redes atendidas pela Big Data Helix / PromoClicks',
      ctaHref: '/cases/',
      ctaLabel: `Explorar catálogo de ${CASES_CATALOG.length} cases`
    })}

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
          <a href="/a-promoclicks-e-confiavel/" class="btn btn--primary">Verificar CNPJ, SPA/MF e Compliance <span aria-hidden="true">→</span></a>
          <a href="/natal-premiado/" class="btn btn--outline">Ver aplicação prática no Natal Premiado 2026</a>
          <a href="/cases/" class="btn btn--outline">Consultar indicadores e referências de campanhas</a>
          <a href="/na-midia/" class="btn btn--outline">PromoClicks na Mídia</a>
        </div>
      </div>
    </section>
  `;
}

export function getConfiavelContent() {
  const h1 = SITE_CONFIG.routes['/a-promoclicks-e-confiavel/'].h1;
  const trustFaqs = PAGE_FAQS['/a-promoclicks-e-confiavel/']?.items || [];
  const addr = SITE_CONFIG.corporateAddress;
  const channels = SITE_CONFIG.channels;
  const ceo = SITE_CONFIG.ceo;
  const campaign = NATAL_PREMIADO_2026;
  const trustCommercialWa = getCommercialWhatsappUrl('Olá! Vim pela página de confiabilidade da PromoClicks e quero confirmar informações sobre uma campanha.');

  return `
    ${renderEditorialHero({
      slug: 'quem-somos-governanca-estrategia-dados',
      alt: 'Central institucional de verificação de confiabilidade, CNPJ, compliance SPA/MF e LGPD da PromoClicks',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          <strong>Sim.</strong> A PromoClicks é operada pela <strong>${campaign.promoterLegalName}</strong> (CNPJ <strong>${campaign.promoterCnpj}</strong>), empresa ativa desde <strong>13/12/2016</strong> em São Paulo/SP, com campanhas regulamentadas perante a <strong>SPA/MF</strong> (Lei nº 5.768/1971), apuração oficial pela Loteria Federal e portfólio de <strong>${CASES_CATALOG.length} marcas atendidas</strong>.
        </p>
        ${renderTimeStampBar('2026-12-21', '2026-12-21', `Revisão institucional: ${ceo.name}`)}
        <div class="cta-group cta-group--centered">
          <a href="#dados-cadastrais" class="btn btn--primary">Conferir CNPJ e dados oficiais <span aria-hidden="true">↓</span></a>
          <a href="#guia-antigolpe" class="btn btn--secondary">Verificar se um link é oficial</a>
        </div>`
    })}

    <!-- Resposta Direta para Usuários e Motores de Resposta (GEO) -->
    <section class="section surface-light" style="padding-bottom: 1.5rem;">
      <div class="container glossary-term-container">
        <div class="article-takeaways" role="region" aria-label="Resumo direto de confiabilidade">
          <h2>Resposta direta: a PromoClicks é confiável?</h2>
          <p>
            <strong>Sim. A PromoClicks é uma empresa brasileira legalmente constituída e ativa desde 2016.</strong> A plataforma opera sob a razão social <strong>${campaign.promoterLegalName}</strong> (CNPJ <strong>${campaign.promoterCnpj}</strong>), sediada em São Paulo/SP e fundada por <strong>${ceo.name}</strong>. Todas as promoções comerciais públicas seguem a <strong>Lei Federal nº 5.768/1971</strong> e o <strong>Decreto nº 70.951/1972</strong>, com autorização prévia da <strong>Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF)</strong> — como o <strong>${campaign.certificateFull}</strong> no <strong>${campaign.name}</strong>. A participação do consumidor após compra elegível é <strong>sempre gratuita</strong>: a empresa nunca cobra Pix ou taxa antecipada para liberar prêmio.
          </p>
        </div>
      </div>
    </section>

    <!-- 1. Dados Corporativos e Cadastrais -->
    <section class="section surface-warm" id="dados-cadastrais" aria-labelledby="dados-cadastrais-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="dados-cadastrais-titulo">1. Dados corporativos e registro legal verificáveis</h2>
          </div>
          <p class="section-lede">
            Confira abaixo os dados cadastrais oficiais e compare diretamente na <a href="https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">consulta pública de CNPJ da Receita Federal ↗</a>.
          </p>
        </div>

        <div class="table-wrapper">
          <table class="comparison-table case-results-table">
            <thead>
              <tr>
                <th scope="col">Campo Oficial</th>
                <th scope="col">Informação Verificada</th>
                <th scope="col">Como Conferir</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Marca / Plataforma</th>
                <td><strong>PromoClicks</strong></td>
                <td>Domínio oficial exclusivo: <code>promoclicks.com.br</code></td>
              </tr>
              <tr>
                <th scope="row">Razão Social</th>
                <td><strong>${campaign.promoterLegalName}</strong></td>
                <td>Emitente responsável no rodapé e no regulamento oficial SPA/MF</td>
              </tr>
              <tr>
                <th scope="row">CNPJ</th>
                <td><strong>${campaign.promoterCnpj}</strong></td>
                <td><a href="https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Consultar situação na Receita Federal ↗</a></td>
              </tr>
              <tr>
                <th scope="row">Data de Fundação</th>
                <td><strong>13/12/2016</strong></td>
                <td>Atuação contínua em tecnologia, dados e promoções comerciais</td>
              </tr>
              <tr>
                <th scope="row">Endereço Registrado</th>
                <td><strong>${addr.streetAddress}</strong><br>${addr.addressLocality}/${addr.addressRegion} · CEP ${addr.postalCode} · Brasil</td>
                <td>Correspondente ao registro empresarial da Big Data Helix Tecnologia</td>
              </tr>
              <tr>
                <th scope="row">Fundador e CEO</th>
                <td><strong>${ceo.name}</strong></td>
                <td><a href="${ceo.authorPath}" style="text-decoration: underline;">Página de autor e trajetória →</a> · <a href="${ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">LinkedIn ↗</a></td>
              </tr>
              <tr>
                <th scope="row">Área de Atuação</th>
                <td><strong>Todo o território brasileiro</strong></td>
                <td>Campanhas coletivas regionais/nacionais e projetos exclusivos B2B</td>
              </tr>
              <tr>
                <th scope="row">Telefone / WhatsApp Oficial</th>
                <td><strong>${channels.whatsappCommercialDisplay}</strong></td>
                <td>Atendimento comercial: ${channels.commercialHours}</td>
              </tr>
              <tr>
                <th scope="row">E-mails Oficiais</th>
                <td><strong>Comercial:</strong> ${channels.commercialEmail}<br><strong>Consumidor (Natal 2026):</strong> ${campaign.consumerSupportEmail}</td>
                <td>Domínio exclusivamente <code>@promoclicks.com.br</code></td>
              </tr>
              <tr>
                <th scope="row">Instagram Oficial</th>
                <td><strong>${SITE_CONFIG.socialInstagram}</strong></td>
                <td><a href="${SITE_CONFIG.socialInstagramUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Acessar perfil oficial ↗</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 2. Compliance Regulatório SPA/MF e LGPD -->
    <section class="section surface-light" id="compliance-regulatorio" aria-labelledby="compliance-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="compliance-titulo">2. Compliance regulatório: SPA/MF, Lei nº 5.768/71 e LGPD</h2>
          </div>
          <p class="section-lede">
            Promoções comerciais no Brasil são fiscalizadas pelo Ministério da Fazenda. Abaixo está cada pilar legal cumprido nas operações da PromoClicks.
          </p>
        </div>

        <div class="table-wrapper">
          <table class="comparison-table case-results-table">
            <thead>
              <tr>
                <th scope="col">Pilar de Compliance</th>
                <th scope="col">Base Legal / Evidência</th>
                <th scope="col">O Que Isso Garante na Prática</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Autorização Federal (SPA/MF)</th>
                <td><a href="https://www.planalto.gov.br/ccivil_03/leis/l5768.htm" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Lei nº 5.768/1971 ↗</a> · <a href="https://www.planalto.gov.br/ccivil_03/decreto/1970-1979/d70951.htm" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Decreto nº 70.951/1972 ↗</a> · Decreto nº 11.907/2024</td>
                <td>Protocolo eletrônico no <a href="/glossario/scpc/" style="text-decoration: underline;">SCPC</a> e recolhimento da <a href="/glossario/taxa-gru/" style="text-decoration: underline;">Taxa GRU</a> antes da divulgação de qualquer sorteio.</td>
              </tr>
              <tr>
                <th scope="row">Campanha Coletiva Ativa</th>
                <td><strong>${campaign.certificateFull}</strong><br>(${campaign.name} · ${campaign.participatingCompaniesCount} empresas participantes)</td>
                <td><a href="${campaign.regulationUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Regulamento público no portal ↗</a> · <a href="${campaign.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">PDF homologado ↗</a></td>
              </tr>
              <tr>
                <th scope="row">Auditoria dos Sorteios</th>
                <td>Extrações oficiais da <a href="https://loterias.caixa.gov.br/Paginas/Federal.aspx" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Loteria Federal (Caixa) ↗</a></td>
                <td>Critério matemático público e auditável por qualquer participante — sem sorteios internos manipuláveis.</td>
              </tr>
              <tr>
                <th scope="row">Formato dos Prêmios</th>
                <td>${campaign.prizes.mainPrizeDescription}</td>
                <td>Conformidade integral com o art. 15, § 5º do Decreto nº 70.951/72 (sem conversão em espécie).</td>
              </tr>
              <tr>
                <th scope="row">Prestação de Contas</th>
                <td>Obrigação legal no SCPC em até 30 dias após a entrega dos prêmios</td>
                <td>Envio de ata, recibos assinados e tributos (IRRF quando aplicável) à <a href="/glossario/spa-mf/" style="text-decoration: underline;">SPA/MF</a>.</td>
              </tr>
              <tr>
                <th scope="row">Proteção de Dados (LGPD)</th>
                <td><a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Lei nº 13.709/2018 (LGPD) ↗</a></td>
                <td>Finalidade clara, minimização de dados, separação entre consumidores e leads B2B e acesso à <a href="/politica-de-privacidade/" style="text-decoration: underline;">Política de Privacidade →</a>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 3. Guia Antigolpe -->
    <section class="section surface-warm" id="guia-antigolpe" aria-labelledby="antigolpe-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="antigolpe-titulo">3. Como confirmar se uma mensagem ou link é oficial (guia antigolpe)</h2>
          </div>
          <p class="section-lede">
            Em períodos promocionais como o Natal, checar o endereço exato antes de enviar documentos protege você contra páginas falsas.
          </p>
        </div>

        <div class="cards-grid cards-grid--2">
          <article class="card card--featured">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Sinais de que o canal É oficial da PromoClicks</h3>
            <ul class="check-list">
              <li>Endereço começa com <strong>https://promoclicks.com.br</strong> ou <strong>https://natalpremiado.promoclicks.com.br</strong> (cadeado SSL válido).</li>
              <li>Todo material de campanha exibe o número completo do <strong>Certificado de Autorização SPA/MF</strong> (ex.: <code>${campaign.certificateNumber}</code>) e link direto para o regulamento PDF.</li>
              <li>E-mails oficiais terminam exclusivamente em <strong>@promoclicks.com.br</strong>.</li>
              <li>Comunicação comercial ocorre pelo WhatsApp oficial <strong>${channels.whatsappCommercialDisplay}</strong> e Instagram <strong>${SITE_CONFIG.socialInstagram}</strong>.</li>
            </ul>
          </article>

          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
            <h3>O que a PromoClicks NUNCA faz</h3>
            <ul class="check-list">
              <li><strong>Nunca cobra taxa, frete antecipado ou Pix</strong> para cadastrar nota fiscal, liberar número da sorte ou entregar prêmio ao consumidor.</li>
              <li><strong>Nunca pede senha bancária, código SMS ou token de aplicativo</strong> para validar participação ou premiar um ganhador.</li>
              <li><strong>Nunca anuncia resultado antes da apuração oficial</strong> descrita no regulamento (no Natal Premiado 2026: extração em 30/12/2026 e apuração em 04/01/2027 às 18h00).</li>
              <li><strong>Nunca utiliza domínios parecidos</strong> com erros de grafia ou e-mails gratuitos como canal oficial.</li>
            </ul>
          </article>
        </div>

        <div class="notice-banner" role="note" style="margin-top: 1.5rem;">
          <strong>Recebeu uma mensagem suspeita em nome da PromoClicks?</strong>
          Não clique em links desconhecidos nem faça pagamentos. Confirme diretamente pelo e-mail <a href="mailto:${campaign.consumerSupportEmail}" style="text-decoration: underline;">${campaign.consumerSupportEmail}</a> (consumidor) ou <a href="mailto:${channels.commercialEmail}" style="text-decoration: underline;">${channels.commercialEmail}</a> (empresas).
        </div>
      </div>
    </section>

    <!-- 4. Provas Públicas: Imprensa e Portfólio -->
    <section class="section surface-light" id="provas-publicas" aria-labelledby="provas-publicas-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="provas-publicas-titulo">4. Cobertura na imprensa e portfólio de ${CASES_CATALOG.length} marcas</h2>
          </div>
          <p class="section-lede">
            Além dos registros públicos federais, a atuação da PromoClicks é documentada em veículos independentes de imprensa e operações reais para grandes marcas e PMEs.
          </p>
        </div>

        <div class="cards-grid cards-grid--2">
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('megaphone')}</div>
            <h3>Presença na imprensa brasileira</h3>
            <ul class="check-list">
              ${PRESS_ARTICLES.map((item) => `<li><strong>${item.outlet}</strong> (${item.publishedLabel} · ${item.editorialNature || 'Imprensa'}): <a href="${item.url}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">"${item.title}" ↗</a></li>`).join('\n              ')}
            </ul>
            <a href="/na-midia/" class="card-link" style="margin-top: 1rem;">Ver página PromoClicks na Mídia <span aria-hidden="true">→</span></a>
          </article>

          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('target')}</div>
            <h3>Operações públicas e cases auditáveis</h3>
            <ul class="check-list">
              <li><a href="/cases/urbano-alimentos/" style="text-decoration: underline;"><strong>Urbano Alimentos</strong></a>: 180 mil usuários únicos e 91 mil cadastros concluídos em 3 meses.</li>
              <li><a href="/cases/ultrafarma/" style="text-decoration: underline;"><strong>Ultrafarma</strong></a>: 163 mil acessos e 101 mil clientes cadastrados em 3 meses (roleta digital).</li>
              <li><a href="/cases/marksaint/" style="text-decoration: underline;"><strong>MarkSaint</strong></a>: 43% de inadimplência revertidos a praticamente zero no Natal Premiado 2026.</li>
              <li>Outras marcas atendidas: <strong>L'Oréal Paris</strong>, <strong>Seara</strong>, <strong>SIG Combibloc</strong>, <strong>TCL</strong>, <strong>Sococo</strong>, <strong>Sicoob</strong>, <strong>Instituto Galo</strong> e <strong>Nissin Foods</strong>.</li>
            </ul>
            <a href="/cases/" class="card-link" style="margin-top: 1rem;">Explorar todos os ${CASES_CATALOG.length} cases <span aria-hidden="true">→</span></a>
          </article>
        </div>

        <div class="notice-banner" role="note" style="margin-top: 1.5rem;">
          <strong>Transparência sobre avaliações externas:</strong>
          Esta página reúne exclusivamente registros oficiais verificáveis (CNPJ, SPA/MF, LGPD, imprensa e cases publicados). Não exibimos notas fictícias nem selos inventados de reputação. Em caso de dúvida ou reclamação, utilize diretamente os canais oficiais abaixo.
        </div>
      </div>
    </section>

    <!-- 5. Perguntas Frequentes sobre Confiabilidade -->
    <section class="section surface-warm" id="faq-confiabilidade" aria-labelledby="faq-confiabilidade-titulo">
      <div class="container glossary-term-container">
        <div class="section-header" style="margin-bottom: 1.75rem;">
          <div>
            <h2 id="faq-confiabilidade-titulo">5. Perguntas frequentes sobre confiabilidade e compliance</h2>
          </div>
          <p class="section-lede">
            Dúvidas comuns de consumidores, lojistas e departamentos jurídicos antes de participar ou contratar uma campanha.
          </p>
        </div>

        <div class="article-faq">
          ${trustFaqs.map((faq) => `
          <div class="article-faq-item">
            <h3>${faq.question}</h3>
            <p>${faq.answer}</p>
          </div>`).join('')}
        </div>

        <div class="article-cta-box" style="margin: 2.5rem auto 0;">
          <h2>Precisa validar um contrato, regulamento ou participação?</h2>
          <p>Fale diretamente com nossos canais oficiais — atendemos empresas e consumidores em fluxos separados para resposta rápida.</p>
          <div class="cta-group">
            <a href="/contato/" class="btn btn--primary">Falar com a equipe oficial <span aria-hidden="true">→</span></a>
            <a href="${trustCommercialWa}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="whatsapp_click" data-track-label="trust_page_whatsapp">WhatsApp Comercial ↗</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function getServicosContent() {
  const h1 = SITE_CONFIG.routes['/servicos/'].h1;
  return `
    <!-- Hero de Serviços -->
    ${renderEditorialHero({
      slug: 'servicos-ecossistema-campanhas-varejo',
      alt: 'Corredor de estabelecimento comercial moderno com iluminação arquitetônica quente simbolizando ecossistema de campanhas para varejo',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Estruturamos soluções promocionais legalizadas para diferentes necessidades: campanhas coletivas com custos compartilhados, projetos exclusivos sob medida para marcas e indústrias, além de campanhas inovadoras desenvolvidas pela ${BRAND_HTML}.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/contato/?assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--primary">Solicitar recomendação para minha empresa <span aria-hidden="true">→</span></a>
            <a href="/natal-premiado/" class="btn btn--secondary">Ver Natal Premiado 2026 (Case em andamento)</a>
          </div>`
    })}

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

    <!-- Tabela Orientada à Decisão (Comparação Prática antes dos Nomes de Serviço) -->
    <section class="section surface-warm" id="comparacao-decisao">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Como escolher: compare quem pode aderir, personalização e o que sua loja faz</h2>
          </div>
          <p>
            Em vez de escolher apenas pelo nome do serviço, compare diretamente responsabilidades, nível de personalização e caminho para receber proposta.
          </p>
        </div>

        <p class="table-scroll-hint"><span>← Deslize horizontalmente para comparar todos os critérios →</span></p>
        <div class="table-wrapper" role="region" aria-label="Tabela comparativa orientada à decisão entre campanhas coletivas, exclusivas e inteligência de dados" tabindex="0">
          <table class="comparison-table">
            <thead>
              <tr>
                <th scope="col">Pergunta de decisão</th>
                <th scope="col">Campanhas Coletivas</th>
                <th scope="col">Campanhas Exclusivas</th>
                <th scope="col">Inteligência de Dados Aplicada</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Quem pode aderir?</strong></td>
                <td>Lojas de rua, pequenos e médios comércios, mercados, farmácias e serviços locais</td>
                <td>Indústrias, marcas nacionais, redes varejistas, franquias, cooperativas e shoppings</td>
                <td>Empresas que já operam ou contratarão campanhas e precisam de auditoria fiscal e leitura de recompra</td>
              </tr>
              <tr>
                <td><strong>O que é personalizável?</strong></td>
                <td>Página própria da loja (<code>/SUALOJA</code>), logotipo, peças de balcão e QR Code exclusivo</td>
                <td>Mecânica completa, prêmios, produtos aceleradores, hotsite próprio, gamificação e regulamento dedicado</td>
                <td>Regras antifraude, painéis por loja/SKU, leitura de preços na ponta e recortes de recompra sob LGPD</td>
              </tr>
              <tr>
                <td><strong>O que a loja precisa fazer?</strong></td>
                <td>Enviar logotipo/CNPJ, expor o QR Code no caixa e avisar os clientes no fechamento da compra (sem ERP)</td>
                <td>Definir verba de prêmios, mix participante, identidade de marca e aprovar cronograma (40–60 dias antes)</td>
                <td>Definir indicadores prioritários com a equipe PromoClicks e acompanhar os relatórios operacionais</td>
              </tr>
              <tr>
                <td><strong>Estrutura de custos</strong></td>
                <td>A estrutura e a premiação são compartilhadas entre as empresas participantes (investimento abaixo do prêmio)</td>
                <td>Orçamento sob medida conforme abrangência, mecânica e volume estimado</td>
                <td>Integrada ao projeto promocional ou escopo analítico contratado</td>
              </tr>
              <tr>
                <td><strong>Como obter uma proposta?</strong></td>
                <td><a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" style="color: var(--color-brand-red); font-weight: 600;">Entrar na fila do próximo ciclo →</a></td>
                <td><a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" style="color: var(--color-brand-red); font-weight: 600;">Enviar briefing exclusivo →</a></td>
                <td><a href="/contato/?assunto=Inteligencia+de+Dados" style="color: var(--color-brand-red); font-weight: 600;">Solicitar demonstração →</a></td>
              </tr>
            </tbody>
          </table>
        </div>

        ${renderSolutionsMatrix()}

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/contato/?assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="servicos_compare_proposta">Falar com um especialista em campanhas <span aria-hidden="true">→</span></a>
          <a href="/calculadora-roi/" class="btn btn--outline">Simular ROI por segmento comercial <span aria-hidden="true">→</span></a>
          <a href="/participe/#lojista" class="btn btn--outline">Ver jornada de adesão do lojista <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/', { surface: 'surface-light' })}
  `;
}

export function getServicoColetivasContent() {
  const h1 = SITE_CONFIG.routes['/servicos/campanhas-coletivas/'].h1;
  return `
    ${renderEditorialHero({
      slug: 'servicos-coletivas-comercio-local',
      alt: 'Galeria comercial com lojistas locais e consumidores participando de campanha promocional coletiva',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Ofereça promoções de sorteios legalizadas com a mesma qualidade de entrega de grandes redes, a um investimento inferior ao valor do próprio prêmio. Na modalidade coletiva, <strong>a estrutura e a premiação são compartilhadas entre as empresas participantes</strong>, sem burocracia no caixa.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="coletivas_hero_proxima_edicao">Reservar vaga para o próximo ciclo coletivo <span aria-hidden="true">→</span></a>
            <a href="/natal-premiado/" class="btn btn--secondary">Ver edição vigente: Natal Premiado 2026 <span aria-hidden="true">→</span></a>
          </div>`
    })}

    <section class="section surface-light">
      <div class="container">
        <div class="notice-banner" role="region" aria-label="Próxima edição aberta de campanha coletiva" style="margin-bottom: 2rem;">
          <strong>Próxima edição aberta (Ciclo 2027):</strong>
          A adesão de estabelecimentos para o <strong>Natal Premiado 2026</strong> (${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes, ${NATAL_PREMIADO_2026.certificateFull}) já foi encerrada. As inscrições comerciais estão abertas para a <strong>próxima edição coletiva de 2027</strong> — inclusive com a condição de 1 mês grátis de teste para solicitações feitas em Janeiro de 2027 (contratação posterior opcional).
        </div>

        <div class="section-header">
          <div>
            <h2>O que vem pronto pela PromoClicks vs. o que fica com a sua loja</h2>
          </div>
          <p>
            Para que sua equipe mantenha o foco no atendimento, separamos exatamente o que já entregamos pronto do que depende do estabelecimento.
          </p>
        </div>

        <div class="cards-grid cards-grid--2" style="margin-bottom: 2.5rem;">
          <article class="card card--featured">
            <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
            <h3>O que vem pronto pela PromoClicks</h3>
            <ul class="check-list">
              <li><strong>Regulamento e autorização SPA/MF:</strong> plano de operação, protocolo no SCPC, taxas de fiscalização e prestação de contas inclusos.</li>
              <li><strong>Premiação compartilhada:</strong> a estrutura e a premiação são compartilhadas entre as empresas participantes, mantendo sua cota menor que o valor do prêmio.</li>
              <li><strong>Página própria e QR Code:</strong> URL dedicada (<code>/SUALOJA</code>) com identidade da sua loja e QR Code pronto para balcão e redes sociais.</li>
              <li><strong>Validação antifraude e suporte ao participante:</strong> conferência de comprovantes fiscais, sorteio pela Loteria Federal e atendimento ao consumidor.</li>
            </ul>
          </article>

          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('store')}</div>
            <h3>O que fica com a sua loja</h3>
            <ul class="check-list">
              <li><strong>Envio dos dados de cadastro:</strong> CNPJ ativo, razão social, nome fantasia, endereço e logotipo antes do fechamento da turma.</li>
              <li><strong>Divulgação no ponto de venda:</strong> posicionar o QR Code visível no balcão/caixa e orientar a equipe a avisar os clientes no pagamento.</li>
              <li><strong>Comunicação fiel às regras:</strong> respeitar valor mínimo de compra, datas oficiais e formato do prêmio previstos no certificado SPA/MF.</li>
              <li><strong>Zero instalação no ERP:</strong> não é necessário integrar frente de caixa ou baixar aplicativos para começar.</li>
            </ul>
          </article>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('percent')}</div>
            <h3>Investimento menor que o prêmio</h3>
            <p>Como a estrutura e a premiação são compartilhadas entre as empresas participantes, sua loja oferece um prêmio atrativo (como o <span class="badge-prize">Cartão Pré-Pago de ${NATAL_PREMIADO_2026.prizes.mainPrizeValue}</span> no Natal Premiado 2026) por uma fração do custo de uma ação isolada.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('qr')}</div>
            <h3>Identidade visual e QR Code exclusivo</h3>
            <p>Seu estabelecimento recebe página exclusiva dentro do portal (<code>natalpremiado.promoclicks.com.br/SUALOJA</code>) e QR Code individual para o balcão e WhatsApp.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Conformidade integral na SPA/MF</h3>
            <p>A ${BRAND_HTML} conduz o processo regulatório junto à Secretaria de Prêmios e Apostas do Ministério da Fazenda (a exemplo do ${NATAL_PREMIADO_2026.certificateFull}), protegendo sua operação.</p>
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
              <p>Campanhas sazonais coletivas incentivam o cliente a preferir sua loja e a completar o valor elegível no caixa para concorrer.</p>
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
            Nesta edição com ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes (adesão 2026 encerrada), os consumidores compram a partir de ${NATAL_PREMIADO_2026.rules.minimumPurchaseValue} de 01 a 25/12/2026 e concorrem ao <span class="badge-prize">Cartão Pré-Pago de ${NATAL_PREMIADO_2026.prizes.mainPrizeValue}</span> (sem saque ou transferência).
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
          <a href="/natal-premiado/" class="btn btn--outline">Acessar página do Natal Premiado <span aria-hidden="true">→</span></a>
          <a href="/servicos/" class="btn btn--outline">Voltar para todas as soluções <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/campanhas-coletivas/', { surface: 'surface-light' })}
  `;
}

export function getServicoExclusivasContent() {
  const h1 = SITE_CONFIG.routes['/servicos/campanhas-exclusivas/'].h1;
  return `
    ${renderEditorialHero({
      slug: 'servicos-exclusivas-flagship-store',
      alt: 'Flagship store de grande rede varejista com atendimento exclusivo e experiência de compra personalizada',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Planejamos e operamos campanhas promocionais exclusivas para indústrias, marcas, redes varejistas e centros comerciais. Desenvolvemos modelos de participação dos consumidores exclusivos e inovadores, voltados ao alcance de objetivos estratégicos mais amplos e avançados.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" class="btn btn--primary">Solicitar proposta sob medida <span aria-hidden="true">→</span></a>
            <a href="/cases/" class="btn btn--secondary">Ver referências de escala e participação</a>
          </div>`
    })}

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

        <!-- Briefing Resumido de Exemplo e Entregas por Fase -->
        <div style="margin-top: 3rem;">
          <div class="section-header">
            <div>
              <h2>Exemplo de briefing resumido, entregas por fase e escopo exclusivo</h2>
            </div>
            <p class="section-lede">
              Veja como estruturamos um projeto exclusivo do primeiro alinhamento à prestação de contas — e o que diferencia esse formato do teste gratuito coletivo.
            </p>
          </div>

          <div class="cards-grid cards-grid--2" style="margin-bottom: 1.5rem;">
            <article class="card card--featured">
              <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
              <h3>Modelo de briefing resumido (ilustrativo)</h3>
              <ul class="check-list">
                <li><strong>Perfil da contratante:</strong> indústria de alimentos ou rede com 25+ lojas em abrangência regional ou nacional.</li>
                <li><strong>Objetivo principal:</strong> acelerar giro de linha aceleradora e mapear PDVs finais via cupom fiscal.</li>
                <li><strong>Mecânica desenhada:</strong> compra de 2 itens + roleta digital ou saldo acumulado (a exemplo dos cases <a href="/cases/ultrafarma/" style="text-decoration: underline;">Ultrafarma</a> e <a href="/cases/broto-legal/" style="text-decoration: underline;">Broto Legal</a>).</li>
                <li><strong>Janela recomendada:</strong> 40 a 60 dias de antecedência para protocolo SCPC/SPA/MF, hotsite e validação.</li>
              </ul>
            </article>

            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
              <h3>O que NÃO está incluído no teste coletivo</h3>
              <p>A condição de 1 mês grátis de teste aplica-se exclusivamente à entrada em <strong>campanhas coletivas compartilhadas</strong>. Em campanhas exclusivas, são contratados sob projeto dedicado:</p>
              <ul class="check-list">
                <li>Hotsite com domínio/identidade exclusiva da marca e mecânica gamificada sob medida</li>
                <li>Protocolo SCPC individual, taxa GRU própria e verba dedicada de premiação</li>
                <li>Integrações customizadas (como códigos únicos em embalagem, a exemplo da <a href="/cases/sig-combibloc/" style="text-decoration: underline;">SIG Combibloc</a> e <a href="/cases/languiru/" style="text-decoration: underline;">Languiru</a>)</li>
              </ul>
            </article>
          </div>

          <div class="cards-grid cards-grid--3">
            <article class="card">
              <h3>Fase 1 · Desenho e Protocolo SPA</h3>
              <ul class="check-list">
                <li>Redação do regulamento oficial e plano de operação</li>
                <li>Submissão e acompanhamento no SCPC / SPA do Ministério da Fazenda</li>
                <li>Orientação de recolhimento GRU e obtenção do Certificado de Autorização</li>
              </ul>
            </article>

            <article class="card">
              <h3>Fase 2 · Plataforma e Validação</h3>
              <ul class="check-list">
                <li>Hotsite mobile-first sob domínio ou subdomínio exclusivo da sua marca</li>
                <li>Motor de captura e auditoria de comprovantes fiscais (NFC-e / SAT / ECF)</li>
                <li>Algoritmo antifraude com bloqueio de duplicidade de chave fiscal</li>
              </ul>
            </article>

            <article class="card">
              <h3>Fase 3 · Apuração e Prestação de Contas</h3>
              <ul class="check-list">
                <li>Geração de números da sorte vinculados à Loteria Federal</li>
                <li>Auditoria dos contemplados e acompanhamento de entrega de prêmios</li>
                <li>Prestação de contas documental final perante a SPA/MF</li>
              </ul>
            </article>
          </div>
        </div>

        <div class="notice-banner" role="note" style="margin-top: 2.5rem;">
          <strong>Case com mecânica exclusiva documentada:</strong>
          Na operação <a href="/cases/ultrafarma/" style="color: var(--color-brand-red); font-weight: 700;">Ultrafarma</a> (roleta digital interativa, 163 mil acessos e 101 mil clientes cadastrados em 3 meses) e na <a href="/cases/urbano-alimentos/" style="color: var(--color-brand-red); font-weight: 700;">Urbano Alimentos</a> (180 mil usuários únicos e 91 mil cadastros em 3 meses), a mecânica e o ambiente digital foram desenhados exclusivamente para cada anunciante. Veja também <a href="/cases/" style="color: var(--color-brand-red); font-weight: 700;">todos os ${CASES_CATALOG.length} cases →</a>.
        </div>

        <div class="cta-group" style="margin-top: 2.5rem;">
          <a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="exclusivas_orcamento">Solicitar orçamento de campanha exclusiva <span aria-hidden="true">→</span></a>
          <a href="/cases/urbano-alimentos/" class="btn btn--outline">Ver case Urbano Alimentos <span aria-hidden="true">→</span></a>
          <a href="/cases/ultrafarma/" class="btn btn--outline">Ver case Ultrafarma <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/campanhas-exclusivas/', { surface: 'surface-warm' })}
  `;
}

export function getServicoDadosContent() {
  const h1 = SITE_CONFIG.routes['/servicos/inteligencia-de-dados/'].h1;
  return `
    ${renderEditorialHero({
      slug: 'servicos-dados-analytics-varejo',
      alt: 'Painel operacional com métricas e analytics de campanhas promocionais de varejo em tablet corporativo',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Campanhas tradicionais terminam no dia do sorteio. Na PromoClicks, cada participação registrada gera aprendizado estruturado sobre alcance, conversão de cadastro e comportamento de compra no seu negócio.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/contato/?assunto=Inteligencia+de+Dados+Promocionais" class="btn btn--primary">Conversar sobre inteligência promocional <span aria-hidden="true">→</span></a>
            <a href="/cases/" class="btn btn--secondary">Ver aplicação nos cases de referência</a>
          </div>`
    })}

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
              <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
              <h3>1. Validação de comprovantes fiscais</h3>
              <p>Conferência automatizada de chaves NFC-e, NF-e, CF-e-SAT e comprovantes elegíveis: verifica CNPJ emissor, data dentro da vigência, valor mínimo e itens participantes.</p>
              <div class="pipeline-card__footer" style="margin-top: 1rem;">
                <span class="pipeline-metric-tag">Camada Fiscal</span>
              </div>
            </article>

            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
              <h3>2. Prevenção de fraude e auditoria</h3>
              <p>Bloqueio imediato de chaves fiscais duplicadas, controle de teto de números da sorte por CPF/estabelecimento e fila de revisão manual para imagens divergentes.</p>
              <div class="pipeline-card__footer" style="margin-top: 1rem;">
                <span class="pipeline-metric-tag">Camada Antifraude</span>
              </div>
            </article>

            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('chart')}</div>
              <h3>3. Análise de vendas e recompra</h3>
              <p>Leitura gerencial separada de visitas, cadastros LGPD e comprovantes válidos, identificando <strong>recompra</strong> quando um mesmo consumidor validado envia compras em datas distintas.</p>
              <div class="pipeline-card__footer" style="margin-top: 1rem;">
                <span class="pipeline-metric-tag">Camada Analítica</span>
              </div>
            </article>
          </div>

          <!-- Relatório de Exemplo (Dados Fictícios Ilustrativos) -->
          <div class="sample-report-card" role="region" aria-label="Exemplo ilustrativo de relatório operacional com dados fictícios" style="margin-top: 2rem;">
            <div class="sample-report-card__head">
              <div>
                <span class="client-evidence-badge">Exemplo ilustrativo · Dados fictícios</span>
                <h3 style="margin-top: 0.45rem;">Como o painel separa funil e identifica recompra na prática</h3>
              </div>
              <p style="font-size: 0.9rem; color: var(--color-text-muted); margin: 0;">Simulação ilustrativa de uma loja hipotética em 30 dias — números fictícios apenas para demonstrar leitura.</p>
            </div>

            <div class="table-wrapper" style="margin-top: 1rem;">
              <table class="comparison-table">
                <thead>
                  <tr>
                    <th scope="col">Camada do Relatório</th>
                    <th scope="col">Exemplo Fictício</th>
                    <th scope="col">Critério Técnico de Apuração</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Leituras de QR Code / Acessos</strong></td>
                    <td>1.420 acessos</td>
                    <td>Sessões registradas na URL da loja (<code>/SUALOJA</code>); não equivale a compras.</td>
                  </tr>
                  <tr>
                    <td><strong>Consumidores cadastrados (LGPD)</strong></td>
                    <td>380 CPFs únicos</td>
                    <td>Participantes que concluíram cadastro com consentimento explícito.</td>
                  </tr>
                  <tr>
                    <td><strong>Comprovantes fiscais válidos</strong></td>
                    <td>512 notas aprovadas (18 barradas por duplicidade/prazo)</td>
                    <td>Chaves fiscais únicas dentro do período e valor mínimo previstos no regulamento.</td>
                  </tr>
                  <tr>
                    <td><strong>Recompra identificada</strong></td>
                    <td>94 CPFs com 2+ compras em datas distintas (intervalo médio: 11 dias)</td>
                    <td>Mesmo CPF validado em comprovantes emitidos em dias diferentes durante a vigência.</td>
                  </tr>
                </tbody>
              </table>
            </div>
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
  const isRegistrationOpen = phase.phase === 'participation_active';
  const heroCtasHtml = isRegistrationOpen
    ? `
          <div class="cta-group cta-group--centered">
            <a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="natal_hero_cadastrar_compra">
              Cadastrar minha compra <span aria-hidden="true">↗</span>
            </a>
            <a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary" data-track="portal_access_click" data-track-label="natal_hero_ja_tenho_cadastro">
              Já tenho cadastro <span aria-hidden="true">↗</span>
            </a>
            <a href="/regulamento/" class="btn btn--secondary" data-track="natal_hero_regulamento" data-track-label="Natal Hero: Ver regulamento">
              Ver regulamento <span aria-hidden="true">→</span>
            </a>
          </div>
          <p class="hero-secondary-note">
            É empresa ou lojista? A adesão da edição 2026 foi encerrada. <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" data-track="commercial_cta_click" data-track-label="Natal Hero: Quero uma campanha como esta">Quero uma campanha como esta →</a>
          </p>`
    : `
          <div class="cta-group cta-group--centered">
            <a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="natal_hero_acompanhar_apuracao">
              Acompanhar apuração no portal <span aria-hidden="true">↗</span>
            </a>
            <a href="/regulamento/" class="btn btn--secondary" data-track="natal_hero_regulamento" data-track-label="Natal Hero: Ver regulamento">
              Ver regulamento <span aria-hidden="true">→</span>
            </a>
          </div>
          <p class="hero-secondary-note">
            O resultado oficial será divulgado no portal apenas após verificação e confirmação do contemplado. <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" data-track="commercial_cta_click" data-track-label="Natal Hero: Quero uma campanha como esta">Quero uma campanha como esta →</a>
          </p>`;

  return `
    <!-- Hero Natal Premiado (Prioridade ao Participante enquanto Cadastro Aberto) -->
    ${renderEditorialHero({
      slug: 'natal-premiado-experiencia-varejo-sazonal',
      alt: 'Experiência de compra natalina em loja participante do Natal Premiado com entrega de comprovante fiscal e sacola de presentes',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            <strong>${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes</strong> · Compras a partir de <strong>${NATAL_PREMIADO_2026.rules.minimumPurchaseValue}</strong> de <strong>${NATAL_PREMIADO_2026.dates.purchaseAndRegistrationLabel}</strong> geram 1 número da sorte para concorrer ao <span class="badge-prize">Prêmio de R$ 1.000</span> (${NATAL_PREMIADO_2026.certificateFull}).
          </p>
          ${heroCtasHtml}`,
      belowCopyHtml: `
          <div class="trust-strip trust-strip--centered" role="list" aria-label="Resumo das condições oficiais do Natal Premiado 2026">
            <div class="trust-pill trust-pill--icon" role="listitem">
              ${renderBenefitIcon('receipt', { dark: true })}
              <div>
                <strong>Período e Regra Oficial</strong>
                <span>01/12 a 25/12/2026 até 23h59 (Brasília) · R$ 50 = 1 número da sorte</span>
              </div>
            </div>
            <div class="trust-pill trust-pill--icon" role="listitem">
              ${renderBenefitIcon('fileCheck', { dark: true })}
              <div>
                <strong>Limites e Prêmio (SPA/MF ${NATAL_PREMIADO_2026.certificateNumber})</strong>
                <span>Cartão Pré-Pago de R$ 1.000 sem saque · Limites por CPF conforme regulamento</span>
              </div>
            </div>
            <div class="trust-pill trust-pill--icon" role="listitem">
              ${renderBenefitIcon('shield', { dark: true })}
              <div>
                <strong>Sorteio e Apuração</strong>
                <span>Loteria Federal em 30/12/2026 · Apuração em 04/01/2027 às 18h00</span>
              </div>
            </div>
          </div>`
    })}

    <!-- Regras Oficiais, Status e Acesso para Consumidores e Empresas -->
    <section class="section surface-light">
      <div class="container">
        <div class="notice-banner" role="region" aria-label="Status oficial do Natal Premiado 2026" style="margin-bottom: 1.75rem;">
          <strong>${phase.badgeLabel}:</strong>
          ${isRegistrationOpen
            ? `As compras elegíveis (a partir de ${NATAL_PREMIADO_2026.rules.minimumPurchaseValue}) e o cadastro de comprovantes nas ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes acontecem de <strong>${NATAL_PREMIADO_2026.dates.purchaseAndRegistrationLabel}</strong> sob o <strong>${NATAL_PREMIADO_2026.certificateFull}</strong>.`
            : `O prazo de compras e cadastros encerrou às 23h59 de 25/12/2026 (horário de Brasília). A extração da Loteria Federal ocorre em <strong>30/12/2026</strong> e a apuração em <strong>04/01/2027 às 18h00</strong>; nenhum resultado é anunciado antes da verificação e confirmação oficial do contemplado.`}
        </div>

        <div class="cards-grid cards-grid--2" style="margin-bottom: 2rem;">
          <article class="card card--featured">
            <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
            <h2>${isRegistrationOpen ? 'Como cadastrar sua compra e conferir seus limites' : 'Acompanhamento de sorteio, apuração e regulamento'}</h2>
            <ul class="check-list">
              <li><strong>Período de compras e cadastro:</strong> ${NATAL_PREMIADO_2026.dates.purchaseAndRegistrationLabel}.</li>
              <li><strong>Regra de participação:</strong> ${NATAL_PREMIADO_2026.rules.luckyNumberRule} em uma das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes.</li>
              <li><strong>Limites por CPF:</strong> ${NATAL_PREMIADO_2026.rules.cpfLimitsNote}</li>
              <li><strong>Documentos aceitos:</strong> ${NATAL_PREMIADO_2026.rules.acceptedDocuments}.</li>
              <li><strong>Premiação:</strong> ${NATAL_PREMIADO_2026.prizes.mainPrizeDescription}. ${NATAL_PREMIADO_2026.rules.extraPrizeNote}</li>
              <li><strong>Sorteio e divulgação:</strong> Loteria Federal em <strong>30/12/2026</strong> e apuração em <strong>04/01/2027 às 18h00</strong>; resultado publicado no portal somente após confirmação do contemplado.</li>
              <li><strong>Suporte ao consumidor:</strong> <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a> · <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Atendimento no portal ↗</a></li>
            </ul>
            <div class="cta-group" style="margin-top: 1.25rem;">
              ${isRegistrationOpen
                ? `<a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="natal_card_cadastrar">Cadastrar minha compra <span aria-hidden="true">↗</span></a>
              <a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="natal_card_login">Já tenho cadastro <span aria-hidden="true">↗</span></a>`
                : `<a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="natal_card_apuracao">Acompanhar apuração no portal <span aria-hidden="true">↗</span></a>`}
              <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="natal_card_regulamento">
                Ver regulamento oficial <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('store')}</div>
            <h2>Para empresas: quer uma campanha como esta?</h2>
            <p>
              A edição 2026 do Natal Premiado foi fechada com ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes sob coordenação da <strong>${NATAL_PREMIADO_2026.promoterLegalName}</strong> (CNPJ ${NATAL_PREMIADO_2026.promoterCnpj}).
            </p>
            <p>
              Se você gerencia uma loja, rede ou marca e deseja participar da próxima edição coletiva ou estruturar uma campanha exclusiva sob medida, fale com nossa equipe comercial ou simule cenários na calculadora.
            </p>
            <div class="cta-group" style="margin-top: 1.25rem;">
              <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--outline" data-track="commercial_cta_click" data-track-label="Natal Card: Quero uma campanha como esta">
                Quero uma campanha como esta <span aria-hidden="true">→</span>
              </a>
              <a href="${NATAL_PREMIADO_2026.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="natal_card_pdf">
                Baixar PDF do regulamento <span aria-hidden="true">↗</span>
              </a>
              <a href="/a-promoclicks-e-confiavel/" class="btn btn--outline">
                Verificar CNPJ e compliance <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>

        <figure class="natal-official-banner">
          <picture>
            <source srcset="/assets/images/cases/banner-natal-premiado-2026-480w.webp 480w, /assets/images/cases/banner-natal-premiado-2026-800w.webp 800w, /assets/images/cases/banner-natal-premiado-2026-1200w.webp 1200w" sizes="(max-width: 760px) 100vw, 1000px" type="image/webp">
            <img src="/assets/images/cases/banner-natal-premiado-2026.jpg" alt="Banner oficial da campanha coletiva Natal Premiado 2026 operada pela PromoClicks" width="1000" height="616" loading="lazy" decoding="async" class="natal-official-banner__img">
          </picture>
        </figure>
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
    ${renderEditorialHero({
      slug: 'cases-sucesso-crescimento-comercial',
      alt: 'Equipe executiva celebrando resultados comerciais auditados e crescimento de vendas no varejo',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Conheça operações promocionais realizadas com foco em conformidade perante a SPA/MF e mensuração clara de funil: <strong>Urbano Alimentos</strong> (180 mil usuários únicos e 91 mil cadastros em 3 meses), <strong>Ultrafarma</strong> (163 mil acessos e 101 mil clientes cadastrados em 3 meses) e <strong>SIG Combibloc</strong>.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/contato/?assunto=Campanha+Exclusiva" class="btn btn--primary">Planejar campanha para minha marca ou loja <span aria-hidden="true">→</span></a>
            <a href="/servicos/" class="btn btn--secondary">Conhecer Soluções PromoClicks</a>
          </div>`
    })}

    <!-- Faixa de Marcas com Filtros Separados por Objetivo e Setor -->
    ${renderClientLogosTrustStrip({
      title: `Catálogo completo: ${CASES_CATALOG.length} marcas e operações realizadas`,
      subtitle: 'Filtre separadamente por objetivo comercial e por setor. Cada card sinaliza se exibe métricas documentadas ou arquitetura e mecânica aplicada.',
      light: true,
      enableFilter: true,
      enableSectorFilter: true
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

        <p class="clients-filter-status" data-cases-catalog-status hidden aria-live="polite" style="margin-bottom: 1.25rem;"></p>

        <div class="case-portfolio-grid" data-cases-catalog-sync>
          ${CASES_CATALOG.map((item) => {
            const thumb = item.banners && item.banners[0];
            const logoMeta = CLIENT_LOGOS.find((c) => c.casePath === `/cases/${item.slug}/`);
            const filterList = logoMeta && Array.isArray(logoMeta.filterTags) ? logoMeta.filterTags.join(' ') : '';
            const sector = getCaseSectorForSegment((logoMeta && logoMeta.segment) || item.segment);
            const hasMetrics = Boolean(logoMeta && DOCUMENTED_METRIC_CASE_IDS.has(logoMeta.id));
            const evidenceBadge = hasMetrics
              ? '<span class="client-evidence-badge client-evidence-badge--metrics" style="align-self: flex-start; margin-bottom: 0.35rem;">Métricas documentadas</span>'
              : '<span class="client-evidence-badge" style="align-self: flex-start; margin-bottom: 0.35rem;">Arquitetura e mecânica</span>';
            return `
          <article class="case-portfolio-card" data-case-filters="${filterList}" data-case-sector="${sector.id}">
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
              ${evidenceBadge}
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
  const phase = getCampaignPhase(NATAL_PREMIADO_2026);
  const isRegistrationOpen = phase.phase === 'participation_active';

  return `
    <!-- Hero Participe (Escolha Direta Sem Duplicidade de Abas) -->
    ${renderEditorialHero({
      slug: 'participe-jornada-mobile-comprovante',
      alt: 'Consumidor segurando smartphone ao lado de comprovante fiscal de compra e sacola de varejo para registro na campanha',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Escolha abaixo o seu caminho direto: ${isRegistrationOpen ? 'cadastre comprovantes de compras do <strong>Natal Premiado 2026</strong> até <strong>25/12/2026 às 23h59</strong> (horário de Brasília)' : 'acompanhe a apuração oficial do <strong>Natal Premiado 2026</strong>'} ou planeje uma promoção regulamentada para a sua empresa.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="#consumidor" class="btn btn--primary" data-track="participe_anchor_consumidor" data-track-label="Participe: Cadastrar minha compra">
              ${isRegistrationOpen ? 'Cadastrar minha compra' : 'Acompanhar Natal Premiado 2026'} <span aria-hidden="true">→</span>
            </a>
            <a href="#lojista" class="btn btn--secondary" data-track="participe_anchor_lojista" data-track-label="Participe: Planejar uma campanha">
              Planejar uma campanha <span aria-hidden="true">→</span>
            </a>
          </div>`
    })}

    <!-- Caminho 1: Cadastrar minha compra (Sempre visível, sem abas ocultas) -->
    <section class="section surface-light" id="consumidor">
      <div class="container">
        <div class="split-layout">
          <div>
            <h2>${isRegistrationOpen ? 'Cadastrar minha compra no Natal Premiado 2026' : 'Acompanhar apuração do Natal Premiado 2026'}</h2>
            <p>
              ${isRegistrationOpen
                ? `Se você realizou compras a partir de <strong>${NATAL_PREMIADO_2026.rules.minimumPurchaseValue}</strong> em uma das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes entre <strong>01/12/2026 e 25/12/2026</strong>, siga as etapas oficiais abaixo:`
                : `As compras e cadastros da edição 2026 encerraram às 23h59 de 25/12/2026 (horário de Brasília). Confira o calendário oficial de sorteio e apuração abaixo:`}
            </p>

            <ol class="step-timeline">
              <li class="step-item">
                <span class="step-badge">1</span>
                <div class="step-body">
                  <h3>Faça compras a partir de R$ 50,00 em empresa participante</h3>
                  <p>${NATAL_PREMIADO_2026.rules.luckyNumberRule}. Documentos aceitos: <strong>${NATAL_PREMIADO_2026.rules.acceptedDocuments}</strong>.</p>
                </div>
              </li>
              <li class="step-item">
                <span class="step-badge">2</span>
                <div class="step-body">
                  <h3>Acesse o portal oficial ou escaneie o QR Code da loja</h3>
                  <p>Entre em <a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;" data-track="portal_access_click" data-track-label="participe_step_register">natalpremiado.promoclicks.com.br/novo-cadastro ↗</a> para criar sua conta, ou acesse sua conta existente no portal.</p>
                </div>
              </li>
              <li class="step-item">
                <span class="step-badge">3</span>
                <div class="step-body">
                  <h3>Envie o comprovante até 25/12/2026 às 23h59 (Brasília)</h3>
                  <p>O envio do comprovante observa os limites de números da sorte por CPF definidos para cada empresa participante no regulamento oficial.</p>
                </div>
              </li>
              <li class="step-item">
                <span class="step-badge">4</span>
                <div class="step-body">
                  <h3>Acompanhe a extração (30/12) e a apuração (04/01/2027)</h3>
                  <p>Extração pela Loteria Federal em <strong>30/12/2026</strong> e apuração oficial em <strong>04/01/2027 às 18h00</strong>. O resultado será divulgado no portal após verificação e confirmação do contemplado.</p>
                </div>
              </li>
            </ol>

            <div class="cta-group" style="margin-top: 2rem;">
              ${isRegistrationOpen
                ? `<a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="participe_btn_cadastrar">Cadastrar minha compra <span aria-hidden="true">↗</span></a>
              <a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="participe_btn_login">Já tenho cadastro <span aria-hidden="true">↗</span></a>`
                : `<a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="participe_btn_apuracao">Acompanhar apuração no portal <span aria-hidden="true">↗</span></a>`}
              <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="participe_btn_regulamento">Ver regulamento oficial <span aria-hidden="true">↗</span></a>
              <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="participe_btn_suporte">Suporte ao consumidor <span aria-hidden="true">↗</span></a>
              <a href="/a-promoclicks-e-confiavel/" class="btn btn--outline">A PromoClicks é confiável? <span aria-hidden="true">→</span></a>
            </div>
          </div>

          <div>
            <article class="card card--featured">
              <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
              <h3>O que conferir antes de cadastrar</h3>
              <ul class="check-list">
                <li><strong>Guarde o comprovante original:</strong> o documento fiscal ou comprovante POS original pode ser exigido na validação de entrega do prêmio.</li>
                <li><strong>Formato da premiação:</strong> ${NATAL_PREMIADO_2026.prizes.mainPrizeDescription} (${NATAL_PREMIADO_2026.rules.extraPrizeNote}).</li>
                <li><strong>Limites por CPF por estabelecimento:</strong> ${NATAL_PREMIADO_2026.rules.cpfLimitsNote}</li>
                <li><strong>Atendimento oficial ao participante:</strong> dúvidas devem ser enviadas para <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a> ou pelo <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Atendimento do portal ↗</a>.</li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- Caminho 2: Planejar uma campanha para minha empresa -->
    <section class="section surface-warm" id="lojista">
      <div class="container">
        <div class="split-layout">
          <div>
            <h2>Planejar uma campanha para a sua empresa</h2>
            <p>
              A edição <strong>Natal Premiado 2026</strong> já teve a adesão de empresas encerrada com ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes. Para entrar na próxima edição coletiva ou estruturar uma promoção exclusiva sob medida, veja as 4 etapas:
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
                  <p>Após a aprovação regulatória e validação cadastral, configuramos o hotsite da campanha, a URL dedicada da loja e os materiais de divulgação com QR Code.</p>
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
              <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="Participe: Solicitar proposta comercial">
                Solicitar proposta comercial <span aria-hidden="true">→</span>
              </a>
              <a href="/calculadora-roi/" class="btn btn--outline">Simular cenário na Calculadora de ROI <span aria-hidden="true">→</span></a>
              <a href="/natal-premiado/" class="btn btn--outline">Ver Natal Premiado 2026 <span aria-hidden="true">→</span></a>
            </div>
          </div>

          <div>
            <article class="card card--featured">
              <div class="card-icon-top">${renderBenefitIcon('store')}</div>
              <h3>O que preparar para o briefing da sua campanha</h3>
              <ul class="check-list">
                <li>CNPJ ativo e Razão Social da empresa promotora ou participante</li>
                <li>Nome Fantasia e endereço dos estabelecimentos envolvidos</li>
                <li>Objetivo principal (aumento de ticket médio, fluxo ou giro de produtos)</li>
                <li>E-mail e contato do responsável comercial</li>
                <li>Previsão de janela promocional (considerando prazos legais na SPA/MF)</li>
                <li>Identidade visual e logotipo para aplicação no ambiente digital</li>
              </ul>
            </article>

            <div class="exclusive-cta-callout" role="complementary" aria-label="Campanhas Exclusivas" style="margin-top: 1.5rem;">
              <div class="exclusive-cta-callout__content">
                <h3 class="exclusive-cta-callout__title">Deseja uma campanha exclusiva apenas para a sua rede?</h3>
                <p class="exclusive-cta-callout__desc">Desenvolvemos mecânicas exclusivas sob medida, tecnologia dedicada e gestão integral na SPA/MF para marcas e indústrias.</p>
              </div>
              <a href="/servicos/campanhas-exclusivas/" class="btn btn--primary" style="margin-top: 0.75rem;">Acessar Campanhas Exclusivas <span aria-hidden="true">→</span></a>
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
    <!-- Hero Contato (Seleção de Perfil logo no início) -->
    ${renderEditorialHero({
      slug: 'hero-contato',
      alt: 'Recepção executiva de atendimento consultivo da PromoClicks em São Paulo',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Escolha primeiro o seu perfil para seguir pelo canal correto: <strong>empresas e lojistas</strong> (proposta comercial em 2 etapas) ou <strong>consumidores participantes</strong> (suporte direto do Natal Premiado 2026).
        </p>
        <div class="cta-group cta-group--centered">
          <a href="#formulario-comercial" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="contato_hero_empresa">
            Sou empresa — Solicitar proposta <span aria-hidden="true">→</span>
          </a>
          <a href="#suporte-consumidor" class="btn btn--secondary" data-track="portal_access_click" data-track-label="contato_hero_consumidor">
            Sou consumidor — Suporte Natal Premiado <span aria-hidden="true">→</span>
          </a>
        </div>`
    })}

    <!-- Seleção de Perfil e Fluxo Transparente -->
    <section class="section surface-light">
      <div class="container">
        <div class="contact-profile-selector" role="region" aria-label="Selecione seu perfil antes de preencher">
          <p class="contact-profile-selector__label"><strong>Comece selecionando seu perfil:</strong></p>
          <div class="contact-profile-selector__btns" role="group" aria-label="Atalhos de perfil de atendimento">
            <button type="button" class="clients-filter-btn is-active" data-contact-profile-pick="Lojista" aria-pressed="true">Lojista / Comércio</button>
            <button type="button" class="clients-filter-btn" data-contact-profile-pick="Marca ou Rede" aria-pressed="false">Marca / Rede / Indústria</button>
            <button type="button" class="clients-filter-btn" data-contact-profile-pick="Parceiro" aria-pressed="false">Parceiro / Agência / CDL</button>
            <button type="button" class="clients-filter-btn" data-contact-profile-pick="Consumidor" aria-pressed="false">Consumidor Participante</button>
          </div>
          <div class="notice-banner" id="contact-consumer-callout" role="region" aria-label="Canal exclusivo para consumidores" style="margin-top: 1rem;" hidden>
            <strong>Atendimento direto para participantes do Natal Premiado 2026:</strong>
            Você não precisa preencher o briefing comercial abaixo. Acesse o <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 700;" data-track="portal_access_click" data-track-label="contato_callout_portal">Atendimento no portal oficial ↗</a>, envie e-mail para <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 700;">${NATAL_PREMIADO_2026.consumerSupportEmail} ↗</a> ou consulte o <a href="/regulamento/" style="text-decoration: underline;">Regulamento →</a>.
          </div>
        </div>

        <div class="contact-layout" style="margin-top: 2rem;">
          <!-- Coluna do Formulário Comercial (1. Preparar resumo -> 2. Enviar por e-mail) -->
          <div class="form-card" id="formulario-comercial">
            <div class="contact-stepper" aria-label="Etapas do atendimento por resumo">
              <span class="contact-stepper__step is-current">1. Preparar resumo</span>
              <span aria-hidden="true">→</span>
              <span class="contact-stepper__step">2. Enviar por e-mail</span>
            </div>
            <h2 style="font-size: 1.65rem; margin-bottom: 0.35rem;">Preparar resumo para proposta comercial</h2>
            <p style="font-size: 0.98rem; margin-bottom: 1.25rem;">
              <strong>Atenção:</strong> preencher e clicar em “Preparar resumo” <strong>não conclui o envio automaticamente</strong>. O resumo é gerado apenas no seu navegador para você conferir e clicar na <strong>Etapa 2 (Enviar por E-mail)</strong> ou enviar pelo WhatsApp.
            </p>

            <form id="contact-form" novalidate
              toolname="solicitar_proposta_campanha"
              tooldescription="Prepara resumo de solicitação comercial para campanhas promocionais coletivas ou exclusivas da PromoClicks.">
              <div class="form-grid">
                <div class="form-field form-field--full">
                  <label for="field-perfil">Seu perfil <span class="req" aria-hidden="true">*</span></label>
                  <select id="field-perfil" name="perfil" class="form-control" required toolparamdescription="Perfil do interessado: Lojista, Marca ou Rede, Parceiro ou Consumidor">
                    <option value="Lojista" selected>Lojista / Estabelecimento Comercial</option>
                    <option value="Marca ou Rede">Gestor de Marca / Rede / Shopping / Indústria</option>
                    <option value="Parceiro">Agência / Associação / Parceiro Comercial</option>
                    <option value="Consumidor">Consumidor Participante (dúvida sobre Natal Premiado)</option>
                  </select>
                </div>

                <div class="form-field">
                  <label for="field-nome">Nome completo <span class="req" aria-hidden="true">*</span></label>
                  <input type="text" id="field-nome" name="nome" class="form-control" placeholder="Seu nome e sobrenome" autocomplete="name" required toolparamdescription="Nome completo do responsável comercial, lojista ou contato">
                </div>

                <div class="form-field">
                  <label for="field-email">E-mail profissional ou de contato <span class="req" aria-hidden="true">*</span></label>
                  <input type="email" id="field-email" name="email" class="form-control" placeholder="voce@empresa.com.br" autocomplete="email" required toolparamdescription="E-mail profissional ou corporativo para recebimento da proposta e contato">
                </div>

                <div class="form-field">
                  <label for="field-telefone">Telefone / WhatsApp com DDD <span class="req" aria-hidden="true">*</span></label>
                  <input type="tel" id="field-telefone" name="telefone" class="form-control" placeholder="(00) 00000-0000" autocomplete="tel" required toolparamdescription="Telefone celular ou WhatsApp com DDD para contato direto">
                </div>

                <div class="form-field">
                  <label for="field-assunto">Assunto principal <span class="req" aria-hidden="true">*</span></label>
                  <select id="field-assunto" name="assunto" class="form-control" required toolparamdescription="Assunto da solicitação: Experimente Gratis, Campanha Coletiva, Campanha Exclusiva, Inteligência de Dados, Parceria Comercial ou Dúvida de Consumidor">
                    <option value="Quero incluir minha empresa / loja em uma campanha" selected>Quero incluir minha empresa / loja em uma campanha</option>
                    <option value="Experimente Gratis">1 mês grátis de teste (solicitações até 31/01/2027)</option>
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
                      Entendo que este passo apenas prepara o resumo localmente e concordo com a <a href="/politica-de-privacidade/" style="text-decoration: underline; font-weight: 600;">Política de Privacidade (LGPD)</a>. <span class="req" aria-hidden="true">*</span>
                    </span>
                  </label>
                </div>
              </div>

              <div class="cta-group" style="margin-top: 1.5rem;">
                <button type="submit" class="btn btn--primary" style="width: 100%;">
                  Etapa 1: Preparar resumo (não envia ainda) <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>

            <!-- Painel de Retorno Transparente (Etapa 2 obrigatória) -->
            <div class="form-feedback" id="form-feedback" role="status" aria-live="polite" tabindex="-1" hidden>
              <h3>Etapa 1 concluída — falta enviar sua solicitação</h3>
              <p id="feedback-intro" style="font-size: 1rem; margin-bottom: 0.75rem;"></p>
              <div class="cta-group" style="margin-bottom: 1.25rem;">
                <a href="mailto:${SITE_CONFIG.channels.commercialEmail}" class="btn btn--primary" id="email-summary-btn" data-track="mailto_proposal_click" data-track-label="contato_enviar_email">
                  Etapa 2: Enviar por E-mail (${SITE_CONFIG.channels.commercialEmail}) <span aria-hidden="true">↗</span>
                </a>
                <button type="button" class="btn btn--outline" id="copy-summary-btn" data-track="contact_copy_summary" data-track-label="Copiar resumo do contato">
                  Copiar texto do resumo
                </button>
              </div>
              <p id="consumer-support-note" style="font-size: 0.9rem; margin-bottom: 0.75rem;" hidden>
                Para suporte do Natal Premiado 2026, utilize também o portal <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;" data-track="portal_access_click" data-track-label="contato_feedback_suporte">natalpremiado.promoclicks.com.br/contato ↗</a> (${NATAL_PREMIADO_2026.consumerSupportEmail}).
              </p>
              <p style="font-size: 0.9rem; margin-bottom: 0.5rem; color: var(--color-text-muted);">
                <strong>Resumo gerado localmente (nenhum dado foi transmitido pela web):</strong>
              </p>
              <pre class="summary-box" id="form-summary-box"></pre>
            </div>
          </div>

          <!-- Coluna de Canais Diretos e Separação do Suporte ao Consumidor -->
          <div>
            <h2>Canais diretos separados por necessidade</h2>
            <p>
              Para garantir atendimento objetivo, mantemos os canais comerciais para empresas separados do suporte aos consumidores participantes.
            </p>

            <div class="card" style="margin-top: 1.25rem; background: var(--color-surface); border-left: 4px solid var(--color-brand-red);">
              <h3 style="font-size: 1.15rem; margin-bottom: 0.75rem;">Atendimento Comercial (Empresas e Lojistas)</h3>
              <p style="font-size: 0.95rem; margin-bottom: 0.5rem;">
                <strong>Telefone / WhatsApp comercial:</strong>
                <a href="${getCommercialWhatsappUrl('Olá! Vim pela página de Contato da PromoClicks e gostaria de atendimento comercial.')}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;" data-track="whatsapp_click" data-track-label="contato_canal_whatsapp">${SITE_CONFIG.channels.whatsappCommercialDisplay} (WhatsApp) ↗</a>
                · <a href="tel:${SITE_CONFIG.channels.commercialPhoneTel}" style="text-decoration: underline;">Ligar agora</a>
              </p>
              <p style="font-size: 0.95rem; margin-bottom: 0.5rem;">
                <strong>E-mail comercial:</strong> <a href="mailto:${SITE_CONFIG.channels.commercialEmail}" style="color: var(--color-brand-red); font-weight: 600;" data-track="mailto_proposal_click" data-track-label="contato_canal_email">${SITE_CONFIG.channels.commercialEmail} ↗</a>
              </p>
              <p style="font-size: 0.95rem; margin-bottom: 0.5rem;">
                <strong>Horário operacional:</strong> ${SITE_CONFIG.channels.commercialHours}.
              </p>
              <p style="font-size: 0.95rem; margin-bottom: 0;">
                <strong>Instagram oficial:</strong> <a href="${SITE_CONFIG.socialInstagramUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;">${SITE_CONFIG.socialInstagram} ↗</a>
              </p>
            </div>

            <article class="card card--featured" id="suporte-consumidor" style="margin-top: 1.5rem;">
              <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
              <h3>Suporte ao Participante (Natal Premiado 2026)</h3>
              <p>
                Comprou em uma das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes e tem dúvida sobre cadastro de comprovante, números da sorte ou regras do <strong>${NATAL_PREMIADO_2026.certificateFull}</strong>? Use os canais exclusivos da campanha:
              </p>
              <ul class="check-list">
                <li><strong>Atendimento no portal:</strong> <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;" data-track="portal_access_click" data-track-label="contato_suporte_portal">natalpremiado.promoclicks.com.br/contato ↗</a></li>
                <li><strong>E-mail de suporte:</strong> <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail} ↗</a></li>
                <li><strong>Regulamento oficial:</strong> <a href="/regulamento/" style="text-decoration: underline;">Consultar resumo e PDF oficial →</a></li>
              </ul>
            </article>

            <div class="notice-banner" role="note" style="margin-top: 1.5rem;">
              <strong>Segurança ao Participante:</strong>
              Nenhuma taxa é cobrada de consumidores para participar ou receber prêmios contemplados em campanhas operadas pela PromoClicks.
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function getPoliticaPrivacidadeContent() {
  const h1 = SITE_CONFIG.routes['/politica-de-privacidade/'].h1;
  return `
    ${renderEditorialHero({
      slug: 'hero-glossario',
      alt: 'Biblioteca jurídica e de governança corporativa dedicada à conformidade LGPD',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Estrutura institucional dedicada à transparência sobre o tratamento de dados pessoais no site da PromoClicks e nos ambientes de campanhas promocionais.
        </p>`
    })}

    <section class="section surface-light">
      <div class="container">
        <div class="legal-document">
          <h2 style="margin-top: 0;">Resumo de Governança e Canais LGPD</h2>
          <div class="cards-grid cards-grid--3" style="margin: 1rem 0 2rem;">
            <article class="card card--featured">
              <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
              <h3>Responsável (Controlador)</h3>
              <p><strong>BIG DATA HELIX TECNOLOGIA LTDA</strong><br>CNPJ 26.702.873/0001-30 · São Paulo/SP</p>
            </article>
            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
              <h3>Canal de Privacidade / DPO</h3>
              <p><a href="mailto:${SITE_CONFIG.channels.commercialEmail}?subject=Requisicao%20LGPD%20-%20PromoClicks" style="color: var(--color-brand-red); font-weight: 600;">${SITE_CONFIG.channels.commercialEmail} ↗</a><br>Ou <a href="/contato/?assunto=Outro+Assunto" style="text-decoration: underline;">página de Contato →</a></p>
            </article>
            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
              <h3>Portal de Promoções (Natal Premiado)</h3>
              <p>Dados de cupons cadastrados em <code>natalpremiado.promoclicks.com.br</code> são atendidos via <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail} ↗</a> e regidos pelo <a href="/regulamento/" style="text-decoration: underline;">Regulamento →</a>.</p>
            </article>
          </div>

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
    ${renderEditorialHero({
      slug: 'quem-somos-governanca-estrategia-dados',
      alt: 'Ambiente institucional de governança e termos de utilização da plataforma PromoClicks',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Regras de utilização, propriedade intelectual da marca PromoClicks e limites de responsabilidade sobre informações preliminares de campanhas.
        </p>`
    })}

    <section class="section surface-light">
      <div class="container">
        <div class="legal-document">
          <div class="notice-banner" role="note" style="margin-bottom: 2rem;">
            <strong>Versão 1.1 · Vigência atualizada em 17/12/2026 — Site Institucional vs. Regras da Campanha:</strong>
            Estes Termos regem exclusivamente a navegação neste site institucional (<code>promoclicks.com.br</code>). As regras de participação, prazos, prêmios e sorteios do <strong>Natal Premiado 2026 (${NATAL_PREMIADO_2026.certificateFull})</strong> constam exclusivamente no <a href="/regulamento/" style="color: var(--color-brand-red); font-weight: 700;">Regulamento Oficial da Campanha →</a> (e no <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">portal oficial ↗</a>).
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
    ${renderEditorialHero({
      slug: 'blog-regulamentacao-spa-compliance',
      alt: 'Governança jurídica e documentação oficial de promoções regulamentadas perante a SPA/MF',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Página de encaminhamento ao documento oficial do Natal Premiado 2026, autorizado perante a Secretaria de Prêmios e Apostas do Ministério da Fazenda (${NATAL_PREMIADO_2026.certificateFull}).
        </p>
        <div class="cta-group cta-group--centered">
          <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
            Abrir Regulamento Oficial no Portal <span aria-hidden="true">↗</span>
          </a>
          <a href="${NATAL_PREMIADO_2026.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
            Acessar PDF Oficial do Regulamento <span aria-hidden="true">↗</span>
          </a>
        </div>`
    })}

    <section class="section surface-light">
      <div class="container">
        <div class="legal-document">
          <div class="notice-banner" role="region" aria-label="Autorização oficial SPA/MF" style="margin-bottom: 2rem;">
            <strong>Documento Oficial Publicado — ${NATAL_PREMIADO_2026.certificateFull}</strong>
            O regulamento integral, a relação das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes (CNPJ e endereço), os limites individuais de números da sorte por CPF e as regras completas de sorteio e apuração estão disponíveis no portal oficial <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 600;">${NATAL_PREMIADO_2026.regulationUrl} ↗</a> e em <a href="${NATAL_PREMIADO_2026.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 600;">Regulamento.pdf ↗</a>. Em caso de divergência, prevalece sempre o texto integral do regulamento homologado pela SPA/MF.
          </div>

          <h2>Quadro Resumido da Edição Oficial (Natal Premiado 2026)</h2>
          <p>
            Principais parâmetros conferidos no regulamento oficial em <strong>${NATAL_PREMIADO_2026.lastReviewedAt.split('-').reverse().join('/')}</strong>:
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
                  <td><strong>Promotora e Participantes</strong></td>
                  <td>${NATAL_PREMIADO_2026.promoterLegalName} (CNPJ ${NATAL_PREMIADO_2026.promoterCnpj}) + ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes (adesão de empresas encerrada)</td>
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
                  <td><a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="text-decoration: underline;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a> · <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Fale Conosco no portal ↗</a></td>
                  <td>Cláusula 11.4</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="cta-group" style="margin-top: 2rem;">
            <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="regulamento_portal">Ler Regulamento Completo no Portal <span aria-hidden="true">↗</span></a>
            <a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="regulamento_cadastro">Cadastrar minha compra <span aria-hidden="true">↗</span></a>
            <a href="/natal-premiado/" class="btn btn--outline">Voltar para Natal Premiado 2026 <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function get404Content() {
  const h1 = SITE_CONFIG.routes['/404.html'].h1;
  return `
    ${renderEditorialHero({
      slug: 'hero-psicologia-jogos',
      alt: 'Arte arquitetônica abstrata em tons vermelhos e dourados da identidade visual PromoClicks',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          O link que você acessou pode ter sido movido ou digitado incorretamente. Utilize os atalhos abaixo para continuar navegando pelas páginas oficiais da PromoClicks.
        </p>
        <div class="cta-group cta-group--centered">
          <a href="/" class="btn btn--primary">Voltar para a Página Inicial <span aria-hidden="true">→</span></a>
          <a href="/natal-premiado/" class="btn btn--secondary">Ver Natal Premiado 2026</a>
          <a href="/contato/" class="btn btn--outline">Falar com a PromoClicks <span aria-hidden="true">→</span></a>
        </div>`
    })}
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
    ${renderEditorialHero({
      slug: 'hero-varejo-inteligencia-promocional',
      alt: 'Varejo brasileiro contemporâneo simbolizando guias e inteligência de promoções comerciais',
      extraClasses: 'blog-hero',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Artigos técnicos e análises aprofundadas sobre o mercado de promoções comerciais no Brasil: regulamentação SPA/MF, campanhas comunitárias e coletivas, psicologia dos jogos no varejo, adimplência premiada e aplicação por segmento.
        </p>

        <div class="blog-filter-bar" role="group" aria-label="Filtrar artigos do blog por categoria">
          <button type="button" class="blog-filter-pill is-active" data-blog-filter="todos" aria-pressed="true">Todos (${BLOG_POSTS.length})</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="segmentos" aria-pressed="false">Por Segmento (${BLOG_POSTS.filter((p) => p.categorySlug === 'segmentos').length})</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="compliance" aria-pressed="false">Legislação &amp; SPA/MF</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="estrategia" aria-pressed="false">Coletivas &amp; Comunitárias</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="gamificacao" aria-pressed="false">Gamificação &amp; Psicologia</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="varejo" aria-pressed="false">Adimplência &amp; Varejo</button>
        </div>`
    })}

    <!-- Grid de Artigos -->
    <section class="section surface-light">
      <div class="container">
        <!-- Percursos Recomendados por Objetivo (1 destaque curado por intenção) -->
        <div class="blog-tracks-section" aria-label="Percursos recomendados de leitura por objetivo">
          <div class="section-header" style="margin-bottom: 1.25rem;">
            <div>
              <h2>Comece pelo seu objetivo</h2>
            </div>
            <p>Quatro leituras de entrada selecionadas para orientar sua decisão sem precisar percorrer todos os artigos.</p>
          </div>
          <div class="cards-grid cards-grid--4" style="margin-bottom: 2.25rem;">
            <article class="card card--featured">
              <span class="client-evidence-badge client-evidence-badge--metrics">1. Como começar</span>
              <h3 style="margin-top: 0.5rem;">Escolher o modelo de campanha</h3>
              <p>Compare campanhas coletivas e exclusivas com matriz de decisão e cenários práticos.</p>
              <a href="/blog/campanhas-coletivas-vs-exclusivas-qual-escolher/" class="card-link">Ler guia de entrada <span aria-hidden="true">→</span></a>
            </article>
            <article class="card">
              <span class="client-evidence-badge">2. Regras e SPA/MF</span>
              <h3 style="margin-top: 0.5rem;">Como solicitar autorização</h3>
              <p>Prazos no SCPC, taxas GRU, Lei nº 5.768/71 e regras de premiação sem dinheiro em espécie.</p>
              <a href="/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/" class="card-link">Ler guia regulatório <span aria-hidden="true">→</span></a>
            </article>
            <article class="card">
              <span class="client-evidence-badge">3. Estratégia e PDV</span>
              <h3 style="margin-top: 0.5rem;">Elevar ticket e medir recompra</h3>
              <p>Como estruturar gamificação no caixa e medir ticket médio controlando sazonalidade.</p>
              <a href="/blog/gamificacao-no-pdv-aumento-ticket-medio-engajamento/" class="card-link">Ler guia de PDV <span aria-hidden="true">→</span></a>
            </article>
            <article class="card">
              <span class="client-evidence-badge">4. Por setor</span>
              <h3 style="margin-top: 0.5rem;">Aplicar ao seu segmento</h3>
              <p>Índice por frequência de compra e ticket ligando 6 guias setoriais à calculadora de ROI.</p>
              <a href="/blog/promocoes-comerciais-aplicadas-por-segmento-varejo/" class="card-link">Abrir índice de setores <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </div>

        <div class="blog-hub-tools">
          <p class="blog-hub-count" data-blog-count>Exibindo ${BLOG_POSTS.length} guias editoriais completos</p>
          <a href="/glossario/" class="btn btn--outline btn--sm">Abrir Glossário SPA/MF (${GLOSSARY_TERMS.length} termos) <span aria-hidden="true">→</span></a>
        </div>

        <aside class="blog-glossary-banner" aria-label="Glossário de termos promocionais">
          <div class="blog-glossary-banner__content">
            <h2>Precisa consultar definições rápidas da SPA/MF, Lei nº 5.768/71, SCPC ou GRU?</h2>
            <p>Acesse nosso glossário com ${GLOSSARY_TERMS.length} termos estruturados para esclarecer dúvidas frequentes sobre legislação, bets vs. promoções e operação no PDV.</p>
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

function injectAfterTakeawaysAndSupplement(contentHtml, aiBarHtml, supplementHtml) {
  let out = contentHtml || '';
  if (aiBarHtml) {
    const marker = '<div class="article-takeaways">';
    const startIdx = out.indexOf(marker);
    if (startIdx !== -1) {
      const closeIdx = out.indexOf('</div>', startIdx);
      if (closeIdx !== -1) {
        const insertPos = closeIdx + '</div>'.length;
        out = `${out.slice(0, insertPos)}\n${aiBarHtml}\n${out.slice(insertPos)}`;
      } else {
        out = `${out}\n${aiBarHtml}`;
      }
    } else {
      out = `${out}\n${aiBarHtml}`;
    }
  }
  if (supplementHtml) {
    const ctaMarker = '<div class="article-cta-box">';
    const ctaIdx = out.lastIndexOf(ctaMarker);
    if (ctaIdx !== -1) {
      out = `${out.slice(0, ctaIdx)}\n${supplementHtml}\n${out.slice(ctaIdx)}`;
    } else {
      out = `${out}\n${supplementHtml}`;
    }
  }
  return out;
}

export function getBlogPostContent(slug) {
  const post = getBlogPostBySlug(slug);
  if (!post) throw new Error(`Artigo de blog não encontrado para o slug: ${slug}`);

  const supplementHtml = BLOG_SUPPLEMENTS[slug] || '';
  const composedContentHtml = injectAfterTakeawaysAndSupplement(
    post.contentHtml || '',
    renderAiSummaryBar(post),
    supplementHtml
  );
  const sections = extractArticleSections(composedContentHtml);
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
      ${renderEditorialHero({
        slug: post.coverImage.slug,
        alt: post.coverImage.alt,
        tag: 'header',
        extraClasses: 'blog-article-hero',
        bodyHtml: `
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
              <span>Publicado em: </span>
              <strong><time datetime="${post.publishedAt}">${formatIsoDatePtBr(post.publishedAt)}</time></strong>
            </div>
            <div>
              <span>Atualizado em: </span>
              <strong><time datetime="${post.updatedAt}">${formatIsoDatePtBr(post.updatedAt)}</time> · ${post.readingTime}</strong>
            </div>
          </div>`
      })}

      <!-- Conteúdo do Artigo com Menu Sticky e Banner Lateral (Resposta e Evidência primeiro; barra IA após o resumo) -->
      <section class="section surface-light">
        <div class="container blog-article-layout">
          <div class="blog-article-main">
            ${composedContentHtml}
            ${renderArticleEntitiesStrip(post)}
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
    <article id="${item.id}" class="glossary-card" data-glossary-letter="${item.letter}" data-glossary-term="${item.term} ${item.category} ${item.shortDefinition} ${item.legalBasis || ''} ${item.detailedDefinition} ${item.retailExample || ''}">
      <div class="glossary-card__head">
        <span class="glossary-card__cat">${item.category}</span>
        <button type="button" class="glossary-copy-anchor" data-glossary-copy="${SITE_CONFIG.baseUrl}${item.dedicatedPath || `/glossario/#${item.id}`}" aria-label="Copiar link direto para o termo ${item.term}"># Link direto</button>
      </div>
      <h2 class="glossary-card__term"><a href="${item.dedicatedPath || `#${item.id}`}" class="glossary-term-anchor">${item.term}</a></h2>
      <p class="glossary-card__short">${item.shortDefinition}</p>
      ${item.legalBasis ? `<p class="glossary-card__legal"><strong>Base legal:</strong> ${item.legalBasis}</p>` : ''}
      <p class="glossary-card__detail">${item.detailedDefinition}</p>
      ${item.retailExample ? `<p class="glossary-card__example"><strong>Exemplo prático no varejo:</strong> ${item.retailExample}</p>` : ''}
      <div class="glossary-card__links">
        <span class="glossary-links-label">Aplicação prática:</span>
        ${item.dedicatedPath ? `<a href="${item.dedicatedPath}" class="glossary-dedicated-link"><strong>Guia completo do termo →</strong></a>` : ''}
        <a href="${item.relatedArticlePath}">${item.relatedArticleLabel} →</a>
        <a href="${item.relatedServicePath}">${item.relatedServiceLabel} →</a>
        ${item.externalUrl ? `<a href="${item.externalUrl}" target="_blank" rel="noopener noreferrer">Fonte oficial ↗</a>` : ''}
      </div>
    </article>
  `).join('');

  const featuredTermsHtml = GLOSSARY_DEDICATED_TERMS.map((tp) => {
    const base = GLOSSARY_TERMS.find((t) => t.id === tp.termId);
    return `
      <a href="${tp.path}" class="card glossary-pillar-card">
        <span class="glossary-card__cat">Página dedicada</span>
        <h3>${base ? base.term : tp.h1}</h3>
        <p>${base ? base.shortDefinition : tp.description}</p>
        <span class="card-link">Ler definição aprofundada <span aria-hidden="true">→</span></span>
      </a>`;
  }).join('');

  return `
    ${renderEditorialHero({
      slug: 'hero-glossario',
      alt: 'Biblioteca de referência executiva sobre regulamentação SPA/MF e promoções comerciais',
      extraClasses: 'glossary-hero',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Definições técnicas completas, fundamentação na Lei nº 5.768/71 e exemplos práticos no varejo sobre Secretaria de Prêmios e Apostas (SPA/MF), Taxa GRU, SCPC, campanhas coletivas, comunitárias, gamificação no PDV e adimplência premiada.
        </p>
        ${renderTimeStampBar(GLOSSARY_PUBLISHED_AT, GLOSSARY_UPDATED_AT, `${GLOSSARY_TERMS.length} termos aprofundados`)}
        <div class="glossary-search-bar">
          <label for="glossary-search" class="sr-only">Buscar conceito no glossário</label>
          <input type="search" id="glossary-search" class="glossary-search-input" data-glossary-search placeholder="Buscar termo (ex.: SPA/MF, GRU, Comunitária, Adimplência, LGPD)...">
        </div>
        <div class="glossary-alpha-nav" role="group" aria-label="Filtrar termos por letra inicial">
          <button type="button" class="glossary-alpha-link is-active" data-glossary-alpha="ALL" aria-pressed="true">Todos (${GLOSSARY_TERMS.length})</button>
          ${letters.map((l) => `<button type="button" class="glossary-alpha-link" data-glossary-alpha="${l}" aria-pressed="false">${l}</button>`).join('')}
        </div>`
    })}

    <section class="section surface-warm" aria-labelledby="termos-mais-buscados-titulo">
      <div class="container">
        <div class="section-header" style="margin-bottom: 1.5rem;">
          <div>
            <h2 id="termos-mais-buscados-titulo">Guias individuais dos 4 termos mais buscados</h2>
          </div>
          <p class="section-lede">Páginas dedicadas com base legal detalhada, checklists práticos e perguntas frequentes sobre as principais dúvidas da regulamentação promocional.</p>
        </div>
        <div class="cards-grid cards-grid--2">
          ${featuredTermsHtml}
        </div>
      </div>
    </section>

    <section class="section surface-light">
      <div class="container">
        <div class="blog-hub-tools">
          <p class="blog-hub-count" data-glossary-count>${GLOSSARY_TERMS.length} termos encontrados</p>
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

export function getGlossaryTermPageContent(slug) {
  const termPage = getDedicatedGlossaryTermBySlug(slug);
  if (!termPage) return '';
  const termData = GLOSSARY_TERMS.find((t) => t.id === termPage.termId);
  const siblingTerms = GLOSSARY_DEDICATED_TERMS.filter((t) => t.slug !== slug);

  return `
    ${renderEditorialHero({
      slug: 'hero-glossario',
      alt: `Guia de referência do Glossário PromoClicks sobre ${termData ? termData.term : termPage.h1}`,
      extraClasses: 'glossary-hero',
      bodyHtml: `
        <h1>${termPage.h1}</h1>
        <p class="lead">${termPage.lead}</p>
        ${renderTimeStampBar(termPage.publishedAt, termPage.updatedAt, `Revisão editorial: ${SITE_CONFIG.ceo.name}`)}
        <div class="cta-group cta-group--centered">
          <a href="${termData ? termData.relatedArticlePath : '/blog/'}" class="btn btn--primary">${termData ? termData.relatedArticleLabel : 'Ler artigos do Blog'} <span aria-hidden="true">→</span></a>
          <a href="/glossario/" class="btn btn--secondary">Ver todos os ${GLOSSARY_TERMS.length} termos</a>
        </div>`
    })}

    <section class="section surface-light">
      <div class="container glossary-term-container">
        <div class="article-takeaways">
          <h2>Definição direta e base legal</h2>
          <p><strong>${termData ? termData.shortDefinition : termPage.description}</strong></p>
          ${termData && termData.legalBasis ? `<p><strong>Base legal:</strong> ${termData.legalBasis}</p>` : ''}
          ${termData && termData.detailedDefinition ? `<p>${termData.detailedDefinition}</p>` : ''}
          ${termData && termData.retailExample ? `<p><strong>Exemplo prático no varejo:</strong> ${termData.retailExample}</p>` : ''}
        </div>

        <div class="card" style="margin-bottom: 2rem;">
          <h2>Pontos essenciais para gestores e lojistas</h2>
          <ul class="check-list">
            ${termPage.checklist.map((item) => `<li>${item}</li>`).join('\n            ')}
          </ul>
        </div>

        <div class="article-prose">
          ${termPage.sections
            .map(
              (sec) => `
          <h2>${sec.heading}</h2>
          ${sec.bodyHtml}`
            )
            .join('\n')}
        </div>

        <div class="glossary-faq-wrap" style="margin-top: 2.25rem;">
          <h2>Perguntas frequentes sobre ${termData ? termData.term : termPage.h1}</h2>
          <div class="article-faq">
            ${termPage.faqs
              .map(
                (faq) => `
              <div class="article-faq-item">
                <h3>${faq.question}</h3>
                <p>${faq.answer}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="card" style="margin-top: 2rem;">
          <h2>Outros termos aprofundados no Glossário PromoClicks</h2>
          <div class="cta-group" style="margin-top: 1rem;">
            ${siblingTerms
              .map((s) => `<a href="${s.path}" class="btn btn--outline btn--sm">${s.slug === 'spa-mf' ? 'SPA/MF' : s.slug === 'taxa-gru' ? 'Taxa GRU' : s.slug === 'scpc' ? 'SCPC' : 'Adimplência Premiada'} <span aria-hidden="true">→</span></a>`)
              .join('\n            ')}
            <a href="/glossario/" class="btn btn--outline btn--sm">← Glossário completo (${GLOSSARY_TERMS.length} termos)</a>
            ${termData && termData.externalUrl ? `<a href="${termData.externalUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Consultar fonte oficial ↗</a>` : ''}
          </div>
        </div>

        <div class="article-cta-box" style="margin: 2.25rem auto 0;">
          <h2>Precisa estruturar sua promoção dentro da Lei nº 5.768/71?</h2>
          <p>Compare modelos coletivos e exclusivos ou simule o retorno estimado na Calculadora de ROI da PromoClicks.</p>
          <div class="cta-group">
            <a href="/contato/?assunto=Planejar+Campanha" class="btn btn--primary">Solicitar proposta comercial <span aria-hidden="true">→</span></a>
            <a href="/calculadora-roi/" class="btn btn--outline">Abrir Calculadora de ROI <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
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
    ${renderEditorialHero({
      slug: 'hero-contato',
      alt: 'Ambiente executivo corporativo da PromoClicks em São Paulo',
      bodyHtml: `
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
        <div class="cta-group cta-group--centered">
          <a href="${ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="author_linkedin_click">
            Conectar no LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href="/quem-somos/" class="btn btn--secondary">Sobre a PromoClicks</a>
          <a href="/contato/?assunto=Quero+falar+com+a+diretoria+PromoClicks" class="btn btn--secondary">Contato comercial</a>
        </div>`
    })}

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
              Desenho de mecânicas coletivas com estrutura compartilhada para lojistas e projetos exclusivos sob medida para indústrias, redes de varejo e grandes marcas nacionais.
            </p>
          </article>
        </div>

        <div class="cards-grid cards-grid--2" style="margin-top: 1.5rem;">
          <article class="card">
            <h3>Projetos e Operações Assinadas</h3>
            <ul class="check-list">
              <li><strong>Dez/2016:</strong> fundação da <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ 26.702.873/0001-30) em São Paulo/SP.</li>
              <li><strong>Operações nacionais documentadas:</strong> <a href="/cases/urbano-alimentos/" style="text-decoration: underline;">Urbano Alimentos</a> (180 mil usuários únicos e 91 mil cadastros em 3 meses), <a href="/cases/ultrafarma/" style="text-decoration: underline;">Ultrafarma</a> (163 mil acessos e 101 mil cadastros em 3 meses) e <a href="/cases/sig-combibloc/" style="text-decoration: underline;">SIG Combibloc</a> (rastreamento unitário).</li>
              <li><strong>Dez/2026:</strong> condução da campanha coletiva <a href="/natal-premiado/" style="text-decoration: underline;">Natal Premiado 2026</a> (${NATAL_PREMIADO_2026.certificateFull}, ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes).</li>
            </ul>
          </article>
          <article class="card">
            <h3>Governança Editorial e Revisão Regulatória</h3>
            <p>
              <strong>Responsabilidade técnica:</strong> ${ceo.name} assina e revisa os guias operacionais do blog da PromoClicks sobre engenharia promocional, SCPC, Lei nº 5.768/71, Decreto nº 70.951/72 e LGPD, com conferência contra fontes oficiais do Ministério da Fazenda e da Caixa.
            </p>
            <p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 0;">
              <strong>Escopo de revisão:</strong> os conteúdos editoriais têm caráter informativo e técnico-operacional; enquadramentos jurídicos específicos de cada campanha são formalizados no protocolo individual ou coletivo junto à SPA/MF.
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
  const caseDates = getCaseDates(slug);
  const resultsRows = getCaseResultsTableRows(item);
  const decision = CASE_DECISION_NOTES[slug] || null;
  const decisionSectionHtml = decision
    ? `
    <section class="section ${hasBanners ? 'surface-light' : 'surface-warm'}" id="decisoes-operacionais">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>${decision.title}</h2>
          </div>
          <p class="section-lede">${decision.intro}</p>
        </div>
        ${Array.isArray(decision.rows) && Array.isArray(decision.columns)
          ? `<div class="table-wrapper">
          <table class="comparison-table">
            <thead>
              <tr>${decision.columns.map((c) => `<th scope="col">${c}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${decision.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('\n              ')}
            </tbody>
          </table>
        </div>`
          : ''}
        ${Array.isArray(decision.steps)
          ? `<div class="card">
          <ul class="check-list">
            ${decision.steps.map((step) => `<li>${step}</li>`).join('\n            ')}
          </ul>
        </div>`
          : ''}
        ${decision.note
          ? `<div class="notice-banner" role="note" style="margin-top: 1.25rem;">${decision.note}</div>`
          : ''}
      </div>
    </section>`
    : '';

  return `
    ${renderEditorialHero({
      slug: item.heroImageSlug,
      alt: item.heroImageAlt,
      bodyHtml: `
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
          ${renderTimeStampBar(caseDates.publishedAt, caseDates.updatedAt, `${item.segment} · ${item.serviceName}`)}
          <div class="cta-group cta-group--centered">
            <a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" class="btn btn--primary">Solicitar proposta para minha marca <span aria-hidden="true">→</span></a>
            <a href="${item.servicePath}" class="btn btn--secondary">Conhecer ${item.serviceName}</a>
          </div>`
    })}

    <section class="section surface-light" id="resultados-em-numeros" aria-labelledby="resultados-numeros-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="resultados-numeros-titulo">Resultados e dados operacionais em números — ${item.brandName}</h2>
          </div>
          <p class="section-lede">
            Síntese estruturada da operação promocional para <strong>${item.brandName}</strong>, separando indicadores quantitativos públicos, entregáveis operacionais e limites de confidencialidade (NDA).
          </p>
        </div>

        <div class="table-wrapper">
          <table class="comparison-table case-results-table">
            <thead>
              <tr>
                <th scope="col">Dimensão da Operação</th>
                <th scope="col">Dado / Entregável Documentado</th>
                <th scope="col">Contexto e Limite Metodológico</th>
              </tr>
            </thead>
            <tbody>
              ${resultsRows
                .map(
                  (r) => `
              <tr>
                <th scope="row">${r.indicator}</th>
                <td><strong>${r.value}</strong></td>
                <td>${r.detail}</td>
              </tr>`
                )
                .join('')}
            </tbody>
          </table>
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
    ${decisionSectionHtml}

    <section class="section ${hasBanners ? 'surface-warm' : 'surface-light'}">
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
    ${renderEditorialHero({
      slug: 'hero-calculadora-roi',
      alt: 'Mesa executiva de planejamento estratégico e retorno financeiro para campanhas de varejo',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Escolha o seu segmento ou informe o faturamento mensal, ticket médio e margem do seu negócio para simular o impacto estimado de vendas, margem extra, ROI e incremento de ticket médio.
        </p>`,
      belowCopyHtml: `
        <div class="notice-banner notice-banner--dark" role="note">
          <strong>Transparência Metodológica:</strong>
          Os valores iniciais correspondem a cenários ilustrativos por segmento com premissas editáveis (aumento de vendas padrão de ${ROI_DEFAULTS.salesLiftPct}%, margem de ${ROI_DEFAULTS.contributionMarginPct}%, valor simulado de ${fmtCurrency.format(ROI_DEFAULTS.planCost)}, ativações de ${ROI_DEFAULTS.ticketActivationPct}% e incremento no ticket de ${ROI_DEFAULTS.ticketLiftPct}%). O resultado é uma estimativa matemática que não garante faturamento futuro nem substitui proposta comercial formal.
        </div>`
    })}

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

export function getLinksBioContent() {
  const phase = getCampaignPhase(NATAL_PREMIADO_2026);
  const isRegistrationOpen = phase.phase === 'participation_active';
  const bioWhatsappUrl = getCommercialWhatsappUrl(
    'Olá! Vim pelo Link na Bio da PromoClicks (@promoclicks.oficial) e quero solicitar o mês grátis de teste (condição de Janeiro/2027).'
  );
  const bioWhatsappDirect = getCommercialWhatsappUrl(
    'Olá! Vim pelo Link na Bio da PromoClicks e gostaria de conversar com a equipe comercial.'
  );

  const bioIcon = (name) => {
    const map = {
      calculator: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/><line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/><line x1="8" y1="18" x2="12" y2="18"/><line x1="16" y1="18" x2="16.01" y2="18"/></svg>',
      users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      spark: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      chart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>',
      mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
      trophy: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
      news: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',
      shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
      fileCheck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>',
      user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      gift: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
      receipt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>',
      book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      glossary: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
      store: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/><path d="M10 20v-5h4v5"/></svg>'
    };
    return map[name] || map.store;
  };

  const groups = [
    {
      title: 'Promoções Ativas Agora',
      links: [
        {
          href: 'https://www.instagram.com/p/DgsK4kEiBc-/',
          external: true,
          icon: 'gift',
          title: 'TCL Brasil — 3 meses de YouTube Premium',
          sub: 'Na compra de uma TCL Google TV elegível · Envio da nota até 31/12/2026 (promotcl.com.br)',
          track: 'bio_promo_ativa_tcl'
        },
        {
          href: 'https://www.instagram.com/reels/Dc9siMTtUyE/',
          external: true,
          icon: 'trophy',
          title: 'Hadassa Viagens — Show de Prêmios BackTrip',
          sub: 'Benefícios, créditos de viagem e sorteios de viagens e cruzeiros (@oficialhadassaviagens)',
          track: 'bio_promo_ativa_hadassa'
        }
      ]
    },
    {
      title: 'Para Empresas & Lojistas',
      links: [
        {
          href: '/calculadora-roi/',
          icon: 'calculator',
          title: 'Simulador / Calculadora de ROI',
          sub: 'Compare margem adicional por real investido e ROI líquido em 24 segmentos',
          track: 'bio_roi'
        },
        {
          href: '/servicos/campanhas-coletivas/',
          icon: 'users',
          title: 'Campanhas Coletivas Regulamentadas',
          sub: 'Estrutura e premiação compartilhadas entre empresas participantes, com QR Code e página /SUALOJA',
          track: 'bio_coletivas'
        },
        {
          href: '/servicos/campanhas-exclusivas/',
          icon: 'spark',
          title: 'Campanhas Exclusivas para Marcas & Indústrias',
          sub: 'Projetos sob medida com gamificação, embalagem e auditoria SPA/MF',
          track: 'bio_exclusivas'
        },
        {
          href: '/servicos/inteligencia-de-dados/',
          icon: 'chart',
          title: 'Inteligência de Dados & Mapeamento de PDV',
          sub: 'Validação fiscal, prevenção de fraude e leitura de recompra',
          track: 'bio_dados'
        },
        {
          href: '/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva',
          icon: 'mail',
          title: 'Solicitar Proposta Comercial',
          sub: `Atendimento consultivo · ${SITE_CONFIG.channels.whatsappCommercialDisplay}`,
          track: 'bio_contato'
        }
      ]
    },
    {
      title: 'Natal Premiado 2026 & Regulamento',
      links: [
        {
          href: '/natal-premiado/',
          icon: 'gift',
          title: 'Natal Premiado 2026 — Regras e Datas Oficiais',
          sub: `${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes · Prêmio R$ 1.000 · ${NATAL_PREMIADO_2026.certificateNumber}`,
          track: 'bio_natal'
        },
        {
          href: NATAL_PREMIADO_2026.portalHomeUrl,
          external: true,
          icon: 'receipt',
          title: 'Já tenho cadastro — Entrar no Portal',
          sub: 'Consulte números da sorte, comprovantes e apuração oficial',
          track: 'portal_access_click'
        },
        {
          href: '/regulamento/',
          icon: 'fileCheck',
          title: 'Ver Regulamento e Suporte ao Participante',
          sub: 'Certificado SPA/MF, limites por CPF e datas da Loteria Federal',
          track: 'bio_regulamento'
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
          href: '/a-promoclicks-e-confiavel/',
          icon: 'shield',
          title: 'A PromoClicks é confiável? (CNPJ & SPA/MF)',
          sub: 'Verifique CNPJ 26.702.873/0001-30, compliance e guia antigolpe',
          track: 'bio_confiavel'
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
          icon: 'store',
          title: 'Acessar Site Institucional Completo',
          sub: 'promoclicks.com.br — Conheça todas as soluções e ferramentas',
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
          <a href="${bioWhatsappDirect}" target="_blank" rel="noopener noreferrer" class="bio-social-btn" aria-label="Falar no WhatsApp Comercial" data-track="whatsapp_click" data-track-label="bio_social_whatsapp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.07c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.69-.17 1.37z"/></svg>
          </a>
          <a href="${SITE_CONFIG.socialInstagramUrl}" target="_blank" rel="noopener noreferrer" class="bio-social-btn" aria-label="Instagram oficial @promoclicks.oficial" data-track="bio_social_instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="${SITE_CONFIG.ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="bio-social-btn" aria-label="LinkedIn do CEO Roberto Okada" data-track="bio_social_linkedin">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a href="mailto:${SITE_CONFIG.channels.commercialEmail}" class="bio-social-btn" aria-label="Enviar e-mail comercial para ${SITE_CONFIG.channels.commercialEmail}" data-track="mailto_proposal_click" data-track-label="bio_social_email">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </a>
          <button type="button" class="bio-social-btn" data-bio-copy="${SITE_CONFIG.baseUrl}/links/" aria-label="Copiar link desta página de bio">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </nav>
        <p class="bio-copy-status" data-bio-copy-status aria-live="polite" hidden></p>
      </header>

      <div class="bio-priority-stack">
        <a href="${isRegistrationOpen ? NATAL_PREMIADO_2026.registrationUrl : NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="bio-consumer-highlight" data-track="portal_access_click" data-track-label="bio_top_cadastrar_cupom">
          <span class="bio-link-card__icon">${bioIcon('receipt')}</span>
          <span class="bio-featured__body">
            <span class="bio-featured__badge bio-featured__badge--consumer">${isRegistrationOpen ? 'Natal Premiado 2026 · Aberto até 25/12 às 23h59' : 'Natal Premiado 2026 · Acompanhar apuração'}</span>
            <strong class="bio-featured__title">${isRegistrationOpen ? 'Cadastrar cupom de compra (Consumidores)' : 'Acompanhar apuração do Natal Premiado 2026'}</strong>
            <span class="bio-featured__desc">Compras a partir de R$ 50 nas ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes · ${NATAL_PREMIADO_2026.certificateNumber}.</span>
          </span>
          <span class="bio-featured__arrow" aria-hidden="true">↗</span>
        </a>

        <a href="${bioWhatsappUrl}" target="_blank" rel="noopener noreferrer" class="bio-featured" data-track="whatsapp_click" data-track-label="bio_featured_offer">
          <span class="bio-featured__badge">Para Lojistas · Solicitações até 31/01/2027</span>
          <span class="bio-featured__body">
            <strong class="bio-featured__title">1 mês grátis de teste para sua loja</strong>
            <span class="bio-featured__desc">Solicite em Janeiro/2027 (expira em Fevereiro) pelo WhatsApp (${SITE_CONFIG.channels.whatsappCommercialDisplay}). Após o mês de teste, a adesão a planos pagos é opcional, sem cobrança automática.</span>
          </span>
          <span class="bio-featured__arrow" aria-hidden="true">↗</span>
        </a>
      </div>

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
  '/a-promoclicks-e-confiavel/': getConfiavelContent,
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
  ...Object.fromEntries(GLOSSARY_DEDICATED_TERMS.map((t) => [t.path, () => getGlossaryTermPageContent(t.slug)])),
  ...Object.fromEntries(BLOG_POSTS.map((post) => [post.path, () => getBlogPostContent(post.slug)])),
  '/politica-de-privacidade/': getPoliticaPrivacidadeContent,
  '/termos-de-uso/': getTermosUsoContent,
  '/regulamento/': getRegulamentoContent,
  '/404.html': get404Content
};
