/**
 * PromoClicks — Gerador de og:image por rota (1200x630, JPG)
 *
 * Reproduz o padrão visual das imagens em assets/images/og/ (foto editorial escurecida,
 * barra vermelha no topo, logo, selo, título e rodapé com a URL) para rotas novas.
 *
 * Uso:
 *   node scripts/generate-route-og.mjs                      -> gera todas as entradas de ROUTE_OG_CARDS
 *   node scripts/generate-route-og.mjs atualizacoes-spa-mf  -> gera apenas o slug informado
 *
 * Requisitos locais: Google Chrome (headless) e ffmpeg no PATH. Não roda no build de produção:
 * o JPG gerado é versionado em assets/images/og/ e validado por scripts/test-seo.mjs.
 * Fontes: WOFF2 auto-hospedadas em assets/fonts (sem requisições externas).
 */

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);

/** Uma entrada por rota. O slug segue getUniqueOgImageForRoute(): /a/b/ -> "a--b". */
const ROUTE_OG_CARDS = [
  {
    slug: 'atualizacoes-spa-mf',
    background: 'assets/images/editorial/blog-regulamentacao-spa-compliance.jpg',
    badge: 'Central de normas · Fonte oficial',
    title: 'Atualizações da SPA/MF: leis, decretos e portarias com fonte oficial.',
    subtitle: 'Promoções comerciais (Lei 5.768/71) separadas das regras de apostas de quota fixa',
    footerUrl: 'promoclicks.com.br/atualizacoes-spa-mf/',
    footerTag: 'Promoções Comerciais · SPA/MF + DOU'
  },
  {
    slug: 'blog--quanto-custa-fazer-uma-promocao-comercial',
    background: 'assets/images/editorial/servicos-dados-analytics-varejo.jpg',
    badge: 'Planos e preços · Guia de custos',
    title: 'Quanto custa fazer uma promoção comercial?',
    subtitle: 'Planos de R$ 499 a R$ 2.399, prêmios, taxa de fiscalização e retorno',
    footerUrl: 'promoclicks.com.br/blog/',
    footerTag: 'Estratégia Promocional B2B'
  },
  {
    slug: 'blog--calendario-promocional-2027-datas-e-prazos-spa-mf',
    background: 'assets/images/editorial/servicos-coletivas-comercio-local.jpg',
    badge: 'Calendário 2027 · Prazos SPA/MF',
    title: 'Calendário promocional 2027: datas do varejo e prazos de protocolo.',
    subtitle: 'A janela de 40 a 120 dias para autorizar cada campanha no SCPC',
    footerUrl: 'promoclicks.com.br/blog/',
    footerTag: 'Varejo & Sazonalidade'
  },
  {
    slug: 'blog--promocoes-para-padarias-acougues-e-hortifrutis',
    background: 'assets/images/editorial/hero-laticinios-alimentos.jpg',
    badge: 'Aplicação por segmento · Alimentação',
    title: 'Promoções para padarias, açougues e hortifrútis.',
    subtitle: 'Como transformar a compra do dia a dia em cliente fiel',
    footerUrl: 'promoclicks.com.br/blog/',
    footerTag: 'Aplicação por Segmento'
  },
  {
    slug: 'blog--promocoes-para-lojas-de-cosmeticos-e-perfumarias',
    background: 'assets/images/editorial/hero-beleza-cosmeticos.jpg',
    badge: 'Aplicação por segmento · Beleza',
    title: 'Promoções para lojas de cosméticos e perfumarias.',
    subtitle: 'Recompra, datas de presente e ticket maior com campanha autorizada',
    footerUrl: 'promoclicks.com.br/blog/',
    footerTag: 'Aplicação por Segmento'
  },
  {
    slug: 'blog--promocoes-para-lojas-de-moveis-eletro-e-oticas',
    background: 'assets/images/editorial/servicos-exclusivas-flagship-store.jpg',
    badge: 'Aplicação por segmento · Alto valor',
    title: 'Promoções para lojas de móveis, eletro e óticas.',
    subtitle: 'Como decidir a venda de maior valor e manter o carnê em dia',
    footerUrl: 'promoclicks.com.br/blog/',
    footerTag: 'Aplicação por Segmento'
  },
  {
    slug: 'blog--promocao-de-volta-as-aulas-para-papelarias-e-escolas',
    background: 'assets/images/editorial/hero-educacao-cooperativas.jpg',
    badge: 'Aplicação por segmento · Educação',
    title: 'Promoção de volta às aulas para papelarias e escolas.',
    subtitle: 'Prazos de protocolo, mecânicas para a lista de material e mensalidade em dia',
    footerUrl: 'promoclicks.com.br/blog/',
    footerTag: 'Aplicação por Segmento'
  },
  {
    slug: 'glossario--campanha-coletiva',
    background: 'assets/images/editorial/hero-glossario.jpg',
    badge: 'Glossário · Definição técnica',
    title: 'O que é campanha promocional coletiva?',
    subtitle: 'Várias empresas sob um mesmo Certificado de Autorização SPA/MF',
    footerUrl: 'promoclicks.com.br/glossario/',
    footerTag: 'Promoções Comerciais · SPA/MF'
  },
  {
    slug: 'glossario--lgpd-em-promocoes',
    background: 'assets/images/editorial/hero-glossario.jpg',
    badge: 'Glossário · Definição técnica',
    title: 'LGPD em promoções comerciais.',
    subtitle: 'Finalidades separadas, opt-in para ofertas e direitos do titular',
    footerUrl: 'promoclicks.com.br/glossario/',
    footerTag: 'Promoções Comerciais · SPA/MF'
  },
  {
    slug: 'glossario--numero-da-sorte',
    background: 'assets/images/editorial/hero-glossario.jpg',
    badge: 'Glossário · Definição técnica',
    title: 'O que é número da sorte?',
    subtitle: 'Série, elemento sorteável, regra de atribuição e apuração',
    footerUrl: 'promoclicks.com.br/glossario/',
    footerTag: 'Promoções Comerciais · SPA/MF'
  },
  {
    slug: 'glossario--cartao-pre-pago-sem-saque',
    background: 'assets/images/editorial/hero-glossario.jpg',
    badge: 'Glossário · Definição técnica',
    title: 'Cartão pré-pago sem função saque.',
    subtitle: 'Por que o prêmio não pode ser convertido em moeda corrente',
    footerUrl: 'promoclicks.com.br/glossario/',
    footerTag: 'Promoções Comerciais · SPA/MF'
  }
];

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const fileUrl = (relativePath) => pathToFileURL(join(ROOT, relativePath)).href;

function buildCardHtml(card) {
  const font = (family, weight, file) =>
    `@font-face { font-family: '${family}'; font-weight: ${weight}; font-style: normal; src: url('${fileUrl(`assets/fonts/${file}`)}') format('woff2'); }`;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<style>
  ${font('Alegreya Sans', 800, 'alegreya-sans-800-latin.woff2')}
  ${font('Poppins', 400, 'poppins-400-latin.woff2')}
  ${font('Poppins', 500, 'poppins-500-latin.woff2')}
  ${font('Poppins', 700, 'poppins-700-latin.woff2')}
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-font-smoothing: antialiased; }
  html, body { width: 1200px; height: 630px; overflow: hidden; background: #141414; }
  body { position: relative; font-family: 'Poppins', sans-serif; color: #FFFFFF; }
  .bg { position: absolute; inset: 0; background: url('${fileUrl(card.background)}') center / cover no-repeat; }
  .shade {
    position: absolute; inset: 0;
    background:
      linear-gradient(90deg, rgba(14, 14, 16, 0.96) 0%, rgba(14, 14, 16, 0.88) 48%, rgba(14, 14, 16, 0.62) 100%),
      linear-gradient(180deg, rgba(14, 14, 16, 0) 55%, rgba(120, 16, 16, 0.42) 100%);
  }
  .top-bar { position: absolute; top: 0; left: 0; right: 0; height: 8px; background: #C41C1C; }
  .content { position: absolute; inset: 0; padding: 46px 62px 40px; display: flex; flex-direction: column; }
  .logo { height: 44px; width: auto; align-self: flex-start; }
  .badge {
    align-self: flex-start; margin-top: 30px; padding: 8px 18px; border-radius: 999px;
    background: #A81515; border: 1px solid rgba(255, 255, 255, 0.28);
    font-size: 14px; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase;
  }
  h1 {
    margin-top: 26px; max-width: 900px;
    font-family: 'Alegreya Sans', sans-serif; font-weight: 800; font-size: 60px; line-height: 1.1; letter-spacing: -0.3px;
    text-shadow: 0 2px 18px rgba(0, 0, 0, 0.45);
  }
  .subtitle { margin-top: 18px; max-width: 900px; font-size: 21px; line-height: 1.45; color: #E6E1DD; }
  .footer { margin-top: auto; }
  .rule { position: relative; height: 1px; background: rgba(255, 255, 255, 0.7); }
  .rule::before { content: ''; position: absolute; left: 0; top: -2px; width: 76px; height: 4px; border-radius: 2px; background: #C41C1C; }
  .footer-row { display: flex; justify-content: space-between; align-items: baseline; margin-top: 18px; font-size: 17px; }
  .footer-url { font-weight: 500; color: #FFFFFF; }
  .footer-tag { color: #C7C0BC; }
</style>
</head>
<body>
  <div class="bg"></div>
  <div class="shade"></div>
  <div class="top-bar"></div>
  <div class="content">
    <img class="logo" src="${fileUrl('assets/images/brand/promoclicks-logo-horizontal-dark.png')}" alt="">
    <span class="badge">${escapeHtml(card.badge)}</span>
    <h1>${escapeHtml(card.title)}</h1>
    <p class="subtitle">${escapeHtml(card.subtitle)}</p>
    <div class="footer">
      <div class="rule"></div>
      <div class="footer-row">
        <span class="footer-url">${escapeHtml(card.footerUrl)}</span>
        <span class="footer-tag">${escapeHtml(card.footerTag)}</span>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function renderCard(card, chromePath) {
  const workDir = mkdtempSync(join(tmpdir(), 'promoclicks-og-'));
  const htmlPath = join(workDir, `${card.slug}.html`);
  const pngPath = join(workDir, `${card.slug}.png`);
  const outPath = join(ROOT, 'assets', 'images', 'og', `og-${card.slug}.jpg`);

  try {
    writeFileSync(htmlPath, buildCardHtml(card), 'utf8');
    // Supersampling 2x (2400x1260) e redução Lanczos para 1200x630.
    execFileSync(
      chromePath,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--allow-file-access-from-files',
        '--force-device-scale-factor=2',
        '--window-size=1200,630',
        '--virtual-time-budget=4000',
        `--user-data-dir=${join(workDir, 'profile')}`,
        `--screenshot=${pngPath}`,
        pathToFileURL(htmlPath).href
      ],
      { stdio: 'ignore', timeout: 60000 }
    );
    if (!existsSync(pngPath)) throw new Error(`Chrome não gerou a captura de ${card.slug}`);
    execFileSync(
      'ffmpeg',
      ['-y', '-loglevel', 'error', '-i', pngPath, '-vf', 'scale=1200:630:flags=lanczos', '-q:v', '3', '-pix_fmt', 'yuvj420p', outPath],
      { stdio: 'inherit', timeout: 60000 }
    );
    console.log(`og:image gerada: assets/images/og/og-${card.slug}.jpg (${readFileSync(outPath).length} bytes)`);
  } finally {
    rmSync(workDir, { recursive: true, force: true, maxRetries: 3 });
  }
}

const chromePath = CHROME_CANDIDATES.find((candidate) => existsSync(candidate));
if (!chromePath) {
  console.error('Google Chrome não encontrado. Defina CHROME_PATH com o caminho do executável.');
  process.exit(1);
}

const onlySlug = process.argv[2];
const cards = onlySlug ? ROUTE_OG_CARDS.filter((card) => card.slug === onlySlug) : ROUTE_OG_CARDS;
if (!cards.length) {
  console.error(`Nenhuma entrada em ROUTE_OG_CARDS para o slug "${onlySlug}".`);
  process.exit(1);
}
cards.forEach((card) => renderCard(card, chromePath));
