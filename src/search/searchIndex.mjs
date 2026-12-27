/**
 * PromoClicks — Índice da busca interna
 *
 * Gera a lista compacta consultada pela busca do cabeçalho (assets/js/main.js). O índice é
 * estático, produzido no build a partir das mesmas configurações que geram as páginas, e a
 * consulta acontece só no navegador: nenhum termo digitado é enviado a servidor.
 *
 * Campos por item: u (URL), t (título), d (descrição), c (tipo exibido), k (palavras-chave).
 */

import { SITE_CONFIG } from '../config/siteConfig.mjs';
import { BLOG_POSTS } from '../config/blogConfig.mjs';
import { GLOSSARY_TERMS } from '../config/glossaryConfig.mjs';
import { ROI_PLANS, ROI_SEGMENTS } from '../config/roiCalculatorConfig.mjs';

const EXCLUDED_PATHS = new Set(['/404.html', '/links/']);

const clip = (text, max = 170) => {
  const clean = String(text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, clean.lastIndexOf(' ', max - 1)).replace(/[\s,;:.–—-]+$/, '')}…`;
};

const cleanTitle = (title) => String(title || '')
  .replace(/\s*[|–-]\s*(?:Glossário\s+)?PromoClicks\s*$/i, '')
  .replace(/\.$/, '')
  .trim();

function routeKind(path) {
  if (path.startsWith('/blog/autor/')) return 'Autor';
  if (path === '/blog/') return 'Blog';
  if (path.startsWith('/blog/')) return 'Artigo';
  if (path === '/cases/') return 'Cases';
  if (path.startsWith('/cases/')) return 'Case';
  if (path.startsWith('/glossario/')) return 'Glossário';
  if (path.startsWith('/servicos/')) return 'Solução';
  if (path === '/calculadora-roi/') return 'Ferramenta';
  return 'Página';
}

export function buildSearchIndex() {
  const postsByPath = new Map(BLOG_POSTS.map((post) => [post.path, post]));
  const items = [];

  for (const route of Object.values(SITE_CONFIG.routes)) {
    if (EXCLUDED_PATHS.has(route.path) || route.standaloneBio) continue;
    if (/noindex/i.test(route.robots || '')) continue;
    const post = postsByPath.get(route.path);
    const keywords = post
      ? [post.category, ...(post.keywords || [])]
      : [route.primaryKeyword, ...(route.secondaryKeywords || [])];
    items.push({
      u: route.path,
      t: cleanTitle(post ? post.title : route.title),
      d: clip(post ? post.excerpt || post.description : route.description),
      c: routeKind(route.path),
      k: keywords.filter(Boolean).join(' · ')
    });
  }

  // Termos do glossário (verbete dedicado quando existe; senão, âncora no hub)
  const indexedPaths = new Set(items.map((item) => item.u));
  for (const term of GLOSSARY_TERMS) {
    const url = term.dedicatedPath && SITE_CONFIG.routes[term.dedicatedPath] ? term.dedicatedPath : `/glossario/#${term.id}`;
    if (indexedPaths.has(url)) continue;
    items.push({
      u: url,
      t: term.term,
      d: clip(term.shortDefinition),
      c: 'Glossário',
      k: [term.category, term.legalBasis].filter(Boolean).join(' · ')
    });
  }

  // Atalhos para ferramentas e seções que não são páginas próprias
  const planSummary = ROI_PLANS.map((plan) => plan.name).join(', ');
  items.push(
    {
      u: '/calculadora-roi/#precos',
      t: 'Planos e preços da PromoClicks',
      d: `Quatro planos por tempo de campanha (${planSummary}), com o valor por mês, a economia de pacote a pacote e o valor cheio.`,
      c: 'Ferramenta',
      k: 'preço · valor · quanto custa · plano avulso · mensalidade · orçamento'
    },
    {
      u: '/blog/calendario-promocional-2027-datas-e-prazos-spa-mf/#calculadora-de-prazo',
      t: 'Calculadora de prazo de protocolo no SCPC',
      d: 'Informe a data de início da campanha e veja a janela de 120 a 40 dias para protocolar o pedido de autorização.',
      c: 'Ferramenta',
      k: 'prazo · protocolo · SCPC · antecedência · 40 dias · 120 dias · autorização SPA/MF'
    }
  );

  // Segmentos da calculadora (entrada direta com as premissas do setor)
  for (const segment of ROI_SEGMENTS) {
    items.push({
      u: `/calculadora-roi/?segmento=${segment.id}`,
      t: `Simular ROI para ${segment.name}`,
      d: 'Abre a Calculadora de ROI com o faturamento e o ticket médio de referência do segmento, editáveis.',
      c: 'Simulação',
      k: `${segment.name} · segmento · retorno · ROI`
    });
  }

  return items;
}
