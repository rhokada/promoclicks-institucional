/**
 * PromoClicks — Pipeline de CSS para o build (sem dependências externas)
 *
 * Fonte legível:  assets/css/main.css (+ fonts.css e tokens.css via @import)
 * Saída de deploy: dist/assets/css/main.css (um único arquivo, minificado)
 *
 * Etapas, todas conservadoras (nenhuma altera o resultado da cascata):
 * 1. Embute os @import locais no topo, na mesma ordem (elimina 2 requisições encadeadas
 *    que bloqueavam a renderização).
 * 2. Remove comentários e espaços supérfluos preservando strings e url(...).
 * 3. Remove regras exatamente duplicadas dentro do mesmo contexto, mantendo a ÚLTIMA
 *    ocorrência (a que já vencia a cascata).
 * 4. (Opcional, ligado por padrão) Poda seletores cujas classes não aparecem em nenhum HTML
 *    gerado, em assets/js nem em src/. Desligue com CSS_PURGE=0 para depurar.
 * 5. Confere a integridade (chaves balanceadas e nenhuma classe viva perdida) e falha o
 *    build com mensagem clara se algo divergir.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const PLACEHOLDER = (i) => `\u0000${i}\u0000`;

/** Embute @import url("./arquivo.css") locais, recursivamente e uma única vez por arquivo. */
export function inlineLocalImports(css, baseDir, seen = new Set()) {
  return css.replace(
    /@import\s+(?:url\(\s*)?["']?(\.{1,2}\/[^"')\s]+\.css)["']?\s*\)?\s*;/g,
    (match, relPath) => {
      const filePath = join(baseDir, relPath);
      if (seen.has(filePath)) return '';
      if (!existsSync(filePath)) {
        throw new Error(`CSS: @import aponta para arquivo inexistente: ${relPath}`);
      }
      seen.add(filePath);
      return inlineLocalImports(readFileSync(filePath, 'utf8'), dirname(filePath), seen);
    }
  );
}

/** Protege strings e url(...) para que a minificação não toque em seu conteúdo. */
function protectLiterals(css) {
  const literals = [];
  let out = '';
  let i = 0;
  const n = css.length;
  while (i < n) {
    const ch = css[i];
    if (ch === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      i = end === -1 ? n : end + 2;
      out += ' ';
      continue;
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < n && css[j] !== ch) {
        if (css[j] === '\\') j++;
        j++;
      }
      literals.push(css.slice(i, j + 1));
      out += PLACEHOLDER(literals.length - 1);
      i = j + 1;
      continue;
    }
    if ((ch === 'u' || ch === 'U') && /^url\(/i.test(css.slice(i, i + 4))) {
      let j = i + 4;
      while (j < n && /\s/.test(css[j])) j++;
      if (css[j] !== '"' && css[j] !== "'") {
        const end = css.indexOf(')', j);
        literals.push(css.slice(i, end + 1).replace(/\s+/g, ''));
        out += PLACEHOLDER(literals.length - 1);
        i = end + 1;
        continue;
      }
    }
    out += ch;
    i++;
  }
  return { text: out, literals };
}

function restoreLiterals(text, literals) {
  return text.replace(/\u0000(\d+)\u0000/g, (m, idx) => literals[Number(idx)]);
}

/** Minificação conservadora: só remove o que não tem significado em CSS. */
function minifyProtected(text) {
  return text
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};])\s*/g, '$1')
    .replace(/\s*,\s*/g, ',')
    // Espaço após ":" apenas em declarações (propriedade colada no ":"), nunca em seletores
    .replace(/([{;])([a-zA-Z-]+):\s+/g, '$1$2:')
    .replace(/;}/g, '}')
    .trim();
}

/** Divide o CSS (já minificado) em instruções de topo: blocos "prelúdio{corpo}" e at-rules simples. */
function splitStatements(css) {
  const statements = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        statements.push(css.slice(start, i + 1));
        start = i + 1;
      }
    } else if (ch === ';' && depth === 0) {
      statements.push(css.slice(start, i + 1));
      start = i + 1;
    }
  }
  const tail = css.slice(start).trim();
  if (tail) statements.push(tail);
  return statements;
}

const NESTED_AT_RULE = /^@(media|supports|layer|container)\b/;

/**
 * Remove duplicatas exatas no mesmo contexto mantendo a última ocorrência.
 * Como a regra mantida é idêntica e posterior, o vencedor da cascata não muda.
 */
function dedupeStatements(css, stats) {
  const statements = splitStatements(css).map((stmt) => {
    const open = stmt.indexOf('{');
    if (open === -1 || !NESTED_AT_RULE.test(stmt)) return stmt;
    const prelude = stmt.slice(0, open);
    const inner = stmt.slice(open + 1, -1);
    return `${prelude}{${dedupeStatements(inner, stats)}}`;
  });
  const lastIndex = new Map();
  statements.forEach((stmt, idx) => lastIndex.set(stmt, idx));
  const kept = statements.filter((stmt, idx) => {
    const keep = lastIndex.get(stmt) === idx;
    if (!keep) stats.duplicatesRemoved++;
    return keep;
  });
  return kept.join('');
}

/** Divide uma lista de seletores nas vírgulas de nível superior (fora de parênteses e colchetes). */
function splitSelectorList(prelude) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < prelude.length; i++) {
    const ch = prelude[i];
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth--;
    else if (ch === ',' && depth === 0) {
      parts.push(prelude.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(prelude.slice(start));
  return parts;
}

/** Classes exigidas por um seletor: só as que estão fora de parênteses (":not(.x)" nunca conta). */
function requiredClasses(selector) {
  let depth = 0;
  let flat = '';
  for (const ch of selector) {
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth--;
    else if (depth === 0) flat += ch;
  }
  return [...flat.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]);
}

/**
 * Remove seletores que exigem uma classe inexistente em todo o site.
 * `isAlive(nome)` decide; regras e blocos @media que ficarem vazios são descartados.
 */
function purgeStatements(css, isAlive, stats) {
  return splitStatements(css)
    .map((stmt) => {
      const open = stmt.indexOf('{');
      if (open === -1) return stmt;
      const prelude = stmt.slice(0, open);
      if (NESTED_AT_RULE.test(prelude)) {
        const inner = purgeStatements(stmt.slice(open + 1, -1), isAlive, stats);
        return inner ? `${prelude}{${inner}}` : '';
      }
      if (prelude.startsWith('@')) return stmt;
      const selectors = splitSelectorList(prelude);
      const alive = selectors.filter((sel) => requiredClasses(sel).every(isAlive));
      stats.selectorsPurged += selectors.length - alive.length;
      if (!alive.length) {
        stats.rulesPurged++;
        return '';
      }
      return alive.length === selectors.length ? stmt : `${alive.join(',')}${stmt.slice(open)}`;
    })
    .join('');
}

/**
 * Monta o conjunto de nomes em uso a partir de HTML, JS e templates.
 * Um nome terminado em "-" (ex.: "roi-bar--" vindo de `roi-bar--${x}`) mantém vivas
 * todas as classes com esse prefixo, cobrindo classes montadas por concatenação.
 */
export function collectUsedNames(paths) {
  const names = new Set();
  const visit = (target) => {
    if (!existsSync(target)) return;
    if (statSync(target).isDirectory()) {
      for (const entry of readdirSync(target)) {
        if (entry === 'node_modules' || entry === '.git' || entry === 'images' || entry === 'fonts') continue;
        visit(join(target, entry));
      }
      return;
    }
    if (!/\.(html|js|mjs)$/.test(target)) return;
    for (const m of readFileSync(target, 'utf8').matchAll(/[a-zA-Z][\w-]*/g)) names.add(m[0]);
  };
  paths.forEach(visit);
  const prefixes = [...names].filter((name) => name.length >= 4 && name.endsWith('-'));
  return (className) => names.has(className) || prefixes.some((prefix) => className.startsWith(prefix));
}

function collectClasses(css) {
  const stripped = css.replace(/url\([^)]*\)/g, '');
  return new Set([...stripped.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]));
}

/** Transforma o texto-fonte em CSS de produção e devolve métricas. */
export function buildProductionCss(sourceCss, baseDir, { isAlive = null } = {}) {
  const inlined = inlineLocalImports(sourceCss.replace(/\r\n/g, '\n'), baseDir);
  const { text, literals } = protectLiterals(inlined);
  const stats = { duplicatesRemoved: 0, selectorsPurged: 0, rulesPurged: 0 };
  let working = dedupeStatements(minifyProtected(text), stats);
  if (isAlive) working = purgeStatements(working, isAlive, stats);
  const minified = restoreLiterals(working, literals);

  const opens = (minified.match(/{/g) || []).length;
  const closes = (minified.match(/}/g) || []).length;
  if (opens !== closes) {
    throw new Error(`CSS: chaves desbalanceadas após minificação ({=${opens}, }=${closes}). Build interrompido.`);
  }
  const before = collectClasses(restoreLiterals(text, literals));
  const after = collectClasses(minified);
  const lost = [...before].filter((c) => !after.has(c) && (!isAlive || isAlive(c)));
  if (lost.length) {
    throw new Error(`CSS: classes perdidas na minificação: ${lost.slice(0, 12).join(', ')}. Build interrompido.`);
  }

  return {
    css: `${minified}\n`,
    stats: {
      sourceBytes: Buffer.byteLength(inlined, 'utf8'),
      outputBytes: Buffer.byteLength(minified, 'utf8') + 1,
      duplicatesRemoved: stats.duplicatesRemoved,
      selectorsPurged: stats.selectorsPurged,
      rulesPurged: stats.rulesPurged,
      classCount: after.size
    }
  };
}

/** Gera dist/assets/css/main.css a partir da fonte na raiz. Usado por build.mjs e sync-deploy.mjs. */
export function writeProductionCss(rootDir, distDir, { quiet = false } = {}) {
  const sourcePath = join(rootDir, 'assets', 'css', 'main.css');
  const outputPath = join(distDir, 'assets', 'css', 'main.css');
  const purgeEnabled = process.env.CSS_PURGE !== '0';
  const isAlive = purgeEnabled
    ? collectUsedNames([distDir, join(rootDir, 'src'), join(rootDir, 'assets', 'js')])
    : null;
  const { css, stats } = buildProductionCss(readFileSync(sourcePath, 'utf8'), dirname(sourcePath), { isAlive });
  writeFileSync(outputPath, css, 'utf8');
  if (!quiet) {
    const pct = (100 - (stats.outputBytes / stats.sourceBytes) * 100).toFixed(1);
    console.log(
      `✔ CSS de produção: ${(stats.sourceBytes / 1024).toFixed(1)} KB (fonte + imports) → ${(stats.outputBytes / 1024).toFixed(1)} KB (−${pct}%), ${stats.duplicatesRemoved} regra(s) duplicada(s) e ${stats.selectorsPurged} seletor(es) sem uso removido(s)${purgeEnabled ? '' : ' (poda desligada por CSS_PURGE=0)'}, ${stats.classCount} classes.`
    );
  }
  return stats;
}
