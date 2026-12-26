/**
 * PromoClicks — Registro de Renderizadores de Página (PAGE_RENDERERS)
 * Rigorosamente alinhado ao Manual de Marca (Documento 1) e à Textualização (Documento 2).
 *
 * O conteúdo editorial de cada domínio vive em módulos próprios nesta pasta:
 * homePage, institutionalPages, servicePages, campaignPages, casesPages, blogPages,
 * glossaryPages, pressPages, roiPages, legalPages e pageHelpers (helpers compartilhados).
 * Este arquivo apenas mapeia rota → renderizador e reexporta os renderizadores públicos.
 */

import { BLOG_POSTS } from '../config/blogConfig.mjs';
import { GLOSSARY_DEDICATED_TERMS } from '../config/glossaryConfig.mjs';
import { CASES_CATALOG } from '../config/casesConfig.mjs';
import { getCalculadoraRoiContent } from './roiPages.mjs';
import { getNaMidiaContent } from './pressPages.mjs';
import { getHomeContent } from './homePage.mjs';
import {
  getQuemSomosContent,
  getConfiavelContent,
  getAuthorRobertoOkadaContent,
  getParticipeContent,
  getContatoContent,
  getLinksBioContent
} from './institutionalPages.mjs';
import {
  getServicosContent,
  getServicoColetivasContent,
  getServicoExclusivasContent,
  getServicoDadosContent
} from './servicePages.mjs';
import { getNatalPremiadoContent, getRegulamentoContent } from './campaignPages.mjs';
import { getCasesContent, getCasePageContent } from './casesPages.mjs';
import { getBlogHubContent, getBlogPostContent } from './blogPages.mjs';
import { getGlossarioContent, getGlossaryTermPageContent } from './glossaryPages.mjs';
import { getAtualizacoesSpaMfContent } from './spaUpdatesPage.mjs';
import { getPoliticaPrivacidadeContent, getTermosUsoContent, get404Content } from './legalPages.mjs';
import { renderRelatedReading } from '../components/clusterComponents.mjs';

/** Acrescenta ao fim da página as leituras do cluster definidas em contentClusters.mjs. */
const withReading = (path, render) => () => `${render()}${renderRelatedReading(path)}`;

export { BRAND_HTML } from './pageHelpers.mjs';
export { renderRoiSimulatorSection, getCalculadoraRoiContent } from './roiPages.mjs';
export { getNaMidiaContent } from './pressPages.mjs';
export { getHomeContent } from './homePage.mjs';
export { getQuemSomosContent, getConfiavelContent, getAuthorRobertoOkadaContent, getParticipeContent, getContatoContent, getLinksBioContent } from './institutionalPages.mjs';
export { getServicosContent, getServicoColetivasContent, getServicoExclusivasContent, getServicoDadosContent, getDraftServiceContent } from './servicePages.mjs';
export { getNatalPremiadoContent, getRegulamentoContent } from './campaignPages.mjs';
export { getCasesContent, getCasePageContent } from './casesPages.mjs';
export { getBlogHubContent, getBlogPostContent } from './blogPages.mjs';
export { getGlossarioContent, getGlossaryTermPageContent } from './glossaryPages.mjs';
export { getAtualizacoesSpaMfContent } from './spaUpdatesPage.mjs';
export { getPoliticaPrivacidadeContent, getTermosUsoContent, get404Content } from './legalPages.mjs';

export const PAGE_RENDERERS = {
  '/': getHomeContent,
  '/quem-somos/': getQuemSomosContent,
  '/a-promoclicks-e-confiavel/': getConfiavelContent,
  '/na-midia/': getNaMidiaContent,
  '/blog/autor/roberto-okada/': getAuthorRobertoOkadaContent,
  '/servicos/': withReading('/servicos/', getServicosContent),
  '/servicos/campanhas-coletivas/': withReading('/servicos/campanhas-coletivas/', getServicoColetivasContent),
  '/servicos/campanhas-exclusivas/': withReading('/servicos/campanhas-exclusivas/', getServicoExclusivasContent),
  '/servicos/inteligencia-de-dados/': withReading('/servicos/inteligencia-de-dados/', getServicoDadosContent),
  '/calculadora-roi/': withReading('/calculadora-roi/', getCalculadoraRoiContent),
  '/natal-premiado/': withReading('/natal-premiado/', getNatalPremiadoContent),
  '/cases/': withReading('/cases/', getCasesContent),
  ...Object.fromEntries(CASES_CATALOG.map((c) => [`/cases/${c.slug}/`, withReading(`/cases/${c.slug}/`, () => getCasePageContent(c.slug))])),
  '/participe/': getParticipeContent,
  '/contato/': getContatoContent,
  '/links/': getLinksBioContent,
  '/blog/': getBlogHubContent,
  '/atualizacoes-spa-mf/': getAtualizacoesSpaMfContent,
  '/glossario/': getGlossarioContent,
  ...Object.fromEntries(GLOSSARY_DEDICATED_TERMS.map((t) => [t.path, () => getGlossaryTermPageContent(t.slug)])),
  ...Object.fromEntries(BLOG_POSTS.map((post) => [post.path, () => getBlogPostContent(post.slug)])),
  '/politica-de-privacidade/': getPoliticaPrivacidadeContent,
  '/termos-de-uso/': getTermosUsoContent,
  '/regulamento/': getRegulamentoContent,
  '/404.html': get404Content
};
