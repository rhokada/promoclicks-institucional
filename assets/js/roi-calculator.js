/**
 * PromoClicks — Calculadora Interativa de ROI (Frontend Progressivo)
 * Carregada na Home (/) e em /calculadora-roi/.
 */
(() => {
  'use strict';

  const root = document.getElementById('roi-calculator-app');
  if (!root) return;

  const dataScript = document.getElementById('roi-segments-data');
  let config = { segments: [], defaults: { salesLiftPct: 5, contributionMarginPct: 30, planCost: 400, ticketActivationPct: 10, ticketLiftPct: 5 } };
  try {
    if (dataScript) config = JSON.parse(dataScript.textContent || '{}');
  } catch {
    return;
  }

  const segmentsById = new Map((config.segments || []).map((s) => [s.id, s]));
  const defaults = config.defaults || {};

  const elSegment = document.getElementById('roi-segment');
  const elRevenue = document.getElementById('roi-revenue');
  const elTicket = document.getElementById('roi-ticket');
  const elSalesLift = document.getElementById('roi-sales-lift');
  const elSalesLiftRange = document.getElementById('roi-sales-lift-range');
  const elMargin = document.getElementById('roi-margin');
  const elMarginRange = document.getElementById('roi-margin-range');
  const elPlan = document.getElementById('roi-plan-cost');
  const elTicketAct = document.getElementById('roi-ticket-activation');
  const elTicketLift = document.getElementById('roi-ticket-lift');
  const elReset = document.getElementById('roi-reset-btn');

  // Saídas KPI e Barras Visuais
  const outSegmentName = document.getElementById('roi-out-segment-name');
  const outMultiple = document.getElementById('roi-out-multiple');
  const outNetIncrement = document.getElementById('roi-out-net-increment');
  const outFormula = document.getElementById('roi-out-formula');
  const outRevenueIncrease = document.getElementById('roi-out-revenue-increase');
  const outExtraMargin = document.getElementById('roi-out-extra-margin');
  const outPlanCost = document.getElementById('roi-out-plan-cost');
  const outRoiPct = document.getElementById('roi-out-roi-pct');
  const outTransactions = document.getElementById('roi-out-transactions');
  const outTicketActivated = document.getElementById('roi-out-ticket-activated');
  const outTicketIncrement = document.getElementById('roi-out-ticket-increment');
  const outTicketExtraRev = document.getElementById('roi-out-ticket-extra-rev');

  const barPlan = document.getElementById('roi-bar-plan');
  const barPlanVal = document.getElementById('roi-bar-plan-val');
  const barMargin = document.getElementById('roi-bar-margin');
  const barMarginVal = document.getElementById('roi-bar-margin-val');
  const barRevenue = document.getElementById('roi-bar-revenue');
  const barRevenueVal = document.getElementById('roi-bar-revenue-val');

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
  const fmtInt = new Intl.NumberFormat('pt-BR', {
    maximumFractionDigits: 0
  });

  function nonNeg(el, fallback = 0) {
    const n = Number(el && el.value);
    if (!Number.isFinite(n) || n < 0) return fallback;
    return n;
  }

  function recalculate() {
    const monthlyRevenue = nonNeg(elRevenue, 0);
    const averageTicket = nonNeg(elTicket, 0);
    const salesLiftPct = nonNeg(elSalesLift, 0);
    const contributionMarginPct = nonNeg(elMargin, 0);
    const planCost = nonNeg(elPlan, 0);
    const ticketActivationPct = nonNeg(elTicketAct, 0);
    const ticketLiftPct = nonNeg(elTicketLift, 0);

    const avgTransactions = averageTicket > 0 ? monthlyRevenue / averageTicket : 0;
    const revenueIncrease = monthlyRevenue * (salesLiftPct / 100);
    const extraMargin = revenueIncrease * (contributionMarginPct / 100);
    const netIncrement = extraMargin - planCost;
    const roiPct = planCost > 0 ? (netIncrement / planCost) * 100 : 0;
    const marginPerReal = planCost > 0 ? extraMargin / planCost : 0;
    const ticketActivatedTransactions = avgTransactions * (ticketActivationPct / 100);
    const ticketAvgIncrement = averageTicket * (ticketLiftPct / 100);
    const ticketExtraRevenue = ticketActivatedTransactions * ticketAvgIncrement;

    if (outSegmentName && elSegment) {
      const selectedOpt = elSegment.options[elSegment.selectedIndex];
      outSegmentName.textContent = selectedOpt ? selectedOpt.textContent : 'Segmento personalizado';
    }
    if (outMultiple) {
      outMultiple.textContent = `${fmtCurrencyDec.format(marginPerReal)} de margem adicional para cada R$ 1 investido`;
    }
    if (outNetIncrement) {
      outNetIncrement.textContent = fmtCurrency.format(netIncrement);
    }
    if (outFormula) {
      outFormula.textContent = `Cálculo do ROI líquido: (${fmtCurrency.format(extraMargin)} − ${fmtCurrency.format(planCost)}) ÷ ${fmtCurrency.format(planCost)} = ${fmtInt.format(Math.round(roiPct))}% (incremento líquido estimado: ${fmtCurrency.format(netIncrement)}).`;
    }
    if (outRevenueIncrease) outRevenueIncrease.textContent = fmtCurrency.format(revenueIncrease);
    if (outExtraMargin) outExtraMargin.textContent = fmtCurrency.format(extraMargin);
    if (outPlanCost) outPlanCost.textContent = fmtCurrency.format(planCost);
    if (outRoiPct) outRoiPct.textContent = `${fmtInt.format(Math.round(roiPct))}%`;
    if (outTransactions) outTransactions.textContent = fmtInt.format(Math.round(avgTransactions));
    if (outTicketActivated) outTicketActivated.textContent = fmtInt.format(Math.round(ticketActivatedTransactions));
    if (outTicketIncrement) outTicketIncrement.textContent = fmtCurrency.format(ticketAvgIncrement);
    if (outTicketExtraRev) outTicketExtraRev.textContent = fmtCurrency.format(ticketExtraRevenue);

    const maxBar = Math.max(revenueIncrease, extraMargin, planCost, 1);
    const pctWidth = (v) => `${Math.min(100, Math.max(v > 0 ? 8 : 0, Math.round((v / maxBar) * 100)))}%`;
    if (barPlan) barPlan.style.width = pctWidth(planCost);
    if (barPlanVal) barPlanVal.textContent = fmtCurrency.format(planCost);
    if (barMargin) barMargin.style.width = pctWidth(extraMargin);
    if (barMarginVal) barMarginVal.textContent = fmtCurrency.format(extraMargin);
    if (barRevenue) barRevenue.style.width = pctWidth(revenueIncrease);
    if (barRevenueVal) barRevenueVal.textContent = fmtCurrency.format(revenueIncrease);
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

    if (window.PromoClicksAnalytics && typeof window.PromoClicksAnalytics.track === 'function') {
      window.PromoClicksAnalytics.track('roi_calculator_segment_select', { segment: seg.id });
    }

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

  [elRevenue, elTicket, elSalesLift, elMargin, elPlan, elTicketAct, elTicketLift].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (input === elRevenue || input === elTicket) {
        if (elSegment) elSegment.value = 'personalizado';
        syncPresetChips(null);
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
      if (elPlan) elPlan.value = String(defaults.planCost ?? 400);
      if (elTicketAct) elTicketAct.value = String(defaults.ticketActivationPct ?? 10);
      if (elTicketLift) elTicketLift.value = String(defaults.ticketLiftPct ?? 5);

      const firstSeg = (config.segments || [])[0];
      if (firstSeg) {
        loadSegment(firstSeg.id, false);
      } else {
        recalculate();
      }

      if (window.PromoClicksAnalytics && typeof window.PromoClicksAnalytics.track === 'function') {
        window.PromoClicksAnalytics.track('roi_calculator_reset', {});
      }
    });
  }

  document.querySelectorAll('[data-roi-load]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const shouldScroll = btn.getAttribute('data-roi-scroll') === 'true';
      loadSegment(btn.getAttribute('data-roi-load'), shouldScroll);
    });
  });

  const urlSegment = new URLSearchParams(window.location.search).get('segmento');
  if (urlSegment && segmentsById.has(urlSegment)) {
    loadSegment(urlSegment, false);
  } else {
    if (elSegment && elSegment.value) {
      syncPresetChips(elSegment.value);
    }
    recalculate();
  }
})();
