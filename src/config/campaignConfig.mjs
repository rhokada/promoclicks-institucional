/**
 * PromoClicks — Fonte Única de Fatos da Campanha (P0)
 *
 * Todos os dados do Natal Premiado 2026 foram conferidos em 16/12/2026 no portal oficial
 * e no Regulamento PDF homologado pela SPA/MF.
 *
 * Procedimento de regeneração em viradas de fase (site estático):
 * 1. Atualizar/confirmar o estado da edição e rodar `npm run check` e `npm test`.
 * 2. Como o site é estático pré-renderizado, todas as páginas exibem datas absolutas e
 *    chamadas duráveis sem depender de JavaScript no navegador.
 */

export const NATAL_PREMIADO_2026 = {
  id: 'natal-premiado-2026',
  name: 'Natal Premiado 2026',
  legalTitle: 'REGULAMENTO DA PROMOÇÃO: “NATAL PREMIADO”',
  modality: 'Assemelhada a Sorteio',
  territory: 'Território nacional',
  certificateNumber: '04.054723/2026',
  certificateFull: 'Certificado de Autorização SPA/MF nº 04.054723/2026',
  promoterLegalName: 'BIG DATA HELIX TECNOLOGIA LTDA',
  promoterCnpj: '26.702.873/0001-30',
  promoterLocation: 'São Paulo/SP',
  participatingCompaniesCount: 14,
  portalUrl: 'https://natalpremiado.promoclicks.com.br',
  portalHomeUrl: 'https://natalpremiado.promoclicks.com.br/home',
  registrationUrl: 'https://natalpremiado.promoclicks.com.br/novo-cadastro',
  regulationUrl: 'https://natalpremiado.promoclicks.com.br/regulamento',
  regulationPdfUrl: 'https://natalpremiado.promoclicks.com.br/assets/pdf-regulamento/Regulamento.pdf',
  consumerSupportUrl: 'https://natalpremiado.promoclicks.com.br/contato',
  consumerSupportEmail: 'natalpremiado@promoclicks.com.br',
  spaReferenceUrl: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas/promocao-comercial',
  lastReviewedAt: '2026-12-17',
  timezone: 'America/Sao_Paulo',

  dates: {
    // ISO YYYY-MM-DD em America/Sao_Paulo para comparações determinísticas de fase
    enrollmentStartIso: null,
    enrollmentEndIso: '2026-11-30', // Adesão já encerrada antes da vigência em 01/12/2026
    validityStartIso: '2026-12-01',
    validityEndIso: '2027-01-04',
    purchaseStartIso: '2026-12-01',
    purchaseEndIso: '2026-12-25',
    registrationStartIso: '2026-12-01',
    registrationEndIso: '2026-12-25',
    federalLotteryDrawIso: '2026-12-30',
    auditIso: '2027-01-04',
    resultDisclosureIso: null, // Sem data fixa no regulamento; após verificação do contemplado
    historicalAfterIso: '2027-01-31',

    // Rótulos humanos oficiais conforme Regulamento PDF
    validityLabel: '01/12/2026 a 04/01/2027',
    purchaseAndRegistrationLabel: '01/12/2026 a 25/12/2026 (até às 23h59, horário de Brasília)',
    purchaseShortLabel: '01 a 25 de dezembro de 2026',
    federalLotteryDrawLabel: '30/12/2026 (extração da Loteria Federal, ou extração subsequente aplicável)',
    auditLabel: '04/01/2027 às 18h00',
    resultDisclosureLabel:
      'Divulgado no portal oficial após verificação e confirmação do contemplado (sem data fixa prévia no regulamento)'
  },

  rules: {
    minimumPurchaseValue: 'R$ 50,00',
    luckyNumberRule: '1 número da sorte a cada R$ 50,00 em compras e seus múltiplos',
    cpfLimitsNote:
      'Os limites de números da sorte por CPF variam por empresa participante conforme definido no regulamento oficial (ex.: 10, 20, 30 ou 50 números conforme o estabelecimento).',
    acceptedDocuments: 'NFS-e, NF-e, NFC-e, CF-e-SAT, ECF e comprovantes de pagamento POS (Crédito, Débito ou PIX)',
    extraPrizeNote:
      'O regulamento também prevê a Série “PRÊMIO EXTRA” (1 Cartão Pré-Pago de R$ 200,00) exclusiva para compras >= R$ 50,00 em empresa participante específica descrita nas cláusulas 1.2.1 e 8.2.2.'
  },

  prizes: {
    mainPrizeValue: 'R$ 1.000,00',
    mainPrizeDescription: 'Cartão Pré-Pago de R$ 1.000,00 sem função saque e/ou transferência (validade de 180 dias, sem conversão em dinheiro)',
    extraPrizeValue: 'R$ 200,00',
    extraPrizeDescription: 'Cartão Pré-Pago de R$ 200,00 sem função saque e/ou transferência (Série PRÊMIO EXTRA, conforme regulamento)',
    totalValue: 'R$ 1.200,00'
  }
};

/**
 * Converte um Date (ou string ISO) para data calendário YYYY-MM-DD no fuso America/Sao_Paulo.
 */
export function toSaoPauloDateIso(now = new Date(), timeZone = 'America/Sao_Paulo') {
  const dateObj = now instanceof Date ? now : new Date(now);
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(dateObj);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

/**
 * Determina o estado oficial da campanha em America/Sao_Paulo com relógio injetável para testes.
 * Estados possíveis:
 * - enrollment_open
 * - participation_active
 * - participation_ended
 * - historical_edition
 */
export function getCampaignPhase(campaign = NATAL_PREMIADO_2026, now = new Date()) {
  const todayIso = toSaoPauloDateIso(now, campaign.timezone || 'America/Sao_Paulo');
  const d = campaign.dates;

  if (todayIso < d.purchaseStartIso) {
    const canEnroll = Boolean(d.enrollmentOpenDuringPreLaunch);
    return {
      phase: 'enrollment_open',
      saoPauloDate: todayIso,
      badgeLabel: canEnroll
        ? 'Adesão de empresas aberta'
        : 'Pré-abertura · Adesão de 2026 encerrada',
      b2bAction: canEnroll
        ? 'Solicitar adesão comercial'
        : 'Planejar a próxima campanha coletiva ou exclusiva',
      b2cAction: 'Consultar condições oficiais disponíveis no portal'
    };
  }

  if (todayIso >= d.purchaseStartIso && todayIso <= d.purchaseEndIso) {
    return {
      phase: 'participation_active',
      saoPauloDate: todayIso,
      badgeLabel: 'Edição 2026 em andamento · Cadastro de compras aberto até 25/12/2026 às 23h59 (horário de Brasília)',
      b2bAction: 'Planejar a próxima campanha coletiva ou exclusiva com a PromoClicks',
      b2cAction: 'Cadastrar comprovante no portal oficial e consultar o regulamento'
    };
  }

  if (todayIso > d.purchaseEndIso && todayIso <= d.historicalAfterIso) {
    return {
      phase: 'participation_ended',
      saoPauloDate: todayIso,
      badgeLabel: 'Compras e cadastros encerrados em 25/12/2026 · Acompanhamento de sorteio e apuração',
      b2bAction: 'Solicitar proposta para futuras campanhas coletivas ou exclusivas',
      b2cAction: 'Acompanhar extração (30/12), apuração (04/01/2027) e divulgação oficial após confirmação'
    };
  }

  return {
    phase: 'historical_edition',
    saoPauloDate: todayIso,
    badgeLabel: 'Edição 2026 encerrada · Referência de campanha realizada',
    b2bAction: 'Conhecer os resultados e solicitar proposta para nova campanha',
    b2cAction: 'Consultar documentação arquivada e canais oficiais de suporte'
  };
}
