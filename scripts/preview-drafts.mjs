/**
 * PromoClicks — Prévia local opcional de rascunhos e blog inativo
 *
 * Gera os rascunhos (`SITE_CONFIG.draftRoutes`) e o blog inativo (`SITE_CONFIG.inactiveRoutes`)
 * exclusivamente em pasta temporária do sistema (`os.tmpdir()`), mantendo `dist/` e a raiz limpos.
 */
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../src/config/siteConfig.mjs';
import { renderPageLayout } from '../src/components/layoutComponents.mjs';
import { PAGE_RENDERERS, getDraftServiceContent } from '../src/pages/pagesContent.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(tmpdir(), 'promoclicks-drafts-preview');

if (existsSync(OUT_DIR)) rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });
cpSync(join(ROOT, 'assets'), join(OUT_DIR, 'assets'), { recursive: true });

let count = 0;

for (const [routeKey, draftRoute] of Object.entries(SITE_CONFIG.draftRoutes || {})) {
  const html = renderPageLayout(routeKey, getDraftServiceContent(routeKey), {
    ...draftRoute,
    robots: 'noindex, nofollow'
  });
  const dest = join(OUT_DIR, draftRoute.outputFile);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html, 'utf8');
  count++;
  console.log(`📝 [Rascunho Serviço] ${routeKey} → ${dest}`);
}

for (const [routeKey, inactiveRoute] of Object.entries(SITE_CONFIG.inactiveRoutes || {})) {
  const renderer = PAGE_RENDERERS[routeKey];
  if (!renderer) continue;
  const html = renderPageLayout(routeKey, renderer(), {
    ...inactiveRoute,
    robots: 'noindex, nofollow'
  });
  const dest = join(OUT_DIR, inactiveRoute.outputFile);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html, 'utf8');
  count++;
  console.log(`📚 [Prévia Blog Inativo] ${routeKey} → ${dest}`);
}

console.log(`\n✔ Prévia local isolada de rascunhos/blog gerada (${count} arquivos) em: ${OUT_DIR}`);
