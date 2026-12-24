/**
 * PromoClicks — Sincronização segura para Deploy (Cloudflare Workers / Pages)
 *
 * Objetivo: permitir edições diretas nos arquivos HTML da raiz (ex.: natal-premiado/index.html)
 * sem que o comando `npm run build` no Cloudflare Workers sobrescreva as alterações manuais.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../src/config/siteConfig.mjs';
import { writeProductionCss } from './lib/cssPipeline.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const BUILD_SCRIPT = join(ROOT, 'scripts', 'build.mjs');

const STATIC_ROOT_FILES = [
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'llms-full.txt',
  'feed.xml',
  'spa-mf-feed.xml',
  'auth.md',
  '_headers',
  '_redirects'
];

function runFullBuild() {
  execFileSync(process.execPath, [BUILD_SCRIPT], { cwd: ROOT, stdio: 'inherit' });
}

function getChangedFilesInHead() {
  try {
    execFileSync('git', ['rev-parse', '--verify', 'HEAD~1'], { cwd: ROOT, stdio: 'ignore' });
    const out = execFileSync('git', ['diff', '--name-only', 'HEAD~1', 'HEAD'], {
      cwd: ROOT,
      encoding: 'utf8'
    });
    return out
      .split(/\r?\n/)
      .map((line) => line.trim().replace(/\\/g, '/'))
      .filter(Boolean);
  } catch {
    return null;
  }
}

function syncFileIfNeeded(relPath, changedSet) {
  const normalized = relPath.replace(/\\/g, '/');
  const rootPath = join(ROOT, normalized);
  const distPath = join(DIST, normalized);

  if (!existsSync(rootPath)) return false;

  if (changedSet && changedSet.has(`dist/${normalized}`) && !changedSet.has(normalized)) {
    console.log(`↷ Preservando dist/${normalized} (editado diretamente no último commit).`);
    return false;
  }

  const rootBuf = readFileSync(rootPath);
  if (existsSync(distPath)) {
    const distBuf = readFileSync(distPath);
    if (rootBuf.equals(distBuf)) return false;
  }

  mkdirSync(dirname(distPath), { recursive: true });
  writeFileSync(distPath, rootBuf);
  console.log(`✔ Sincronizado ${normalized} → dist/${normalized}`);
  return true;
}

function main() {
  // Regra 1: Fallback caso dist/ ainda não exista
  if (!existsSync(join(DIST, 'index.html'))) {
    console.log('ℹ dist/index.html ausente; executando build completo a partir de src/...');
    runFullBuild();
    return;
  }

  // Regra 2: Detecção segura de arquivos alterados em HEAD (nula em shallow clone)
  const changedInHead = getChangedFilesInHead();
  const changedSet = changedInHead ? new Set(changedInHead) : null;
  const routeFiles = new Set(
    Object.values(SITE_CONFIG.routes).map((route) => route.outputFile.replace(/\\/g, '/'))
  );

  // Regra 3: Rebuild completo apenas se src/ (exceto worker.mjs) foi editado isoladamente
  if (changedInHead) {
    const hasSrcEdit = changedInHead.some((f) => f.startsWith('src/') && f !== 'src/worker.mjs');
    const hasDistEdit = changedInHead.some((f) => f.startsWith('dist/'));
    const hasRootHtmlEdit = changedInHead.some((f) => routeFiles.has(f));

    if (hasSrcEdit && !hasDistEdit && !hasRootHtmlEdit) {
      console.log('ℹ Alteração exclusiva em src/ detectada no último commit; regenerando dist/...');
      runFullBuild();
      return;
    }
  }

  // Regra 4: Sincronização segura raiz → dist/
  const assetsSrc = join(ROOT, 'assets');
  const assetsDist = join(DIST, 'assets');
  if (existsSync(assetsSrc)) {
    cpSync(assetsSrc, assetsDist, { recursive: true, force: true });
  }

  let syncedCount = 0;
  for (const relPath of routeFiles) {
    if (syncFileIfNeeded(relPath, changedSet)) syncedCount++;
  }
  for (const relPath of STATIC_ROOT_FILES) {
    if (syncFileIfNeeded(relPath, changedSet)) syncedCount++;
  }

  // A cópia de assets/ acima traz o CSS-fonte; regenera o CSS de produção (minificado) em dist/
  writeProductionCss(ROOT, DIST);

  console.log(`✅ Sincronização para deploy concluída (${syncedCount} arquivo(s) atualizado(s) em dist/).`);
}

main();
