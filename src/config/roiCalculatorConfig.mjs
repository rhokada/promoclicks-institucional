/**
 * PromoClicks — Motor Matemático, Planos e Segmentos da Calculadora de ROI
 * Valores de referência baseados em simulação estimada com premissas editáveis.
 */

/**
 * Planos comerciais PromoClicks (valores informados pela empresa em dezembro de 2026).
 * `totalPrice` é o valor do plano para todo o período; `monthlyEquivalent` é a referência
 * mensal divulgada comercialmente (total ÷ meses, sem os centavos).
 */
export const ROI_PLANS = [
  { id: 'avulso', name: 'Avulso', months: 1, totalPrice: 499, monthlyEquivalent: 499 },
  { id: '3-meses', name: '3 meses', months: 3, totalPrice: 1049, monthlyEquivalent: 349 },
  { id: '6-meses', name: '6 meses', months: 6, totalPrice: 1799, monthlyEquivalent: 299 },
  { id: '12-meses', name: '12 meses', months: 12, totalPrice: 2399, monthlyEquivalent: 199 }
];

export const ROI_DEFAULT_PLAN_ID = 'avulso';

export const ROI_DEFAULTS = {
  salesLiftPct: 5,
  contributionMarginPct: 30,
  planCost: 499,
  planMonths: 1,
  ticketActivationPct: 10,
  ticketLiftPct: 5
};

export function getRoiPlanById(planId) {
  return ROI_PLANS.find((plan) => plan.id === planId) || null;
}

/** Rótulo de duração de um plano: "1 mês de campanha", "3 meses de campanha". */
export function getPlanDurationLabel(plan) {
  return `${plan.months} ${plan.months === 1 ? 'mês' : 'meses'} de campanha`;
}

/**
 * Economia de um plano frente à contratação do plano avulso pelo mesmo número de meses.
 * Ex.: 3 meses avulsos = 3 × R$ 499 = R$ 1.497; plano de 3 meses = R$ 1.049 (economia de R$ 448).
 */
export function getPlanSavings(plan) {
  const single = ROI_PLANS.find((p) => p.months === 1);
  if (!single || plan.months <= 1) return { amount: 0, pct: 0, singleTotal: plan.totalPrice };
  const singleTotal = single.totalPrice * plan.months;
  const amount = singleTotal - plan.totalPrice;
  return { amount, pct: singleTotal > 0 ? (amount / singleTotal) * 100 : 0, singleTotal };
}

/**
 * Economia mensal de um pacote frente ao pacote imediatamente menor, pelos valores mensais divulgados.
 * Ex.: 3 meses (R$ 349/mês) frente ao avulso (R$ 499/mês) = R$ 150 a menos por mês (30%).
 */
export function getPlanStepSavings(plan) {
  const index = ROI_PLANS.findIndex((p) => p.id === plan.id);
  if (index <= 0) return null;
  const previous = ROI_PLANS[index - 1];
  const monthlyAmount = previous.monthlyEquivalent - plan.monthlyEquivalent;
  return { previous, monthlyAmount, pct: (monthlyAmount / previous.monthlyEquivalent) * 100 };
}

export const ROI_SEGMENTS = [
  { id: 'minimercado', name: 'Minimercado / Mercearia', monthlyRevenue: 100000, averageTicket: 35 },
  { id: 'supermercado', name: 'Supermercado de bairro', monthlyRevenue: 500000, averageTicket: 120 },
  { id: 'padaria', name: 'Padaria', monthlyRevenue: 80000, averageTicket: 25 },
  { id: 'acougue', name: 'Açougue', monthlyRevenue: 90000, averageTicket: 85 },
  { id: 'hortifruti', name: 'Hortifruti', monthlyRevenue: 70000, averageTicket: 40 },
  { id: 'farmacia', name: 'Farmácia', monthlyRevenue: 180000, averageTicket: 65 },
  { id: 'loja-de-roupas', name: 'Loja de roupas', monthlyRevenue: 45000, averageTicket: 180 },
  { id: 'loja-de-calcados', name: 'Loja de calçados', monthlyRevenue: 55000, averageTicket: 220 },
  { id: 'loja-de-moveis', name: 'Loja de móveis', monthlyRevenue: 120000, averageTicket: 1200 },
  { id: 'eletrodomesticos', name: 'Eletrodomésticos', monthlyRevenue: 150000, averageTicket: 900 },
  { id: 'material-de-construcao', name: 'Material de construção', monthlyRevenue: 180000, averageTicket: 350 },
  { id: 'autopecas', name: 'Autopeças', monthlyRevenue: 100000, averageTicket: 250 },
  { id: 'posto-de-combustiveis', name: 'Posto de combustíveis', monthlyRevenue: 700000, averageTicket: 150 },
  { id: 'pet-shop', name: 'Pet shop', monthlyRevenue: 50000, averageTicket: 120 },
  { id: 'cosmeticos-perfumaria', name: 'Cosméticos / Perfumaria', monthlyRevenue: 50000, averageTicket: 100 },
  { id: 'papelaria', name: 'Papelaria', monthlyRevenue: 40000, averageTicket: 60 },
  { id: 'restaurante', name: 'Restaurante', monthlyRevenue: 90000, averageTicket: 65 },
  { id: 'lanchonete', name: 'Lanchonete', monthlyRevenue: 40000, averageTicket: 35 },
  { id: 'loja-de-conveniencia', name: 'Loja de conveniência', monthlyRevenue: 65000, averageTicket: 45 },
  { id: 'otica', name: 'Ótica', monthlyRevenue: 65000, averageTicket: 500 },
  { id: 'eletronicos-e-celulares', name: 'Eletrônicos e celulares', monthlyRevenue: 100000, averageTicket: 450 },
  { id: 'utilidades-domesticas', name: 'Utilidades domésticas', monthlyRevenue: 60000, averageTicket: 100 },
  { id: 'distribuidora-de-bebidas', name: 'Distribuidora de bebidas', monthlyRevenue: 150000, averageTicket: 100 },
  { id: 'produtos-agropecuarios', name: 'Produtos agropecuários', monthlyRevenue: 150000, averageTicket: 250 }
];

function sanitizeNonNegative(val, fallback = 0) {
  const num = Number(val);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return num;
}

/**
 * Calcula o cenário completo de ROI. Faturamento, margem e ticket são mensais; o plano tem
 * um valor total e uma duração em meses, e o ROI compara os dois no mesmo período:
 * - Qtd média de transações (mês) = Faturamento / Ticket médio
 * - Aumento de faturamento (mês) = Faturamento * (% aumento vendas)
 * - Margem extra (mês) = Aumento de faturamento * (% margem de contribuição)
 * - Margem extra no período = Margem extra (mês) * meses do plano
 * - ROI líquido = (Margem extra no período - Valor do plano) / Valor do plano
 * - Ponto de equilíbrio (mês) = Valor do plano / meses / (% margem de contribuição)
 * - Dias para o plano se pagar = Valor do plano / (Margem extra do mês / 30)
 * - Transações com aumento de ticket = Qtd transações * (% ativação ticket)
 * - Incremento médio do ticket = Ticket médio * (% aumento ticket)
 * - Aumento extra do faturamento = Transações ativadas * Incremento médio do ticket
 */
export function calculateRoiScenario(input = {}) {
  const monthlyRevenue = sanitizeNonNegative(input.monthlyRevenue, 0);
  const averageTicket = sanitizeNonNegative(input.averageTicket, 0);
  const salesLiftPct = sanitizeNonNegative(input.salesLiftPct, ROI_DEFAULTS.salesLiftPct);
  const contributionMarginPct = sanitizeNonNegative(input.contributionMarginPct, ROI_DEFAULTS.contributionMarginPct);
  const planCost = sanitizeNonNegative(input.planCost, ROI_DEFAULTS.planCost);
  const planMonths = Math.max(1, Math.round(sanitizeNonNegative(input.planMonths, ROI_DEFAULTS.planMonths)) || 1);
  const ticketActivationPct = sanitizeNonNegative(input.ticketActivationPct, ROI_DEFAULTS.ticketActivationPct);
  const ticketLiftPct = sanitizeNonNegative(input.ticketLiftPct, ROI_DEFAULTS.ticketLiftPct);

  const avgTransactions = averageTicket > 0 ? monthlyRevenue / averageTicket : 0;
  const revenueIncrease = monthlyRevenue * (salesLiftPct / 100);
  const extraMargin = revenueIncrease * (contributionMarginPct / 100);
  const revenueIncreasePeriod = revenueIncrease * planMonths;
  const extraMarginPeriod = extraMargin * planMonths;
  const netIncrement = extraMarginPeriod - planCost;
  const roiPct = planCost > 0 ? (netIncrement / planCost) * 100 : 0;
  const marginPerReal = planCost > 0 ? extraMarginPeriod / planCost : 0;

  const breakEvenMonthlyRevenue = contributionMarginPct > 0 ? planCost / planMonths / (contributionMarginPct / 100) : 0;
  const breakEvenSalesLiftPct = monthlyRevenue > 0 ? (breakEvenMonthlyRevenue / monthlyRevenue) * 100 : 0;
  const breakEvenTransactions = averageTicket > 0 ? breakEvenMonthlyRevenue / averageTicket : 0;
  const paybackDays = extraMargin > 0 ? planCost / (extraMargin / 30) : null;

  const ticketActivatedTransactions = avgTransactions * (ticketActivationPct / 100);
  const ticketAvgIncrement = averageTicket * (ticketLiftPct / 100);
  const ticketExtraRevenue = ticketActivatedTransactions * ticketAvgIncrement;
  const totalCombinedRevenueIncrease = revenueIncrease + ticketExtraRevenue;

  return {
    monthlyRevenue,
    averageTicket,
    salesLiftPct,
    contributionMarginPct,
    planCost,
    planMonths,
    ticketActivationPct,
    ticketLiftPct,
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
    paybackDays,
    ticketActivatedTransactions,
    ticketAvgIncrement,
    ticketExtraRevenue,
    totalCombinedRevenueIncrease
  };
}

/** Cenário de um segmento/premissa para cada um dos planos comerciais. */
export function calculatePlanComparison(input = {}) {
  return ROI_PLANS.map((plan) => ({
    plan,
    result: calculateRoiScenario({ ...input, planCost: plan.totalPrice, planMonths: plan.months })
  }));
}
