/**
 * PromoClicks — Pipeline de Build Estático (pré-renderização multipáginas)
 * Gera HTML independente por rota + sitemap.xml + robots.txt + _redirects + Artefatos AI Ready em /dist.
 */
import { mkdirSync, writeFileSync, rmSync, cpSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../src/config/siteConfig.mjs';
import { BLOG_POSTS } from '../src/config/blogConfig.mjs';
import {
  SPA_FEED_PATH,
  SPA_SCOPES,
  SPA_STATUSES,
  SPA_UPDATES_REVIEWED_AT,
  getSpaUpdatesSorted,
  getSpaUpdateScopes,
  getSpaLabel
} from '../src/config/spaUpdatesConfig.mjs';
import { renderPageLayout } from '../src/components/layoutComponents.mjs';
import { PAGE_RENDERERS } from '../src/pages/pagesContent.mjs';
import { generateAgentReadyArtifacts } from '../src/agent/agentReadyGenerator.mjs';
import { writeProductionCss } from './lib/cssPipeline.mjs';
import { buildSearchIndex } from '../src/search/searchIndex.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

// Alerta caso existam edições manuais na raiz divergentes de dist/ antes da reconstrução
for (const route of Object.values(SITE_CONFIG.routes)) {
  const rootFile = join(ROOT, route.outputFile);
  const distFile = join(DIST, route.outputFile);
  if (existsSync(rootFile) && existsSync(distFile)) {
    if (!readFileSync(rootFile).equals(readFileSync(distFile))) {
      console.warn(`⚠ Aviso: ${route.outputFile} na raiz difere de dist/${route.outputFile} e será reconstruído a partir de src/.`);
    }
  }
}

if (existsSync(DIST)) rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

// 1. Cópia de ativos estáticos
cpSync(join(ROOT, 'assets'), join(DIST, 'assets'), { recursive: true });

// 2. Renderização de cada rota (em /dist e espelhada na raiz do repositório)
const indexableRoutes = [];
for (const [routeKey, route] of Object.entries(SITE_CONFIG.routes)) {
  const renderer = PAGE_RENDERERS[routeKey];
  if (!renderer) throw new Error(`Sem renderizador para a rota ${routeKey}`);
  const html = renderPageLayout(routeKey, renderer());
  
  // Grava em dist/
  const outPath = join(DIST, route.outputFile);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, 'utf8');

  // Grava diretamente na pasta correspondente na raiz do repositório
  const rootOutPath = join(ROOT, route.outputFile);
  mkdirSync(dirname(rootOutPath), { recursive: true });
  writeFileSync(rootOutPath, html, 'utf8');

  if (route.robots.startsWith('index')) indexableRoutes.push(route);
  console.log(`✔ ${route.path.padEnd(36)} → dist/${route.outputFile} & ${route.outputFile}`);
}

// 3. sitemap.xml (apenas URLs canônicas indexáveis, com lastmod determinístico por rota)
const priority = (p) => (p === '/' ? '1.0' : p === '/natal-premiado/' ? '0.9' : p.split('/').length > 3 ? '0.7' : '0.8');
const changefreq = (p) => (p === '/' ? 'daily' : 'weekly');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexableRoutes
  .map((route) => {
    const p = route.path;
    const lastmodLine = route.lastModified ? `\n    <lastmod>${route.lastModified}</lastmod>` : '';
    return `  <url>
    <loc>${SITE_CONFIG.baseUrl}${p}</loc>${lastmodLine}
    <changefreq>${changefreq(p)}</changefreq>
    <priority>${priority(p)}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
writeFileSync(join(DIST, 'sitemap.xml'), sitemap, 'utf8');
writeFileSync(join(ROOT, 'sitemap.xml'), sitemap, 'utf8');

// 4. robots.txt (com Content-Signals GEO: ai-input=yes e Sitemap compatível com Lighthouse SEO & Descoberta de IA)
const robotsTxt = [
  'User-agent: *',
  'Allow: /',
  'Allow: /llms.txt',
  'Allow: /llms-full.txt',
  'Allow: /feed.xml',
  `Allow: ${SPA_FEED_PATH}`,
  'Content-Signal: ai-train=no, search=yes, ai-input=yes',
  '',
  `Sitemap: ${SITE_CONFIG.baseUrl}/sitemap.xml`,
  ''
].join('\n');
writeFileSync(join(DIST, 'robots.txt'), robotsTxt, 'utf8');
writeFileSync(join(ROOT, 'robots.txt'), robotsTxt, 'utf8');

// 4b. Feed RSS 2.0 (/feed.xml) — descoberta rápida de novos artigos do blog por agregadores e motores de IA
const escapeXml = (str) =>
  String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const sortedFeedPosts = [...BLOG_POSTS].sort((a, b) =>
  String(b.updatedAt || b.publishedAt).localeCompare(String(a.updatedAt || a.publishedAt))
);
const newestDateStr = sortedFeedPosts[0]?.updatedAt || sortedFeedPosts[0]?.publishedAt || '2026-12-20';
const rssLastBuildDate = new Date(`${newestDateStr}T12:00:00Z`).toUTCString();
const rssFeedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Blog PromoClicks — Inteligência Promocional e SPA/MF</title>
    <link>${SITE_CONFIG.baseUrl}/blog/</link>
    <description>Guias técnicos e estratégicos sobre regulamentação SPA/MF (Lei nº 5.768/71), campanhas coletivas e exclusivas, gamificação no PDV, adimplência premiada e ROI promocional.</description>
    <language>pt-BR</language>
    <lastBuildDate>${rssLastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_CONFIG.baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
${sortedFeedPosts
  .map((post) => {
    const postUrl = `${SITE_CONFIG.baseUrl}${post.path}`;
    const pubDate = new Date(`${post.publishedAt}T12:00:00Z`).toUTCString();
    const authorName = post.author?.name || SITE_CONFIG.ceo.name;
    return `    <item>
      <title>${escapeXml(post.title.replace(' | PromoClicks', ''))}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <dc:creator>${escapeXml(authorName)}</dc:creator>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.description || post.excerpt)}</description>
    </item>`;
  })
  .join('\n')}
  </channel>
</rss>
`;
writeFileSync(join(DIST, 'feed.xml'), rssFeedXml, 'utf8');
writeFileSync(join(ROOT, 'feed.xml'), rssFeedXml, 'utf8');

// 4c. Feed RSS 2.0 dedicado (/spa-mf-feed.xml) — um item por ato normativo da Central de Atualizações da SPA/MF.
// pubDate = data de publicação oficial do ato; lastBuildDate = última revisão editorial (determinístico, sem Date.now()).
const spaHubUrl = `${SITE_CONFIG.baseUrl}/atualizacoes-spa-mf/`;
const spaFeedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Atualizações da SPA/MF — PromoClicks</title>
    <link>${spaHubUrl}</link>
    <description>Leis, decretos e portarias da Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF), com resumo em linguagem direta, impacto para o varejo e link do texto oficial.</description>
    <language>pt-BR</language>
    <lastBuildDate>${new Date(`${SPA_UPDATES_REVIEWED_AT}T12:00:00Z`).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_CONFIG.baseUrl}${SPA_FEED_PATH}" rel="self" type="application/rss+xml"/>
${getSpaUpdatesSorted()
  .map((item) => {
    const itemUrl = `${spaHubUrl}#${item.id}`;
    const scopes = getSpaUpdateScopes(item).map((s) => getSpaLabel(SPA_SCOPES, s));
    const description = `${item.plainSummary} Impacto para o varejo: ${item.practicalImpactForRetail} Situação: ${getSpaLabel(SPA_STATUSES, item.status)}. Texto oficial: ${item.officialUrl}`;
    return `    <item>
      <title>${escapeXml(item.number)}</title>
      <link>${itemUrl}</link>
      <guid isPermaLink="true">${itemUrl}</guid>
      <pubDate>${new Date(`${item.publishedAt}T12:00:00Z`).toUTCString()}</pubDate>
      <dc:creator>${escapeXml(SITE_CONFIG.ceo.name)}</dc:creator>
${scopes.map((s) => `      <category>${escapeXml(s)}</category>`).join('\n')}
      <description>${escapeXml(description)}</description>
      <source url="${escapeXml(item.officialUrl)}">${escapeXml(item.officialSourceLabel)}</source>
    </item>`;
  })
  .join('\n')}
  </channel>
</rss>
`;
writeFileSync(join(DIST, SPA_FEED_PATH.slice(1)), spaFeedXml, 'utf8');
writeFileSync(join(ROOT, SPA_FEED_PATH.slice(1)), spaFeedXml, 'utf8');

// 5. _redirects (Netlify/Cloudflare Pages) — barra final canônica e normalização permanente 301 de index.html
// Nota: Cloudflare Workers Assets não permite status 404 em _redirects (apenas 200, 301, 302, 303, 307, 308).
// O 404 é tratado nativamente via "not_found_handling": "404-page" no wrangler.jsonc.
const dynamicRouteRedirects = Object.values(SITE_CONFIG.routes)
  .filter((r) => r.path !== '/' && r.path.endsWith('/'))
  .flatMap((r) => {
    const bare = r.path.slice(0, -1);
    return [
      `${bare.padEnd(Math.max(46, bare.length + 2))}${r.path.padEnd(Math.max(39, r.path.length + 2))}301`,
      `${`${bare}/index.html`.padEnd(Math.max(46, bare.length + 13))}${r.path.padEnd(Math.max(39, r.path.length + 2))}301`
    ];
  });

const redirectsTxt = [
  '/sitemap                                      /sitemap.xml                           301',
  '/sitemap/                                     /sitemap.xml                           301',
  '/sitemap.xml/                                 /sitemap.xml                           301',
  '/sitemap_index.xml                            /sitemap.xml                           301',
  '/index.html                                   /                                      301',
  '/bio                                          /links/                                301',
  '/bio/                                         /links/                                301',
  '/link-na-bio                                  /links/                                301',
  '/link-na-bio/                                 /links/                                301',
  ...dynamicRouteRedirects,
  ''
].join('\n');
writeFileSync(join(DIST, '_redirects'), redirectsTxt, 'utf8');
writeFileSync(join(ROOT, '_redirects'), redirectsTxt, 'utf8');

// 6. _headers (Cloudflare Pages / Workers Assets) — segurança, Link response headers (RFC 8288) e MIME types para IA
const headersTxt = [
  '/sitemap.xml',
  '  Content-Type: application/xml; charset=utf-8',
  '  Cache-Control: public, max-age=0, must-revalidate',
  '  Access-Control-Allow-Origin: *',
  '  X-Robots-Tag: all',
  '/feed.xml',
  '  Content-Type: application/rss+xml; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  SPA_FEED_PATH,
  '  Content-Type: application/rss+xml; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/robots.txt',
  '  Content-Type: text/plain; charset=utf-8',
  '  Cache-Control: public, max-age=0, must-revalidate',
  '  Access-Control-Allow-Origin: *',
  '/.well-known/api-catalog',
  '  Content-Type: application/linkset+json; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/.well-known/ai-catalog.json',
  '  Content-Type: application/json; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/.well-known/ard.json',
  '  Content-Type: application/json; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/.well-known/agent-card.json',
  '  Content-Type: application/json; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/.well-known/mcp/server-card.json',
  '  Content-Type: application/json; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/.well-known/agent-skills/index.json',
  '  Content-Type: application/json; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/.well-known/agent-skills/*/SKILL.md',
  '  Content-Type: text/markdown; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/.well-known/openid-configuration',
  '  Content-Type: application/json; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/.well-known/oauth-authorization-server',
  '  Content-Type: application/json; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/.well-known/oauth-protected-resource',
  '  Content-Type: application/json; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/auth.md',
  '  Content-Type: text/markdown; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/llms.txt',
  '  Content-Type: text/plain; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/llms-full.txt',
  '  Content-Type: text/plain; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/api/*',
  '  Content-Type: application/json; charset=utf-8',
  '  Cache-Control: public, max-age=3600',
  '  Access-Control-Allow-Origin: *',
  '/assets/data/*',
  '  Content-Type: application/json; charset=utf-8',
  '  Cache-Control: public, max-age=86400, stale-while-revalidate=604800',
  '/assets/css/*',
  '  Cache-Control: public, max-age=31536000, stale-while-revalidate=86400',
  '/assets/js/*',
  '  Cache-Control: public, max-age=31536000, stale-while-revalidate=86400',
  '/assets/images/*',
  '  Cache-Control: public, max-age=31536000, stale-while-revalidate=604800',
  '/assets/video/*',
  '  Cache-Control: public, max-age=31536000, stale-while-revalidate=604800',
  '/assets/fonts/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  '  Access-Control-Allow-Origin: *',
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  X-Frame-Options: SAMEORIGIN',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
  '  Vary: Accept',
  '  Link: </.well-known/api-catalog>; rel="api-catalog", </.well-known/ai-catalog.json>; rel="service-desc", </auth.md>; rel="service-doc"',
  '  Content-Signal: ai-train=no, search=yes, ai-input=yes',
  ''
].join('\n');
writeFileSync(join(DIST, '_headers'), headersTxt, 'utf8');
writeFileSync(join(ROOT, '_headers'), headersTxt, 'utf8');

// 7. Geração de Artefatos de Descoberta para Agentes de IA (AI Ready)
const { artifacts } = generateAgentReadyArtifacts();
for (const [relPath, content] of Object.entries(artifacts)) {
  const distPath = join(DIST, relPath);
  const rootPath = join(ROOT, relPath);
  mkdirSync(dirname(distPath), { recursive: true });
  mkdirSync(dirname(rootPath), { recursive: true });
  writeFileSync(distPath, content, 'utf8');
  writeFileSync(rootPath, content, 'utf8');
}
console.log(`✔ Gerados ${Object.keys(artifacts).length} artefatos para IA & Agentes autônomos.`);

// 7b. Índice estático da busca interna (consultado apenas no navegador)
const searchIndexJson = JSON.stringify(buildSearchIndex());
for (const base of [DIST, ROOT]) {
  mkdirSync(join(base, 'assets', 'data'), { recursive: true });
  writeFileSync(join(base, 'assets', 'data', 'search-index.json'), searchIndexJson, 'utf8');
}
console.log('✔ Índice de busca gerado: ' + JSON.parse(searchIndexJson).length + ' itens.');

// 8. CSS de produção: embute @imports, minifica e poda seletores sem uso (fonte legível segue em assets/css/)
writeProductionCss(ROOT, DIST);

console.log(`\nBuild concluído: ${Object.keys(SITE_CONFIG.routes).length} páginas, ${indexableRoutes.length} URLs no sitemap.`);
