/**
 * PromoClicks — Motor Matemático e Segmentos da Calculadora de ROI
 * Valores de referência baseados em simulação estimada com premissas editáveis.
 */

export const ROI_DEFAULTS = {
  salesLiftPct: 5,
  contributionMarginPct: 30,
  planCost: 400,
  ticketActivationPct: 10,
  ticketLiftPct: 5
};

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
 * Calcula o cenário completo de ROI com base nas fórmulas de referência:
 * - Qtd média de transações = Faturamento / Ticket médio
 * - Aumento de faturamento = Faturamento * (% aumento vendas)
 * - Margem extra = Aumento de faturamento * (% margem de contribuição)
 * - ROI = (Margem extra - Plano) / Plano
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
  const ticketActivationPct = sanitizeNonNegative(input.ticketActivationPct, ROI_DEFAULTS.ticketActivationPct);
  const ticketLiftPct = sanitizeNonNegative(input.ticketLiftPct, ROI_DEFAULTS.ticketLiftPct);

  const avgTransactions = averageTicket > 0 ? monthlyRevenue / averageTicket : 0;
  const revenueIncrease = monthlyRevenue * (salesLiftPct / 100);
  const extraMargin = revenueIncrease * (contributionMarginPct / 100);
  const roiPct = planCost > 0 ? ((extraMargin - planCost) / planCost) * 100 : 0;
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
    ticketActivationPct,
    ticketLiftPct,
    avgTransactions,
    revenueIncrease,
    extraMargin,
    roiPct,
    ticketActivatedTransactions,
    ticketAvgIncrement,
    ticketExtraRevenue,
    totalCombinedRevenueIncrease
  };
}
