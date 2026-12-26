/**
 * PromoClicks — Acervo de atos normativos da SPA/MF (Central /atualizacoes-spa-mf/)
 *
 * REGRA EDITORIAL (inegociável): só entra neste arquivo ato cujo texto oficial foi ABERTO e LIDO
 * na URL indicada em `officialUrl` (planalto.gov.br, in.gov.br ou gov.br/fazenda), com número,
 * data de publicação e ementa conferidos. Não incluir número de portaria, data de DOU ou URL
 * a partir de fonte secundária. Ao revisar um item, atualize `lastVerifiedAt`.
 *
 * Campos:
 *  - publishedAt: data de publicação no Diário Oficial da União (AAAA-MM-DD)
 *  - effectiveAt: data de entrada em vigor quando o próprio ato a fixa em data certa (ou null)
 *  - status: vigente | alterada | revogada | em-consulta | aplicacao-residual
 *  - scope: escopo principal; `alsoAffects` lista escopos secundários (filtros da página)
 */

export const SPA_UPDATES_PUBLISHED_AT = '2026-12-23';
export const SPA_UPDATES_REVIEWED_AT = '2026-12-23';
export const SPA_FEED_PATH = '/spa-mf-feed.xml';

export const SPA_SCOPES = [
  { id: 'promocoes-comerciais', label: 'Promoções comerciais', law: 'Lei nº 5.768/71' },
  { id: 'apostas-quota-fixa', label: 'Apostas de quota fixa', law: 'Lei nº 14.790/23' },
  { id: 'loterias', label: 'Loterias', law: 'Lei nº 13.756/18' },
  { id: 'lgpd-compliance', label: 'LGPD e compliance', law: 'Lei nº 13.709/18' }
];

export const SPA_TYPES = [
  { id: 'lei', label: 'Lei' },
  { id: 'mp', label: 'Medida provisória' },
  { id: 'decreto', label: 'Decreto' },
  { id: 'portaria', label: 'Portaria' },
  { id: 'instrucao-normativa', label: 'Instrução normativa' },
  { id: 'nota-tecnica', label: 'Nota técnica' },
  { id: 'comunicado', label: 'Comunicado' }
];

export const SPA_STATUSES = [
  { id: 'vigente', label: 'Vigente' },
  { id: 'alterada', label: 'Vigente com alterações' },
  { id: 'aplicacao-residual', label: 'Aplicação residual' },
  { id: 'revogada', label: 'Revogada' },
  { id: 'em-consulta', label: 'Em consulta pública' }
];

export const SPA_IMPACT_LEVELS = [
  { id: 'alta', label: 'alta' },
  { id: 'media', label: 'média' },
  { id: 'informativa', label: 'informativa' }
];

const SPA_BASE = 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas';

export const SPA_OFFICIAL_SOURCES = [
  {
    label: 'Secretaria de Prêmios e Apostas (SPA/MF)',
    url: SPA_BASE,
    description: 'página institucional da secretaria, com avisos e notícias.'
  },
  {
    label: 'Legislação de promoção comercial na SPA/MF',
    url: `${SPA_BASE}/legislacao/promocao-comercial`,
    description: 'lista oficial de leis, decretos e portarias aplicáveis a sorteios, concursos e vale-brindes.'
  },
  {
    label: 'Índice de legislação da SPA/MF',
    url: `${SPA_BASE}/legislacao`,
    description: 'separa promoção comercial, apostas de quota fixa, loterias e legislação geral.'
  },
  {
    label: 'SCPC — Sistema de Controle de Promoção Comercial',
    url: `${SPA_BASE}/promocao-comercial/scpc`,
    description: 'página oficial de acesso ao sistema de pedidos de autorização e prestação de contas.'
  },
  {
    label: 'Diário Oficial da União — pesquisa',
    url: 'https://www.in.gov.br/consulta',
    description: 'busca por “SPA/MF” ou “Secretaria de Prêmios e Apostas” para localizar novas portarias no dia da publicação.'
  },
  {
    label: 'Diário Oficial da União — leitura do jornal',
    url: 'https://www.in.gov.br/leiturajornal',
    description: 'edição do dia, Seção 1, órgão Ministério da Fazenda.'
  },
  {
    label: 'Portal da Legislação (Planalto)',
    url: 'https://www4.planalto.gov.br/legislacao',
    description: 'textos compilados de leis, decretos e medidas provisórias, com notas de alteração e revogação.'
  }
];

const REL = {
  glossarioSpa: { path: '/glossario/spa-mf/', label: 'O que é a SPA/MF' },
  glossarioScpc: { path: '/glossario/scpc/', label: 'O que é o SCPC' },
  glossarioGru: { path: '/glossario/taxa-gru/', label: 'Taxa e GRU' },
  glossarioLei: { path: '/glossario/#lei-5768-71', label: 'Lei nº 5.768/71 no glossário' },
  glossarioDecreto: { path: '/glossario/#decreto-70951-72', label: 'Decreto nº 70.951/72 no glossário' },
  glossarioConcurso: { path: '/glossario/#concurso-comercial-vs-cultural', label: 'Concurso comercial x cultural' },
  glossarioPrestacao: { path: '/glossario/#prestacao-de-contas-spa', label: 'Prestação de contas' },
  glossarioCertificado: { path: '/glossario/#certificado-de-autorizacao', label: 'Certificado de autorização' },
  glossarioApostas: { path: '/glossario/#aposta-quota-fixa-vs-promocao', label: 'Aposta x promoção comercial' },
  glossarioLgpd: { path: '/glossario/lgpd-em-promocoes/', label: 'LGPD em promoções' },
  glossarioComunitaria: { path: '/glossario/#campanha-comunitaria', label: 'Campanha comunitária' },
  blogSpa: { path: '/blog/o-que-e-secretaria-de-premios-e-apostas-spa-mf/', label: 'Guia da SPA/MF' },
  blogRegulamentacao: {
    path: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
    label: 'Como funciona a regulamentação'
  },
  coletivas: { path: '/servicos/campanhas-coletivas/', label: 'Campanhas coletivas' },
  exclusivas: { path: '/servicos/campanhas-exclusivas/', label: 'Campanhas exclusivas' },
  privacidade: { path: '/politica-de-privacidade/', label: 'Política de Privacidade' },
  confiavel: { path: '/a-promoclicks-e-confiavel/', label: 'Dados oficiais da PromoClicks' }
};

const VERIFIED = '2026-12-23';

const RESIDUAL_NOTE =
  'Não localizamos revogação expressa. A atividade que o ato regulamenta foi proibida pela MP nº 1.394/2026, que mantém as regras anteriores aplicáveis aos fatos do período autorizado e às obrigações de transição.';

/** Atos de apostas de quota fixa: texto-padrão de impacto, sempre deixando claro que não alcançam o varejo. */
function betsAct({ id, number, type = 'portaria', publishedAt, effectiveAt = null, status = 'aplicacao-residual', statusNote, shortRole, title, plainSummary, retailNote = '', officialUrl, officialSourceLabel = 'DOU', keywords = [] }) {
  return {
    id,
    number,
    type,
    scope: 'apostas-quota-fixa',
    publishedAt,
    effectiveAt,
    status,
    ...(statusNote || status === 'aplicacao-residual' ? { statusNote: statusNote || RESIDUAL_NOTE } : {}),
    impactLevel: 'informativa',
    shortRole,
    title,
    plainSummary,
    practicalImpactForRetail: `Não se aplica a sorteios, concursos e vale-brindes do varejo, que seguem a Lei nº 5.768/71.${retailNote ? ` ${retailNote}` : ''}`,
    officialUrl,
    officialSourceLabel,
    relatedPromoClicksPaths: [REL.glossarioApostas],
    keywords: ['bets', ...keywords],
    lastVerifiedAt: VERIFIED
  };
}

export const SPA_UPDATES = [
  // ---------------------------------------------------------------- 2026
  {
    id: 'portaria-spa-mf-3005-2026',
    number: 'Portaria SPA/MF nº 3.005, de 2 de outubro de 2026',
    type: 'portaria',
    scope: 'apostas-quota-fixa',
    publishedAt: '2026-10-02',
    effectiveAt: '2026-10-02',
    status: 'vigente',
    impactLevel: 'informativa',
    shortRole: 'encerramento das obrigações dos operadores de apostas',
    title:
      'Estabelece procedimentos, fluxos operacionais e prazos finais para o cumprimento das obrigações dos operadores de apostas de quota fixa cujas autorizações são extintas pela Medida Provisória nº 1.394/2026.',
    plainSummary:
      'Organiza o encerramento das obrigações regulatórias, pecuniárias, contábeis, cadastrais e informacionais das empresas que tinham autorização do Ministério da Fazenda para explorar apostas de quota fixa.',
    practicalImpactForRetail:
      'Não cria obrigação para sorteios, concursos ou vale-brindes do varejo. Interessa a marcas e agências apenas como contexto: trata do encerramento de operações de apostas, e não de promoções comerciais.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-spa/mf-n-3.005-de-2-de-outubro-de-2026-736227960',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioApostas],
    keywords: ['bets', 'operadores', 'extinção das autorizações'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'mp-1394-2026',
    number: 'Medida Provisória nº 1.394, de 25 de setembro de 2026',
    type: 'mp',
    scope: 'apostas-quota-fixa',
    alsoAffects: ['loterias'],
    publishedAt: '2026-09-25',
    effectiveAt: '2026-09-25',
    status: 'vigente',
    statusNote:
      'Medida provisória: tem força de lei desde a publicação e depende de apreciação do Congresso Nacional. Na conferência de 23/12/2026, a página do Planalto não registrava conversão em lei nem perda de eficácia.',
    impactLevel: 'alta',
    shortRole: 'proíbe a exploração, a oferta, a intermediação e a publicidade de apostas de quota fixa',
    title:
      'Proíbe a exploração, a oferta, a intermediação e a publicidade de loterias de apostas de quota fixa no território nacional, institui comitê interinstitucional de fiscalização e altera a Lei nº 14.790/2023.',
    plainSummary:
      'Proíbe as apostas de quota fixa (bets) em meio físico ou virtual, inclusive as oferecidas por empresas sediadas no exterior, e determina a extinção das autorizações em trinta dias contados da publicação. Revoga o Capítulo V da Lei nº 13.756/2018 e os arts. 1º a 40, 43 a 48 e 54 da Lei nº 14.790/2023. A proibição não alcança as demais modalidades lotéricas autorizadas por lei.',
    practicalImpactForRetail:
      'A promoção comercial com distribuição gratuita de prêmios continua regida pela Lei nº 5.768/71 e não foi alterada por esta medida. Para marcas, veículos e agências, o ponto de atenção é a proibição de publicidade de apostas de quota fixa: campanhas, patrocínios e ações com esse tipo de anunciante precisam ser revistos.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/mpv/mpv1394.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [REL.glossarioApostas, REL.blogSpa],
    keywords: ['bets', 'proibição', 'publicidade de apostas', 'jogos on-line', 'apostas esportivas'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-spa-mf-2750-2026',
    number: 'Portaria SPA/MF nº 2.750, de 10 de setembro de 2026',
    type: 'portaria',
    scope: 'apostas-quota-fixa',
    publishedAt: '2026-09-14',
    effectiveAt: '2026-09-14',
    status: 'vigente',
    impactLevel: 'informativa',
    shortRole: 'bloqueio de pagamentos ligados à exploração irregular de apostas',
    title:
      'Dispõe sobre a prevenção, a identificação e a repressão de transações de pagamento relacionadas à exploração irregular de apostas de quota fixa e revoga a Portaria SPA/MF nº 566/2025.',
    plainSummary:
      'Define procedimentos para identificar e reprimir transações de pagamento ligadas à exploração irregular de apostas de quota fixa e trata da comunicação formal prevista na Portaria MF nº 1.766/2026 e na Lei Complementar nº 224/2025.',
    practicalImpactForRetail:
      'Não se aplica a promoções comerciais. É norma voltada a meios de pagamento e a operações irregulares de apostas; lojistas que apenas recebem pagamentos de vendas e distribuem prêmios gratuitos não são o alvo do ato.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-spa/mf-n-2.750-de-10-de-setembro-de-2026-731640600',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioApostas],
    keywords: ['bets', 'meios de pagamento', 'apostas ilegais'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-spa-mf-1818-2026',
    number: 'Portaria SPA/MF nº 1.818, de 22 de junho de 2026',
    type: 'portaria',
    scope: 'promocoes-comerciais',
    publishedAt: '2026-06-29',
    effectiveAt: '2026-06-29',
    status: 'vigente',
    impactLevel: 'alta',
    shortRole: 'regime sancionador e termo de compromisso das promoções comerciais',
    title:
      'Regulamenta o regime sancionador e o rito para a celebração de termo de compromisso no âmbito da distribuição gratuita de prêmios e da captação antecipada de poupança popular (Lei nº 5.768/71 e Decreto nº 70.951/72).',
    plainSummary:
      'Reúne em um ato próprio as regras de apuração de infrações e aplicação de sanções em promoções comerciais e cria o rito para celebrar termo de compromisso com a SPA/MF. Revoga o art. 60 da Portaria SEAE/ME nº 7.638/2022 e o art. 24 da Portaria SEAE/ME nº 7.660/2022, que tratavam de sanções.',
    practicalImpactForRetail:
      'É a norma que orienta o que acontece quando uma promoção é realizada sem autorização ou em desacordo com o plano aprovado. Empresas que já fazem campanhas devem revisar regulamento, divulgação e prestação de contas à luz deste regime, e não mais do art. 60 da Portaria nº 7.638/2022.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-spa/mf-n-1.818-de-22-de-junho-de-2026-716789586',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.blogRegulamentacao, REL.glossarioCertificado, REL.exclusivas],
    keywords: ['multa', 'sanção', 'penalidade', 'termo de compromisso', 'promoção sem autorização', 'fiscalização'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 2025
  {
    id: 'portaria-spa-mf-817-2025',
    number: 'Portaria SPA/MF nº 817, de 15 de abril de 2025',
    type: 'portaria',
    scope: 'promocoes-comerciais',
    alsoAffects: ['apostas-quota-fixa', 'loterias'],
    publishedAt: '2025-04-16',
    effectiveAt: '2025-04-16',
    status: 'vigente',
    impactLevel: 'media',
    shortRole: 'agenda regulatória da SPA/MF para 2025/2026',
    title: 'Institui a Agenda Regulatória para o biênio 2025/2026 da Secretaria de Prêmios e Apostas do Ministério da Fazenda.',
    plainSummary:
      'Publica a lista de iniciativas regulatórias que a SPA/MF planejou para 2025 e 2026, com a previsão de publicação das minutas de cada uma. Um dos itens é a modernização da regulamentação e dos procedimentos de promoção comercial, com melhorias no SCPC; outro é a revisão das regras da Lotex.',
    practicalImpactForRetail:
      'Não cria obrigação imediata. Mostra que a revisão das regras de promoção comercial estava na agenda oficial, o que resultou no grupo de trabalho da Portaria SPA/MF nº 230/2026. Qualquer mudança só vale depois de publicada em ato próprio no DOU.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-817-de-15-de-abril-de-2025-624258870',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.blogSpa, REL.glossarioScpc],
    keywords: ['agenda regulatória', 'planejamento', 'minutas', 'modernização', 'SCPC'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 2024
  {
    id: 'decreto-12307-2024',
    number: 'Decreto nº 12.307, de 11 de dezembro de 2024',
    type: 'decreto',
    scope: 'promocoes-comerciais',
    publishedAt: '2024-12-12',
    effectiveAt: '2025-01-01',
    status: 'vigente',
    impactLevel: 'alta',
    shortRole: 'tabela atual da taxa de autorização das promoções',
    title:
      'Altera o Anexo I da Medida Provisória nº 2.158-35/2001 para atualizar os valores da taxa de autorização das atividades de que trata a Lei nº 5.768/71.',
    plainSummary:
      'Atualiza a tabela da taxa de autorização cobrada conforme o valor da promoção comercial. A tabela vai de R$ 34,00 (promoções de até R$ 1.000,00) a R$ 83.334,00 (promoções de valor igual ou superior a R$ 1.667.000,01) e vale desde 1º de janeiro de 2025.',
    practicalImpactForRetail:
      'É o ato a consultar para estimar o custo regulatório de uma campanha antes de protocolar o pedido: a faixa é definida pelo valor total da promoção. Orçamentos feitos com a tabela anterior a 2025 estão desatualizados.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/D12307.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [REL.glossarioGru, { path: '/calculadora-roi/', label: 'Calculadora de ROI' }],
    keywords: ['taxa de autorização', 'taxa de fiscalização', 'GRU', 'custo', 'tabela de valores'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-spa-mf-1233-2024',
    number: 'Portaria SPA/MF nº 1.233, de 31 de julho de 2024',
    type: 'portaria',
    scope: 'apostas-quota-fixa',
    publishedAt: '2024-08-01',
    effectiveAt: '2024-08-01',
    status: 'aplicacao-residual',
    statusNote:
      'Não localizamos revogação expressa. A atividade que o ato regulamenta foi proibida pela MP nº 1.394/2026, que mantém as regras anteriores aplicáveis aos fatos do período autorizado e às obrigações de transição.',
    impactLevel: 'informativa',
    shortRole: 'regime sancionador das apostas de quota fixa',
    title: 'Regulamenta o regime sancionador no âmbito da exploração comercial da modalidade lotérica de apostas de quota fixa.',
    plainSummary:
      'Define infrações, sanções e o processo administrativo sancionador aplicável aos operadores de apostas de quota fixa.',
    practicalImpactForRetail:
      'Não se aplica a sorteios e concursos do varejo. As sanções de promoções comerciais têm ato próprio: a Portaria SPA/MF nº 1.818/2026.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-1.233-de-31-de-julho-de-2024-575659805',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioApostas],
    keywords: ['bets', 'sanções', 'multa'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-spa-mf-1231-2024',
    number: 'Portaria SPA/MF nº 1.231, de 31 de julho de 2024',
    type: 'portaria',
    scope: 'apostas-quota-fixa',
    publishedAt: '2024-08-01',
    effectiveAt: '2024-08-01',
    status: 'aplicacao-residual',
    statusNote:
      'Não localizamos revogação expressa. A atividade que o ato regulamenta foi proibida pela MP nº 1.394/2026, que mantém as regras anteriores aplicáveis aos fatos do período autorizado e às obrigações de transição.',
    impactLevel: 'media',
    shortRole: 'jogo responsável e publicidade de apostas',
    title:
      'Estabelece regras e diretrizes para o jogo responsável e para as ações de comunicação, publicidade, propaganda e marketing, e regulamenta direitos e deveres de apostadores e operadores de apostas de quota fixa.',
    plainSummary:
      'Tratava de jogo responsável e das regras de comunicação e publicidade das casas de apostas, além dos direitos e deveres de apostadores e operadores.',
    practicalImpactForRetail:
      'É a norma que mais gera confusão em agências: suas regras de publicidade valiam para anunciantes de apostas, e não para a divulgação de sorteios e concursos de lojas e marcas. Desde a MP nº 1.394/2026, a publicidade de apostas de quota fixa está proibida.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-1.231-de-31-de-julho-de-2024-575670297',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioApostas],
    keywords: ['bets', 'publicidade', 'jogo responsável', 'marketing', 'influenciadores'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-spa-mf-1225-2024',
    number: 'Portaria SPA/MF nº 1.225, de 31 de julho de 2024',
    type: 'portaria',
    scope: 'apostas-quota-fixa',
    publishedAt: '2024-08-01',
    effectiveAt: '2024-08-01',
    status: 'aplicacao-residual',
    statusNote:
      'Não localizamos revogação expressa. A atividade que o ato regulamenta foi proibida pela MP nº 1.394/2026, que mantém as regras anteriores aplicáveis aos fatos do período autorizado e às obrigações de transição.',
    impactLevel: 'informativa',
    shortRole: 'monitoramento e fiscalização dos operadores de apostas',
    title:
      'Regulamenta o monitoramento e a fiscalização das atividades de exploração de apostas de quota fixa e dos agentes operadores de apostas.',
    plainSummary:
      'Disciplina como a SPA/MF monitora e fiscaliza os operadores de apostas de quota fixa.',
    practicalImpactForRetail:
      'Sem efeito sobre promoções comerciais. A fiscalização de sorteios, concursos e vale-brindes segue a Lei nº 5.768/71, o Decreto nº 70.951/72 e a Portaria SEAE/ME nº 7.638/2022.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-1.225-de-31-de-julho-de-2024-575691787',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioApostas],
    keywords: ['bets', 'fiscalização', 'monitoramento'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-spa-mf-1143-2024',
    number: 'Portaria SPA/MF nº 1.143, de 11 de julho de 2024',
    type: 'portaria',
    scope: 'apostas-quota-fixa',
    publishedAt: '2024-07-12',
    effectiveAt: '2024-07-12',
    status: 'aplicacao-residual',
    statusNote:
      'Não localizamos revogação expressa. A atividade que o ato regulamenta foi proibida pela MP nº 1.394/2026, que mantém as regras anteriores aplicáveis aos fatos do período autorizado e às obrigações de transição.',
    impactLevel: 'informativa',
    shortRole: 'prevenção à lavagem de dinheiro nos operadores de apostas',
    title:
      'Dispõe sobre políticas, procedimentos e controles internos de prevenção à lavagem de dinheiro e ao financiamento do terrorismo (PLD/FTP) a serem adotados pelos operadores de apostas de quota fixa.',
    plainSummary:
      'Exigia dos operadores de apostas políticas e controles internos de prevenção à lavagem de dinheiro, ao financiamento do terrorismo e a delitos correlatos.',
    practicalImpactForRetail:
      'Não se aplica a campanhas promocionais de varejo. É citada aqui para evitar que exigências de PLD/FTP de operadores de apostas sejam confundidas com requisitos de promoções comerciais.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-1.143-de-11-de-julho-de-2024-571718850',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioApostas],
    keywords: ['bets', 'PLD', 'lavagem de dinheiro', 'compliance'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-spa-mf-827-2024',
    number: 'Portaria SPA/MF nº 827, de 21 de maio de 2024',
    type: 'portaria',
    scope: 'apostas-quota-fixa',
    publishedAt: '2024-05-22',
    effectiveAt: '2024-05-22',
    status: 'aplicacao-residual',
    statusNote:
      'Não localizamos revogação expressa. As autorizações concedidas com base neste ato são extintas pela MP nº 1.394/2026, que proibiu a exploração de apostas de quota fixa.',
    impactLevel: 'informativa',
    shortRole: 'regras de autorização de operadores de apostas',
    title:
      'Estabelece as regras e as condições para obtenção da autorização para exploração comercial de apostas de quota fixa por agentes econômicos privados em todo o território nacional.',
    plainSummary:
      'Definia como uma empresa privada pedia autorização ao Ministério da Fazenda para explorar apostas de quota fixa, com requerimento pelo sistema SIGAP.',
    practicalImpactForRetail:
      'Autorização de operador de apostas e certificado de autorização de promoção comercial são coisas diferentes, pedidas em sistemas diferentes (SIGAP e SCPC). Uma loja que faz sorteio nunca precisou da autorização desta portaria.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-827-de-21-de-maio-de-2024-561240128',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioApostas, REL.glossarioScpc],
    keywords: ['bets', 'SIGAP', 'autorização de operador', 'outorga'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-spa-mf-797-2024',
    number: 'Portaria SPA/MF nº 797, de 17 de maio de 2024',
    type: 'portaria',
    scope: 'promocoes-comerciais',
    publishedAt: '2024-05-20',
    effectiveAt: '2024-05-20',
    status: 'vigente',
    statusNote:
      'Medida excepcional ligada à calamidade pública de 2024 no Rio Grande do Sul. Segue na lista de legislação de promoção comercial da SPA/MF (conferência de 23/12/2026).',
    impactLevel: 'media',
    shortRole: 'prorrogação de prazos de promoções no Rio Grande do Sul (2024)',
    title:
      'Permite a prorrogação de prazos, a dispensa da obrigação de realização e o aditamento de promoções comerciais com apurações ou mandatários em municípios do Rio Grande do Sul abrangidos pelo estado de calamidade pública.',
    plainSummary:
      'Autorizou, de forma excepcional, prorrogar prazos, aditar ou deixar de realizar promoções comerciais com apuração ou mandatário em municípios gaúchos atingidos pela calamidade de 2024.',
    practicalImpactForRetail:
      'Mostra como a SPA/MF trata situações de força maior: a flexibilização veio por ato específico, com alcance limitado. Fora de hipóteses como essa, prazos e datas do plano autorizado só mudam por aditamento aprovado.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-spa/mf-n-797-de-17-de-maio-de-2024-560715625',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.blogRegulamentacao],
    keywords: ['Rio Grande do Sul', 'calamidade', 'prorrogação', 'aditamento', 'força maior'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'decreto-11907-2024',
    number: 'Decreto nº 11.907, de 30 de janeiro de 2024',
    type: 'decreto',
    scope: 'promocoes-comerciais',
    alsoAffects: ['apostas-quota-fixa', 'loterias'],
    publishedAt: '2024-01-31',
    effectiveAt: null,
    status: 'alterada',
    statusNote:
      'Entrou em vigor vinte e um dias após a publicação (art. 6º). O texto do Planalto traz notas de alteração posteriores na estrutura do Ministério da Fazenda.',
    impactLevel: 'media',
    shortRole: 'define as competências da SPA/MF',
    title:
      'Aprova a Estrutura Regimental do Ministério da Fazenda; o art. 55 do Anexo I define as competências da Secretaria de Prêmios e Apostas.',
    plainSummary:
      'É o decreto que estrutura o Ministério da Fazenda. O art. 55 do Anexo I atribui à Secretaria de Prêmios e Apostas a competência para autorizar, regular, monitorar, fiscalizar e sancionar, entre outras atividades, a distribuição gratuita de prêmios a título de propaganda e a captação antecipada de poupança popular.',
    practicalImpactForRetail:
      'Explica por que o certificado de autorização de uma promoção é emitido pela SPA/MF e por que siglas antigas (SEAE, SECAP) ainda aparecem em portarias em vigor: a competência mudou de órgão, e os atos anteriores continuaram valendo.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/D11907.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [REL.glossarioSpa, REL.blogSpa],
    keywords: ['competência', 'estrutura regimental', 'SEAE', 'SECAP', 'criação da SPA'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 2023
  {
    id: 'lei-14790-2023',
    legalForce: 'PartiallyInForce',
    number: 'Lei nº 14.790, de 29 de dezembro de 2023',
    type: 'lei',
    scope: 'apostas-quota-fixa',
    alsoAffects: ['promocoes-comerciais'],
    publishedAt: '2023-12-30',
    effectiveAt: null,
    status: 'alterada',
    statusNote:
      'Parcialmente revogada pela MP nº 1.394/2026 (arts. 1º a 40, 43 a 48 e 54). Os arts. 50 e 52, que a SPA/MF indica como aplicáveis à promoção comercial, não constam da lista de revogação.',
    impactLevel: 'alta',
    shortRole: 'lei das apostas de quota fixa, hoje revogada em grande parte pela MP nº 1.394/2026',
    title:
      'Dispõe sobre a modalidade lotérica denominada apostas de quota fixa; altera as Leis nº 5.768/1971 e nº 13.756/2018 e a Medida Provisória nº 2.158-35/2001.',
    plainSummary:
      'Foi o marco legal das apostas de quota fixa (bets). Além disso, alterou a Lei nº 5.768/71 e o art. 50 da MP nº 2.158-35/2001, que tratam de promoções comerciais e da respectiva taxa. Em setembro de 2026, a MP nº 1.394 proibiu as apostas de quota fixa e revogou a maior parte dos seus artigos.',
    practicalImpactForRetail:
      'Para o varejo, o que importa nesta lei é a parte que mexeu na Lei nº 5.768/71 e na taxa de autorização. As regras de operador, outorga e tributação de apostas nunca se aplicaram a sorteios, concursos e vale-brindes de lojas e marcas.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [REL.glossarioApostas, REL.blogSpa],
    keywords: ['bets', 'lei das bets', 'apostas esportivas', 'taxa de autorização'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 2022
  {
    id: 'portaria-me-10819-2022',
    number: 'Portaria ME nº 10.819, de 21 de dezembro de 2022',
    type: 'portaria',
    scope: 'promocoes-comerciais',
    publishedAt: '2022-12-23',
    effectiveAt: '2023-01-02',
    status: 'vigente',
    impactLevel: 'media',
    shortRole: 'revogou as Portarias MF nº 41/2008 e nº 422/2013',
    title: 'Revoga atos normativos que especifica.',
    plainSummary:
      'Revogou seis portarias do extinto Ministério da Fazenda, entre elas a Portaria nº 41/2008 (regulamentação da distribuição gratuita de prêmios) e a Portaria nº 422/2013 (concursos exclusivamente culturais), com efeito a partir de 2 de janeiro de 2023.',
    practicalImpactForRetail:
      'Regulamentos, contratos e materiais que ainda citam a Portaria MF nº 41/2008 ou a nº 422/2013 como norma em vigor estão desatualizados. A referência atual é a Portaria SEAE/ME nº 7.638/2022.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-me-n-10.819-de-21-de-dezembro-de-2022-453258657',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.blogRegulamentacao],
    keywords: ['revogação', 'Portaria 41', 'Portaria 422', 'norma desatualizada'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-seae-me-7660-2022',
    number: 'Portaria SEAE/ME nº 7.660, de 18 de outubro de 2022',
    type: 'portaria',
    scope: 'promocoes-comerciais',
    publishedAt: '2022-10-21',
    effectiveAt: '2022-11-01',
    status: 'alterada',
    statusNote: 'O art. 24 foi revogado pela Portaria SPA/MF nº 1.818/2026.',
    impactLevel: 'media',
    shortRole: 'captação antecipada de poupança popular',
    title:
      'Regulamenta o processo de autorização para captação antecipada de poupança popular, a que se referem a Lei nº 5.768/71 e o Decreto nº 70.951/72.',
    plainSummary:
      'Disciplina o pedido de autorização para operações de captação antecipada de poupança popular, como a venda ou promessa de venda de mercadorias com pagamento antecipado do preço.',
    practicalImpactForRetail:
      'Interessa a varejistas que vendem com pagamento antecipado e entrega futura, modelo que também depende de autorização prévia. Não é a portaria dos sorteios e concursos: para esses, vale a Portaria SEAE/ME nº 7.638/2022.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-seae/me-n-7.660-de-18-de-outubro-de-2022-437958509',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioLei],
    keywords: ['poupança popular', 'pagamento antecipado', 'venda com entrega futura'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-seae-me-7638-2022',
    number: 'Portaria SEAE/ME nº 7.638, de 18 de outubro de 2022',
    type: 'portaria',
    scope: 'promocoes-comerciais',
    publishedAt: '2022-10-20',
    effectiveAt: '2022-11-01',
    status: 'alterada',
    statusNote:
      'Retificada no DOU de 11/11/2022. O art. 60 (sanções) foi revogado pela Portaria SPA/MF nº 1.818/2026.',
    impactLevel: 'alta',
    shortRole: 'portaria que regulamenta hoje sorteios, concursos e vale-brindes',
    title:
      'Regulamenta a distribuição gratuita de prêmios a que se referem a Lei nº 5.768/71 e o Decreto nº 70.951/72.',
    plainSummary:
      'É a portaria em vigor que detalha as modalidades (sorteio, vale-brinde, concurso e assemelhadas), os documentos do pedido de autorização e a prestação de contas. Entre outros pontos, prevê protocolo do pedido entre 40 e 120 dias antes do início da promoção, prestação de contas pelo SCPC em até trinta dias após a prescrição dos prêmios (art. 47) e caducidade do prêmio não reclamado em 180 dias (art. 64).',
    practicalImpactForRetail:
      'É o texto de trabalho de quem planeja uma campanha: define prazos de protocolo, o que entra no regulamento e como comprovar a entrega dos prêmios. O art. 26 lista os elementos que descaracterizam um concurso “exclusivamente cultural”, como vínculo com compra, uso da marca na mecânica e realização em rede social.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-seae/me-n-7.638-de-18-de-outubro-de-2022-437720665',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.blogRegulamentacao, REL.glossarioScpc, REL.glossarioPrestacao, REL.glossarioConcurso, REL.coletivas],
    keywords: [
      'pedido de autorização',
      'prestação de contas',
      'prazo',
      'regulamento',
      'concurso cultural',
      'sorteio',
      'vale-brinde',
      'SCPC',
      'qual portaria regula promoções'
    ],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 2020
  {
    id: 'portaria-secap-me-20749-2020',
    number: 'Portaria SECAP/ME nº 20.749, de 17 de setembro de 2020',
    type: 'portaria',
    scope: 'promocoes-comerciais',
    publishedAt: '2020-09-21',
    effectiveAt: '2020-09-21',
    status: 'vigente',
    statusNote: 'Consta da lista de legislação de promoção comercial da SPA/MF (conferência de 23/12/2026).',
    impactLevel: 'media',
    shortRole: 'sorteios e concursos de organizações da sociedade civil',
    title:
      'Aprova normas relativas à distribuição de prêmios mediante sorteio, vale-brinde, concurso ou operação assemelhada realizada por organizações da sociedade civil, com o intuito de arrecadar recursos para sua manutenção ou custeio.',
    plainSummary:
      'Regula a distribuição de prêmios feita por organizações da sociedade civil para arrecadar recursos destinados à própria manutenção ou custeio, hipótese prevista na Lei nº 5.768/71.',
    practicalImpactForRetail:
      'Vale para entidades sem fins lucrativos, e não para empresas. Associações comerciais, CDLs e marcas que apoiam ações beneficentes precisam distinguir a campanha da entidade (esta portaria) da promoção comercial da empresa (Portaria SEAE/ME nº 7.638/2022).',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-n-20.749-de-17-de-setembro-de-2020-278467072',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioComunitaria],
    keywords: ['organização da sociedade civil', 'OSC', 'filantropia', 'rifa beneficente', 'entidade sem fins lucrativos'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 2018
  {
    id: 'lei-13756-2018',
    legalForce: 'PartiallyInForce',
    number: 'Lei nº 13.756, de 12 de dezembro de 2018',
    type: 'lei',
    scope: 'promocoes-comerciais',
    alsoAffects: ['loterias', 'apostas-quota-fixa'],
    publishedAt: '2018-12-13',
    effectiveAt: null,
    status: 'alterada',
    statusNote:
      'O Capítulo IV (promoção comercial, arts. 26 e 27) segue em vigor. O Capítulo V (apostas de quota fixa) foi revogado pela MP nº 1.394/2026.',
    impactLevel: 'alta',
    shortRole: 'atribui ao Ministério da Fazenda a autorização e a fiscalização das promoções',
    title:
      'Dispõe sobre o Fundo Nacional de Segurança Pública, a destinação do produto da arrecadação das loterias, a promoção comercial e a modalidade lotérica denominada apostas de quota fixa.',
    plainSummary:
      'No Capítulo IV, a lei estabelece que são de responsabilidade do Ministério da Fazenda as atribuições do poder público previstas na Lei nº 5.768/71: análise dos pedidos, emissão das autorizações e fiscalização das promoções comerciais. A mesma lei trata da destinação da arrecadação das loterias.',
    practicalImpactForRetail:
      'É a base legal de quem autoriza a sua campanha: o Ministério da Fazenda, hoje por meio da SPA/MF. A lei também explica por que promoção comercial, loterias e apostas aparecem na mesma secretaria, embora sejam atividades com regras distintas.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13756.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [REL.glossarioSpa, REL.glossarioCertificado],
    keywords: ['competência', 'Ministério da Fazenda', 'loterias', 'Fundo Nacional de Segurança Pública'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'lei-13709-2018-lgpd',
    number: 'Lei nº 13.709, de 14 de agosto de 2018 (LGPD)',
    type: 'lei',
    scope: 'lgpd-compliance',
    publishedAt: '2018-08-15',
    effectiveAt: null,
    status: 'alterada',
    statusNote: 'Texto compilado no Planalto, com alterações posteriores anotadas artigo a artigo.',
    impactLevel: 'alta',
    shortRole: 'proteção dos dados pessoais dos participantes',
    title: 'Lei Geral de Proteção de Dados Pessoais (LGPD): dispõe sobre a proteção de dados pessoais e altera o Marco Civil da Internet.',
    plainSummary:
      'Disciplina o tratamento de dados pessoais por pessoas físicas e jurídicas, inclusive nos meios digitais. Não é uma norma da SPA/MF, mas incide sobre toda promoção que coleta nome, CPF, telefone ou comprovantes de compra.',
    practicalImpactForRetail:
      'Cadastro de participantes, envio de cupons fiscais e divulgação de ganhadores são tratamento de dados pessoais. O regulamento e a página de cadastro precisam informar finalidade, base legal, compartilhamento e prazo de guarda, além de um canal para o titular. Além da LGPD, o art. 12 da Portaria SEAE/ME nº 7.638/2022 permite formar cadastro com os dados coletados na promoção, mas veda vendê-los ou cedê-los, mesmo de graça.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [REL.glossarioLgpd, REL.privacidade, { path: '/servicos/inteligencia-de-dados/', label: 'Inteligência de dados' }],
    keywords: ['LGPD', 'dados pessoais', 'CPF', 'cadastro', 'consentimento', 'privacidade', 'ANPD'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 2013
  {
    id: 'portaria-mf-422-2013',
    number: 'Portaria MF nº 422, de 18 de julho de 2013',
    type: 'portaria',
    scope: 'promocoes-comerciais',
    publishedAt: '2013-07-22',
    effectiveAt: '2013-07-22',
    status: 'revogada',
    statusNote:
      'Revogada pela Portaria ME nº 10.819/2022 (art. 1º, VI), com efeito em 02/01/2023. O tema hoje está nos arts. 25 e 26 da Portaria SEAE/ME nº 7.638/2022.',
    impactLevel: 'media',
    shortRole: 'antiga norma dos concursos exclusivamente culturais',
    title:
      'Identifica hipóteses de comprometimento do caráter exclusivamente artístico, cultural, desportivo ou recreativo de concurso destinado à distribuição gratuita de prêmios.',
    plainSummary:
      'Listava as situações que descaracterizavam um concurso como exclusivamente artístico, cultural, desportivo ou recreativo e, portanto, o sujeitavam à autorização prévia.',
    practicalImpactForRetail:
      'Ainda é citada em regulamentos de “concurso cultural” copiados de modelos antigos. Quem usa essa referência deve trocá-la pelo art. 26 da Portaria SEAE/ME nº 7.638/2022, que hoje lista os elementos de descaracterização.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-n-422-de-18-de-julho-de-2013-30797034',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioConcurso],
    keywords: ['concurso cultural', 'rede social', 'norma revogada'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 2008
  {
    id: 'portaria-mf-41-2008',
    number: 'Portaria MF nº 41, de 19 de fevereiro de 2008',
    type: 'portaria',
    scope: 'promocoes-comerciais',
    publishedAt: '2008-02-21',
    effectiveAt: null,
    status: 'revogada',
    statusNote:
      'Revogada pela Portaria ME nº 10.819/2022 (art. 1º, IV), com efeito em 02/01/2023. A regulamentação em vigor é a Portaria SEAE/ME nº 7.638/2022.',
    impactLevel: 'media',
    shortRole: 'antiga regulamentação geral das promoções comerciais',
    title:
      'Regulamentava a distribuição gratuita de prêmios a título de propaganda, quando efetuada mediante sorteio, vale-brinde, concurso ou modalidade assemelhada.',
    plainSummary:
      'Foi por mais de uma década a portaria de referência para pedidos de autorização e prestação de contas de promoções comerciais. Deixou de valer em 2 de janeiro de 2023.',
    practicalImpactForRetail:
      'Continua aparecendo em regulamentos, propostas e textos de mercado. Em campanhas novas, a citação correta é a Portaria SEAE/ME nº 7.638/2022; a nº 41/2008 só interessa para promoções antigas, realizadas enquanto ela estava em vigor.',
    officialUrl: 'https://pesquisa.in.gov.br/imprensa/jsp/visualiza/index.jsp?data=21/02/2008&jornal=1&pagina=7',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.blogRegulamentacao],
    keywords: ['Portaria 41/2008', 'norma revogada', 'regulamento antigo'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 2001
  {
    id: 'mp-2158-35-2001-art-50',
    number: 'Medida Provisória nº 2.158-35, de 24 de agosto de 2001 (art. 50)',
    type: 'mp',
    scope: 'promocoes-comerciais',
    publishedAt: '2001-08-27',
    effectiveAt: null,
    status: 'alterada',
    statusNote:
      'O art. 50 tem redação dada pela Lei nº 14.790/2023, e os valores do Anexo I foram atualizados pelo Decreto nº 12.307/2024.',
    impactLevel: 'alta',
    shortRole: 'cria a taxa cobrada na autorização das promoções',
    title:
      'Altera a legislação da COFINS, do PIS/PASEP e do Imposto sobre a Renda; o art. 50 institui a taxa referente à autorização e à fiscalização das atividades da Lei nº 5.768/71.',
    plainSummary:
      'O art. 50 é a base legal da taxa cobrada de quem pede autorização para uma promoção comercial, calculada conforme a tabela do Anexo I. A redação atual vem da Lei nº 14.790/2023, e a tabela em vigor é a do Decreto nº 12.307/2024.',
    practicalImpactForRetail:
      'Toda campanha autorizada recolhe essa taxa por GRU antes da análise do pedido. Os textos oficiais usam tanto “taxa de fiscalização” quanto “taxa de autorização” para o mesmo recolhimento, o que explica a variação de nome em guias e materiais.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/mpv/2158-35.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [REL.glossarioGru],
    keywords: ['taxa de fiscalização', 'taxa de autorização', 'GRU', 'Anexo I'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 1972
  {
    id: 'decreto-70951-1972',
    number: 'Decreto nº 70.951, de 9 de agosto de 1972',
    type: 'decreto',
    scope: 'promocoes-comerciais',
    publishedAt: '1972-08-10',
    effectiveAt: '1972-08-10',
    status: 'alterada',
    statusNote: 'Texto do Planalto com alterações anotadas, entre elas as do Decreto nº 72.411/1973.',
    impactLevel: 'alta',
    shortRole: 'regulamenta a Lei nº 5.768/71',
    title:
      'Regulamenta a Lei nº 5.768/71, que dispõe sobre a distribuição gratuita de prêmios, mediante sorteio, vale-brinde ou concurso, a título de propaganda, e estabelece normas de proteção à poupança popular.',
    plainSummary:
      'Detalha a Lei nº 5.768/71: condições da autorização, características de cada modalidade de promoção e regras de proteção à poupança popular. As portarias do Ministério da Fazenda são editadas com base nele.',
    practicalImpactForRetail:
      'É o decreto citado, ao lado da lei, em todo certificado de autorização e regulamento de campanha. Na prática, o dia a dia operacional está na Portaria SEAE/ME nº 7.638/2022, que precisa ser lida em conjunto com ele.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/decreto/antigos/d70951.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [REL.glossarioDecreto, REL.blogRegulamentacao],
    keywords: ['regulamento da lei', 'modalidades', 'poupança popular'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- 1971
  {
    id: 'lei-5768-1971',
    number: 'Lei nº 5.768, de 20 de dezembro de 1971',
    type: 'lei',
    scope: 'promocoes-comerciais',
    publishedAt: '1971-12-21',
    effectiveAt: '1971-12-21',
    status: 'alterada',
    statusNote: 'Texto compilado no Planalto, com alterações anotadas até a Lei nº 15.182/2025.',
    impactLevel: 'alta',
    shortRole: 'lei-base das promoções comerciais: exige autorização prévia',
    title:
      'Abre a legislação sobre distribuição gratuita de prêmios, mediante sorteio, vale-brinde ou concurso, a título de propaganda, e estabelece normas de proteção à poupança popular.',
    plainSummary:
      'É a lei que rege as promoções comerciais no Brasil. O art. 1º determina que a distribuição gratuita de prêmios a título de propaganda, por sorteio, vale-brinde, concurso ou operação assemelhada, depende de prévia autorização do Ministério da Fazenda, concedida apenas a pessoas jurídicas.',
    practicalImpactForRetail:
      'Qualquer campanha em que o cliente concorre a prêmios ao comprar precisa de autorização antes de ser divulgada. É o número desta lei que aparece no regulamento e no certificado de autorização, e é ela que separa a promoção comercial das apostas e das loterias.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l5768.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [REL.glossarioLei, REL.glossarioCertificado, REL.coletivas, REL.confiavel],
    keywords: ['Lei 5768', 'autorização prévia', 'sorteio', 'vale-brinde', 'concurso', 'promoção comercial'],
    lastVerifiedAt: VERIFIED
  },

  // ================================================================ Acervo complementar
  // ---------------------------------------------------------------- Promoções comerciais
  {
    id: 'portaria-spa-mf-230-2026',
    number: 'Portaria SPA/MF nº 230, de 28 de janeiro de 2026',
    type: 'portaria',
    scope: 'promocoes-comerciais',
    publishedAt: '2026-02-04',
    effectiveAt: '2026-02-04',
    status: 'vigente',
    statusNote: 'Cria um grupo de trabalho. Não altera nenhuma regra em vigor: mudanças só valem depois de publicadas em ato próprio.',
    impactLevel: 'media',
    shortRole: 'grupo de trabalho para revisar as regras de promoção comercial',
    title:
      'Institui o Grupo de Trabalho Promoções Comerciais para subsidiar a revisão de normas e procedimentos relacionados à distribuição gratuita de prêmios, a partir do Relatório nº 5/2025 de Análise de Impacto Regulatório.',
    plainSummary:
      'Cria, dentro da SPA/MF, um grupo de trabalho para estudar a modernização das regras de promoção comercial. Entre os temas listados no art. 2º estão a simplificação da autorização para promoções de até determinado valor, autorizações para múltiplas promoções, outros procedimentos de sorteio além da vinculação com a Loteria Federal, desconto na taxa para empresas com histórico de conformidade, fiscalização baseada em risco e alterações na Portaria SEAE/ME nº 7.638/2022 e no SCPC.',
    practicalImpactForRetail:
      'É o melhor indicador do que pode mudar nas regras de sorteios e concursos, mas ainda não muda nada. Planeje campanhas pelas normas em vigor e trate os temas do grupo de trabalho como tendência a acompanhar, e não como regra.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-spa/mf-n-230-de-28-de-janeiro-de-2026-685368978',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.blogRegulamentacao, REL.glossarioScpc],
    keywords: ['grupo de trabalho', 'modernização', 'autorização simplificada', 'análise de impacto regulatório', 'o que pode mudar'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'nota-tecnica-sei-338-2025',
    number: 'Nota Técnica SEI nº 338/2025/MF',
    type: 'nota-tecnica',
    scope: 'promocoes-comerciais',
    publishedAt: '2025-02-03',
    dateKind: 'assinatura',
    effectiveAt: null,
    status: 'vigente',
    statusNote:
      'Documento de orientação da SPA/MF, assinado em 03/02/2025 e disponível na página de legislação de promoção comercial. Não é ato publicado no DOU.',
    impactLevel: 'alta',
    shortRole: 'veda cifrões, cédulas e imagens de dinheiro na divulgação de promoções',
    title:
      'Trata da proibição de impressos que imitem símbolos nacionais e cédulas ou moedas (cifrões e representações de dinheiro, entre outros) em promoções comerciais, com base no Decreto nº 70.951/72.',
    plainSummary:
      'Reforça que o material de divulgação de promoções comerciais não pode usar cifrões nem representações visuais de pagamento em dinheiro, por força do art. 11, VIII, do Decreto nº 70.951/72. A nota registra que a SPA/MF identificou essas práticas em vídeos, folders, sites e redes sociais e que o uso indevido pode levar à suspensão da promoção e à cassação do certificado de autorização.',
    practicalImpactForRetail:
      'Afeta diretamente a criação das peças: artes com cifrão, notas, moedas ou “chuva de dinheiro” devem ser evitadas em qualquer material da campanha, inclusive em redes sociais. Vale revisar layouts e roteiros com a agência antes de protocolar e de divulgar a promoção.',
    officialUrl:
      'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas/promocao-comercial/arquivos/sei_47975438_nota_tecnica_338-nota-tecnica-de-uso-de-simbolos.pdf',
    officialSourceLabel: 'SPA/MF, PDF',
    relatedPromoClicksPaths: [
      { path: '/glossario/cartao-pre-pago-sem-saque/', label: 'Cartão pré-pago sem saque' },
      REL.blogRegulamentacao
    ],
    keywords: ['cifrão', 'dinheiro', 'cédulas', 'material de divulgação', 'publicidade', 'arte da campanha', 'redes sociais'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'lei-14027-2020',
    number: 'Lei nº 14.027, de 20 de julho de 2020',
    type: 'lei',
    scope: 'promocoes-comerciais',
    publishedAt: '2020-07-21',
    effectiveAt: '2020-07-21',
    status: 'vigente',
    statusNote: 'Lei alteradora (conversão da MP nº 923/2020); suas mudanças estão incorporadas ao texto compilado da Lei nº 5.768/71.',
    impactLevel: 'media',
    shortRole: 'sorteios de emissoras de radiodifusão e de organizações da sociedade civil',
    title:
      'Altera a Lei nº 5.768/71 para estabelecer regras sobre a distribuição gratuita de prêmios realizada por concessionárias ou permissionárias de serviço de radiodifusão ou por organizações da sociedade civil.',
    plainSummary:
      'Incluiu na Lei nº 5.768/71 as regras para a distribuição de prêmios feita por emissoras de rádio e televisão e por organizações da sociedade civil.',
    practicalImpactForRetail:
      'Interessa a marcas que patrocinam promoções de emissoras ou apoiam campanhas de entidades: nesses casos, quem pede a autorização e responde pela promoção é a emissora ou a organização, em regime próprio, diferente do da promoção comercial da empresa.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14027.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [REL.glossarioLei, REL.glossarioComunitaria],
    keywords: ['radiodifusão', 'televisão', 'rádio', 'organização da sociedade civil', 'OSC'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- Loterias
  {
    id: 'mp-1407-2026',
    number: 'Medida Provisória nº 1.407, de 10 de dezembro de 2026',
    type: 'mp',
    scope: 'loterias',
    publishedAt: '2026-12-10',
    effectiveAt: '2026-12-10',
    status: 'vigente',
    statusNote:
      'Medida provisória recente, retificada no DOU de 22/12/2026 e ainda dependente de apreciação do Congresso Nacional (conferência de 23/12/2026).',
    impactLevel: 'informativa',
    shortRole: 'muda a destinação da arrecadação da loteria de prognósticos numéricos',
    title:
      'Altera a Lei nº 13.756/2018 para ampliar a participação das entidades esportivas no produto da arrecadação da loteria de prognósticos numéricos e destinar parcela dessa arrecadação à Embratur.',
    plainSummary:
      'Altera a divisão do dinheiro arrecadado pela loteria de prognósticos numéricos, ampliando a parcela das entidades esportivas e destinando uma parte à Agência Brasileira de Promoção Internacional do Turismo.',
    practicalImpactForRetail:
      'Sem efeito sobre promoções comerciais. Trata da destinação de recursos das loterias federais, e não das regras de sorteios e concursos realizados por empresas.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/mpv/mpv1407.htm',
    officialSourceLabel: 'Planalto',
    relatedPromoClicksPaths: [{ path: '/glossario/#loteria-federal-apuracao', label: 'Apuração pela Loteria Federal' }],
    keywords: ['loteria', 'arrecadação', 'esporte', 'turismo'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-spa-mf-3208-2026',
    number: 'Portaria SPA/MF nº 3.208, de 29 de outubro de 2026',
    type: 'portaria',
    scope: 'loterias',
    publishedAt: '2026-11-03',
    effectiveAt: '2026-11-03',
    status: 'vigente',
    impactLevel: 'informativa',
    shortRole: 'altera a portaria que disciplina as modalidades lotéricas',
    title: 'Altera a Portaria SEAE/ME nº 8.427/2022, que disciplina a operação de modalidades lotéricas.',
    plainSummary: 'Atualiza regras da portaria que disciplina a operação das modalidades lotéricas federais.',
    practicalImpactForRetail:
      'Sem efeito sobre a autorização de promoções comerciais. Interessa a quem acompanha as loterias federais, cujos resultados são usados como base de apuração em muitas campanhas.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-3.208-de-29-de-outubro-de-2026-741445066',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [{ path: '/glossario/#loteria-federal-apuracao', label: 'Apuração pela Loteria Federal' }],
    keywords: ['loteria', 'modalidades lotéricas'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-mf-3213-2026',
    number: 'Portaria MF nº 3.213, de 29 de outubro de 2026',
    type: 'portaria',
    scope: 'loterias',
    publishedAt: '2026-10-30',
    effectiveAt: '2026-10-30',
    status: 'vigente',
    impactLevel: 'informativa',
    shortRole: 'prorroga a exploração da Lotex pela Caixa',
    title: 'Prorroga o prazo de exploração da Loteria Instantânea Exclusiva (Lotex) pela Caixa Econômica Federal.',
    plainSummary:
      'Prorroga o prazo em que a Caixa Econômica Federal explora a Loteria Instantânea Exclusiva (Lotex) e revoga a Portaria MF nº 1.646/2023, que havia autorizado essa exploração em caráter transitório.',
    practicalImpactForRetail:
      'Sem efeito sobre promoções comerciais. A Lotex é uma loteria instantânea pública e não se confunde com vale-brindes ou premiações instantâneas feitas por empresas, que dependem de autorização própria.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-mf-n-3.213-de-29-de-outubro-de-2026-741178484',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioSpa],
    keywords: ['Lotex', 'loteria instantânea', 'raspadinha', 'Caixa'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-mf-1646-2023',
    number: 'Portaria MF nº 1.646, de 27 de dezembro de 2023',
    type: 'portaria',
    scope: 'loterias',
    publishedAt: '2023-12-28',
    effectiveAt: '2023-12-28',
    status: 'revogada',
    statusNote: 'Revogada pela Portaria MF nº 3.213/2026 (art. 8º).',
    impactLevel: 'informativa',
    shortRole: 'antiga autorização transitória da Lotex',
    title: 'Autorizava, em caráter transitório, a exploração direta da Loteria Instantânea Exclusiva (Lotex) pela Caixa Econômica Federal.',
    plainSummary: 'Autorizou a Caixa Econômica Federal a explorar diretamente a Lotex em caráter transitório. Foi substituída pela Portaria MF nº 3.213/2026.',
    practicalImpactForRetail: 'Sem efeito sobre promoções comerciais. Mantida no acervo apenas como histórico da regulamentação das loterias.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-mf-n-1.646-de-27-de-dezembro-de-2023-533930973',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [REL.glossarioSpa],
    keywords: ['Lotex', 'loteria instantânea', 'norma revogada'],
    lastVerifiedAt: VERIFIED
  },
  {
    id: 'portaria-seae-me-8427-2022',
    number: 'Portaria SEAE/ME nº 8.427, de 18 de outubro de 2022',
    type: 'portaria',
    scope: 'loterias',
    publishedAt: '2022-10-20',
    effectiveAt: '2022-11-01',
    status: 'alterada',
    statusNote: 'Alterada por portarias posteriores da SPA/MF, entre elas a Portaria SPA/MF nº 3.208/2026.',
    impactLevel: 'informativa',
    shortRole: 'disciplina a operação das modalidades lotéricas federais',
    title: 'Disciplina a operação de modalidades lotéricas, que especifica, e dá outras providências.',
    plainSummary: 'É a portaria que disciplina a operação das modalidades lotéricas federais. Foi publicada no mesmo dia da Portaria SEAE/ME nº 7.638/2022, que trata das promoções comerciais.',
    practicalImpactForRetail:
      'Não regula sorteios de empresas. As duas portarias saíram na mesma edição do DOU e costumam ser confundidas: a nº 8.427 é das loterias, e a nº 7.638 é a das promoções comerciais.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-seae/me-n-8.427-de-18-de-outubro-de-2022-437766923',
    officialSourceLabel: 'DOU',
    relatedPromoClicksPaths: [{ path: '/glossario/#loteria-federal-apuracao', label: 'Apuração pela Loteria Federal' }],
    keywords: ['loteria', 'modalidades lotéricas', 'prognósticos'],
    lastVerifiedAt: VERIFIED
  },

  // ---------------------------------------------------------------- Apostas de quota fixa (complemento)
  betsAct({
    id: 'in-spa-mf-32-2026',
    number: 'Instrução Normativa SPA/MF nº 32, de 6 de novembro de 2026',
    type: 'instrucao-normativa',
    publishedAt: '2026-11-10',
    status: 'vigente',
    shortRole: 'uso da reserva financeira dos operadores alcançados pela MP nº 1.394/2026',
    title:
      'Dispõe sobre os procedimentos para movimentação dos recursos vinculados à reserva financeira prevista na Portaria Normativa SPA/MF nº 615/2024 pelos operadores alcançados pela Medida Provisória nº 1.394/2026.',
    plainSummary: 'Define como os operadores de apostas atingidos pela proibição podem movimentar a reserva financeira exigida pela regulamentação anterior.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/instrucao-normativa-spa/mf-n-32-de-6-de-novembro-de-2026-743556300',
    keywords: ['reserva financeira', 'devolução de valores']
  }),
  betsAct({
    id: 'decreto-13128-2026',
    number: 'Decreto nº 13.128, de 28 de setembro de 2026',
    type: 'decreto',
    publishedAt: '2026-09-28',
    effectiveAt: '2026-09-28',
    status: 'vigente',
    shortRole: 'comitê de fiscalização da exploração e da publicidade ilegal de apostas',
    title: 'Dispõe sobre o Comitê Interinstitucional de Fiscalização da Exploração e da Publicidade Ilegal de Apostas de Quota Fixa.',
    plainSummary: 'Regulamenta o comitê interinstitucional criado pela MP nº 1.394/2026 para fiscalizar a exploração e a publicidade ilegal de apostas de quota fixa.',
    retailNote: 'Para agências e veículos, reforça que a publicidade de apostas de quota fixa passou a ser fiscalizada como atividade ilegal.',
    officialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13128.htm',
    officialSourceLabel: 'Planalto',
    keywords: ['comitê', 'fiscalização', 'publicidade ilegal']
  }),
  betsAct({
    id: 'portaria-interministerial-mf-secom-mjsp-73-2026',
    number: 'Portaria Interministerial MF/SECOM/MJSP nº 73, de 10 de julho de 2026',
    publishedAt: '2026-07-10',
    effectiveAt: '2026-07-10',
    shortRole: 'proteção do consumidor na publicidade de apostas',
    title:
      'Dispõe sobre a proteção do consumidor na publicidade, comunicação, marketing e oferta da modalidade lotérica de aposta de quota fixa e estabelece cooperação entre a SPA/MF e secretarias do Ministério da Justiça.',
    plainSummary: 'Tratava da proteção do consumidor na publicidade e na oferta de apostas de quota fixa e da cooperação entre os órgãos responsáveis.',
    retailNote: 'A publicidade de promoções comerciais segue o Código de Defesa do Consumidor, o Decreto nº 70.951/72 e a Nota Técnica SEI nº 338/2025.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-interministerial-mf/secom/mjsp-n-73-de-10-de-julho-de-2026-718408679',
    keywords: ['publicidade', 'consumidor', 'Senacon']
  }),
  betsAct({
    id: 'portaria-mf-1766-2026',
    number: 'Portaria MF nº 1.766, de 17 de junho de 2026',
    publishedAt: '2026-06-18',
    effectiveAt: '2026-06-18',
    status: 'vigente',
    shortRole: 'responsabilidade tributária na exploração irregular de apostas',
    title: 'Regulamenta a responsabilidade tributária relativa à exploração irregular de apostas de quota fixa, de que trata o art. 6º da Lei Complementar nº 224/2025.',
    plainSummary: 'Regulamenta quando terceiros respondem pelos tributos incidentes sobre a exploração irregular de apostas de quota fixa.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-mf-n-1.766-de-17-de-junho-de-2026-713246252',
    keywords: ['tributos', 'responsabilidade solidária', 'apostas ilegais']
  }),
  betsAct({
    id: 'portaria-spa-mf-227-2026',
    number: 'Portaria SPA/MF nº 227, de 28 de janeiro de 2026',
    publishedAt: '2026-01-29',
    effectiveAt: '2026-01-29',
    shortRole: 'fórum nacional de sistematização das apostas',
    title: 'Institui o Fórum para Sistematização Nacional de Apostas no âmbito da Secretaria de Prêmios e Apostas do Ministério da Fazenda.',
    plainSummary: 'Criou um fórum de articulação sobre apostas no âmbito da SPA/MF.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-spa/mf-n-227-de-28-de-janeiro-de-2026-684151711',
    keywords: ['fórum', 'Sinapo']
  }),
  betsAct({
    id: 'portaria-spa-mf-2579-2025',
    number: 'Portaria SPA/MF nº 2.579, de 7 de novembro de 2025',
    publishedAt: '2025-11-10',
    effectiveAt: '2025-11-10',
    shortRole: 'autoexclusão de apostadores',
    title: 'Altera a Portaria SPA/MF nº 1.231/2024 para dispor sobre a autoexclusão de apostadores dos sistemas de apostas de quota fixa.',
    plainSummary: 'Incluiu na regulamentação de jogo responsável as regras de autoexclusão de apostadores.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-spa/mf-n-2.579-de-7-de-novembro-de-2025-667755834',
    keywords: ['autoexclusão', 'jogo responsável']
  }),
  betsAct({
    id: 'portaria-spa-mf-2217-2025',
    number: 'Portaria SPA/MF nº 2.217, de 30 de setembro de 2025',
    publishedAt: '2025-10-01',
    effectiveAt: '2025-10-01',
    shortRole: 'veda apostas com recursos do Bolsa Família e do BPC',
    title:
      'Altera a Portaria SPA/MF nº 1.231/2024 para incluir hipótese de vedação da participação nas apostas de quota fixa com recursos do Programa Bolsa Família e do Benefício de Prestação Continuada.',
    plainSummary: 'Vedou a participação em apostas de quota fixa com recursos do Bolsa Família e do Benefício de Prestação Continuada.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-2.217-de-30-de-setembro-de-2025-659607741',
    keywords: ['Bolsa Família', 'BPC', 'jogo responsável']
  }),
  betsAct({
    id: 'portaria-spa-mf-1907-2025',
    number: 'Portaria SPA/MF nº 1.907, de 28 de agosto de 2025',
    publishedAt: '2025-08-29',
    shortRole: 'códigos de receita das destinações das apostas',
    title: 'Altera a Portaria SPA/MF nº 1.212/2024 para dispor sobre os códigos de receita a serem usados pelos operadores no recolhimento, via DARF, das destinações legais.',
    plainSummary: 'Ajustou os códigos de receita usados pelos operadores de apostas no recolhimento das destinações legais por DARF.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-1.907-de-28-de-agosto-de-2025-652019781',
    keywords: ['DARF', 'destinações']
  }),
  betsAct({
    id: 'portaria-spa-mf-566-2025',
    number: 'Portaria SPA/MF nº 566, de 20 de março de 2025',
    publishedAt: '2025-03-21',
    status: 'revogada',
    statusNote: 'Revogada pela Portaria SPA/MF nº 2.750/2026 (art. 23).',
    shortRole: 'antiga regra de cumprimento do art. 21 da Lei nº 14.790/2023',
    title: 'Dispunha sobre os procedimentos relativos ao cumprimento do art. 21 da Lei nº 14.790/2023.',
    plainSummary: 'Tratava dos procedimentos para cumprir o art. 21 da Lei nº 14.790/2023. Foi substituída pela Portaria SPA/MF nº 2.750/2026.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-566-de-20-de-marco-de-2025-619268422',
    keywords: ['norma revogada']
  }),
  betsAct({
    id: 'in-spa-mf-9-2025',
    number: 'Instrução Normativa SPA/MF nº 9, de 5 de fevereiro de 2025',
    type: 'instrucao-normativa',
    publishedAt: '2025-02-11',
    shortRole: 'taxa de fiscalização dos operadores de apostas',
    title: 'Dispõe sobre o recolhimento da taxa de fiscalização devida pela exploração comercial da loteria de apostas de quota fixa.',
    plainSummary: 'Regulamentava o recolhimento da taxa de fiscalização mensal devida pelos operadores de apostas de quota fixa.',
    retailNote: 'Essa taxa não é a taxa de autorização das promoções comerciais, que segue a tabela do Decreto nº 12.307/2024.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/instrucao-normativa-spa/mf-n-9-de-5-de-fevereiro-de-2025-611854676',
    keywords: ['taxa de fiscalização']
  }),
  betsAct({
    id: 'portaria-spa-mf-41-2025',
    number: 'Portaria SPA/MF nº 41, de 10 de janeiro de 2025',
    publishedAt: '2025-01-15',
    statusNote:
      'Republicada no DOU de 15/01/2025 por incorreção no original. Não localizamos revogação expressa; a atividade que regulamenta foi proibida pela MP nº 1.394/2026.',
    shortRole: 'repasse da arrecadação das apostas aos destinatários legais',
    title: 'Regulamenta dispositivos do art. 30, § 1º-A, da Lei nº 13.756/2018, sobre o repasse do produto da arrecadação das apostas de quota fixa aos destinatários legais.',
    plainSummary: 'Estabelecia procedimentos para repassar a arrecadação das apostas de quota fixa aos destinatários definidos em lei.',
    retailNote: 'Atenção ao número: esta é a Portaria SPA/MF nº 41/2025, sobre apostas. A Portaria MF nº 41/2008, de promoções comerciais, é outro ato e está revogada.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-spa/mf-n-41-de-10-de-janeiro-de-2025-*-607013213',
    keywords: ['Portaria 41', 'destinações', 'homônimo']
  }),
  betsAct({
    id: 'portaria-spa-mf-2104-2024',
    number: 'Portaria SPA/MF nº 2.104, de 30 de dezembro de 2024',
    publishedAt: '2024-12-31',
    effectiveAt: '2025-01-01',
    statusNote: 'As autorizações de operadores são extintas pela MP nº 1.394/2026 (art. 4º).',
    shortRole: 'autorizações provisórias a operadores de apostas',
    title: 'Outorga autorização para exploração comercial de apostas de quota fixa, em caráter provisório, às pessoas jurídicas que menciona, e regulamenta prazos de certificação técnica e de prestação de informações.',
    plainSummary: 'Concedeu autorizações provisórias a operadores de apostas de quota fixa e fixou prazos de certificação técnica.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-2.104-de-30-de-dezembro-de-2024-605035800',
    keywords: ['autorização provisória', 'operadores']
  }),
  betsAct({
    id: 'portaria-spa-mf-1857-2024',
    number: 'Portaria SPA/MF nº 1.857, de 25 de novembro de 2024',
    publishedAt: '2024-11-26',
    effectiveAt: '2024-11-26',
    shortRole: 'transferência de dados e recursos de apostadores',
    title: 'Regulamenta a transferência de dados e recursos dos apostadores entre pessoas jurídicas do mesmo grupo econômico e dispõe sobre os casos em que essa transferência não pode ser realizada.',
    plainSummary: 'Disciplinava a transferência de dados e de recursos de apostadores entre empresas do mesmo grupo econômico.',
    retailNote: 'O tratamento de dados de participantes de promoções segue a LGPD e a regra da Portaria SEAE/ME nº 7.638/2022.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-1.857-de-25-de-novembro-de-2024-597946029',
    keywords: ['dados de apostadores', 'grupo econômico']
  }),
  betsAct({
    id: 'portaria-spa-mf-1475-2024',
    number: 'Portaria SPA/MF nº 1.475, de 16 de setembro de 2024',
    publishedAt: '2024-09-17',
    statusNote: 'Regra de transição com prazo até 31/12/2024, já esgotado.',
    shortRole: 'prazo de adequação dos operadores até 31/12/2024',
    title: 'Dispõe sobre as condições e os prazos de adequação para as pessoas jurídicas que exploravam apostas de quota fixa, até 31 de dezembro de 2024.',
    plainSummary: 'Fixou condições e prazos de adequação para empresas que já exploravam apostas de quota fixa, até 31 de dezembro de 2024.',
    officialUrl: 'https://www.in.gov.br/web/dou/-/portaria-spa/mf-n-1.475-de-16-de-setembro-de-2024-584820215',
    keywords: ['período de adequação', 'transição']
  }),
  betsAct({
    id: 'portaria-spa-mf-1212-2024',
    number: 'Portaria SPA/MF nº 1.212, de 30 de julho de 2024',
    publishedAt: '2024-07-31',
    shortRole: 'repasse das destinações da arrecadação das apostas',
    title: 'Estabelece procedimentos para repasse das destinações do produto da arrecadação da loteria de apostas de quota fixa.',
    plainSummary: 'Definia como os operadores repassavam as destinações legais da arrecadação das apostas de quota fixa. Foi alterada pela Portaria SPA/MF nº 1.907/2025.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-1.212-de-30-de-julho-de-2024-575307801',
    keywords: ['destinações', 'arrecadação']
  }),
  betsAct({
    id: 'portaria-spa-mf-1207-2024',
    number: 'Portaria SPA/MF nº 1.207, de 29 de julho de 2024',
    publishedAt: '2024-07-31',
    shortRole: 'requisitos técnicos de jogos on-line',
    title: 'Estabelece os requisitos técnicos dos jogos on-line e dos estúdios de jogos ao vivo dos operadores de apostas de quota fixa e altera a Portaria Normativa SPA/MF nº 615/2024.',
    plainSummary: 'Fixava os requisitos técnicos dos jogos on-line e dos estúdios de jogos ao vivo usados pelos operadores de apostas.',
    retailNote: 'Jogos promocionais e mecânicas gamificadas de campanhas no ponto de venda não são “jogos on-line” desta portaria.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-1.207-de-29-de-julho-de-2024-575312304',
    keywords: ['jogos on-line', 'cassino on-line', 'requisitos técnicos']
  }),
  betsAct({
    id: 'portaria-interministerial-mf-mesp-agu-28-2024',
    number: 'Portaria Interministerial MF/MESP/AGU nº 28, de 22 de maio de 2024',
    publishedAt: '2024-05-23',
    shortRole: 'atribuições de Fazenda, Esporte e AGU na lei das apostas',
    title: 'Dispõe sobre atribuições e procedimentos do Ministério da Fazenda, do Ministério do Esporte e da Advocacia-Geral da União na aplicação das Leis nº 13.756/2018 e nº 14.790/2023.',
    plainSummary: 'Distribuía atribuições entre o Ministério da Fazenda, o Ministério do Esporte e a AGU na aplicação da legislação de apostas de quota fixa.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-interministerial-mf/mesp/agu-n-28-de-22-de-maio-de-2024-561323265',
    keywords: ['Ministério do Esporte', 'AGU', 'integridade esportiva']
  }),
  betsAct({
    id: 'portaria-spa-mf-722-2024',
    number: 'Portaria SPA/MF nº 722, de 2 de maio de 2024',
    publishedAt: '2024-05-03',
    effectiveAt: '2024-05-03',
    shortRole: 'requisitos técnicos e de segurança dos sistemas de apostas',
    title: 'Estabelece os requisitos técnicos e de segurança dos sistemas de apostas e das plataformas de apostas esportivas e de jogos on-line dos operadores de apostas de quota fixa.',
    plainSummary: 'Fixava os requisitos técnicos e de segurança dos sistemas e plataformas dos operadores de apostas.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-722-de-2-de--maio-de-2024-557715851',
    keywords: ['sistemas de apostas', 'segurança', 'plataformas']
  }),
  betsAct({
    id: 'portaria-normativa-spa-mf-615-2024',
    number: 'Portaria Normativa SPA/MF nº 615, de 16 de abril de 2024',
    publishedAt: '2024-04-18',
    effectiveAt: '2024-04-18',
    shortRole: 'transações de pagamento dos operadores de apostas',
    title: 'Estabelece regras gerais a serem observadas nas transações de pagamento realizadas por agentes autorizados a operar apostas de quota fixa.',
    plainSummary: 'Definia as regras das transações de pagamento dos operadores de apostas e a reserva financeira, ainda citada pela Instrução Normativa SPA/MF nº 32/2026.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-normativa-spa/mf-n-615-de-16-de-abril-de-2024-554928583',
    keywords: ['pagamentos', 'Pix', 'reserva financeira']
  }),
  betsAct({
    id: 'portaria-spa-mf-561-2024',
    number: 'Portaria SPA/MF nº 561, de 8 de abril de 2024',
    publishedAt: '2024-04-10',
    effectiveAt: '2024-04-10',
    status: 'vigente',
    statusNote: 'A agenda de 2024 foi sucedida pela Agenda Regulatória 2025/2026 (Portaria SPA/MF nº 817/2025).',
    shortRole: 'política regulatória da SPA/MF e agenda de 2024',
    title: 'Institui a Política Regulatória da Secretaria de Prêmios e Apostas do Ministério da Fazenda e a Agenda Regulatória para o exercício de 2024.',
    plainSummary: 'Instituiu a política regulatória da SPA/MF e a primeira agenda regulatória da secretaria, referente a 2024.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-spa/mf-n-561-de-8-de-abril-de-2024-553015529',
    keywords: ['política regulatória', 'agenda regulatória']
  }),
  betsAct({
    id: 'portaria-mf-spa-mf-300-2024',
    number: 'Portaria MF-SPA/MF nº 300, de 23 de fevereiro de 2024',
    publishedAt: '2024-02-26',
    effectiveAt: '2024-02-26',
    shortRole: 'entidades certificadoras de sistemas de apostas',
    title: 'Estabelece os requisitos e os procedimentos para o reconhecimento da capacidade operacional de entidades certificadoras dos sistemas de apostas, dos estúdios de jogo ao vivo e dos jogos on-line.',
    plainSummary: 'Definia como a SPA/MF reconhecia as entidades certificadoras dos sistemas usados pelos operadores de apostas.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-mf-spa/mf-n-300-de-23-de-fevereiro-de-2024-544802087',
    keywords: ['certificadoras', 'laboratórios']
  }),
  betsAct({
    id: 'portaria-normativa-mf-1330-2023',
    number: 'Portaria Normativa MF nº 1.330, de 26 de outubro de 2023',
    publishedAt: '2023-10-27',
    shortRole: 'primeiras condições gerais para exploração de apostas',
    title: 'Dispõe sobre as condições gerais para exploração comercial da modalidade lotérica de aposta de quota fixa no território nacional e regulamenta direitos e obrigações do apostador, prevenção à lavagem de dinheiro e jogo responsável.',
    plainSummary: 'Foi a primeira portaria do Ministério da Fazenda com condições gerais para a exploração de apostas de quota fixa, anterior à Lei nº 14.790/2023.',
    officialUrl: 'https://www.in.gov.br/en/web/dou/-/portaria-normativa-mf-n-1.330-de-26-de-outubro-de-2023-519161250',
    keywords: ['condições gerais', 'manifestação de interesse']
  })
];

// ----------------------------------------------------------------- Helpers

export function getSpaUpdateYear(item) {
  return item.publishedAt.slice(0, 4);
}

export function getSpaUpdateScopes(item) {
  return [item.scope, ...(item.alsoAffects || [])];
}

export function getSpaLabel(list, id) {
  const found = list.find((entry) => entry.id === id);
  return found ? found.label : id;
}

/** Ordem determinística: mais recente primeiro; empate resolvido pelo id. */
export function getSpaUpdatesSorted() {
  return [...SPA_UPDATES].sort(
    (a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id)
  );
}

export function getSpaUpdatesByScope(scopeId) {
  return getSpaUpdatesSorted().filter((item) => getSpaUpdateScopes(item).includes(scopeId));
}
