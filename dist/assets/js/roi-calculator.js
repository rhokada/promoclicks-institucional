/**
 * PromoClicks — Calculadora Interativa de ROI (Frontend Progressivo)
 * Carregada na Home (/) e em /calculadora-roi/.
 *
 * As fórmulas espelham src/config/roiCalculatorConfig.mjs (calculateRoiScenario): faturamento,
 * margem e ticket são mensais; o plano tem valor total e duração em meses, e o ROI compara
 * margem adicional e valor do plano no mesmo período.
 */
(() => {
  'use strict';

  const root = document.getElementById('roi-calculator-app');
  if (!root) return;

  const dataScript = document.getElementById('roi-segments-data');
  let config = {
    segments: [],
    plans: [],
    defaultPlanId: 'avulso',
    defaults: { salesLiftPct: 5, contributionMarginPct: 30, planCost: 499, planMonths: 1, ticketActivationPct: 10, ticketLiftPct: 5 }
  };
  try {
    if (dataScript) config = JSON.parse(dataScript.textContent || '{}');
  } catch {
    return;
  }

  const segmentsById = new Map((config.segments || []).map((s) => [s.id, s]));
  const plans = config.plans || [];
  const plansById = new Map(plans.map((p) => [p.id, p]));
  const defaults = config.defaults || {};
  const defaultPlanId = config.defaultPlanId || (plans[0] && plans[0].id) || 'personalizado';
  const CUSTOM_PLAN = 'personalizado';

  const byId = (id) => document.getElementById(id);
  const elSegment = byId('roi-segment');
  const elRevenue = byId('roi-revenue');
  const elTicket = byId('roi-ticket');
  const elSalesLift = byId('roi-sales-lift');
  const elSalesLiftRange = byId('roi-sales-lift-range');
  const elMargin = byId('roi-margin');
  const elMarginRange = byId('roi-margin-range');
  const elPlan = byId('roi-plan-cost');
  const elPlanMonths = byId('roi-plan-months');
  const elTicketAct = byId('roi-ticket-activation');
  const elTicketLift = byId('roi-ticket-lift');
  const elReset = byId('roi-reset-btn');
  const elShare = byId('roi-share-btn');
  const elShareStatus = byId('roi-share-status');
  const planRadios = Array.from(root.querySelectorAll('input[name="roi-plan"]'));
  const liftChips = Array.from(root.querySelectorAll('[data-roi-lift]'));
  const compareBody = byId('roi-plan-compare-body');

  // Saídas KPI e Barras Visuais
  const outSegmentName = byId('roi-out-segment-name');
  const outPlanName = byId('roi-out-plan-name');
  const outMultiple = byId('roi-out-multiple');
  const outNetIncrement = byId('roi-out-net-increment');
  const outFormula = byId('roi-out-formula');
  const outBreakEven = byId('roi-out-breakeven');
  const outPayback = byId('roi-out-payback');
  const outRevenueIncrease = byId('roi-out-revenue-increase');
  const outExtraMargin = byId('roi-out-extra-margin');
  const outPlanCost = byId('roi-out-plan-cost');
  const outRoiPct = byId('roi-out-roi-pct');
  const outTransactions = byId('roi-out-transactions');
  const outTicketActivated = byId('roi-out-ticket-activated');
  const outTicketIncrement = byId('roi-out-ticket-increment');
  const outTicketExtraRev = byId('roi-out-ticket-extra-rev');
  const periodTags = Array.from(root.querySelectorAll('[data-roi-period]'));

  const barPlan = byId('roi-bar-plan');
  const barPlanVal = byId('roi-bar-plan-val');
  const barMargin = byId('roi-bar-margin');
  const barMarginVal = byId('roi-bar-margin-val');
  const barRevenue = byId('roi-bar-revenue');
  const barRevenueVal = byId('roi-bar-revenue-val');

  const fmtCurrency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const fmtCurrencyDec = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const fmtInt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
  const fmtPct1 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });

  const periodLabel = (months) => `${months} ${months === 1 ? 'mês' : 'meses'}`;

  function track(eventName, payload) {
    if (window.PromoClicksAnalytics && typeof window.PromoClicksAnalytics.track === 'function') {
      window.PromoClicksAnalytics.track(eventName, payload || {});
    }
  }

  function nonNeg(el, fallback = 0) {
    const n = Number(el && el.value);
    if (!Number.isFinite(n) || n < 0) return fallback;
    return n;
  }

  function readMonths() {
    const n = Math.round(nonNeg(elPlanMonths, defaults.planMonths ?? 1));
    return Math.min(36, Math.max(1, n || 1));
  }

  function compute(input) {
    const avgTransactions = input.averageTicket > 0 ? input.monthlyRevenue / input.averageTicket : 0;
    const revenueIncrease = input.monthlyRevenue * (input.salesLiftPct / 100);
    const extraMargin = revenueIncrease * (input.contributionMarginPct / 100);
    const revenueIncreasePeriod = revenueIncrease * input.planMonths;
    const extraMarginPeriod = extraMargin * input.planMonths;
    const netIncrement = extraMarginPeriod - input.planCost;
    const roiPct = input.planCost > 0 ? (netIncrement / input.planCost) * 100 : 0;
    const marginPerReal = input.planCost > 0 ? extraMarginPeriod / input.planCost : 0;
    const breakEvenMonthlyRevenue =
      input.contributionMarginPct > 0 ? input.planCost / input.planMonths / (input.contributionMarginPct / 100) : 0;
    const breakEvenSalesLiftPct = input.monthlyRevenue > 0 ? (breakEvenMonthlyRevenue / input.monthlyRevenue) * 100 : 0;
    const breakEvenTransactions = input.averageTicket > 0 ? breakEvenMonthlyRevenue / input.averageTicket : 0;
    const paybackDays = extraMargin > 0 ? input.planCost / (extraMargin / 30) : null;
    return {
      ...input,
      avgTransactions,
      revenueIncrease,
      extraMargin,
      revenueIncreasePeriod,
      extraMarginPeriod,
      netIncrement,
      roiPct,
      marginPerReal,
      breakEvenMonthlyRevenue,
      breakEvenSalesLiftPct,
      breakEvenTransactions,
      paybackDays
    };
  }

  function describeBreakEven(calc) {
    if (!(calc.breakEvenMonthlyRevenue > 0) || !(calc.monthlyRevenue > 0)) {
      return 'Informe faturamento e margem de contribuição para estimar o ponto de equilíbrio do plano.';
    }
    const sales =
      calc.breakEvenTransactions > 0
        ? `, cerca de ${fmtInt.format(Math.ceil(calc.breakEvenTransactions))} vendas no ticket médio atual`
        : '';
    return `O plano se paga com ${fmtPct1.format(calc.breakEvenSalesLiftPct)}% a mais de vendas: ${fmtCurrency.format(calc.breakEvenMonthlyRevenue)} extras por mês${sales}.`;
  }

  function describePayback(calc) {
    if (calc.paybackDays === null) {
      return 'Com aumento de vendas ou margem em zero, a simulação não gera margem adicional para cobrir o plano.';
    }
    if (calc.paybackDays > calc.planMonths * 30) {
      return `Com estas premissas, a margem adicional não cobre o plano dentro de ${periodLabel(calc.planMonths)} de campanha.`;
    }
    const days = Math.max(1, Math.ceil(calc.paybackDays));
    return `Com estas premissas, a margem adicional cobre o plano em cerca de ${days} ${days === 1 ? 'dia' : 'dias'} de campanha.`;
  }

  function selectedPlanId() {
    const checked = planRadios.find((r) => r.checked);
    return checked ? checked.value : CUSTOM_PLAN;
  }

  function syncLiftChips(liftValue) {
    liftChips.forEach((chip) => {
      const isMatch = Number(chip.getAttribute('data-roi-lift')) === liftValue;
      chip.classList.toggle('is-selected', isMatch);
      chip.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function renderComparison(base, activePlanId) {
    if (!compareBody || !plans.length) return;
    const rows = Array.from(compareBody.querySelectorAll('tr[data-roi-plan-row]'));
    rows.forEach((row) => {
      const plan = plansById.get(row.getAttribute('data-roi-plan-row'));
      if (!plan) return;
      const calc = compute({ ...base, planCost: plan.totalPrice, planMonths: plan.months });
      const cells = row.querySelectorAll('td');
      // th = plano; td[0] valor por mês, td[1] valor cheio (fixos); td[2..5] dependem das premissas
      if (cells[2]) cells[2].textContent = fmtCurrency.format(calc.extraMarginPeriod);
      if (cells[3]) cells[3].textContent = fmtCurrency.format(calc.netIncrement);
      if (cells[4]) {
        const strong = cells[4].querySelector('strong') || cells[4];
        strong.textContent = `${fmtInt.format(Math.round(calc.roiPct))}%`;
      }
      if (cells[5]) cells[5].textContent = `${fmtPct1.format(calc.breakEvenSalesLiftPct)}%`;
      const isCurrent = plan.id === activePlanId;
      row.classList.toggle('is-current', isCurrent);
      if (isCurrent) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
    });
  }

  function recalculate() {
    const base = {
      monthlyRevenue: nonNeg(elRevenue, 0),
      averageTicket: nonNeg(elTicket, 0),
      salesLiftPct: nonNeg(elSalesLift, 0),
      contributionMarginPct: nonNeg(elMargin, 0)
    };
    const planCost = nonNeg(elPlan, 0);
    const planMonths = readMonths();
    const ticketActivationPct = nonNeg(elTicketAct, 0);
    const ticketLiftPct = nonNeg(elTicketLift, 0);

    const calc = compute({ ...base, planCost, planMonths });
    const ticketActivatedTransactions = calc.avgTransactions * (ticketActivationPct / 100);
    const ticketAvgIncrement = base.averageTicket * (ticketLiftPct / 100);
    const ticketExtraRevenue = ticketActivatedTransactions * ticketAvgIncrement;
    const period = periodLabel(planMonths);
    const planId = selectedPlanId();
    const plan = plansById.get(planId);

    if (outSegmentName && elSegment) {
      const selectedOpt = elSegment.options[elSegment.selectedIndex];
      outSegmentName.textContent = selectedOpt ? selectedOpt.textContent : 'Segmento personalizado';
    }
    if (outPlanName) {
      outPlanName.textContent = !plan
        ? `Valor personalizado (${period})`
        : plan.months === 1
          ? `${plan.name} (${period})`
          : `Plano de ${plan.name}`;
    }
    if (outMultiple) {
      outMultiple.textContent = `${fmtCurrencyDec.format(calc.marginPerReal)} de margem adicional para cada R$ 1 investido`;
    }
    if (outNetIncrement) outNetIncrement.textContent = fmtCurrency.format(calc.netIncrement);
    if (outFormula) {
      outFormula.textContent = `Cálculo do ROI líquido em ${period}: (${fmtCurrency.format(calc.extraMarginPeriod)} − ${fmtCurrency.format(planCost)}) ÷ ${fmtCurrency.format(planCost)} = ${fmtInt.format(Math.round(calc.roiPct))}% (incremento líquido estimado: ${fmtCurrency.format(calc.netIncrement)}).`;
    }
    if (outBreakEven) outBreakEven.textContent = describeBreakEven(calc);
    if (outPayback) outPayback.textContent = describePayback(calc);
    if (outRevenueIncrease) outRevenueIncrease.textContent = fmtCurrency.format(calc.revenueIncreasePeriod);
    if (outExtraMargin) outExtraMargin.textContent = fmtCurrency.format(calc.extraMarginPeriod);
    if (outPlanCost) outPlanCost.textContent = fmtCurrency.format(planCost);
    if (outRoiPct) outRoiPct.textContent = `${fmtInt.format(Math.round(calc.roiPct))}%`;
    if (outTransactions) outTransactions.textContent = fmtInt.format(Math.round(calc.avgTransactions));
    if (outTicketActivated) outTicketActivated.textContent = fmtInt.format(Math.round(ticketActivatedTransactions));
    if (outTicketIncrement) outTicketIncrement.textContent = fmtCurrency.format(ticketAvgIncrement);
    if (outTicketExtraRev) outTicketExtraRev.textContent = fmtCurrency.format(ticketExtraRevenue);
    periodTags.forEach((tag) => {
      tag.textContent = `em ${period}`;
    });

    const maxBar = Math.max(calc.revenueIncreasePeriod, calc.extraMarginPeriod, planCost, 1);
    const pctWidth = (v) => `${Math.min(100, Math.max(v > 0 ? 8 : 0, Math.round((v / maxBar) * 100)))}%`;
    if (barPlan) barPlan.style.width = pctWidth(planCost);
    if (barPlanVal) barPlanVal.textContent = fmtCurrency.format(planCost);
    if (barMargin) barMargin.style.width = pctWidth(calc.extraMarginPeriod);
    if (barMarginVal) barMarginVal.textContent = fmtCurrency.format(calc.extraMarginPeriod);
    if (barRevenue) barRevenue.style.width = pctWidth(calc.revenueIncreasePeriod);
    if (barRevenueVal) barRevenueVal.textContent = fmtCurrency.format(calc.revenueIncreasePeriod);

    syncLiftChips(base.salesLiftPct);
    renderComparison(base, planId);
    if (elShareStatus) elShareStatus.textContent = '';
  }

  /** Seleciona um plano (ou o valor personalizado) e preenche valor e duração. */
  function selectPlan(planId, { silent = false } = {}) {
    const plan = plansById.get(planId);
    const targetId = plan ? plan.id : CUSTOM_PLAN;
    planRadios.forEach((radio) => {
      radio.checked = radio.value === targetId;
    });
    if (plan) {
      if (elPlan) elPlan.value = String(plan.totalPrice);
      if (elPlanMonths) elPlanMonths.value = String(plan.months);
    }
    recalculate();
    if (!silent) track('roi_calculator_plan_select', { plan: targetId });
  }

  const presetButtons = Array.from(document.querySelectorAll('.roi-preset-chip[data-roi-load]'));

  function syncPresetChips(activeId) {
    presetButtons.forEach((btn) => {
      const isMatch = Boolean(activeId) && btn.getAttribute('data-roi-load') === activeId;
      btn.classList.toggle('is-selected', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function loadSegment(segId, scrollToApp = false) {
    const seg = segmentsById.get(segId);
    if (!seg) return;
    if (elSegment) elSegment.value = seg.id;
    if (elRevenue) elRevenue.value = String(seg.monthlyRevenue);
    if (elTicket) elTicket.value = String(seg.averageTicket);
    syncPresetChips(seg.id);
    recalculate();
    track('roi_calculator_segment_select', { segment: seg.id });

    if (scrollToApp) {
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (elSegment) {
    elSegment.addEventListener('change', () => {
      if (elSegment.value !== 'personalizado') {
        loadSegment(elSegment.value, false);
      } else {
        syncPresetChips(null);
        recalculate();
      }
    });
  }

  planRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      selectPlan(radio.value);
      if (radio.value === CUSTOM_PLAN && elPlan) elPlan.focus();
    });
  });

  function setSalesLift(value) {
    if (elSalesLift) elSalesLift.value = String(value);
    if (elSalesLiftRange) elSalesLiftRange.value = String(Math.min(30, Math.max(1, value)));
    recalculate();
  }

  liftChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const value = Number(chip.getAttribute('data-roi-lift'));
      if (!Number.isFinite(value)) return;
      setSalesLift(value);
      track('roi_calculator_scenario_select', { sales_lift_pct: value });
    });
  });

  if (elSalesLiftRange && elSalesLift) {
    elSalesLiftRange.addEventListener('input', () => {
      elSalesLift.value = elSalesLiftRange.value;
      recalculate();
    });
    elSalesLift.addEventListener('input', () => {
      const v = Math.min(30, Math.max(1, Number(elSalesLift.value) || 0));
      elSalesLiftRange.value = String(v);
    });
  }

  if (elMarginRange && elMargin) {
    elMarginRange.addEventListener('input', () => {
      elMargin.value = elMarginRange.value;
      recalculate();
    });
    elMargin.addEventListener('input', () => {
      const v = Math.min(70, Math.max(5, Number(elMargin.value) || 0));
      elMarginRange.value = String(v);
    });
  }

  [elRevenue, elTicket, elSalesLift, elMargin, elPlan, elPlanMonths, elTicketAct, elTicketLift].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (input === elRevenue || input === elTicket) {
        if (elSegment) elSegment.value = 'personalizado';
        syncPresetChips(null);
      }
      if (input === elPlan || input === elPlanMonths) {
        // Editar valor ou duração à mão só mantém o plano marcado se os dois ainda baterem com ele.
        const months = readMonths();
        const cost = nonNeg(elPlan, 0);
        const match = plans.find((p) => p.totalPrice === cost && p.months === months);
        const targetId = match ? match.id : CUSTOM_PLAN;
        planRadios.forEach((radio) => {
          radio.checked = radio.value === targetId;
        });
      }
      recalculate();
    });
  });

  if (elReset) {
    elReset.addEventListener('click', () => {
      const defSales = defaults.salesLiftPct ?? 5;
      const defMargin = defaults.contributionMarginPct ?? 30;
      if (elSalesLift) elSalesLift.value = String(defSales);
      if (elSalesLiftRange) elSalesLiftRange.value = String(defSales);
      if (elMargin) elMargin.value = String(defMargin);
      if (elMarginRange) elMarginRange.value = String(defMargin);
      if (elPlan) elPlan.value = String(defaults.planCost ?? 499);
      if (elPlanMonths) elPlanMonths.value = String(defaults.planMonths ?? 1);
      if (elTicketAct) elTicketAct.value = String(defaults.ticketActivationPct ?? 10);
      if (elTicketLift) elTicketLift.value = String(defaults.ticketLiftPct ?? 5);
      selectPlan(defaultPlanId, { silent: true });

      const firstSeg = (config.segments || [])[0];
      if (firstSeg) {
        loadSegment(firstSeg.id, false);
      } else {
        recalculate();
      }
      track('roi_calculator_reset', {});
    });
  }

  document.querySelectorAll('[data-roi-load]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const shouldScroll = btn.getAttribute('data-roi-scroll') === 'true';
      loadSegment(btn.getAttribute('data-roi-load'), shouldScroll);
    });
  });

  // Botões "Simular com este plano" (cartões de preço e comparativo) em qualquer ponto da página.
  document.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('[data-roi-plan-load]') : null;
    if (!btn) return;
    selectPlan(btn.getAttribute('data-roi-plan-load'));
    if (btn.getAttribute('data-roi-scroll') === 'true') {
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  /** Link com as premissas atuais (valores da simulação apenas; nada é enviado a servidores). */
  function buildShareUrl() {
    const url = new URL(window.location.origin + window.location.pathname);
    const params = url.searchParams;
    if (elSegment && elSegment.value && elSegment.value !== 'personalizado') params.set('segmento', elSegment.value);
    params.set('plano', selectedPlanId());
    if (selectedPlanId() === CUSTOM_PLAN) {
      params.set('valor', String(nonNeg(elPlan, 0)));
      params.set('meses', String(readMonths()));
    }
    params.set('fat', String(nonNeg(elRevenue, 0)));
    params.set('ticket', String(nonNeg(elTicket, 0)));
    params.set('vendas', String(nonNeg(elSalesLift, 0)));
    params.set('margem', String(nonNeg(elMargin, 0)));
    url.hash = 'roi-calculator-app';
    return url.toString();
  }

  if (elShare) {
    elShare.addEventListener('click', async () => {
      const link = buildShareUrl();
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(link);
          copied = true;
        }
      } catch {
        copied = false;
      }
      if (elShareStatus) {
        elShareStatus.textContent = copied
          ? 'Link copiado. Quem abrir verá estas mesmas premissas.'
          : `Copie o link: ${link}`;
      }
      track('roi_calculator_share', { plan: selectedPlanId() });
    });
  }

  // Estado inicial a partir da URL (?segmento=&plano=&fat=&ticket=&vendas=&margem=&valor=&meses=)
  const query = new URLSearchParams(window.location.search);
  const numParam = (name, min, max) => {
    if (!query.has(name)) return null;
    const n = Number(query.get(name));
    if (!Number.isFinite(n) || n < min || n > max) return null;
    return n;
  };

  const urlSegment = query.get('segmento');
  if (urlSegment && segmentsById.has(urlSegment)) {
    loadSegment(urlSegment, false);
  } else if (elSegment && elSegment.value) {
    syncPresetChips(elSegment.value);
  }

  const urlRevenue = numParam('fat', 0, 1e10);
  const urlTicket = numParam('ticket', 0, 1e7);
  if (urlRevenue !== null || urlTicket !== null) {
    if (urlRevenue !== null && elRevenue) elRevenue.value = String(urlRevenue);
    if (urlTicket !== null && elTicket) elTicket.value = String(urlTicket);
    const seg = urlSegment ? segmentsById.get(urlSegment) : null;
    const stillSegment =
      seg && nonNeg(elRevenue, 0) === seg.monthlyRevenue && nonNeg(elTicket, 0) === seg.averageTicket;
    if (!stillSegment) {
      if (elSegment) elSegment.value = 'personalizado';
      syncPresetChips(null);
    }
  }

  const urlLift = numParam('vendas', 0, 100);
  if (urlLift !== null) {
    if (elSalesLift) elSalesLift.value = String(urlLift);
    if (elSalesLiftRange) elSalesLiftRange.value = String(Math.min(30, Math.max(1, urlLift)));
  }
  const urlMargin = numParam('margem', 0, 100);
  if (urlMargin !== null) {
    if (elMargin) elMargin.value = String(urlMargin);
    if (elMarginRange) elMarginRange.value = String(Math.min(70, Math.max(5, urlMargin)));
  }

  const urlPlan = query.get('plano');
  if (urlPlan && plansById.has(urlPlan)) {
    selectPlan(urlPlan, { silent: true });
  } else if (urlPlan === CUSTOM_PLAN) {
    const urlCost = numParam('valor', 0, 1e9);
    const urlMonths = numParam('meses', 1, 36);
    if (urlCost !== null && elPlan) elPlan.value = String(urlCost);
    if (urlMonths !== null && elPlanMonths) elPlanMonths.value = String(Math.round(urlMonths));
    selectPlan(CUSTOM_PLAN, { silent: true });
  } else {
    recalculate();
  }
})();
