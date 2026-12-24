/**
 * PromoClicks — Simulador / Calculadora de ROI (seção embarcada na Home e página dedicada)
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG } from '../config/siteConfig.mjs';
import { ROI_DEFAULTS, ROI_SEGMENTS, calculateRoiScenario } from '../config/roiCalculatorConfig.mjs';
import { renderBenefitIcon, renderEditorialHero } from './pageHelpers.mjs';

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
