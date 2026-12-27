/**
 * PromoClicks — Simulador / Calculadora de ROI (seção embarcada na Home e página dedicada)
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG } from '../config/siteConfig.mjs';
import {
  ROI_DEFAULTS,
  ROI_DEFAULT_PLAN_ID,
  ROI_PLANS,
  ROI_SEGMENTS,
  calculatePlanComparison,
  calculateRoiScenario,
  getPlanDurationLabel,
  getPlanStepSavings
} from '../config/roiCalculatorConfig.mjs';
import { renderBenefitIcon, renderEditorialHero } from './pageHelpers.mjs';

const fmtBrl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const fmtPct1 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
const fmtWhole = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

const periodLabel = (months) => `${months} ${months === 1 ? 'mês' : 'meses'}`;

/** Economia mensal de um pacote frente ao pacote imediatamente menor. */
function renderPlanStepSaving(plan) {
  const step = getPlanStepSavings(plan);
  if (!step) return '<p class="plan-price-card__saving plan-price-card__saving--base">Preço de referência para comparar os pacotes</p>';
  const previousLabel = step.previous.months === 1 ? 'o avulso' : `o plano de ${step.previous.name}`;
  return `<p class="plan-price-card__saving"><strong>Economize ${fmtBrl.format(step.monthlyAmount)}/mês</strong> ${Math.round(step.pct)}% a menos que ${previousLabel}</p>`;
}

/** Mesmo texto gerado em assets/js/roi-calculator.js (mantidos em sincronia). */
function describeBreakEven(calc) {
  if (!(calc.breakEvenMonthlyRevenue > 0) || !(calc.monthlyRevenue > 0)) {
    return 'Informe faturamento e margem de contribuição para estimar o ponto de equilíbrio do plano.';
  }
  const sales = calc.breakEvenTransactions > 0
    ? `, cerca de ${fmtWhole.format(Math.ceil(calc.breakEvenTransactions))} vendas no ticket médio atual`
    : '';
  return `O plano se paga com ${fmtPct1.format(calc.breakEvenSalesLiftPct)}% a mais de vendas: ${fmtBrl.format(calc.breakEvenMonthlyRevenue)} extras por mês${sales}.`;
}

function describePayback(calc) {
  if (calc.paybackDays === null) {
    return 'Com aumento de vendas ou margem em zero, a simulação não gera margem adicional para cobrir o plano.';
  }
  const horizonDays = calc.planMonths * 30;
  if (calc.paybackDays > horizonDays) {
    return `Com estas premissas, a margem adicional não cobre o plano dentro de ${periodLabel(calc.planMonths)} de campanha.`;
  }
  const days = Math.max(1, Math.ceil(calc.paybackDays));
  return `Com estas premissas, a margem adicional cobre o plano em cerca de ${days} ${days === 1 ? 'dia' : 'dias'} de campanha.`;
}

/** Cartões de planos e preços (página /calculadora-roi/). A âncora #precos é referenciada no menu de conteúdo. */
export function renderPlansPricingSection() {
  const cards = ROI_PLANS.map((plan) => `
          <article class="plan-price-card">
            <h3>${plan.name}</h3>
            <p class="plan-price-card__duration">${getPlanDurationLabel(plan)}</p>
            <p class="plan-price-card__price">${fmtBrl.format(plan.monthlyEquivalent)}<span class="plan-price-card__unit">/mês</span></p>
            <p class="plan-price-card__equiv">por campanha</p>
            ${renderPlanStepSaving(plan)}
            <p class="plan-price-card__total">Valor cheio do plano: ${fmtBrl.format(plan.totalPrice)}</p>
            <button type="button" class="btn btn--outline btn--sm" data-roi-plan-load="${plan.id}" data-roi-scroll="true">Simular com este plano</button>
          </article>`).join('');

  const summary = ROI_PLANS.map((plan) =>
    plan.months === 1
      ? `${plan.name.toLowerCase()} por ${fmtBrl.format(plan.monthlyEquivalent)}`
      : `${plan.name} por ${fmtBrl.format(plan.monthlyEquivalent)}/mês`
  );
  const summaryText = `${summary.slice(0, -1).join(', ')} e ${summary.at(-1)}`;

  return `
    <!-- Planos e preços PromoClicks -->
    <section class="section surface-light" id="precos">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Planos e preços da PromoClicks</h2>
          </div>
          <p>São quatro planos por tempo de campanha: ${summaryText}. Quanto maior o pacote, menos você paga por mês em cada campanha.</p>
        </div>

        <div class="plan-price-grid">${cards}
        </div>

        <p class="plan-price-note">
          Valores informados pela PromoClicks em dezembro de 2026. O valor por mês é o valor cheio do plano dividido pelos meses de campanha, sem os centavos. O que cada plano inclui e as condições de contratação constam da proposta comercial.
          Solicitações feitas em janeiro de 2027 podem testar a plataforma por 1 mês sem custo; depois do teste, a contratação de um plano é opcional e sem cobrança automática.
        </p>

        <div class="cta-group">
          <a href="/contato/?perfil=Lojista&amp;assunto=Planos+PromoClicks" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="planos_cta_contato">
            Solicitar proposta com estes planos <span aria-hidden="true">→</span>
          </a>
          <a href="/servicos/campanhas-coletivas/" class="btn btn--outline">Ver Campanhas Coletivas</a>
        </div>
      </div>
    </section>`;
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
  const initialPlan = ROI_PLANS.find((plan) => plan.id === ROI_DEFAULT_PLAN_ID) || ROI_PLANS[0];
  const initialInput = {
    monthlyRevenue: initialSeg.monthlyRevenue,
    averageTicket: initialSeg.averageTicket,
    ...ROI_DEFAULTS
  };
  const initialCalc = calculateRoiScenario(initialInput);
  const initialNetIncrement = initialCalc.netIncrement;
  const initialMarginPerReal = initialCalc.marginPerReal;
  const initialPeriod = periodLabel(initialCalc.planMonths);
  const initialBarMax = Math.max(initialCalc.revenueIncreasePeriod, initialCalc.extraMarginPeriod, initialCalc.planCost, 1);
  const initialPlanPct = Math.max(8, Math.round((initialCalc.planCost / initialBarMax) * 100));
  const initialMarginPct = Math.max(8, Math.round((initialCalc.extraMarginPeriod / initialBarMax) * 100));
  const initialRevPct = Math.max(8, Math.round((initialCalc.revenueIncreasePeriod / initialBarMax) * 100));

  const planCards = ROI_PLANS.map((plan) => `
                <label class="roi-plan-card">
                  <input type="radio" name="roi-plan" class="roi-plan-card__input" value="${plan.id}" data-plan-cost="${plan.totalPrice}" data-plan-months="${plan.months}"${plan.id === initialPlan.id ? ' checked' : ''}>
                  <span class="roi-plan-card__body">
                    <span class="roi-plan-card__name">${plan.name}</span>
                    <span class="roi-plan-card__price">${fmtBrl.format(plan.monthlyEquivalent)}/mês</span>
                    <span class="roi-plan-card__equiv">valor cheio: ${fmtBrl.format(plan.totalPrice)}</span>
                  </span>
                </label>`).join('');

  const comparisonRows = calculatePlanComparison(initialInput).map(({ plan, result }) => `
                    <tr data-roi-plan-row="${plan.id}"${plan.id === initialPlan.id ? ' class="is-current"' : ''}>
                      <th scope="row">${plan.name}</th>
                      <td><strong>${fmtBrl.format(plan.monthlyEquivalent)}</strong></td>
                      <td>${fmtBrl.format(plan.totalPrice)}</td>
                      <td>${fmtBrl.format(result.extraMarginPeriod)}</td>
                      <td>${fmtBrl.format(result.netIncrement)}</td>
                      <td><strong>${fmtInt.format(Math.round(result.roiPct))}%</strong></td>
                      <td>${fmtPct1.format(result.breakEvenSalesLiftPct)}%</td>
                      <td><button type="button" class="roi-load-btn" data-roi-plan-load="${plan.id}">Simular</button></td>
                    </tr>`).join('');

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
    defaultPlanId: ROI_DEFAULT_PLAN_ID,
    plans: ROI_PLANS,
    segments: ROI_SEGMENTS
  }).replace(/</g, '\\u003c');

  const sectionSurface = isHome ? 'surface-warm' : 'surface-light';
  const headingTitle = isHome
    ? 'Simule o ROI estimado da campanha para o seu segmento'
    : 'Simule os resultados estimados para o seu estabelecimento';
  const headingDesc = isHome
    ? 'Selecione um dos 24 segmentos de referência, escolha um dos quatro planos e ajuste faturamento, ticket médio e margem para projetar o impacto financeiro da campanha na sua loja.'
    : 'Escolha o plano e altere qualquer campo para recalcular instantaneamente em seu navegador. Nenhuma informação digitada é enviada para servidores externos.';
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
              <p class="roi-form-section__title">2. Plano PromoClicks</p>
              <fieldset class="roi-plan-fieldset">
                <legend class="roi-plan-legend">Escolha o tempo de campanha</legend>
                <div class="roi-plan-grid">${planCards}
                  <label class="roi-plan-card">
                    <input type="radio" name="roi-plan" class="roi-plan-card__input" value="personalizado">
                    <span class="roi-plan-card__body">
                      <span class="roi-plan-card__name">Outro valor</span>
                      <span class="roi-plan-card__price">Livre</span>
                      <span class="roi-plan-card__equiv">defina valor e duração</span>
                    </span>
                  </label>
                </div>
              </fieldset>
              <div class="form-grid">
                <div class="form-field">
                  <label for="roi-plan-cost">Valor do plano no período (R$)</label>
                  <input type="number" id="roi-plan-cost" class="form-control" min="1" step="10" value="${ROI_DEFAULTS.planCost}">
                </div>
                <div class="form-field">
                  <label for="roi-plan-months">Duração da campanha (meses)</label>
                  <input type="number" id="roi-plan-months" class="form-control" min="1" max="36" step="1" value="${ROI_DEFAULTS.planMonths}">
                </div>
              </div>
            </div>

            <div class="roi-form-section">
              <p class="roi-form-section__title">3. Premissas da campanha</p>
              <div class="form-grid">
                <div class="form-field form-field--full">
                  <span class="roi-scenario-label" id="roi-scenario-label">Cenários ilustrativos de aumento de vendas</span>
                  <div class="roi-scenario-chips" role="group" aria-labelledby="roi-scenario-label">
                    <button type="button" class="roi-preset-chip" data-roi-lift="2" aria-pressed="false">Conservador · 2%</button>
                    <button type="button" class="roi-preset-chip is-selected" data-roi-lift="5" aria-pressed="true">Base · 5%</button>
                    <button type="button" class="roi-preset-chip" data-roi-lift="10" aria-pressed="false">Otimista · 10%</button>
                  </div>
                </div>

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
                  <label for="roi-ticket-activation">Transações com aumento do ticket (%)</label>
                  <input type="number" id="roi-ticket-activation" class="form-control" min="0" max="100" step="1" value="${ROI_DEFAULTS.ticketActivationPct}">
                </div>

                <div class="form-field">
                  <label for="roi-ticket-lift">Aumento percentual no ticket médio (%)</label>
                  <input type="number" id="roi-ticket-lift" class="form-control" min="0" step="0.5" value="${ROI_DEFAULTS.ticketLiftPct}">
                </div>
              </div>
            </div>

            <p class="roi-inline-disclosure">
              Estimativa matemática editável com premissas ilustrativas (${ROI_DEFAULTS.salesLiftPct}% de aumento de vendas, ${ROI_DEFAULTS.contributionMarginPct}% de margem e plano ${initialPlan.name.toLowerCase()} de ${fmtCurrency.format(initialPlan.totalPrice)} por ${initialPeriod}). Os percentuais de aumento de vendas são hipóteses suas, não resultados prometidos. Não constitui garantia de retorno financeiro.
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
                  <span class="roi-highlight-label">ROI líquido estimado · <span id="roi-out-plan-name">${initialPlan.name} (${initialPeriod})</span></span>
                  <span class="roi-multiple-pill" id="roi-out-multiple">${fmtCurrencyDec.format(initialMarginPerReal)} de margem adicional para cada R$ 1 investido</span>
                </div>
                <strong class="roi-highlight-value" id="roi-out-roi-pct">${fmtInt.format(Math.round(initialCalc.roiPct))}%</strong>
              </div>

              <p class="roi-formula-box" id="roi-out-formula">
                Cálculo do ROI líquido em ${initialPeriod}: (${fmtCurrency.format(initialCalc.extraMarginPeriod)} − ${fmtCurrency.format(initialCalc.planCost)}) ÷ ${fmtCurrency.format(initialCalc.planCost)} = ${fmtInt.format(Math.round(initialCalc.roiPct))}% (incremento líquido estimado: ${fmtCurrency.format(initialNetIncrement)}).
              </p>

              <div class="roi-breakeven" role="status" aria-live="polite">
                <strong class="roi-breakeven__title">Ponto de equilíbrio</strong>
                <span id="roi-out-breakeven">${describeBreakEven(initialCalc)}</span>
                <span id="roi-out-payback">${describePayback(initialCalc)}</span>
              </div>

              <div class="roi-visual-bars" aria-label="Comparativo proporcional entre investimento, margem extra e faturamento adicional no período do plano">
                <div class="roi-bar-row">
                  <div class="roi-bar-head">
                    <span>Valor do plano</span>
                    <strong id="roi-bar-plan-val">${fmtCurrency.format(initialCalc.planCost)}</strong>
                  </div>
                  <div class="roi-bar-track">
                    <div class="roi-bar-fill roi-bar-fill--plan" id="roi-bar-plan" style="width: ${initialPlanPct}%;"></div>
                  </div>
                </div>
                <div class="roi-bar-row">
                  <div class="roi-bar-head">
                    <span>Margem adicional no período</span>
                    <strong id="roi-bar-margin-val">${fmtCurrency.format(initialCalc.extraMarginPeriod)}</strong>
                  </div>
                  <div class="roi-bar-track">
                    <div class="roi-bar-fill roi-bar-fill--margin" id="roi-bar-margin" style="width: ${initialMarginPct}%;"></div>
                  </div>
                </div>
                <div class="roi-bar-row">
                  <div class="roi-bar-head">
                    <span>Aumento de faturamento no período</span>
                    <strong id="roi-bar-revenue-val">${fmtCurrency.format(initialCalc.revenueIncreasePeriod)}</strong>
                  </div>
                  <div class="roi-bar-track">
                    <div class="roi-bar-fill roi-bar-fill--revenue" id="roi-bar-revenue" style="width: ${initialRevPct}%;"></div>
                  </div>
                </div>
              </div>

              <div class="roi-kpi-grid roi-kpi-grid--4">
                <div class="roi-kpi-item">
                  <span class="roi-kpi-label">Aumento de faturamento <span data-roi-period>em ${initialPeriod}</span></span>
                  <strong class="roi-kpi-val" id="roi-out-revenue-increase">${fmtCurrency.format(initialCalc.revenueIncreasePeriod)}</strong>
                </div>
                <div class="roi-kpi-item">
                  <span class="roi-kpi-label">Margem adicional <span data-roi-period>em ${initialPeriod}</span></span>
                  <strong class="roi-kpi-val" id="roi-out-extra-margin">${fmtCurrency.format(initialCalc.extraMarginPeriod)}</strong>
                </div>
                <div class="roi-kpi-item">
                  <span class="roi-kpi-label">Valor do plano</span>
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
              <h3>Simulação isolada de efeito no ticket médio (por mês)</h3>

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

        <div class="roi-results-card roi-results-card--compare">
          <h3>Os quatro planos com as suas premissas</h3>
          <p class="roi-compare-intro">Mesmo faturamento, margem e aumento de vendas aplicados a cada plano. A linha destacada é o plano selecionado.</p>
          <div class="table-wrapper" role="region" aria-label="Comparativo dos quatro planos PromoClicks com as premissas da simulação" tabindex="0">
            <table class="comparison-table roi-compare-table">
              <thead>
                <tr>
                  <th scope="col">Plano</th>
                  <th scope="col">Valor por mês</th>
                  <th scope="col">Valor cheio</th>
                  <th scope="col">Margem adicional no período</th>
                  <th scope="col">Incremento líquido</th>
                  <th scope="col">ROI líquido</th>
                  <th scope="col">Vendas a mais para se pagar</th>
                  <th scope="col">Ação</th>
                </tr>
              </thead>
              <tbody id="roi-plan-compare-body">${comparisonRows}
              </tbody>
            </table>
          </div>
          <div class="roi-share-row">
            <button type="button" class="btn btn--outline btn--sm" id="roi-share-btn">Copiar link desta simulação</button>
            <span class="roi-share-status" id="roi-share-status" role="status" aria-live="polite"></span>
          </div>
        </div>
      </div>
    </section>`;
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
                  <td>${fmtPct1.format(r.breakEvenSalesLiftPct)}%</td>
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
          Escolha o seu segmento e um dos quatro planos PromoClicks, informe faturamento mensal, ticket médio e margem do seu negócio e veja o ROI estimado, o ponto de equilíbrio e em quantos dias o plano se paga.
        </p>`,
      belowCopyHtml: `
        <div class="notice-banner notice-banner--dark" role="note">
          <strong>Transparência Metodológica:</strong>
          Os valores iniciais correspondem a cenários ilustrativos por segmento com premissas editáveis (aumento de vendas padrão de ${ROI_DEFAULTS.salesLiftPct}%, margem de ${ROI_DEFAULTS.contributionMarginPct}%, plano avulso de ${fmtCurrency.format(ROI_DEFAULTS.planCost)} por 1 mês de campanha, ativações de ${ROI_DEFAULTS.ticketActivationPct}% e incremento no ticket de ${ROI_DEFAULTS.ticketLiftPct}%). O resultado é uma estimativa matemática que não garante faturamento futuro nem substitui proposta comercial formal.
        </div>`
    })}

    ${renderRoiSimulatorSection({ isHome: false })}

    ${renderPlansPricingSection()}

    <!-- Tabela Completa dos 24 Segmentos -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Tabela de referência por segmento comercial</h2>
          </div>
          <p>
            Valores calculados com as premissas padrão editáveis acima (${ROI_DEFAULTS.salesLiftPct}% aumento de vendas, ${ROI_DEFAULTS.contributionMarginPct}% margem, plano avulso de ${fmtCurrency.format(ROI_DEFAULTS.planCost)} por 1 mês, ${ROI_DEFAULTS.ticketActivationPct}% ativações e ${ROI_DEFAULTS.ticketLiftPct}% incremento de ticket). Clique em <strong>Simular</strong> para carregar qualquer segmento.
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
                <th scope="col">Plano avulso (1 mês)</th>
                <th scope="col">ROI líquido</th>
                <th scope="col">Vendas a mais para se pagar</th>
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
