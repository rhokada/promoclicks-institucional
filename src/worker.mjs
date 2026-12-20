/**
 * Cloudflare Worker com suporte a Content Negotiation para Agentes de IA
 * Responde requisições GET/HEAD com Accept: text/markdown retornando a versão Markdown
 * com cabeçalhos x-markdown-tokens, Content-Signal, Link e Vary: Accept.
 */

const LINK_HEADER =
  '</.well-known/api-catalog>; rel="api-catalog", </.well-known/ai-catalog.json>; rel="service-desc", </auth.md>; rel="service-doc"';
const CONTENT_SIGNAL = 'ai-train=no, search=yes, ai-input=yes';

function resolveMarkdownCandidates(pathname) {
  const candidates = [];
  if (pathname === '/' || pathname === '') {
    candidates.push('/index.md');
  } else if (pathname.endsWith('/')) {
    candidates.push(`${pathname}index.md`);
    candidates.push(`${pathname.slice(0, -1)}.md`);
  } else if (pathname.endsWith('.html')) {
    candidates.push(pathname.replace(/\.html$/, '.md'));
  } else if (!pathname.includes('.')) {
    candidates.push(`${pathname}/index.md`);
    candidates.push(`${pathname}.md`);
  } else {
    candidates.push(pathname);
  }
  return [...new Set(candidates)];
}

function buildMarkdownResponse(text, isHead) {
  const tokenEstimate = Math.ceil(text.length / 4);
  return new Response(isHead ? null : text, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'x-markdown-tokens': String(tokenEstimate),
      'Vary': 'Accept',
      'Content-Signal': CONTENT_SIGNAL,
      'Link': LINK_HEADER,
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'Access-Control-Allow-Origin': '*',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}

function withVaryAccept(response) {
  const headers = new Headers(response.headers);
  const existingVary = headers.get('Vary');
  if (!existingVary) {
    headers.set('Vary', 'Accept');
  } else if (!existingVary.toLowerCase().split(',').map((s) => s.trim()).includes('accept')) {
    headers.set('Vary', `${existingVary}, Accept`);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

export default {
  async fetch(request, env) {
    const accept = (request.headers.get('accept') || '').toLowerCase();
    const wantsMarkdown =
      accept.includes('text/markdown') && (request.method === 'GET' || request.method === 'HEAD');

    if (wantsMarkdown) {
      const url = new URL(request.url);
      const candidates = resolveMarkdownCandidates(url.pathname);
      const isHead = request.method === 'HEAD';

      for (const candidate of candidates) {
        try {
          const mdUrl = new URL(candidate, request.url);
          const mdResponse = await env.ASSETS.fetch(new Request(mdUrl, { method: 'GET' }));
          if (mdResponse.status === 200) {
            const text = await mdResponse.text();
            return buildMarkdownResponse(text, isHead);
          }
        } catch {
          // Continua para o próximo candidato
        }
      }

      try {
        const fallbackUrl = new URL('/llms.txt', request.url);
        const fallbackRes = await env.ASSETS.fetch(new Request(fallbackUrl, { method: 'GET' }));
        if (fallbackRes.status === 200) {
          const text = await fallbackRes.text();
          return buildMarkdownResponse(text, isHead);
        }
      } catch {
        // Fallback para ASSETS default
      }
    }

    const response = await env.ASSETS.fetch(request);
    return withVaryAccept(response);
  }
};
