/**
 * PromoClicks — Suíte Automatizada de Testes SEO, Campanha e Integridade
 * Executa sem dependências externas via `node:assert`.
 */
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../src/config/siteConfig.mjs';
import { NATAL_PREMIADO_2026, getCampaignPhase } from '../src/config/campaignConfig.mjs';
import { validateInternalHref } from './seoValidators.mjs';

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
  assert.equal(sitemap.includes('/blog/como-funciona'), false, 'Rotas inativas de blog não podem constar no sitemap.xml');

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

  console.log('✔ Suíte scripts/test-seo.mjs concluída com sucesso (todos os assertions passaram).');
}

runTests();
