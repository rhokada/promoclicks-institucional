/**
 * PromoClicks — Suíte Automatizada de Testes SEO, Campanha e Integridade
 * Executa sem dependências externas via `node:assert`.
 */
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../src/config/siteConfig.mjs';
import { NATAL_PREMIADO_2026, getCampaignPhase } from '../src/config/campaignConfig.mjs';
import {
  ROI_DEFAULTS,
  ROI_PLANS,
  ROI_SEGMENTS,
  calculatePlanComparison,
  calculateRoiScenario,
  getPlanMonthlyDiscount,
  getPlanSavings
} from '../src/config/roiCalculatorConfig.mjs';
import { CASES_CATALOG } from '../src/config/casesConfig.mjs';
import { BLOG_POSTS, CLIENT_LOGOS, CLIENT_CASE_FILTERS } from '../src/config/blogConfig.mjs';
import { GLOSSARY_TERMS } from '../src/config/glossaryConfig.mjs';
import { PRESS_ARTICLES } from '../src/config/pressConfig.mjs';
import { PAGE_FAQS } from '../src/config/faqConfig.mjs';
import {
  SPA_UPDATES,
  SPA_SCOPES,
  SPA_TYPES,
  SPA_STATUSES,
  SPA_IMPACT_LEVELS,
  SPA_FEED_PATH,
  SPA_UPDATES_REVIEWED_AT,
  getSpaUpdatesSorted,
  getSpaUpdateScopes
} from '../src/config/spaUpdatesConfig.mjs';
import { validateInternalHref } from './seoValidators.mjs';
import { INSTITUTIONAL_VIDEO } from '../src/config/videoConfig.mjs';
import { parseByteRange } from '../src/worker.mjs';
import { SEGMENT_GUIDE_RING, SEGMENT_PILLAR_SLUG, getPageReading, getRelatedPosts } from '../src/config/contentClusters.mjs';
import { GLOSSARY_DEDICATED_TERMS } from '../src/config/glossaryConfig.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

function runTests() {
  // 1. Testes de fragmentos entre páginas (negativo e positivo, com e sem query string)
  const sampleHtml = '<main><a href="/natal-premiado/#planos">Obs</a></main>';
  const negResult = validateInternalHref({
    distDir: DIST,
    sourceRoute: '/servicos/campanhas-coletivas/',
    sourceHtml: sampleHtml,
    href: '/natal-premiado/#planos'
  });
  assert.equal(negResult.ok, false, 'Link obsoleto /natal-premiado/#planos deve falhar quando #planos não existe no destino');

  const posSimple = validateInternalHref({
    distDir: DIST,
    sourceRoute: '/',
    sourceHtml: '<main></main>',
    href: '/participe/#consumidor'
  });
  assert.equal(posSimple.ok, true, 'Âncora válida /participe/#consumidor deve passar');

  const posQuery = validateInternalHref({
    distDir: DIST,
    sourceRoute: '/',
    sourceHtml: '<main></main>',
    href: '/participe/?origem=home#lojista'
  });
  assert.equal(posQuery.ok, true, 'Âncora válida com query string (/participe/?origem=home#lojista) deve passar');

  // 2. Testes da máquina de estados da campanha em America/Sao_Paulo com relógio injetável
  const preOpenCampaign = {
    ...NATAL_PREMIADO_2026,
    dates: { ...NATAL_PREMIADO_2026.dates, enrollmentOpenDuringPreLaunch: true }
  };
  assert.equal(getCampaignPhase(preOpenCampaign, new Date('2026-11-15T15:00:00Z')).phase, 'enrollment_open');
  assert.equal(getCampaignPhase(NATAL_PREMIADO_2026, new Date('2026-12-16T15:00:00Z')).phase, 'participation_active');
  // Limite de fuso: 2026-12-26T01:30:00Z ainda é 25/12 às 22h30 em America/Sao_Paulo
  assert.equal(getCampaignPhase(NATAL_PREMIADO_2026, new Date('2026-12-26T01:30:00Z')).phase, 'participation_active');
  assert.equal(getCampaignPhase(NATAL_PREMIADO_2026, new Date('2026-12-28T15:00:00Z')).phase, 'participation_ended');
  assert.equal(getCampaignPhase(NATAL_PREMIADO_2026, new Date('2026-12-30T23:00:00Z')).phase, 'participation_ended');
  assert.equal(getCampaignPhase(NATAL_PREMIADO_2026, new Date('2027-02-01T15:00:00Z')).phase, 'historical_edition');

  // 3. Determinismo do sitemap.xml e ausência de data de build automática
  const buildSrc = readFileSync(join(ROOT, 'scripts/build.mjs'), 'utf8');
  assert.equal(
    /new Date\(\)\.toISOString\(\)\.slice\(0,\s*10\)/.test(buildSrc),
    false,
    'scripts/build.mjs não deve gerar <lastmod> global usando a data atual do build'
  );
  const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  assert.equal(sitemap.includes('/regulamento/'), false, '/regulamento/ (noindex) não pode constar no sitemap.xml');
  assert.equal(sitemap.includes('/blog/'), true, 'Hub /blog/ ativo deve constar no sitemap.xml');
  assert.equal(sitemap.includes('/glossario/'), true, 'Glossário /glossario/ deve constar no sitemap.xml');
  assert.equal(sitemap.includes('/na-midia/'), true, 'Página /na-midia/ deve constar no sitemap.xml');
  for (const post of BLOG_POSTS) {
    assert.equal(sitemap.includes(post.path), true, `Artigo ${post.path} deve constar no sitemap.xml`);
  }

  // 4. Varredura negativa de regressões em artefatos públicos compilados
  const forbiddenPatterns = [
    /998765432/,
    /971596496/,
    /98409-5406/,
    /#planos\b/,
    /prêmios em dinheiro/i,
    /22\/11\/2026/,
    /26\/12\/2026/,
    /29\/12\/2026/,
    /permanece bloqueado/i,
    /e-book sobre IA/i,
    /Ultraprêmio/,
    /&gt;70%|>70%/,
    /30% nas vendas/,
    /Referência de Briefing/
  ];

  const htmlTargets = Object.values(SITE_CONFIG.routes).map((r) => join(DIST, r.outputFile));
  const extraTargets = [
    join(DIST, 'llms.txt'),
    join(DIST, 'llms-full.txt'),
    join(DIST, 'auth.md'),
    join(DIST, 'assets/js/main.js'),
    join(DIST, 'natal-premiado/index.md')
  ];

  for (const file of [...htmlTargets, ...extraTargets]) {
    assert.equal(existsSync(file), true, `Arquivo esperado ausente em dist/: ${file}`);
    const body = readFileSync(file, 'utf8');
    for (const rx of forbiddenPatterns) {
      assert.equal(rx.test(body), false, `Padrão proibido (${rx}) encontrado em ${file}`);
    }
  }

  // Calculadora de ROI: 24 segmentos e fórmulas exatas da planilha
  assert.equal(ROI_SEGMENTS.length, 24, 'Devem existir exatamente 24 segmentos na calculadora de ROI');
  assert.equal(ROI_DEFAULTS.salesLiftPct, 5);
  assert.equal(ROI_DEFAULTS.contributionMarginPct, 30);
  assert.equal(ROI_DEFAULTS.planCost, 499, 'Plano padrão da simulação é o avulso de R$ 499');
  assert.equal(ROI_DEFAULTS.planMonths, 1);

  // Planos comerciais: avulso R$ 499, 3 meses R$ 1.049, 6 meses R$ 1.799 e 12 meses R$ 2.399
  assert.deepEqual(
    ROI_PLANS.map((p) => [p.id, p.months, p.totalPrice, p.monthlyEquivalent]),
    [
      ['avulso', 1, 499, 499],
      ['3-meses', 3, 1049, 349],
      ['6-meses', 6, 1799, 299],
      ['12-meses', 12, 2399, 199]
    ],
    'Tabela de planos deve refletir os quatro preços oficiais'
  );
  for (const plan of ROI_PLANS) {
    assert.equal(Math.floor(plan.totalPrice / plan.months), plan.monthlyEquivalent, `Equivalente mensal do plano ${plan.id} deve ser total ÷ meses, sem centavos`);
  }
  assert.equal(getPlanSavings(ROI_PLANS[1]).amount, 448);
  assert.equal(getPlanSavings(ROI_PLANS[3]).amount, 3589);

  const minimercado = ROI_SEGMENTS.find((s) => s.id === 'minimercado');
  assert.ok(minimercado, 'Segmento minimercado deve existir');
  const resMini = calculateRoiScenario(minimercado);
  assert.equal(Math.round(resMini.avgTransactions), 2857);
  assert.equal(resMini.revenueIncrease, 5000);
  assert.equal(resMini.extraMargin, 1500);
  assert.equal(Math.round(resMini.roiPct), 201);
  assert.equal(resMini.netIncrement, 1001);
  assert.equal(Math.round(resMini.breakEvenMonthlyRevenue), 1663);
  assert.equal(Math.ceil(resMini.paybackDays), 10);
  const miniPlans = calculatePlanComparison(minimercado);
  assert.equal(miniPlans.length, 4);
  assert.equal(miniPlans[1].result.extraMarginPeriod, 4500, 'Plano de 3 meses soma 3 meses de margem adicional');
  assert.equal(Math.round(miniPlans[1].result.roiPct), 329);
  assert.equal(Math.round(miniPlans[3].result.roiPct), 650);
  assert.equal(Math.round(resMini.ticketExtraRevenue), 500);

  const supermercado = ROI_SEGMENTS.find((s) => s.id === 'supermercado');
  assert.ok(supermercado, 'Segmento supermercado deve existir');
  const resSuper = calculateRoiScenario(supermercado);
  assert.equal(Math.round(resSuper.roiPct), 1403);
  assert.equal(Math.round(resSuper.ticketExtraRevenue), 2500);

  const lojaRoupas = ROI_SEGMENTS.find((s) => s.id === 'loja-de-roupas');
  assert.ok(lojaRoupas, 'Segmento loja-de-roupas deve existir');
  const resRoupas = calculateRoiScenario(lojaRoupas);
  assert.equal(resRoupas.extraMargin, 675);
  assert.equal(Math.round(resRoupas.roiPct), 35);
  assert.equal(Math.round(resRoupas.ticketExtraRevenue), 225);

  const posto = ROI_SEGMENTS.find((s) => s.id === 'posto-de-combustiveis');
  assert.ok(posto, 'Segmento posto-de-combustiveis deve existir');
  const resPosto = calculateRoiScenario(posto);
  assert.equal(Math.round(resPosto.roiPct), 2004);
  assert.equal(Math.round(resPosto.ticketExtraRevenue), 3500);

  const zeroGuard = calculateRoiScenario({
    monthlyRevenue: 100000,
    averageTicket: 0,
    planCost: 0
  });
  assert.equal(Number.isFinite(zeroGuard.avgTransactions), true);
  assert.equal(zeroGuard.avgTransactions, 0);
  assert.equal(Number.isFinite(zeroGuard.roiPct), true);
  assert.equal(zeroGuard.roiPct, 0);

  const roiHtmlPath = join(DIST, 'calculadora-roi', 'index.html');
  assert.equal(existsSync(roiHtmlPath), true, 'Página /calculadora-roi/ deve existir em dist/');
  const roiHtml = readFileSync(roiHtmlPath, 'utf8');
  assert.equal(roiHtml.includes('/assets/js/roi-calculator.js'), true, 'Script roi-calculator.js deve estar carregado na calculadora');
  assert.equal(roiHtml.includes('"WebApplication"'), true, 'JSON-LD WebApplication deve estar presente na calculadora');
  assert.equal(roiHtml.includes('id="precos"'), true, 'Calculadora deve exibir a seção de planos e preços');
  for (const priceText of ['R$\u00a0499', 'R$\u00a01.049', 'R$\u00a01.799', 'R$\u00a02.399', 'R$\u00a0349/mês', 'R$\u00a0299/mês', 'R$\u00a0199/mês']) {
    assert.equal(roiHtml.includes(priceText), true, `Calculadora deve exibir o preço ${priceText}`);
  }
  assert.equal((roiHtml.match(/name="roi-plan"/g) || []).length, 5, 'Seletor deve ter os 4 planos e a opção de valor livre');
  assert.equal(roiHtml.includes('id="roi-out-breakeven"'), true, 'Calculadora deve exibir o ponto de equilíbrio');
  assert.equal(roiHtml.includes('id="roi-plan-compare-body"'), true, 'Calculadora deve comparar os quatro planos');
  assert.equal(/id="roi-plan-cost"[^>]*value="499"/.test(roiHtml), true, 'Campo de valor do plano deve iniciar no plano avulso de R$ 499');
  assert.equal(/plano simulado de R\$\s?400|Plano R\$\s?400/.test(roiHtml), false, 'Valor antigo do plano simulado (R$ 400) não pode permanecer na calculadora');

  const homeHtmlPath = join(DIST, 'index.html');
  assert.equal(existsSync(homeHtmlPath), true, 'Home dist/index.html deve existir');
  const homeHtml = readFileSync(homeHtmlPath, 'utf8');
  assert.equal(homeHtml.includes('id="roi-calculator-app"'), true, 'Simulador de ROI deve estar integrado na Home');
  assert.equal(homeHtml.includes('/assets/js/roi-calculator.js'), true, 'Script roi-calculator.js deve estar carregado na Home');
  assert.equal(homeHtml.includes('roi-visual-bars'), true, 'Simulador de ROI deve exibir barras visuais comparativas');
  assert.equal(homeHtml.includes('roi-out-multiple'), true, 'Simulador de ROI deve exibir multiplicador de retorno');
  assert.equal(homeHtml.includes('roi-sales-lift-range'), true, 'Simulador de ROI deve exibir controle deslizante de vendas');
  assert.equal(homeHtml.includes('hero-section--centered'), true, 'Hero da Home deve usar classe centralizada');
  assert.equal(homeHtml.includes('benefit-icon-badge'), true, 'Benefícios devem exibir ícones padronizados');
  assert.equal(homeHtml.includes('hero-offer-condition'), true, 'Home deve exibir linha de condição de teste junto ao botão na Hero');
  assert.equal(homeHtml.includes('Janeiro de 2027'), true, 'Home deve informar condição de Janeiro de 2027 com regras após o teste');
  assert.equal(homeHtml.includes('compact-brands-band'), true, 'Home deve exibir faixa compacta de marcas');
  assert.equal(homeHtml.includes('id="cases-destaque"'), true, 'Home deve destacar 3 cases de referência');
  assert.equal(homeHtml.includes('inline-whatsapp-strip'), true, 'Páginas devem oferecer atendimento WhatsApp integrado ao conteúdo');
  assert.equal(homeHtml.includes('roi-out-formula'), true, 'Calculadora deve exibir fórmula do ROI líquido junto ao resultado');
  assert.equal(homeHtml.includes('roi-out-net-increment'), true, 'Calculadora deve exibir incremento líquido estimado');
  assert.equal(homeHtml.includes('margem adicional para cada R$ 1 investido'), true, 'Calculadora deve diferenciar margem adicional por real investido de ROI líquido');
  assert.equal(homeHtml.includes('wa.me/551532471698'), true, 'Home deve incluir link WhatsApp comercial oficial 15 3247-1698');
  assert.equal(homeHtml.includes('+55 (15) 3247-1698'), true, 'Home deve exibir telefone oficial +55 (15) 3247-1698');
  assert.equal(homeHtml.includes('+55-15-3247-1698'), true, 'JSON-LD Organization deve incluir +55-15-3247-1698');
  assert.equal(homeHtml.includes('floating-whatsapp-btn'), true, 'Botão flutuante de WhatsApp deve existir com posicionamento seguro em telas largas');
  assert.equal(homeHtml.includes('href="/na-midia/"'), true, 'Navegação e Home devem linkar para /na-midia/');
  assert.equal(homeHtml.includes('hero-bg-media'), true, 'Hero deve usar novo container de fundo hero-bg-media');
  assert.equal(homeHtml.includes('hero-bg-promoclicks'), true, 'Hero deve usar nova imagem de fundo hero-bg-promoclicks');
  assert.equal(homeHtml.includes('preview-o-vigilante-online'), true, 'Home deve exibir prévia de O Vigilante Online');
  assert.equal(homeHtml.includes('preview-araraquara-news'), true, 'Home deve exibir prévia de Araraquara News');
  assert.equal(homeHtml.includes('logo-o-vigilante-online'), true, 'Home deve exibir logo de O Vigilante Online');
  assert.equal(homeHtml.includes('logo-araraquara-news'), true, 'Home deve exibir logo de Araraquara News');
  assert.equal(homeHtml.includes('process-storyboard'), true, 'Home deve conter o novo bloco visual Como Funciona (process-storyboard)');
  assert.equal(homeHtml.includes('class="eyebrow'), false, 'Home não deve conter spans eyebrow acima dos títulos');
  assert.equal(homeHtml.includes('id="campanhas-coletivas-destaque"'), true, 'Home deve destacar explicitamente campanhas coletivas regulamentadas');
  assert.equal(homeHtml.includes('collective-compare-card'), true, 'Home deve exibir comparativo direto de campanha coletiva');
  assert.equal(homeHtml.includes('id="cookie-consent-banner"'), true, 'Site deve conter pop-up de política de cookies LGPD');
  assert.equal(homeHtml.includes("gtag('consent', 'default'"), true, 'Head deve inicializar Consent Mode v2');
  assert.equal(homeHtml.includes('id="exit-intent-modal"'), true, 'Site deve conter pop-up de saída com oferta');
  assert.equal(homeHtml.includes('Expira em Fevereiro de 2027'), true, 'Pop-up de saída deve informar expiração em Fevereiro de 2027');

  const tokensCss = readFileSync(join(DIST, 'assets/css/tokens.css'), 'utf8');
  assert.equal(tokensCss.includes('--pc-bg-dark:'), true, 'tokens.css deve definir --pc-bg-dark para o hero do blog');
  const mainCss = readFileSync(join(DIST, 'assets/css/main.css'), 'utf8');
  assert.equal(mainCss.includes('body.nav-lock .menu-toggle'), true, 'CSS deve ocultar hamburger quando o drawer está aberto');
  assert.equal(mainCss.includes('.nav-link--parent .dropdown-chevron'), true, 'CSS deve ocultar chevron duplicado no drawer mobile');
  assert.equal(mainCss.includes('.hero-bg-media picture'), true, 'CSS deve garantir height: 100% no <picture> da hero no mobile');

  assert.equal(BLOG_POSTS.length, 22, 'Devem existir exatamente 22 artigos no blog');
  for (const post of BLOG_POSTS) {
    const postPath = join(DIST, post.outputFile);
    assert.equal(existsSync(postPath), true, `Artigo ${post.path} deve existir em dist/`);
    const postHtml = readFileSync(postPath, 'utf8');
    assert.equal(postHtml.includes('"BlogPosting"'), true, `Artigo ${post.slug} deve emitir JSON-LD BlogPosting`);
    assert.equal(postHtml.includes('"FAQPage"'), true, `Artigo ${post.slug} deve emitir JSON-LD FAQPage`);
    assert.equal(postHtml.includes('"citation"'), true, `Artigo ${post.slug} deve emitir referências citation em JSON-LD`);
    assert.equal(postHtml.includes('"about"'), true, `Artigo ${post.slug} deve ligar entidades about em JSON-LD`);
    assert.equal(postHtml.includes('property="og:type" content="article"'), true, `Artigo ${post.slug} deve usar og:type=article`);
    assert.equal(postHtml.includes('property="article:published_time"'), true, `Artigo ${post.slug} deve incluir article:published_time`);
    assert.equal(postHtml.includes('article-takeaways'), true, `Artigo ${post.slug} deve conter quadro article-takeaways`);
    assert.equal(
      postHtml.indexOf('article-takeaways') < postHtml.indexOf('article-ai-summary'),
      true,
      `Artigo ${post.slug} deve exibir o resumo executivo antes da barra de resumo com IA`
    );
    assert.equal(postHtml.includes('article-entities'), true, `Artigo ${post.slug} deve conter strip de entidades`);
    assert.equal(postHtml.includes('article-toc'), true, `Artigo ${post.slug} deve conter sumário article-toc`);
    assert.equal(postHtml.includes('article-faq'), true, `Artigo ${post.slug} deve conter FAQ article-faq`);
    assert.equal(postHtml.includes('article-references'), true, `Artigo ${post.slug} deve conter referências externas oficiais`);
    assert.equal(postHtml.includes('chatgpt.com'), true, `Artigo ${post.slug} deve conter botão ChatGPT`);
    assert.equal(postHtml.includes('gemini.google.com'), true, `Artigo ${post.slug} deve conter botão Gemini`);
    assert.equal(postHtml.includes('claude.ai'), true, `Artigo ${post.slug} deve conter botão Claude`);
    assert.equal(postHtml.includes('perplexity.ai'), true, `Artigo ${post.slug} deve conter botão Perplexity`);
    assert.equal(postHtml.includes('grok.com'), true, `Artigo ${post.slug} deve conter botão Grok`);
    assert.equal(postHtml.includes('api.whatsapp.com'), true, `Artigo ${post.slug} deve conter compartilhamento WhatsApp`);
    assert.equal(postHtml.includes('linkedin.com/sharing'), true, `Artigo ${post.slug} deve conter compartilhamento LinkedIn`);
    assert.equal(postHtml.includes('twitter.com/intent/tweet'), true, `Artigo ${post.slug} deve conter compartilhamento X`);
    assert.equal(postHtml.includes('facebook.com/sharer'), true, `Artigo ${post.slug} deve conter compartilhamento Facebook`);
    assert.equal(postHtml.includes('mailto:'), true, `Artigo ${post.slug} deve conter compartilhamento por E-mail`);
    assert.equal(postHtml.includes('data-share-copy'), true, `Artigo ${post.slug} deve conter botão Copiar link`);
    assert.equal(postHtml.includes('id="comentarios"'), true, `Artigo ${post.slug} deve conter seção de comentários`);
    assert.equal(postHtml.includes('data-comment-form'), true, `Artigo ${post.slug} deve conter formulário de comentários`);
    assert.equal(postHtml.includes('blog-article-sidebar'), true, `Artigo ${post.slug} deve conter sidebar sticky`);
    assert.equal(postHtml.includes('article-sticky-toc'), true, `Artigo ${post.slug} deve conter menu sticky de sumário`);
    assert.equal(postHtml.includes('article-sticky-promo'), true, `Artigo ${post.slug} deve conter banner lateral de oferta grátis em Janeiro`);
    assert.equal(postHtml.includes('wa.me/551532471698'), true, `Artigo ${post.slug} deve redirecionar oferta lateral para WhatsApp oficial 15 3247-1698`);
  }

  const contatoHtml = readFileSync(join(DIST, 'contato', 'index.html'), 'utf8');
  assert.equal(contatoHtml.includes('+55 (15) 3247-1698'), true, 'Contato deve exibir +55 (15) 3247-1698');
  assert.equal(contatoHtml.includes('tel:+551532471698'), true, 'Contato deve incluir link tel:+551532471698');
  assert.equal(contatoHtml.includes('wa.me/551532471698'), true, 'Contato deve incluir link WhatsApp wa.me/551532471698');

  assert.equal(PRESS_ARTICLES.length, 2, 'Catálogo Na Mídia deve conter as 2 reportagens verificadas');
  const naMidiaPath = join(DIST, 'na-midia', 'index.html');
  assert.equal(existsSync(naMidiaPath), true, 'Página /na-midia/ deve existir em dist/');
  const naMidiaHtml = readFileSync(naMidiaPath, 'utf8');
  assert.equal(naMidiaHtml.includes('O Vigilante Online'), true, 'Página /na-midia/ deve incluir O Vigilante Online');
  assert.equal(naMidiaHtml.includes('Araraquara News'), true, 'Página /na-midia/ deve incluir Araraquara News');
  assert.equal(naMidiaHtml.includes('preview-o-vigilante-online'), true, 'Página /na-midia/ deve exibir prévia de O Vigilante Online');
  assert.equal(naMidiaHtml.includes('preview-araraquara-news'), true, 'Página /na-midia/ deve exibir prévia de Araraquara News');
  assert.equal(naMidiaHtml.includes('logo-o-vigilante-online'), true, 'Página /na-midia/ deve exibir logo de O Vigilante Online');
  assert.equal(naMidiaHtml.includes('logo-araraquara-news'), true, 'Página /na-midia/ deve exibir logo de Araraquara News');
  assert.equal(naMidiaHtml.includes('"NewsArticle"'), true, 'Página /na-midia/ deve emitir JSON-LD NewsArticle');
  for (const item of PRESS_ARTICLES) {
    assert.equal(naMidiaHtml.includes(item.url), true, `Página /na-midia/ deve conter URL oficial de ${item.outlet}`);
  }

  assert.equal(GLOSSARY_TERMS.length, 20, 'Glossário deve conter exatamente 20 entidades');
  const glossarioPath = join(DIST, 'glossario', 'index.html');
  assert.equal(existsSync(glossarioPath), true, 'Página /glossario/ deve existir em dist/');
  const glossarioHtml = readFileSync(glossarioPath, 'utf8');
  assert.equal(glossarioHtml.includes('"DefinedTermSet"'), true, 'Glossário deve emitir JSON-LD DefinedTermSet');
  assert.equal(glossarioHtml.includes('"DefinedTerm"'), true, 'Glossário deve emitir JSON-LD DefinedTerm');
  assert.equal(glossarioHtml.includes('"FAQPage"'), true, 'Glossário deve emitir JSON-LD FAQPage');
  assert.equal(glossarioHtml.includes('<time datetime="'), true, 'Glossário deve exibir datas visíveis com <time datetime>');
  for (const term of GLOSSARY_TERMS) {
    assert.equal(glossarioHtml.includes(`id="${term.id}"`), true, `Glossário deve conter âncora id="${term.id}"`);
    const wordCount = [term.shortDefinition, term.legalBasis, term.detailedDefinition, term.retailExample].join(' ').trim().split(/\s+/).length;
    assert.equal(wordCount >= 80, true, `Termo ${term.id} deve ter pelo menos 80 palavras (${wordCount})`);
  }
  for (const slug of ['spa-mf', 'taxa-gru', 'scpc', 'adimplencia-premiada', 'campanha-coletiva', 'lgpd-em-promocoes', 'numero-da-sorte', 'cartao-pre-pago-sem-saque']) {
    const termPath = join(DIST, 'glossario', slug, 'index.html');
    assert.equal(existsSync(termPath), true, `Página dedicada /glossario/${slug}/ deve existir em dist/`);
    const termHtml = readFileSync(termPath, 'utf8');
    assert.equal(termHtml.includes('"DefinedTerm"'), true, `/glossario/${slug}/ deve emitir JSON-LD DefinedTerm`);
    assert.equal(termHtml.includes('"FAQPage"'), true, `/glossario/${slug}/ deve emitir JSON-LD FAQPage`);
    assert.equal(termHtml.includes('<time datetime="'), true, `/glossario/${slug}/ deve conter <time datetime>`);
  }

  assert.equal(CASES_CATALOG.length, 22, 'Catálogo de cases deve conter exatamente 22 marcas');
  for (const item of CASES_CATALOG) {
    const casePath = join(DIST, 'cases', item.slug, 'index.html');
    assert.equal(existsSync(casePath), true, `Página do case /cases/${item.slug}/ deve existir em dist/`);
    const caseHtml = readFileSync(casePath, 'utf8');
    assert.equal(caseHtml.includes(item.brandName), true, `Case ${item.slug} deve conter o nome da marca`);
    assert.equal(caseHtml.includes('"@type":"Article"'), true, `Case ${item.slug} deve emitir JSON-LD Article`);
    assert.equal(caseHtml.includes('"about":{"@type":"Organization"'), true, `Case ${item.slug} deve apontar about para a marca cliente`);
    assert.equal(caseHtml.includes('"mentions":['), true, `Case ${item.slug} deve emitir mentions no Article`);
    assert.equal(caseHtml.includes('class="comparison-table case-results-table"'), true, `Case ${item.slug} deve conter tabela HTML de resultados`);
    assert.equal(caseHtml.includes('<time datetime="'), true, `Case ${item.slug} deve conter tags <time datetime>`);
    const logoWebpPath = join(DIST, item.logoImage.replace(/^\//, ''));
    assert.equal(existsSync(logoWebpPath), true, `Logotipo WebP do case ${item.slug} deve existir em dist/`);
    if (Array.isArray(item.banners) && item.banners.length > 0) {
      assert.equal(caseHtml.includes('case-banners-section'), true, `Case ${item.slug} deve renderizar seção de banners`);
      for (const banner of item.banners) {
        assert.equal(caseHtml.includes(banner.slug), true, `Case ${item.slug} deve renderizar banner ${banner.slug}`);
        assert.equal(
          existsSync(join(DIST, 'assets', 'images', 'cases', `${banner.slug}-800w.webp`)),
          true,
          `Arquivo WebP do banner ${banner.slug} deve existir em dist/`
        );
        assert.equal(
          existsSync(join(DIST, 'assets', 'images', 'cases', `${banner.slug}.jpg`)),
          true,
          `Arquivo JPG do banner ${banner.slug} deve existir em dist/`
        );
      }
    }
  }

  const natalHtml = readFileSync(join(DIST, 'natal-premiado', 'index.html'), 'utf8');
  assert.equal(
    natalHtml.includes('banner-natal-premiado-2026'),
    true,
    'Página /natal-premiado/ deve exibir banner oficial banner-natal-premiado-2026'
  );
  assert.equal(
    existsSync(join(DIST, 'assets', 'images', 'cases', 'banner-natal-premiado-2026-800w.webp')),
    true,
    'Banner oficial Natal Premiado 2026 deve existir em dist/assets/images/cases/'
  );

  const faqEntries = Object.entries(PAGE_FAQS);
  assert.equal(faqEntries.length, 7, 'PAGE_FAQS deve cobrir Home, 4 páginas de serviços, /a-promoclicks-e-confiavel/ e /atualizacoes-spa-mf/');
  for (const [routeKey, faq] of faqEntries) {
    const route = SITE_CONFIG.routes[routeKey];
    assert.ok(route, `Rota de FAQ configurada: ${routeKey}`);
    const pageHtml = readFileSync(join(DIST, route.outputFile), 'utf8');
    assert.equal(
      pageHtml.includes('id="perguntas-frequentes"') || pageHtml.includes('id="faq-confiabilidade"'),
      true,
      `Página ${routeKey} deve conter seção FAQ visível`
    );
    assert.equal(
      pageHtml.includes('class="faq-list"') || pageHtml.includes('class="article-faq"'),
      true,
      `Página ${routeKey} deve renderizar lista de FAQ`
    );
    const ldMatch = pageHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ldMatch, `Página ${routeKey} deve conter JSON-LD`);
    const parsedLd = JSON.parse(ldMatch[1]);
    const faqNode = (parsedLd['@graph'] || []).find((node) => node['@type'] === 'FAQPage');
    assert.ok(faqNode, `Página ${routeKey} deve emitir nó JSON-LD FAQPage`);
    assert.equal(faqNode.mainEntity.length, faq.items.length, `FAQPage em ${routeKey} deve espelhar todas as ${faq.items.length} perguntas`);
    for (const qa of faq.items) {
      assert.equal(pageHtml.includes(qa.question), true, `Pergunta visível ausente em ${routeKey}: ${qa.question}`);
      assert.equal(
        faqNode.mainEntity.some((entry) => entry.name === qa.question && entry.acceptedAnswer?.text === qa.answer),
        true,
        `Schema FAQPage divergente em ${routeKey} para: ${qa.question}`
      );
    }
  }

  const cssText = readFileSync(join(ROOT, 'assets', 'css', 'main.css'), 'utf8');
  assert.equal(
    cssText.includes('.has-reveal .reveal-stagger.is-revealed > *'),
    true,
    'CSS deve conter regra genérica .has-reveal .reveal-stagger.is-revealed > * para grids com mais de 12 itens'
  );
  const prodHeadersPath = join(DIST, '_headers');
  if (existsSync(prodHeadersPath)) {
    const prodHeadersText = readFileSync(prodHeadersPath, 'utf8');
    assert.equal(
      /noindex/i.test(prodHeadersText),
      false,
      'dist/_headers no repositório de produção não deve conter noindex'
    );
  }
  const redirectsPath = join(DIST, '_redirects');
  assert.equal(existsSync(redirectsPath), true, 'dist/_redirects deve existir em dist/');
  const redirectLines = readFileSync(redirectsPath, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
  for (const line of redirectLines) {
    assert.equal(
      line.split(/\s+/).length,
      3,
      `Linha de _redirects malformada (esperados 3 tokens separados por espaço): ${line}`
    );
  }

  const casesHubHtml = readFileSync(join(DIST, 'cases', 'index.html'), 'utf8');
  assert.equal(casesHubHtml.includes('clients-filter-bar'), true, 'Catálogo /cases/ deve renderizar barra de filtro de cases');
  assert.equal(casesHubHtml.includes('data-clients-sector='), true, 'Catálogo /cases/ deve oferecer filtro separado por setor');
  for (const filter of CLIENT_CASE_FILTERS) {
    assert.equal(
      casesHubHtml.includes(`data-clients-filter="${filter.id}"`),
      true,
      `Catálogo /cases/ deve incluir botão de filtro ${filter.id}`
    );
  }
  for (const client of CLIENT_LOGOS) {
    assert.equal(
      casesHubHtml.includes(client.achievementTag),
      true,
      `Catálogo /cases/ deve exibir tag de resultado do case ${client.name}`
    );
  }

  // Verificações P0 da auditoria de SEO e UX
  const natalP0Html = readFileSync(join(DIST, 'natal-premiado', 'index.html'), 'utf8');
  // A chamada principal acompanha a fase vigente: cadastro enquanto as compras valem; apuração depois do prazo.
  const registrationOpenNow = getCampaignPhase(NATAL_PREMIADO_2026).phase === 'participation_active';
  if (registrationOpenNow) {
    assert.equal(natalP0Html.includes('Cadastrar minha compra'), true, 'P0 /natal-premiado/ deve priorizar "Cadastrar minha compra"');
    assert.equal(natalP0Html.includes('Já tenho cadastro'), true, 'P0 /natal-premiado/ deve exibir "Já tenho cadastro"');
  } else {
    assert.equal(natalP0Html.includes('Cadastrar minha compra'), false, 'Com o cadastro encerrado, /natal-premiado/ não deve convidar a cadastrar compra');
    assert.equal(natalP0Html.includes('Acompanhar apuração'), true, 'Com o cadastro encerrado, /natal-premiado/ deve orientar a acompanhar a apuração');
    for (const closedPage of ['index.html', join('regulamento', 'index.html'), join('blog', 'como-lojistas-lucram-no-natal-premiado', 'index.html')]) {
      const closedHtml = readFileSync(join(DIST, closedPage), 'utf8').replace(/<[^>]+>/g, ' ');
      assert.equal(closedHtml.includes('Cadastrar minha compra'), false, `Com o cadastro encerrado, ${closedPage} não deve exibir "Cadastrar minha compra"`);
    }
  }
  assert.equal(natalP0Html.includes('Ver regulamento'), true, 'P0 /natal-premiado/ deve exibir "Ver regulamento"');
  assert.equal(natalP0Html.includes('Quero uma campanha como esta'), true, 'P0 /natal-premiado/ deve manter entrada comercial em segundo plano');

  const participeP0Html = readFileSync(join(DIST, 'participe', 'index.html'), 'utf8');
  assert.equal(participeP0Html.includes('role="tablist"'), false, 'P0 /participe/ não deve duplicar âncoras com abas tablist');
  assert.equal(
    participeP0Html.replace(/<[^>]+>/g, ' ').includes(registrationOpenNow ? 'Cadastrar minha compra' : 'Acompanhar Natal Premiado 2026'),
    true,
    'P0 /participe/ deve exibir o caminho do consumidor conforme a fase vigente'
  );
  assert.equal(participeP0Html.includes('Planejar uma campanha'), true, 'P0 /participe/ deve exibir caminho claro "Planejar uma campanha"');

  const regP0Html = readFileSync(join(DIST, 'regulamento', 'index.html'), 'utf8');
  assert.equal(regP0Html.includes('mantém marcação <code>noindex</code>'), false, 'P0 /regulamento/ não deve explicar marcação noindex no texto ao consumidor');

  assert.equal(glossarioHtml.includes('20 termos encontrados'), true, '/glossario/ deve exibir "20 termos encontrados"');

  const sitemapLastmods = new Set([...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]));
  assert.equal(sitemapLastmods.size >= 3, true, 'sitemap.xml deve refletir datas lastmod granulares por URL (não uma data única global)');

  const bioPath = join(DIST, 'links', 'index.html');
  assert.equal(existsSync(bioPath), true, 'Página Link na Bio /links/ deve existir em dist/');
  const bioHtml = readFileSync(bioPath, 'utf8');
  assert.equal(bioHtml.includes('bio-shell'), true, 'Link na Bio deve conter estrutura bio-shell');
  assert.equal(bioHtml.includes('"CollectionPage"'), true, 'Link na Bio deve emitir JSON-LD CollectionPage');
  assert.equal(bioHtml.includes('wa.me/551532471698'), true, 'Link na Bio deve conter WhatsApp comercial oficial');
  assert.equal(bioHtml.includes('instagram.com/promoclicks.oficial'), true, 'Link na Bio deve conter Instagram oficial');
  assert.equal(bioHtml.includes('linkedin.com/company/promoclicks-brasil/'), true, 'Link na Bio deve conter o LinkedIn oficial da empresa');
  for (const requiredHref of ['/calculadora-roi/', '/cases/', '/natal-premiado/', '/na-midia/', '/blog/', '/glossario/']) {
    assert.equal(bioHtml.includes(`href="${requiredHref}"`), true, `Link na Bio deve conter atalho ${requiredHref}`);
  }
  const redirectsTextFull = readFileSync(redirectsPath, 'utf8');
  assert.equal(redirectsTextFull.includes('/bio '), true, '_redirects deve redirecionar /bio para /links/');
  assert.equal(redirectsTextFull.includes('/link-na-bio '), true, '_redirects deve redirecionar /link-na-bio para /links/');

  // 5. Unicidade absoluta das imagens Open Graph (og:image / twitter:image) em todas as URLs individuais
  const allRoutes = Object.values(SITE_CONFIG.routes);
  const seenOgImages = new Map();
  for (const route of allRoutes) {
    const htmlFile = join(DIST, route.outputFile);
    const html = readFileSync(htmlFile, 'utf8');
    const ogMatch = html.match(/<meta property="og:image" content="([^"]+)"\s*\/?>/i);
    const twMatch = html.match(/<meta name="twitter:image" content="([^"]+)"\s*\/?>/i);
    assert.ok(ogMatch && ogMatch[1], `Rota ${route.path} deve emitir meta property="og:image"`);
    assert.ok(twMatch && twMatch[1], `Rota ${route.path} deve emitir meta name="twitter:image"`);
    const ogUrl = ogMatch[1];
    assert.equal(twMatch[1], ogUrl, `twitter:image deve espelhar og:image em ${route.path}`);
    assert.equal(
      seenOgImages.has(ogUrl),
      false,
      `og:image duplicada (${ogUrl}) entre ${seenOgImages.get(ogUrl)} e ${route.path}`
    );
    seenOgImages.set(ogUrl, route.path);

    const parsedOg = new URL(ogUrl);
    assert.equal(
      parsedOg.pathname.startsWith('/assets/images/og/og-'),
      true,
      `og:image de ${route.path} deve apontar para /assets/images/og/og-*.jpg (${parsedOg.pathname})`
    );
    const ogDiskPath = join(DIST, parsedOg.pathname.replace(/^\//, ''));
    assert.equal(existsSync(ogDiskPath), true, `Arquivo físico de og:image ausente em dist/: ${ogDiskPath}`);
  }
  assert.equal(
    seenOgImages.size,
    allRoutes.length,
    `Todas as ${allRoutes.length} rotas individuais devem ter og:image exclusiva`
  );

  // 6. Padronização das heroes internas (imagem editorial de fundo + texto centralizado como na Home)
  const centeredHeroRoutes = [
    '/quem-somos/',
    '/a-promoclicks-e-confiavel/',
    '/servicos/',
    '/servicos/campanhas-coletivas/',
    '/servicos/campanhas-exclusivas/',
    '/servicos/inteligencia-de-dados/',
    '/calculadora-roi/',
    '/natal-premiado/',
    '/cases/',
    '/cases/languiru/',
    '/cases/dermaclub/',
    '/participe/',
    '/contato/',
    '/na-midia/',
    '/blog/',
    '/blog/promocoes-para-farmacias-e-drogarias/',
    '/glossario/',
    '/blog/autor/roberto-okada/'
  ];
  for (const routePath of centeredHeroRoutes) {
    const route = SITE_CONFIG.routes[routePath];
    assert.ok(route, `Rota de hero centralizada deve existir: ${routePath}`);
    const html = readFileSync(join(DIST, route.outputFile), 'utf8');
    assert.equal(html.includes('page-hero--centered'), true, `Rota ${routePath} deve usar page-hero--centered`);
    assert.equal(html.includes('hero-bg-media'), true, `Rota ${routePath} deve usar imagem editorial de fundo hero-bg-media`);
  }

  const casesIndexHtml = readFileSync(join(DIST, 'cases', 'index.html'), 'utf8');
  assert.equal(casesIndexHtml.includes('data-cases-catalog-sync'), true, '/cases/ deve sincronizar o catálogo detalhado com os filtros');
  assert.equal(casesIndexHtml.includes('class="case-portfolio-card" data-case-filters='), true, 'Cards do catálogo detalhado em /cases/ devem possuir data-case-filters e data-case-sector');

  const distMainCss = readFileSync(join(DIST, 'assets', 'css', 'main.css'), 'utf8');
  assert.equal(
    /\.inline-whatsapp-strip\s+\.btn--outline[\s\S]{0,240}background-color:\s*transparent/m.test(distMainCss),
    true,
    '.inline-whatsapp-strip .btn--outline deve definir background-color: transparent para manter contraste AA/AAA no fundo escuro'
  );
  assert.equal(existsSync(join(DIST, '.well-known', 'agent-card.json')), true, '/.well-known/agent-card.json deve existir em dist/');
  assert.equal(existsSync(join(DIST, '.well-known', 'ard.json')), true, '/.well-known/ard.json deve existir em dist/');

  // 7. Regressões GEO & Ajustes Finos (Content-Signal ai-input=yes, llms-full > llms, RSS, <time>, Organization, WOFF2 local, title <= 60 SPA/MF)
  const robotsDist = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  assert.equal(robotsDist.includes('Content-Signal: ai-train=no, search=yes, ai-input=yes'), true, 'robots.txt deve permitir ai-input=yes');

  const llmsDist = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  const llmsFullDist = readFileSync(join(DIST, 'llms-full.txt'), 'utf8');
  assert.equal(llmsFullDist.length > llmsDist.length * 5, true, `llms-full.txt (${llmsFullDist.length}B) deve ser substancialmente maior que llms.txt (${llmsDist.length}B)`);

  const feedPath = join(DIST, 'feed.xml');
  assert.equal(existsSync(feedPath), true, '/feed.xml deve existir em dist/');
  const feedXml = readFileSync(feedPath, 'utf8');
  assert.equal(feedXml.includes('<rss version="2.0"'), true, '/feed.xml deve ser RSS 2.0 válido');
  assert.equal((feedXml.match(/<item>/g) || []).length, BLOG_POSTS.length, '/feed.xml deve listar todos os 16 artigos do blog');

  const homeDist = readFileSync(join(DIST, 'index.html'), 'utf8');
  assert.equal(homeDist.includes('type="application/rss+xml"'), true, 'Home deve declarar link alternate RSS');
  assert.equal(homeDist.includes('fonts.googleapis.com'), false, 'HTML não deve mais requisitar Google Fonts externo');
  assert.equal(homeDist.includes('/assets/fonts/alegreya-sans-800-latin.woff2'), true, 'HTML deve pré-carregar fonte WOFF2 local');
  assert.equal(homeDist.includes('"PostalAddress"'), true, 'Organization JSON-LD deve incluir address (PostalAddress)');
  assert.equal(homeDist.includes('"areaServed":{"@type":"Country","name":"Brasil"}'), true, 'Organization JSON-LD deve incluir areaServed Brasil');

  for (const post of BLOG_POSTS) {
    const pHtml = readFileSync(join(DIST, post.outputFile), 'utf8');
    assert.equal(pHtml.includes(`<time datetime="${post.publishedAt}"`), true, `Artigo ${post.slug} deve renderizar <time datetime> de publicação`);
    assert.equal(pHtml.includes(`<time datetime="${post.updatedAt}"`), true, `Artigo ${post.slug} deve renderizar <time datetime> de atualização`);
  }
  const spaPost = BLOG_POSTS.find((p) => p.slug === 'o-que-e-secretaria-de-premios-e-apostas-spa-mf');
  assert.equal(spaPost.title.length <= 60, true, `Title do post SPA/MF deve ter <= 60 chars (${spaPost.title.length})`);
  const regPost = BLOG_POSTS.find((p) => p.slug === 'como-funciona-regulamentacao-spa-campanhas-promocionais');
  assert.equal(regPost.title.length <= 60, true, `Title do post Regulamentação SPA/MF deve ter <= 60 chars (${regPost.title.length})`);
  const msPost = BLOG_POSTS.find((p) => p.slug === 'case-marksaint-adimplencia-premiada-natal-2026');
  assert.ok(msPost, 'Artigo Case MarkSaint deve existir em BLOG_POSTS');
  assert.equal(msPost.title.length <= 60, true, `Title do post Case MarkSaint deve ter <= 60 chars (${msPost.title.length})`);
  const msCaseHtml = readFileSync(join(DIST, 'cases', 'marksaint', 'index.html'), 'utf8');
  assert.equal(msCaseHtml.includes('43%'), true, 'Case MarkSaint deve mencionar a inadimplência inicial de 43%');
  assert.equal(msCaseHtml.includes('Marco Antonio Claro Santos'), true, 'Case MarkSaint deve creditar Marco Antonio Claro Santos');
  assert.equal(msCaseHtml.includes('Roberto H. Okada'), true, 'Case MarkSaint deve mencionar Roberto H. Okada');

  const trustPath = join(DIST, 'a-promoclicks-e-confiavel', 'index.html');
  assert.equal(existsSync(trustPath), true, 'Página /a-promoclicks-e-confiavel/ deve existir em dist/');
  const trustHtml = readFileSync(trustPath, 'utf8');
  assert.equal(trustHtml.includes('26.702.873/0001-30'), true, 'Página de confiabilidade deve exibir CNPJ oficial');
  assert.equal(trustHtml.includes('04.054723/2026'), true, 'Página de confiabilidade deve exibir Certificado SPA/MF');
  assert.equal(trustHtml.includes('"@type":"Article"'), true, 'Página de confiabilidade deve emitir JSON-LD Article');
  assert.equal(trustHtml.includes('"@type":"FAQPage"'), true, 'Página de confiabilidade deve emitir JSON-LD FAQPage');
  assert.equal(trustHtml.includes('<time datetime="2026-12-21"'), true, 'Página de confiabilidade deve exibir <time datetime>');
  assert.equal(existsSync(join(DIST, 'a-promoclicks-e-confiavel', 'index.md')), true, 'Versão Markdown de /a-promoclicks-e-confiavel/ deve existir');

  const linksDistHtml = readFileSync(join(DIST, 'links', 'index.html'), 'utf8');
  assert.equal(linksDistHtml.includes('Promoções Ativas Agora'), true, '/links/ deve exibir seção Promoções Ativas Agora');
  assert.equal(linksDistHtml.includes('https://www.instagram.com/p/DgsK4kEiBc-/'), true, '/links/ deve conter link da promoção ativa TCL Brasil');
  assert.equal(linksDistHtml.includes('https://www.instagram.com/reels/Dc9siMTtUyE/'), true, '/links/ deve conter link da promoção ativa Hadassa Viagens');

  // 8. Central de Atualizações da SPA/MF (/atualizacoes-spa-mf/) e feed dedicado (/spa-mf-feed.xml)
  const SPA_ROUTE = '/atualizacoes-spa-mf/';
  const spaRoute = SITE_CONFIG.routes[SPA_ROUTE];
  assert.ok(spaRoute, 'Rota /atualizacoes-spa-mf/ deve estar registrada em siteConfig');
  assert.equal(spaRoute.title.length <= 60, true, `Title de /atualizacoes-spa-mf/ deve ter <= 60 chars (${spaRoute.title.length})`);
  assert.equal(
    spaRoute.description.length >= 140 && spaRoute.description.length <= 160,
    true,
    `Meta description de /atualizacoes-spa-mf/ deve ter entre 140 e 160 chars (${spaRoute.description.length})`
  );

  // 8.1 Integridade do acervo: campos obrigatórios, vocabulário controlado e apenas domínios oficiais
  const OFFICIAL_URL_PATTERN = /^https:\/\/(www\.planalto\.gov\.br|www\.in\.gov\.br|pesquisa\.in\.gov\.br|www\.gov\.br\/fazenda)\//;
  const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
  const validIds = (list) => new Set(list.map((entry) => entry.id));
  const scopeIds = validIds(SPA_SCOPES);
  const typeIds = validIds(SPA_TYPES);
  const statusIds = validIds(SPA_STATUSES);
  const impactIds = validIds(SPA_IMPACT_LEVELS);
  const spaSorted = getSpaUpdatesSorted();
  assert.equal(spaSorted.length, SPA_UPDATES.length, 'getSpaUpdatesSorted deve devolver todo o acervo');
  assert.equal(new Set(SPA_UPDATES.map((item) => item.id)).size, SPA_UPDATES.length, 'IDs do acervo SPA/MF devem ser únicos');
  assert.equal(new Set(SPA_UPDATES.map((item) => item.officialUrl)).size, SPA_UPDATES.length, 'Cada ato deve ter URL oficial própria');
  for (const item of SPA_UPDATES) {
    for (const field of ['id', 'number', 'title', 'plainSummary', 'practicalImpactForRetail', 'officialUrl', 'shortRole']) {
      assert.equal(typeof item[field] === 'string' && item[field].trim().length > 0, true, `Ato ${item.id}: campo obrigatório ausente (${field})`);
    }
    assert.match(item.id, /^[a-z0-9-]+$/, `Ato ${item.id}: id deve ser um slug (âncora estável)`);
    assert.equal(typeIds.has(item.type), true, `Ato ${item.id}: type inválido (${item.type})`);
    assert.equal(statusIds.has(item.status), true, `Ato ${item.id}: status inválido (${item.status})`);
    assert.equal(impactIds.has(item.impactLevel), true, `Ato ${item.id}: impactLevel inválido (${item.impactLevel})`);
    for (const scope of getSpaUpdateScopes(item)) {
      assert.equal(scopeIds.has(scope), true, `Ato ${item.id}: scope inválido (${scope})`);
    }
    assert.match(item.publishedAt, ISO_DATE, `Ato ${item.id}: publishedAt deve ser AAAA-MM-DD`);
    assert.match(item.lastVerifiedAt, ISO_DATE, `Ato ${item.id}: lastVerifiedAt deve ser AAAA-MM-DD`);
    if (item.effectiveAt !== null) {
      assert.match(item.effectiveAt, ISO_DATE, `Ato ${item.id}: effectiveAt deve ser AAAA-MM-DD ou null`);
      assert.equal(item.effectiveAt >= item.publishedAt, true, `Ato ${item.id}: vigência não pode anteceder a publicação`);
    }
    assert.equal(item.lastVerifiedAt <= SPA_UPDATES_REVIEWED_AT, true, `Ato ${item.id}: conferência posterior à última revisão editorial`);
    assert.match(item.officialUrl, OFFICIAL_URL_PATTERN, `Ato ${item.id}: officialUrl fora dos domínios oficiais (${item.officialUrl})`);
    assert.equal(Array.isArray(item.relatedPromoClicksPaths) && item.relatedPromoClicksPaths.length > 0, true, `Ato ${item.id}: relatedPromoClicksPaths vazio`);
  }
  for (const requiredId of ['lei-5768-1971', 'decreto-70951-1972', 'mp-2158-35-2001-art-50', 'portaria-mf-41-2008', 'portaria-mf-422-2013', 'lei-13756-2018', 'lei-13709-2018-lgpd', 'lei-14790-2023', 'decreto-11907-2024']) {
    assert.equal(SPA_UPDATES.some((item) => item.id === requiredId), true, `Acervo SPA/MF deve conter o ato-base ${requiredId}`);
  }

  // 8.2 Página estática: todo o acervo no HTML, filtros acessíveis, datas e fontes
  const spaHtml = readFileSync(join(DIST, spaRoute.outputFile), 'utf8');
  assert.equal(readFileSync(join(ROOT, spaRoute.outputFile), 'utf8') === spaHtml, true, '/atualizacoes-spa-mf/ deve ser idêntica na raiz e em dist/');
  assert.equal((spaHtml.match(/data-spa-item/g) || []).length, SPA_UPDATES.length, 'Linha do tempo deve renderizar todos os atos no HTML estático');
  assert.equal((spaHtml.match(/<tr data-spa-row/g) || []).length, SPA_UPDATES.length, 'Tabela-resumo deve listar todos os atos');
  for (const item of SPA_UPDATES) {
    assert.equal(spaHtml.includes(`<article id="${item.id}"`), true, `Âncora do ato ausente: #${item.id}`);
    assert.equal(spaHtml.includes(`href="${item.officialUrl}"`), true, `Link oficial ausente no HTML: ${item.id}`);
    assert.equal(spaHtml.includes(`<time datetime="${item.publishedAt}"`), true, `<time datetime> de publicação ausente: ${item.id}`);
  }
  assert.equal(spaHtml.includes(`Exibindo ${SPA_UPDATES.length} de ${SPA_UPDATES.length} atualizações oficiais`), true, 'Contador inicial deve refletir o total do acervo');
  assert.match(spaHtml, /data-spa-count aria-live="polite"/, 'Contador deve ser uma região aria-live="polite"');
  assert.equal(spaHtml.includes('data-spa-clear'), true, 'Página deve ter o botão Limpar filtros');
  assert.equal(spaHtml.includes('data-spa-export'), true, 'Página deve ter o botão de exportação CSV');
  for (const filter of ['scope', 'type', 'year', 'status']) {
    assert.match(spaHtml, new RegExp(`data-spa-filter="${filter}" data-spa-value="todos" aria-pressed="true"`), `Filtro ${filter} deve iniciar em "Todos" com aria-pressed`);
  }
  assert.equal(spaHtml.includes('Apenas Promoções Comerciais (Lei 5.768/71)'), true, 'Alternância "Apenas Promoções Comerciais" ausente');
  assert.equal(spaHtml.includes('Todas as Normas da SPA/MF'), true, 'Alternância "Todas as Normas da SPA/MF" ausente');
  assert.equal(spaHtml.includes('Última revisão editorial'), true, 'Aviso de última revisão editorial ausente');
  assert.equal(spaHtml.includes(`<time datetime="${SPA_UPDATES_REVIEWED_AT}"`), true, 'Data de revisão editorial deve estar em <time datetime>');
  assert.equal(spaHtml.includes('href="/contato/?assunto='), true, 'Central deve oferecer link de sugestão para /contato/');
  assert.equal(spaHtml.includes('page-hero--centered') && spaHtml.includes('hero-bg-media'), true, 'Hero da central deve usar page-hero--centered + hero-bg-media');
  assert.equal(
    spaHtml.includes(`<link rel="alternate" type="application/rss+xml" title="Atualizações da SPA/MF — RSS" href="${SITE_CONFIG.baseUrl}${SPA_FEED_PATH}">`),
    true,
    'Central deve declarar <link rel="alternate"> para /spa-mf-feed.xml'
  );
  assert.equal(homeDist.includes(SPA_FEED_PATH), false, 'O alternate do feed SPA/MF deve aparecer apenas na página da central');
  assert.equal(homeDist.includes('href="/atualizacoes-spa-mf/"'), true, 'Rodapé deve linkar a central de Atualizações da SPA/MF');

  // 8.3 JSON-LD: CollectionPage + ItemList de Legislation + FAQPage + BreadcrumbList + Organization + Person
  const spaLd = JSON.parse(spaHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const spaGraph = spaLd['@graph'] || [];
  const hasType = (type) => spaGraph.some((node) => node['@type'] === type || (Array.isArray(node['@type']) && node['@type'].includes(type)));
  for (const type of ['CollectionPage', 'ItemList', 'FAQPage', 'BreadcrumbList', 'Organization', 'Person']) {
    assert.equal(hasType(type), true, `JSON-LD de /atualizacoes-spa-mf/ deve conter ${type}`);
  }
  const spaItemList = spaGraph.find((node) => node['@type'] === 'ItemList');
  assert.equal(spaItemList.itemListElement.length, SPA_UPDATES.length, 'ItemList deve espelhar todos os atos do acervo');
  spaItemList.itemListElement.forEach((entry, index) => {
    const source = spaSorted[index];
    assert.equal(entry.position, index + 1, 'ItemList deve estar em ordem cronológica decrescente');
    assert.equal(entry.item['@type'], 'Legislation', `Item ${source.id} deve ser Legislation`);
    assert.equal(entry.item.datePublished, source.publishedAt, `datePublished do JSON-LD divergente do <time> visível: ${source.id}`);
    assert.equal(entry.item.sameAs, source.officialUrl, `sameAs deve apontar para o texto oficial: ${source.id}`);
  });
  const spaPage = spaGraph.find((node) => node['@type'] === 'CollectionPage');
  assert.equal(spaPage.dateModified, SPA_UPDATES_REVIEWED_AT, 'dateModified do JSON-LD deve coincidir com a revisão editorial visível');

  // 8.4 Feed RSS dedicado, cabeçalhos, robots, sitemap e artefatos para IA
  const spaFeedFile = SPA_FEED_PATH.slice(1);
  assert.equal(existsSync(join(DIST, spaFeedFile)), true, '/spa-mf-feed.xml deve existir em dist/');
  const spaFeedXml = readFileSync(join(DIST, spaFeedFile), 'utf8');
  assert.equal(readFileSync(join(ROOT, spaFeedFile), 'utf8') === spaFeedXml, true, '/spa-mf-feed.xml deve ser idêntico na raiz e em dist/');
  assert.equal(spaFeedXml.startsWith('<?xml version="1.0" encoding="UTF-8"?>') && spaFeedXml.includes('<rss version="2.0"'), true, '/spa-mf-feed.xml deve ser RSS 2.0');
  assert.equal((spaFeedXml.match(/<item>/g) || []).length, SPA_UPDATES.length, '/spa-mf-feed.xml deve listar todos os atos');
  assert.equal(spaFeedXml.includes(`<atom:link href="${SITE_CONFIG.baseUrl}${SPA_FEED_PATH}" rel="self"`), true, '/spa-mf-feed.xml deve declarar atom:link self');
  assert.equal((spaFeedXml.match(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;)/g) || []).length, 0, '/spa-mf-feed.xml não pode conter "&" sem escape');
  const headersDist = readFileSync(join(DIST, '_headers'), 'utf8');
  assert.match(headersDist, /\/spa-mf-feed\.xml\r?\n\s+Content-Type: application\/rss\+xml; charset=utf-8/, '_headers deve servir /spa-mf-feed.xml como application/rss+xml');
  assert.equal(robotsDist.includes(`Allow: ${SPA_FEED_PATH}`), true, 'robots.txt deve permitir /spa-mf-feed.xml');
  const wranglerConfig = readFileSync(join(ROOT, 'wrangler.jsonc'), 'utf8');
  assert.equal(wranglerConfig.includes('"!/spa-mf-feed.xml"') && wranglerConfig.includes('"!/feed.xml"'), true, 'wrangler.jsonc deve excluir os feeds de run_worker_first');
  const sitemapDist = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  assert.equal(sitemapDist.includes(`<loc>${SITE_CONFIG.baseUrl}${SPA_ROUTE}</loc>`), true, 'sitemap.xml deve conter /atualizacoes-spa-mf/');
  for (const mdFile of [join('atualizacoes-spa-mf', 'index.md'), 'atualizacoes-spa-mf.md']) {
    assert.equal(existsSync(join(DIST, mdFile)), true, `Versão Markdown ausente: ${mdFile}`);
    const md = readFileSync(join(DIST, mdFile), 'utf8');
    assert.equal(SPA_UPDATES.every((item) => md.includes(item.officialUrl)), true, `${mdFile} deve citar a fonte oficial de todos os atos`);
  }
  assert.equal(llmsDist.includes(`${SITE_CONFIG.baseUrl}${SPA_ROUTE}`), true, 'llms.txt deve listar a central de Atualizações da SPA/MF');
  assert.equal(llmsDist.includes(`${SITE_CONFIG.baseUrl}${SPA_FEED_PATH}`), true, 'llms.txt deve listar o feed /spa-mf-feed.xml');
  assert.equal(SPA_UPDATES.every((item) => llmsFullDist.includes(item.officialUrl)), true, 'llms-full.txt deve conter o bloco completo da central com todas as fontes oficiais');

  // 8.5 Links internos exigidos para a central
  const linksToSpaHub = {
    'glossario/index.html': '/glossario/',
    'a-promoclicks-e-confiavel/index.html': '/a-promoclicks-e-confiavel/',
    'blog/o-que-e-secretaria-de-premios-e-apostas-spa-mf/index.html': 'artigo pilar da SPA/MF',
    'links/index.html': '/links/'
  };
  for (const [file, label] of Object.entries(linksToSpaHub)) {
    const mainHtml = (readFileSync(join(DIST, file), 'utf8').match(/<main[\s\S]*?<\/main>/) || [''])[0];
    assert.equal(mainHtml.includes('href="/atualizacoes-spa-mf/"'), true, `${label} deve linkar a central dentro de <main>`);
  }

  // 8.6 CSS e JS da central presentes no bundle publicado
  const distCssForSpa = readFileSync(join(DIST, 'assets', 'css', 'main.css'), 'utf8');
  for (const selector of ['.spa-chip', '.spa-update-card', '.spa-timeline', '.spa-summary-table', '.spa-mode-toggle__btn']) {
    assert.equal(distCssForSpa.includes(selector), true, `CSS de produção deve conter ${selector}`);
  }
  const distJsForSpa = readFileSync(join(DIST, 'assets', 'js', 'main.js'), 'utf8');
  assert.equal(distJsForSpa.includes('data-spa-root') && distJsForSpa.includes('atualizações oficiais'), true, 'main.js deve conter o módulo de filtros da central');

  // 9. Contato pelo WhatsApp, navegação, busca interna e calculadora de prazo
  const contactHtml = readFileSync(join(DIST, 'contato', 'index.html'), 'utf8');
  const contactCard = contactHtml.slice(contactHtml.indexOf('id="formulario-comercial"'), contactHtml.indexOf('Canais diretos separados por necessidade'));
  assert.equal(contactCard.includes('id="contact-form"'), true, 'Contato deve conter o formulário comercial');
  assert.equal(contactCard.includes('mailto:'), false, 'O fluxo do formulário não pode oferecer envio por e-mail (apenas WhatsApp)');
  assert.equal(/Enviar por E-mail|Preparar resumo/.test(contactHtml), false, 'Contato não deve manter o fluxo antigo de resumo por e-mail');
  assert.equal(contactCard.includes('wa.me/' + SITE_CONFIG.channels.whatsappCommercialVerified), true, 'Formulário deve apontar para o WhatsApp comercial oficial');
  assert.equal(contactCard.includes('Enviar pelo WhatsApp'), true, 'Botão do formulário deve enviar pelo WhatsApp');
  for (const email of [SITE_CONFIG.channels.commercialEmail, NATAL_PREMIADO_2026.consumerSupportEmail]) {
    assert.equal(contactHtml.includes('mailto:' + email), true, `Contato deve manter o e-mail ${email} publicado`);
  }
  for (const fieldId of ['field-cnpj', 'field-uf', 'field-cidade', 'contact-cities-list', 'contact-form-config']) {
    assert.equal(contactCard.includes(`id="${fieldId}"`), true, `Formulário deve conter #${fieldId}`);
  }
  assert.equal((contactCard.match(/<option value="[A-Z]{2}">/g) || []).length, 27, 'Formulário deve listar as 27 UFs');
  const contactConfig = JSON.parse(contactCard.match(/id="contact-form-config">([\s\S]*?)<\/script>/)[1]);
  assert.equal(contactConfig.cnpjEndpoint, 'https://brasilapi.com.br/api/cnpj/v1/', 'Consulta de CNPJ deve usar a BrasilAPI');
  assert.equal(contactConfig.citiesEndpoint, 'https://servicodados.ibge.gov.br/api/v1/localidades/estados/', 'Lista de cidades deve usar a API de Localidades do IBGE');
  const roiSegmentIds = new Set(ROI_SEGMENTS.map((segment) => segment.id));
  for (const [cnae, segment] of Object.entries(contactConfig.cnaeSegments)) {
    assert.equal(/^\d{4}(\d{3})?$/.test(cnae) && roiSegmentIds.has(segment.id), true, `Mapa CNAE → segmento inválido em ${cnae}`);
  }

  assert.equal(SITE_CONFIG.channels.commercialEmail.length > 0 && homeHtml.includes('mailto:' + SITE_CONFIG.channels.commercialEmail), true, 'Rodapé deve manter o e-mail comercial');
  for (const marker of ['id="nav-dropdown-solucoes"', 'id="nav-dropdown-recursos"', 'id="nav-dropdown-consumidor"', 'href="/calculadora-roi/#precos"', 'id="site-search-open"', 'id="site-search"']) {
    assert.equal(homeHtml.includes(marker), true, `Cabeçalho deve conter ${marker}`);
  }
  assert.equal((homeHtml.match(/data-submenu-toggle/g) || []).length, 3, 'Menu deve ter três grupos com submenu');

  const searchIndex = JSON.parse(readFileSync(join(DIST, 'assets', 'data', 'search-index.json'), 'utf8'));
  assert.equal(searchIndex.length >= 100, true, 'Índice de busca deve cobrir páginas, artigos, cases e glossário');
  for (const item of searchIndex) {
    assert.equal(Boolean(item.u && item.t && item.d && item.c), true, `Item de busca incompleto: ${item.u}`);
    assert.equal(/noindex/i.test(SITE_CONFIG.routes[item.u]?.robots || ''), false, `Busca não deve listar página noindex: ${item.u}`);
  }
  for (const post of BLOG_POSTS) {
    assert.equal(searchIndex.some((item) => item.u === post.path), true, `Busca deve listar o artigo ${post.slug}`);
  }
  assert.equal(searchIndex.some((item) => item.u === '/calculadora-roi/#precos'), true, 'Busca deve ter atalho para planos e preços');

  const firstPostHtml = readFileSync(join(DIST, BLOG_POSTS[0].outputFile), 'utf8');
  assert.equal(firstPostHtml.includes('data-whatsapp-base="https://wa.me/' + SITE_CONFIG.channels.whatsappCommercialVerified + '"'), true, 'Dúvidas do blog devem seguir para o WhatsApp comercial');
  assert.equal(firstPostHtml.includes('Publicar comentário'), false, 'Blog não deve prometer publicação de comentários');

  const calendarHtml = readFileSync(join(DIST, 'blog', 'calendario-promocional-2027-datas-e-prazos-spa-mf', 'index.html'), 'utf8');
  assert.equal(calendarHtml.includes('id="calculadora-de-prazo"') && calendarHtml.includes('data-min-days="40"') && calendarHtml.includes('data-max-days="120"'), true, 'Artigo do calendário deve conter a calculadora de prazo (40 a 120 dias)');
  assert.equal(calendarHtml.includes('https://brasilapi.com.br/api/feriados/v1/'), true, 'Calculadora de prazo deve consultar os feriados na BrasilAPI');

  const distMainJs = readFileSync(join(DIST, 'assets', 'js', 'main.js'), 'utf8');
  for (const marker of ['data-protocol-tool', 'site-search-input', 'contact_cnpj_lookup', 'data-submenu-toggle']) {
    assert.equal(distMainJs.includes(marker), true, `main.js publicado deve conter ${marker}`);
  }
  assert.equal(distMainJs.includes('promoclicks_blog_comments_v1_') && !distMainJs.includes('localStorage.setItem(storageKey'), true, 'main.js deve apenas limpar (nunca gravar) comentários locais antigos');

  // 10. Clusters de conteúdo: relacionados por tema, leituras das páginas comerciais e termos do glossário
  const relatedInbound = Object.fromEntries(BLOG_POSTS.map((post) => [post.slug, 0]));
  for (const post of BLOG_POSTS) {
    const related = getRelatedPosts(post);
    assert.equal(related.length, 3, `Artigo ${post.slug} deve recomendar 3 artigos relacionados`);
    assert.equal(related.some((other) => other.slug === post.slug), false, `Artigo ${post.slug} não pode recomendar a si mesmo`);
    assert.equal(new Set(related.map((other) => other.slug)).size, 3, `Relacionados de ${post.slug} não podem se repetir`);
    const postHtml = readFileSync(join(DIST, post.outputFile), 'utf8');
    for (const other of related) {
      relatedInbound[other.slug] += 1;
      assert.equal(postHtml.includes(`<a href="${other.path}">${other.h1}</a>`), true, `Artigo ${post.slug} deve exibir o relacionado ${other.slug}`);
    }
    if (SEGMENT_GUIDE_RING.includes(post.slug)) {
      assert.equal(related[0].slug, SEGMENT_PILLAR_SLUG, `Guia de segmento ${post.slug} deve recomendar primeiro o artigo-pilar`);
    }
  }
  for (const [slug, count] of Object.entries(relatedInbound)) {
    assert.equal(count >= 2, true, `Artigo ${slug} deve ser recomendado por ao menos 2 outros artigos (${count})`);
  }
  assert.equal(SEGMENT_GUIDE_RING.length, BLOG_POSTS.filter((post) => post.categorySlug === 'segmentos').length - 1, 'Todo guia de segmento deve estar no anel de recomendações');

  for (const path of ['/servicos/', '/servicos/campanhas-coletivas/', '/servicos/campanhas-exclusivas/', '/servicos/inteligencia-de-dados/', '/calculadora-roi/', '/cases/', '/natal-premiado/', ...CASES_CATALOG.map((item) => `/cases/${item.slug}/`)]) {
    const reading = getPageReading(path);
    assert.equal(Boolean(reading && reading.links.length >= 3), true, `${path} deve ter ao menos 3 leituras relacionadas`);
    const pageHtml = readFileSync(join(DIST, SITE_CONFIG.routes[path].outputFile), 'utf8');
    assert.equal(pageHtml.includes('class="related-reading"'), true, `${path} deve exibir o bloco de leituras relacionadas`);
    for (const link of reading.links) {
      assert.equal(pageHtml.includes(`href="${link.href}"`), true, `${path} deve linkar ${link.href}`);
    }
  }

  assert.equal(GLOSSARY_DEDICATED_TERMS.length, 8, 'Glossário deve ter 8 termos com página própria');
  for (const termPage of GLOSSARY_DEDICATED_TERMS) {
    const baseTerm = GLOSSARY_TERMS.find((term) => term.id === termPage.termId);
    assert.equal(Boolean(baseTerm && baseTerm.dedicatedPath === termPage.path && termPage.shortLabel), true, `Termo ${termPage.slug} deve apontar para a própria página e ter rótulo curto`);
    assert.equal(termPage.title.length <= 60 && termPage.description.length >= 120 && termPage.description.length <= 160, true, `Título e descrição de ${termPage.slug} devem respeitar os limites`);
  }
  const chipPost = BLOG_POSTS.find((post) => (post.definedEntities || []).some((entity) => entity.id === 'campanha-coletiva'));
  assert.equal(readFileSync(join(DIST, chipPost.outputFile), 'utf8').includes('<a href="/glossario/campanha-coletiva/" class="article-entity-chip">'), true, 'Conceitos-chave devem apontar para a página própria do termo quando ela existe');

  // 11. Taxa da promoção comercial: tabela do Decreto nº 12.307/2024 (em vigor desde 01/01/2025)
  const feeTable2025 = ['R$ 34,00', 'R$ 166,00', 'R$ 334,00', 'R$ 1.666,00', 'R$ 4.166,00', 'R$ 13.334,00', 'R$ 41.666,00', 'R$ 83.334,00'];
  const feePages = [join('glossario', 'taxa-gru', 'index.html'), join('blog', 'como-funciona-regulamentacao-spa-campanhas-promocionais', 'index.html')];
  for (const feePage of feePages) {
    const feeHtml = readFileSync(join(DIST, feePage), 'utf8');
    for (const value of feeTable2025) {
      assert.equal(feeHtml.includes(value), true, `${feePage} deve trazer o valor ${value} da tabela vigente`);
    }
    assert.equal(feeHtml.includes('12.307/2024'), true, `${feePage} deve citar o Decreto nº 12.307/2024`);
  }
  const outdatedFeeValues = /R\$\s?27,00|R\$\s?133,00|R\$\s?267,00|R\$\s?1\.333,00|R\$\s?3\.333,00|R\$\s?10\.667,00|R\$\s?66\.667,00/;
  for (const target of [...htmlTargets, ...extraTargets]) {
    if (!existsSync(target)) continue;
    assert.equal(outdatedFeeValues.test(readFileSync(target, 'utf8')), false, `Tabela de taxa anterior a 2025 encontrada em ${target}`);
  }

  // 12. Planos: valor por mês em destaque, desconto sempre relativo ao avulso e valor cheio
  assert.equal(getPlanMonthlyDiscount(ROI_PLANS[0]), null, 'Plano avulso é a referência, sem desconto');
  assert.deepEqual(
    ROI_PLANS.slice(1).map((plan) => [getPlanMonthlyDiscount(plan).monthlyAmount, Math.round(getPlanMonthlyDiscount(plan).pct)]),
    [[150, 30], [200, 40], [300, 60]],
    'Desconto mensal de cada pacote deve ser relativo ao avulso'
  );
  const pricingHtml = readFileSync(join(DIST, 'calculadora-roi', 'index.html'), 'utf8').replace(/\u00a0/g, ' ');
  for (const plan of ROI_PLANS) {
    assert.equal(pricingHtml.includes(`<p class="plan-price-card__price">R$ ${plan.monthlyEquivalent}<span class="plan-price-card__unit">/mês</span></p>`), true, `Card do plano ${plan.id} deve destacar o valor por mês`);
    assert.equal(pricingHtml.includes(`Valor cheio do plano: R$ ${plan.totalPrice.toLocaleString('pt-BR')}`), true, `Card do plano ${plan.id} deve informar o valor cheio`);
  }
  for (const [pct, amount] of [[30, 150], [40, 200], [60, 300]]) {
    assert.equal(pricingHtml.includes(`<strong>${pct}% de desconto</strong> R$ ${amount}/mês a menos que o avulso`), true, `Cards devem exibir ${pct}% de desconto frente ao avulso`);
  }
  const markSaintHtml = readFileSync(join(DIST, 'cases', 'marksaint', 'index.html'), 'utf8');
  assert.equal(markSaintHtml.includes('/assets/images/cases/banner-marksaint-natal-premiado.jpg'), true, 'Case MarkSaint deve exibir a peça da campanha');

  // 13. Vídeo institucional na Home e em Quem somos
  for (const [videoPage, videoRoute] of [['index.html', '/'], [join('quem-somos', 'index.html'), '/quem-somos/']]) {
    const videoHtml = readFileSync(join(DIST, videoPage), 'utf8');
    assert.equal((videoHtml.match(/<video\b/g) || []).length, 1, `${videoRoute} deve ter um player de vídeo`);
    assert.equal(/<video[^>]*\bcontrols\b[^>]*preload="none"/.test(videoHtml), true, `${videoRoute}: vídeo com controles e sem download antes do play`);
    assert.equal(/<video[^>]*\bautoplay\b/.test(videoHtml), false, `${videoRoute}: vídeo não pode iniciar sozinho`);
    assert.equal(videoHtml.includes('<track kind="captions"'), true, `${videoRoute}: vídeo deve ter legendas`);
    assert.equal(videoHtml.includes('"@type":"VideoObject"') || videoHtml.includes('"@type": "VideoObject"'), true, `${videoRoute} deve emitir VideoObject`);
  }
  for (const videoFile of [INSTITUTIONAL_VIDEO.desktopSrc, INSTITUTIONAL_VIDEO.mobileSrc]) {
    assert.equal(statSync(join(DIST, videoFile)).size < 25 * 1024 * 1024, true, `${videoFile} deve respeitar o limite de 25 MiB por arquivo do Cloudflare`);
  }
  for (const videoAsset of [INSTITUTIONAL_VIDEO.captionsSrc, INSTITUTIONAL_VIDEO.poster, INSTITUTIONAL_VIDEO.thumbnail]) {
    assert.equal(existsSync(join(DIST, videoAsset)), true, `${videoAsset} deve existir em dist/`);
  }
  assert.deepEqual(parseByteRange('bytes=0-1', 100), { start: 0, end: 1 });
  assert.deepEqual(parseByteRange('bytes=90-', 100), { start: 90, end: 99 });
  assert.deepEqual(parseByteRange('bytes=-10', 100), { start: 90, end: 99 });
  assert.equal(parseByteRange('bytes=100-', 100), false);
  assert.equal(parseByteRange('', 100), null);
  const wranglerForVideo = readFileSync(join(ROOT, 'wrangler.jsonc'), 'utf8');
  assert.equal(wranglerForVideo.includes('"!/assets/*"'), false, 'Vídeos em /assets/video/ precisam passar pelo worker (Range para Safari/iOS)');

  console.log('✔ Suíte scripts/test-seo.mjs concluída com sucesso (todos os assertions passaram).');
}

runTests();
