/**
 * PromoClicks — Clusters de conteúdo e links internos por tema
 *
 * Um único lugar define quais leituras cada página recomenda, para que os links internos
 * formem grupos temáticos (pilar ↔ guias ↔ páginas comerciais ↔ cases ↔ glossário) em vez de
 * repetir os mesmos destinos em todas as páginas.
 *
 * - getRelatedPosts(post): artigos relacionados de cada artigo do blog.
 * - getPageReading(path): leituras recomendadas de páginas comerciais e cases.
 *
 * Todo slug citado aqui é validado na carga do módulo: um slug inexistente interrompe o build.
 */

import { BLOG_POSTS } from './blogConfig.mjs';
import { GLOSSARY_TERMS } from './glossaryConfig.mjs';
import { CASES_CATALOG } from './casesConfig.mjs';

const POST = Object.fromEntries(BLOG_POSTS.map((post) => [post.slug, post]));
const TERM = Object.fromEntries(GLOSSARY_TERMS.map((term) => [term.id, term]));

const SLUG = {
  regulamentacao: 'como-funciona-regulamentacao-spa-campanhas-promocionais',
  spaMf: 'o-que-e-secretaria-de-premios-e-apostas-spa-mf',
  coletivaVsExclusiva: 'campanhas-coletivas-vs-exclusivas-qual-escolher',
  comunitarias: 'campanhas-comunitarias-e-coletivas-no-varejo',
  gamificacao: 'gamificacao-no-pdv-aumento-ticket-medio-engajamento',
  psicologia: 'psicologia-dos-jogos-e-recompensa-no-varejo',
  natal: 'como-lojistas-lucram-no-natal-premiado',
  adimplencia: 'inadimplencia-no-brasil-campanhas-de-adimplencia-premiada',
  caseMarkSaint: 'case-marksaint-adimplencia-premiada-natal-2026',
  custos: 'quanto-custa-fazer-uma-promocao-comercial',
  calendario: 'calendario-promocional-2027-datas-e-prazos-spa-mf',
  pilarSegmentos: 'promocoes-comerciais-aplicadas-por-segmento-varejo',
  supermercados: 'promocoes-para-supermercados-e-minimercados',
  padarias: 'promocoes-para-padarias-acougues-e-hortifrutis',
  postos: 'promocoes-para-postos-de-combustiveis',
  farmacias: 'promocoes-para-farmacias-e-drogarias',
  cosmeticos: 'promocoes-para-lojas-de-cosmeticos-e-perfumarias',
  pet: 'promocoes-para-pet-shops-e-clinicas-veterinarias',
  moda: 'promocoes-para-lojas-de-roupas-e-moda',
  voltaAsAulas: 'promocao-de-volta-as-aulas-para-papelarias-e-escolas',
  moveisEletro: 'promocoes-para-lojas-de-moveis-eletro-e-oticas',
  construcao: 'promocoes-para-lojas-de-material-de-construcao'
};

export const SEGMENT_PILLAR_SLUG = SLUG.pilarSegmentos;

/**
 * Guias de segmento em ordem de proximidade temática (alimentação → saúde e beleza → moda e
 * educação → casa). Cada guia recomenda o pilar e os dois vizinhos, de modo que todos recebam
 * a mesma quantidade de links dos demais guias.
 */
export const SEGMENT_GUIDE_RING = [
  SLUG.supermercados,
  SLUG.padarias,
  SLUG.postos,
  SLUG.farmacias,
  SLUG.cosmeticos,
  SLUG.pet,
  SLUG.moda,
  SLUG.voltaAsAulas,
  SLUG.moveisEletro,
  SLUG.construcao
];

/** Relacionados definidos à mão para os artigos que não são guias de segmento. */
const RELATED_BY_SLUG = {
  [SLUG.regulamentacao]: [SLUG.spaMf, SLUG.calendario, SLUG.custos],
  [SLUG.spaMf]: [SLUG.regulamentacao, SLUG.calendario, SLUG.coletivaVsExclusiva],
  [SLUG.coletivaVsExclusiva]: [SLUG.comunitarias, SLUG.custos, SLUG.natal],
  [SLUG.comunitarias]: [SLUG.coletivaVsExclusiva, SLUG.natal, SLUG.pilarSegmentos],
  [SLUG.gamificacao]: [SLUG.psicologia, SLUG.adimplencia, SLUG.pilarSegmentos],
  [SLUG.psicologia]: [SLUG.gamificacao, SLUG.adimplencia, SLUG.caseMarkSaint],
  [SLUG.natal]: [SLUG.comunitarias, SLUG.caseMarkSaint, SLUG.calendario],
  [SLUG.adimplencia]: [SLUG.caseMarkSaint, SLUG.psicologia, SLUG.gamificacao],
  [SLUG.caseMarkSaint]: [SLUG.adimplencia, SLUG.natal, SLUG.coletivaVsExclusiva],
  [SLUG.custos]: [SLUG.regulamentacao, SLUG.coletivaVsExclusiva, SLUG.calendario],
  [SLUG.calendario]: [SLUG.regulamentacao, SLUG.custos, SLUG.spaMf],
  [SLUG.pilarSegmentos]: [SLUG.custos, SLUG.gamificacao, SLUG.psicologia]
};

function requirePost(slug, context) {
  const post = POST[slug];
  if (!post) throw new Error(`contentClusters: artigo inexistente "${slug}" (${context})`);
  return post;
}

/** Artigos relacionados por tema; artigos novos, ainda sem curadoria, caem no critério automático. */
export function getRelatedPosts(post, limit = 3) {
  const ringIndex = SEGMENT_GUIDE_RING.indexOf(post.slug);
  if (ringIndex !== -1) {
    const size = SEGMENT_GUIDE_RING.length;
    return [
      SLUG.pilarSegmentos,
      SEGMENT_GUIDE_RING[(ringIndex + 1) % size],
      SEGMENT_GUIDE_RING[(ringIndex - 1 + size) % size]
    ].map((slug) => requirePost(slug, 'anel de segmentos'));
  }

  const curated = RELATED_BY_SLUG[post.slug];
  if (curated) return curated.slice(0, limit).map((slug) => requirePost(slug, `relacionados de ${post.slug}`));

  const entityIds = new Set((post.definedEntities || []).map((entity) => entity.id));
  return BLOG_POSTS.filter((other) => other.slug !== post.slug)
    .map((other) => ({
      other,
      score:
        (other.categorySlug === post.categorySlug ? 4 : 0) +
        (other.definedEntities || []).filter((entity) => entityIds.has(entity.id)).length
    }))
    .sort((a, b) => b.score - a.score || b.other.publishedAt.localeCompare(a.other.publishedAt))
    .slice(0, limit)
    .map((entry) => entry.other);
}

/* ------------------------------------------------------------------ leituras de páginas comerciais e cases */

const postLink = (slug, context) => {
  const post = requirePost(slug, context);
  return { href: post.path, kind: post.categorySlug === 'segmentos' ? 'Guia de segmento' : 'Artigo', title: post.breadcrumbLabel, fullTitle: post.h1, desc: post.excerpt };
};

const termLink = (id, context) => {
  const term = TERM[id];
  if (!term) throw new Error(`contentClusters: termo inexistente "${id}" (${context})`);
  return { href: term.dedicatedPath || `/glossario/#${id}`, kind: 'Glossário', title: term.term, fullTitle: term.term, desc: term.shortDefinition };
};

const SEGMENT_GUIDE_CHIPS = () =>
  SEGMENT_GUIDE_RING.map((slug) => ({ href: requirePost(slug, 'chips').path, label: POST[slug].breadcrumbLabel }));

const PAGE_READING = {
  '/servicos/': {
    heading: 'Leituras para escolher o modelo de campanha',
    intro: 'Guias que ajudam a comparar formatos, entender a autorização e estimar o investimento antes de pedir uma proposta.',
    posts: [SLUG.coletivaVsExclusiva, SLUG.regulamentacao, SLUG.custos, SLUG.pilarSegmentos]
  },
  '/servicos/campanhas-coletivas/': {
    heading: 'Entenda melhor as campanhas coletivas',
    intro: 'Conceitos, comparações e um exemplo real para avaliar se o formato coletivo serve à sua loja.',
    posts: [SLUG.comunitarias, SLUG.coletivaVsExclusiva, SLUG.natal, SLUG.custos],
    terms: ['campanha-coletiva', 'numero-da-sorte']
  },
  '/servicos/campanhas-exclusivas/': {
    heading: 'Antes de planejar uma campanha exclusiva',
    intro: 'O que comparar, como funciona a autorização e quais prazos de protocolo valem para o calendário de 2027.',
    posts: [SLUG.coletivaVsExclusiva, SLUG.regulamentacao, SLUG.calendario, SLUG.pilarSegmentos],
    terms: ['scpc-sistema-promocoes', 'gru-taxa-fiscalizacao']
  },
  '/servicos/inteligencia-de-dados/': {
    heading: 'Dados, engajamento e recorrência na prática',
    intro: 'Como a mecânica da campanha gera dados úteis e o que a LGPD exige no cadastro dos participantes.',
    posts: [SLUG.gamificacao, SLUG.psicologia, SLUG.adimplencia],
    terms: ['lgpd-promocoes']
  },
  '/calculadora-roi/': {
    heading: 'Guias para interpretar a sua simulação',
    intro: 'Entenda o que compõe o custo de uma promoção, compare os formatos e veja o guia do seu segmento.',
    posts: [SLUG.custos, SLUG.pilarSegmentos, SLUG.coletivaVsExclusiva, SLUG.calendario],
    chipsLabel: 'Guias por segmento',
    chips: SEGMENT_GUIDE_CHIPS
  },
  '/cases/': {
    heading: 'Do case para o seu segmento',
    intro: 'Veja como as mesmas mecânicas se aplicam a cada tipo de loja e como escolher entre campanha coletiva e exclusiva.',
    posts: [SLUG.pilarSegmentos, SLUG.coletivaVsExclusiva, SLUG.caseMarkSaint],
    chipsLabel: 'Guias por segmento',
    chips: SEGMENT_GUIDE_CHIPS
  },
  '/natal-premiado/': {
    heading: 'Para empresas: o que aprender com esta campanha',
    intro: 'Como a campanha coletiva funcionou para os lojistas e como planejar as próximas datas do calendário.',
    posts: [SLUG.natal, SLUG.comunitarias, SLUG.calendario],
    terms: ['numero-da-sorte', 'cartao-pre-pago-sem-saque']
  }
};

/** Leituras de cada case: guia do segmento em que a marca vende (quando existe) e artigos de contexto. */
const CASE_READING = {
  'urbano-alimentos': [SLUG.supermercados, SLUG.coletivaVsExclusiva, SLUG.gamificacao],
  seara: [SLUG.supermercados, SLUG.coletivaVsExclusiva, SLUG.gamificacao],
  'broto-legal': [SLUG.supermercados, SLUG.coletivaVsExclusiva, SLUG.psicologia],
  'quata-alimentos': [SLUG.supermercados, SLUG.padarias, SLUG.coletivaVsExclusiva],
  sococo: [SLUG.supermercados, SLUG.coletivaVsExclusiva, SLUG.psicologia],
  'nissin-foods': [SLUG.supermercados, SLUG.coletivaVsExclusiva, SLUG.gamificacao],
  'sabor-maximo': [SLUG.supermercados, SLUG.coletivaVsExclusiva, SLUG.regulamentacao],
  gloria: [SLUG.supermercados, SLUG.padarias, SLUG.coletivaVsExclusiva],
  languiru: [SLUG.supermercados, SLUG.padarias, SLUG.gamificacao],
  'caal-arroz-saboroso': [SLUG.supermercados, SLUG.coletivaVsExclusiva, SLUG.regulamentacao],
  ultrafarma: [SLUG.farmacias, SLUG.coletivaVsExclusiva, SLUG.gamificacao],
  dermaclub: [SLUG.cosmeticos, SLUG.farmacias, SLUG.gamificacao],
  'loreal-paris': [SLUG.cosmeticos, SLUG.coletivaVsExclusiva, SLUG.psicologia],
  colorama: [SLUG.cosmeticos, SLUG.coletivaVsExclusiva, SLUG.psicologia],
  tcl: [SLUG.moveisEletro, SLUG.coletivaVsExclusiva, SLUG.regulamentacao],
  'editora-moderna': [SLUG.voltaAsAulas, SLUG.coletivaVsExclusiva, SLUG.regulamentacao],
  'grau-tecnico': [SLUG.voltaAsAulas, SLUG.adimplencia, SLUG.coletivaVsExclusiva],
  sicoob: [SLUG.adimplencia, SLUG.coletivaVsExclusiva, SLUG.regulamentacao],
  marksaint: [SLUG.caseMarkSaint, SLUG.adimplencia, SLUG.comunitarias],
  'sig-combibloc': [SLUG.pilarSegmentos, SLUG.gamificacao, SLUG.regulamentacao],
  'grupo-vamos': [SLUG.pilarSegmentos, SLUG.coletivaVsExclusiva, SLUG.regulamentacao],
  'instituto-galo': [SLUG.comunitarias, SLUG.regulamentacao, SLUG.pilarSegmentos]
};

const CASE_BY_SLUG = Object.fromEntries(CASES_CATALOG.map((item) => [item.slug, item]));
for (const slug of Object.keys(CASE_READING)) {
  if (!CASE_BY_SLUG[slug]) throw new Error(`contentClusters: case inexistente "${slug}"`);
}

/** Devolve { heading, intro, links, chipsLabel, chips } para a página, ou null quando não há leituras definidas. */
export function getPageReading(path) {
  const caseMatch = /^\/cases\/([^/]+)\/$/.exec(path);
  if (caseMatch) {
    const item = CASE_BY_SLUG[caseMatch[1]];
    const slugs = item && CASE_READING[item.slug];
    if (!slugs) return null;
    return {
      heading: `Guias relacionados ao case ${item.brandName}`,
      intro: 'Leituras sobre o segmento e a mecânica desta operação, para aplicar o mesmo raciocínio à sua empresa.',
      links: slugs.map((slug) => postLink(slug, `case ${item.slug}`))
    };
  }

  const config = PAGE_READING[path];
  if (!config) return null;
  return {
    heading: config.heading,
    intro: config.intro,
    links: [
      ...config.posts.map((slug) => postLink(slug, path)),
      ...(config.terms || []).map((id) => termLink(id, path))
    ],
    chipsLabel: config.chipsLabel || '',
    chips: config.chips ? config.chips() : []
  };
}

// Validação antecipada: toda página configurada precisa resolver seus links.
for (const path of [...Object.keys(PAGE_READING), ...Object.keys(CASE_READING).map((slug) => `/cases/${slug}/`)]) {
  getPageReading(path);
}
for (const post of BLOG_POSTS) getRelatedPosts(post);
