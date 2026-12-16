/**
 * PromoClicks — Helpers reutilizáveis de validação técnica SEO
 * Compartilhados entre `scripts/validate.mjs` e `scripts/test-seo.mjs`.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Resolve o arquivo HTML de destino em `distDir` e valida opcionalmente o fragmento `#id`,
 * inclusive quando a URL contém query string (`?perfil=...#alvo`).
 */
export function validateInternalHref({ distDir, sourceRoute, sourceHtml, href, fileCache = new Map() }) {
  const decoded = String(href || '').replace(/&amp;/g, '&').trim();
  if (!decoded) return { ok: true };

  // Ignora links externos, mailto, tel, data:
  if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(decoded)) {
    return { ok: true };
  }

  const hashIdx = decoded.indexOf('#');
  const fragment = hashIdx >= 0 ? decoded.slice(hashIdx + 1) : '';
  const withoutHash = hashIdx >= 0 ? decoded.slice(0, hashIdx) : decoded;
  const queryIdx = withoutHash.indexOf('?');
  const cleanPath = queryIdx >= 0 ? withoutHash.slice(0, queryIdx) : withoutHash;

  let targetFile = null;
  let targetHtml = sourceHtml;

  if (!cleanPath) {
    // Âncora na própria página
    if (fragment === 'conteudo-principal') return { ok: true };
  } else {
    const rel = cleanPath.endsWith('/') ? `${cleanPath}index.html` : cleanPath;
    const diskPath = join(distDir, rel);
    if (!existsSync(diskPath)) {
      return {
        ok: false,
        reason: `destino interno ausente (${cleanPath}) em href="${decoded}"`
      };
    }
    targetFile = diskPath;
    if (fragment) {
      if (!fileCache.has(diskPath)) {
        fileCache.set(diskPath, readFileSync(diskPath, 'utf8'));
      }
      targetHtml = fileCache.get(diskPath);
    }
  }

  if (fragment) {
    const escaped = fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const idRegex = new RegExp(`\\bid=["']${escaped}["']`);
    if (!idRegex.test(targetHtml)) {
      return {
        ok: false,
        reason: `âncora/id inexistente (#${fragment}) no destino de href="${decoded}" (origem: ${sourceRoute}, arquivo: ${targetFile || sourceRoute})`
      };
    }
  }

  return { ok: true };
}
