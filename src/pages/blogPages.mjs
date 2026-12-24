/**
 * PromoClicks — Hub do blog e artigos (sumário, FAQ, compartilhamento, comentários e barra lateral)
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG, getCommercialWhatsappUrl } from '../config/siteConfig.mjs';
import { BLOG_POSTS, getBlogPostBySlug } from '../config/blogConfig.mjs';
import { GLOSSARY_TERMS } from '../config/glossaryConfig.mjs';
import { BLOG_SUPPLEMENTS } from '../config/blogSupplements.mjs';
import { renderClientLogosTrustStrip } from '../components/layoutComponents.mjs';
import { formatIsoDatePtBr, renderEditorialHero } from './pageHelpers.mjs';

export function getBlogHubContent() {
  const h1 = (SITE_CONFIG.routes['/blog/'] || SITE_CONFIG.inactiveRoutes['/blog/']).h1;

  const cardsHtml = BLOG_POSTS.map((post, idx) => {
    const isFeatured = idx === 0;
    const cardClass = isFeatured ? 'blog-card blog-card--featured' : 'blog-card';
    return `
      <article class="${cardClass}" data-blog-category="${post.categorySlug}">
        <a href="${post.path}" class="blog-card__thumb-link" tabindex="-1" aria-hidden="true">
          <div class="blog-card__thumb">
            <picture>
              <source type="image/webp" srcset="/assets/images/editorial/${post.coverImage.slug}-480w.webp 480w, /assets/images/editorial/${post.coverImage.slug}-800w.webp 800w, /assets/images/editorial/${post.coverImage.slug}-1200w.webp 1200w" sizes="${isFeatured ? '(max-width: 880px) 100vw, 560px' : '(max-width: 820px) 100vw, 560px'}">
              <img src="/assets/images/editorial/${post.coverImage.slug}.jpg" alt="${post.coverImage.alt}" width="1376" height="768" loading="${idx === 0 ? 'eager' : 'lazy'}" ${idx === 0 ? 'fetchpriority="high"' : 'decoding="async"'} class="blog-card__thumb-img">
            </picture>
          </div>
        </a>
        <div class="blog-card__content">
          <div class="blog-card__header">
            <span class="blog-card__category">${post.category}</span>
            <span class="blog-card__meta">${post.readingTime} · Atualizado em ${post.updatedAt.split('-').reverse().join('/')}</span>
          </div>
          <h2 class="blog-card__title">
            <a href="${post.path}">${post.h1}</a>
          </h2>
          <p class="blog-card__excerpt">${post.excerpt}</p>
        </div>
        <div class="blog-card__footer">
          <a href="${post.author.url || SITE_CONFIG.ceo.authorPath}" class="blog-card__author">Por ${post.author.name}</a>
          <a href="${post.path}" class="blog-card__readmore" aria-label="Ler artigo: ${post.title}">
            Ler artigo completo <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    `;
  }).join('');

  return `
    <!-- Hero do Blog -->
    ${renderEditorialHero({
      slug: 'hero-varejo-inteligencia-promocional',
      alt: 'Varejo brasileiro contemporâneo simbolizando guias e inteligência de promoções comerciais',
      extraClasses: 'blog-hero',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Artigos técnicos e análises aprofundadas sobre o mercado de promoções comerciais no Brasil: regulamentação SPA/MF, campanhas comunitárias e coletivas, psicologia dos jogos no varejo, adimplência premiada e aplicação por segmento.
        </p>

        <div class="blog-filter-bar" role="group" aria-label="Filtrar artigos do blog por categoria">
          <button type="button" class="blog-filter-pill is-active" data-blog-filter="todos" aria-pressed="true">Todos (${BLOG_POSTS.length})</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="segmentos" aria-pressed="false">Por Segmento (${BLOG_POSTS.filter((p) => p.categorySlug === 'segmentos').length})</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="compliance" aria-pressed="false">Legislação &amp; SPA/MF</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="estrategia" aria-pressed="false">Coletivas &amp; Comunitárias</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="gamificacao" aria-pressed="false">Gamificação &amp; Psicologia</button>
          <button type="button" class="blog-filter-pill" data-blog-filter="varejo" aria-pressed="false">Adimplência &amp; Varejo</button>
        </div>`
    })}

    <!-- Grid de Artigos -->
    <section class="section surface-light">
      <div class="container">
        <!-- Percursos Recomendados por Objetivo (1 destaque curado por intenção) -->
        <div class="blog-tracks-section" aria-label="Percursos recomendados de leitura por objetivo">
          <div class="section-header" style="margin-bottom: 1.25rem;">
            <div>
              <h2>Comece pelo seu objetivo</h2>
            </div>
            <p>Quatro leituras de entrada selecionadas para orientar sua decisão sem precisar percorrer todos os artigos.</p>
          </div>
          <div class="cards-grid cards-grid--4" style="margin-bottom: 2.25rem;">
            <article class="card card--featured">
              <span class="client-evidence-badge client-evidence-badge--metrics">1. Como começar</span>
              <h3 style="margin-top: 0.5rem;">Escolher o modelo de campanha</h3>
              <p>Compare campanhas coletivas e exclusivas com matriz de decisão e cenários práticos.</p>
              <a href="/blog/campanhas-coletivas-vs-exclusivas-qual-escolher/" class="card-link">Ler guia de entrada <span aria-hidden="true">→</span></a>
            </article>
            <article class="card">
              <span class="client-evidence-badge">2. Regras e SPA/MF</span>
              <h3 style="margin-top: 0.5rem;">Como solicitar autorização</h3>
              <p>Prazos no SCPC, taxas GRU, Lei nº 5.768/71 e regras de premiação sem dinheiro em espécie.</p>
              <a href="/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/" class="card-link">Ler guia regulatório <span aria-hidden="true">→</span></a>
            </article>
            <article class="card">
              <span class="client-evidence-badge">3. Estratégia e PDV</span>
              <h3 style="margin-top: 0.5rem;">Elevar ticket e medir recompra</h3>
              <p>Como estruturar gamificação no caixa e medir ticket médio controlando sazonalidade.</p>
              <a href="/blog/gamificacao-no-pdv-aumento-ticket-medio-engajamento/" class="card-link">Ler guia de PDV <span aria-hidden="true">→</span></a>
            </article>
            <article class="card">
              <span class="client-evidence-badge">4. Por setor</span>
              <h3 style="margin-top: 0.5rem;">Aplicar ao seu segmento</h3>
              <p>Índice por frequência de compra e ticket ligando 6 guias setoriais à calculadora de ROI.</p>
              <a href="/blog/promocoes-comerciais-aplicadas-por-segmento-varejo/" class="card-link">Abrir índice de setores <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </div>

        <div class="blog-hub-tools">
          <p class="blog-hub-count" data-blog-count>Exibindo ${BLOG_POSTS.length} guias editoriais completos</p>
          <a href="/glossario/" class="btn btn--outline btn--sm">Abrir Glossário SPA/MF (${GLOSSARY_TERMS.length} termos) <span aria-hidden="true">→</span></a>
        </div>

        <aside class="blog-glossary-banner" aria-label="Glossário de termos promocionais">
          <div class="blog-glossary-banner__content">
            <h2>Precisa consultar definições rápidas da SPA/MF, Lei nº 5.768/71, SCPC ou GRU?</h2>
            <p>Acesse nosso glossário com ${GLOSSARY_TERMS.length} termos estruturados para esclarecer dúvidas frequentes sobre legislação, bets vs. promoções e operação no PDV.</p>
          </div>
          <a href="/glossario/" class="btn btn--primary btn--sm">Explorar Glossário <span aria-hidden="true">→</span></a>
        </aside>

        <div class="blog-grid" role="feed" aria-label="Lista de artigos de inteligência promocional">
          ${cardsHtml}
        </div>

        <div class="article-cta-box" style="margin: 0 auto;">
          <h2>Deseja desenhar uma campanha sob medida para sua marca?</h2>
          <p>
            Nossa equipe analisa a viabilidade técnica, o volume de compras e o enquadramento regulatório perante a SPA/MF.
          </p>
          <a href="/contato/?assunto=Quero+planejar+uma+campanha+promocional" class="btn btn--primary">Conversar com Especialistas da PromoClicks <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <!-- Faixa de Marcas (Prévia de Rascunho) -->
    ${renderClientLogosTrustStrip({
      title: 'Marcas e Redes com Operações Realizadas',
      subtitle: 'Operações conduzidas com rigor regulatório em promoções comerciais no Brasil.',
      light: true
    })}
  `;
}

function renderArticleEntitiesStrip(post) {
  const entities = post.definedEntities || [];
  if (!entities.length) return '';

  return `
    <div class="article-entities" role="region" aria-label="Entidades e conceitos-chave deste guia">
      <p class="article-entities__title">Conceitos-chave abordados neste guia</p>
      <div class="article-entities__list">
        ${entities.map((e) => `<a href="/glossario/#${e.id}" class="article-entity-chip">${e.label}</a>`).join('')}
      </div>
      <p class="article-glossary-cta">Quer ver a definição rápida de cada conceito? Confira o <a href="/glossario/">Glossário Técnico PromoClicks</a>.</p>
    </div>
  `;
}

function renderAiSummaryBar(post) {
  const canonicalUrl = `${SITE_CONFIG.baseUrl}${post.path}`;
  const promptText = `Resuma em tópicos objetivos este artigo da PromoClicks e destaque as recomendações práticas para gestores de varejo: "${post.h1}" (${canonicalUrl})`;
  const encodedPrompt = encodeURIComponent(promptText);
  const escapedAttrPrompt = promptText.replace(/"/g, '&quot;');

  return `
    <div class="article-ai-summary" role="region" aria-label="Resumir este artigo com Inteligência Artificial">
      <div class="article-ai-summary__head">
        <p class="article-ai-summary__title">Resumir este artigo com IA</p>
        <p class="article-ai-summary__desc">Escolha sua IA preferida para gerar um resumo executivo ou tirar dúvidas sobre o conteúdo.</p>
      </div>
      <div class="article-ai-buttons">
        <a href="https://chatgpt.com/?q=${encodedPrompt}" target="_blank" rel="noopener noreferrer" class="ai-summary-btn" aria-label="Resumir artigo no ChatGPT" data-track="blog_ai_summary" data-track-label="ChatGPT">
          <svg class="ai-summary-btn__icon" viewBox="0 0 24 24" fill="none" stroke="#10A37F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3a4.5 4.5 0 0 1 4.1 2.64A4.5 4.5 0 0 1 19.5 13a4.5 4.5 0 0 1-3.4 6.36A4.5 4.5 0 0 1 7.9 20a4.5 4.5 0 0 1-3.4-7.36A4.5 4.5 0 0 1 7.9 5.64 4.5 4.5 0 0 1 12 3z"/>
            <circle cx="12" cy="12" r="2.2" fill="#10A37F" stroke="none"/>
          </svg>
          <span>ChatGPT</span>
        </a>
        <a href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer" class="ai-summary-btn" aria-label="Resumir artigo no Google Gemini" data-ai-copy-prompt="${escapedAttrPrompt}" data-track="blog_ai_summary" data-track-label="Gemini">
          <svg class="ai-summary-btn__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2.5C12.7 7.6 16.4 11.3 21.5 12C16.4 12.7 12.7 16.4 12 21.5C11.3 16.4 7.6 12.7 2.5 12C7.6 11.3 11.3 7.6 12 2.5Z" fill="#1A73E8"/>
          </svg>
          <span>Gemini</span>
        </a>
        <a href="https://claude.ai/new?q=${encodedPrompt}" target="_blank" rel="noopener noreferrer" class="ai-summary-btn" aria-label="Resumir artigo no Claude" data-track="blog_ai_summary" data-track-label="Claude">
          <svg class="ai-summary-btn__icon" viewBox="0 0 24 24" fill="none" stroke="#C96442" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <line x1="12" y1="3" x2="12" y2="21"/>
            <line x1="4.2" y1="7.5" x2="19.8" y2="16.5"/>
            <line x1="19.8" y1="7.5" x2="4.2" y2="16.5"/>
          </svg>
          <span>Claude</span>
        </a>
        <a href="https://www.perplexity.ai/search/new?q=${encodedPrompt}" target="_blank" rel="noopener noreferrer" class="ai-summary-btn" aria-label="Resumir artigo no Perplexity" data-track="blog_ai_summary" data-track-label="Perplexity">
          <svg class="ai-summary-btn__icon" viewBox="0 0 24 24" fill="none" stroke="#1F8A9C" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3v18"/>
            <path d="M5 7l7 5 7-5"/>
            <path d="M5 17l7-5 7 5"/>
            <rect x="6" y="4" width="12" height="16" rx="2"/>
          </svg>
          <span>Perplexity</span>
        </a>
        <a href="https://grok.com/?q=${encodedPrompt}" target="_blank" rel="noopener noreferrer" class="ai-summary-btn" aria-label="Resumir artigo no Grok" data-track="blog_ai_summary" data-track-label="Grok">
          <svg class="ai-summary-btn__icon" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5"/>
            <path d="M8.5 15.5L17.5 6.5"/>
          </svg>
          <span>Grok</span>
        </a>
      </div>
      <p class="article-ai-status" role="status" aria-live="polite" hidden></p>
    </div>
  `;
}

function renderArticleExternalReferences(post) {
  const refs = post.externalReferences || [];
  if (!refs.length) return '';

  const itemsHtml = refs
    .map(
      (ref) => `
      <li>
        <a href="${ref.url}" target="_blank" rel="noopener noreferrer" class="article-references__link">${ref.label} ↗</a>
        <span class="article-references__source">— ${ref.source}</span>
      </li>`
    )
    .join('');

  return `
    <aside class="article-references" aria-labelledby="referencias-oficiais">
      <h2 id="referencias-oficiais" class="article-references__title">Fontes oficiais e referências externas</h2>
      <ul class="article-references__list">${itemsHtml}</ul>
    </aside>
  `;
}

function renderArticleShareBox(post) {
  const canonicalUrl = `${SITE_CONFIG.baseUrl}${post.path}`;
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(post.h1);
  const whatsappText = encodeURIComponent(`${post.h1} — Leia o guia da PromoClicks: ${canonicalUrl}`);
  const mailBody = encodeURIComponent(`Recomendo a leitura deste guia da PromoClicks:\n\n${post.h1}\n${canonicalUrl}`);

  return `
    <section class="article-share-box" aria-labelledby="compartilhar-artigo">
      <div class="article-share-box__head">
        <h2 id="compartilhar-artigo" class="article-share-box__title">Compartilhe este guia</h2>
        <p class="article-share-box__desc">Envie para sua equipe de marketing, trade, jurídico ou lojistas parceiros.</p>
      </div>
      <div class="article-share-buttons">
        <a href="https://api.whatsapp.com/send?text=${whatsappText}" target="_blank" rel="noopener noreferrer" class="share-btn share-btn--whatsapp" aria-label="Compartilhar no WhatsApp" data-track="blog_share" data-track-label="WhatsApp">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
          <span>WhatsApp</span>
        </a>
        <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}" target="_blank" rel="noopener noreferrer" class="share-btn share-btn--linkedin" aria-label="Compartilhar no LinkedIn" data-track="blog_share" data-track-label="LinkedIn">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
          </svg>
          <span>LinkedIn</span>
        </a>
        <a href="https://twitter.com/intent/tweet?text=${encodedTitle}&amp;url=${encodedUrl}" target="_blank" rel="noopener noreferrer" class="share-btn share-btn--x" aria-label="Compartilhar no X" data-track="blog_share" data-track-label="X">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
          <span>X (Twitter)</span>
        </a>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}" target="_blank" rel="noopener noreferrer" class="share-btn share-btn--facebook" aria-label="Compartilhar no Facebook" data-track="blog_share" data-track-label="Facebook">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z"/>
          </svg>
          <span>Facebook</span>
        </a>
        <a href="mailto:?subject=${encodedTitle}&amp;body=${mailBody}" class="share-btn share-btn--email" aria-label="Compartilhar por E-mail" data-track="blog_share" data-track-label="Email">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          <span>E-mail</span>
        </a>
        <button type="button" class="share-btn share-btn--copy" data-share-copy="${canonicalUrl}" aria-label="Copiar link do artigo">
          <svg class="share-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
          <span>Copiar link</span>
        </button>
      </div>
      <p class="article-share-status" role="status" aria-live="polite" hidden></p>
    </section>
  `;
}

function renderArticlePagination(slug) {
  const index = BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (index === -1 || BLOG_POSTS.length < 2) return '';
  const prevPost = BLOG_POSTS[(index - 1 + BLOG_POSTS.length) % BLOG_POSTS.length];
  const nextPost = BLOG_POSTS[(index + 1) % BLOG_POSTS.length];

  return `
    <nav class="article-pagination" aria-label="Navegação entre artigos do blog">
      <a href="${prevPost.path}" class="article-pagination__link">
        <span class="article-pagination__label">← Artigo anterior</span>
        <span class="article-pagination__title">${prevPost.h1}</span>
      </a>
      <a href="${nextPost.path}" class="article-pagination__link">
        <span class="article-pagination__label">Próximo artigo →</span>
        <span class="article-pagination__title">${nextPost.h1}</span>
      </a>
    </nav>
  `;
}

function renderArticleComments(post) {
  const canonicalUrl = `${SITE_CONFIG.baseUrl}${post.path}`;
  return `
    <section class="article-comments" id="comentarios" aria-labelledby="comentarios-titulo" data-comments-slug="${post.slug}" data-comments-title="${post.h1.replace(/"/g, '&quot;')}" data-comments-url="${canonicalUrl}">
      <div class="article-comments__header">
        <h2 id="comentarios-titulo" class="article-comments__title">Comentários e dúvidas sobre este artigo</h2>
        <span class="article-comments__count" data-comments-count>0 comentários</span>
      </div>
      <p class="article-comments__note">
        Deixe sua dúvida técnica ou comentário sobre o tema. O registro fica salvo imediatamente nesta sessão do seu navegador e você pode encaminhá-lo à nossa equipe editorial para resposta e moderação.
      </p>
      <form class="article-comment-form" data-comment-form novalidate>
        <div class="article-comment-form__row">
          <div class="article-comment-field">
            <label for="comment-name">Nome completo *</label>
            <input type="text" id="comment-name" name="nome" required minlength="2" maxlength="80" autocomplete="name" placeholder="Seu nome">
          </div>
          <div class="article-comment-field">
            <label for="comment-role">Empresa ou cargo (opcional)</label>
            <input type="text" id="comment-role" name="empresa" maxlength="80" autocomplete="organization" placeholder="Ex.: Gerente de Marketing · Rede Varejo">
          </div>
        </div>
        <div class="article-comment-field">
          <label for="comment-email">E-mail para resposta * (não exibido publicamente — LGPD)</label>
          <input type="email" id="comment-email" name="email" required maxlength="120" autocomplete="email" placeholder="voce@suaempresa.com.br">
        </div>
        <div class="article-comment-field">
          <label for="comment-message">Seu comentário ou pergunta *</label>
          <textarea id="comment-message" name="mensagem" rows="4" required minlength="10" maxlength="1000" placeholder="Escreva sua dúvida sobre regulamentação SPA/MF, campanha coletiva, PDV ou ROI..."></textarea>
          <span class="article-comment-field__hint">Mínimo de 10 caracteres. Ao enviar, você concorda com nossa <a href="/politica-de-privacidade/">Política de Privacidade</a>.</span>
        </div>
        <div class="article-comment-actions">
          <button type="submit" class="btn btn--primary btn--sm">Publicar comentário</button>
        </div>
      </form>
      <div class="article-comment-feedback" data-comments-feedback role="status" aria-live="polite" hidden></div>
      <div class="article-comment-list" data-comments-list>
        <p class="article-comment-empty">Nenhum comentário registrado nesta sessão ainda. Seja o primeiro a iniciar a conversa acima.</p>
      </div>
    </section>
  `;
}

function extractArticleSections(contentHtml) {
  const sections = [];
  const matches = contentHtml.matchAll(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi);
  for (const m of matches) {
    const attrs = m[1] || '';
    const idMatch = attrs.match(/\bid="([^"]+)"/i);
    if (!idMatch) continue;
    const rawLabel = (m[2] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (rawLabel) {
      sections.push({ id: idMatch[1], label: rawLabel });
    }
  }
  return sections;
}

function renderArticleStickySidebar(post, sections) {
  const hasRefs = Array.isArray(post.externalReferences) && post.externalReferences.length > 0;
  const navItems = [
    ...sections,
    ...(hasRefs ? [{ id: 'referencias-oficiais', label: 'Fontes oficiais e referências' }] : []),
    { id: 'comentarios', label: 'Comentários e dúvidas' }
  ];

  const listHtml = navItems
    .map(
      (item, idx) => `
      <li>
        <a href="#${item.id}" class="article-sticky-toc__link${idx === 0 ? ' is-active' : ''}" data-sticky-toc-link="${item.id}">
          ${item.label}
        </a>
      </li>`
    )
    .join('');

  const waUrl = getCommercialWhatsappUrl(
    `Olá! Estava lendo o artigo "${post.h1}" no blog e quero experimentar a PromoClicks de graça em Janeiro.`
  );

  return `
    <aside class="blog-article-sidebar" aria-label="Navegação do artigo e oferta especial">
      <div class="blog-article-sidebar__sticky">
        <nav class="article-sticky-toc" aria-label="Sumário rápido do artigo">
          <p class="article-sticky-toc__title">Neste artigo</p>
          <ol class="article-sticky-toc__list">
            ${listHtml}
          </ol>
          <div class="article-sticky-toc__footer">
            <a href="/blog/" class="article-sticky-toc__back">← Todos os artigos</a>
            <a href="/glossario/" class="article-sticky-toc__back">Glossário SPA/MF</a>
          </div>
        </nav>

        <div class="article-sticky-promo">
          <span class="article-sticky-promo__badge">Oferta de Janeiro · Grátis</span>
          <p class="article-sticky-promo__title">Experimente a PromoClicks de graça em Janeiro!</p>
          <p class="article-sticky-promo__desc">
            Valide 1 mês grátis em campanha regulamentada pela SPA/MF, com página /SUALOJA e QR Code pronto. Expira em Fevereiro de 2027.
          </p>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="article-sticky-promo__cta" data-track="blog_sidebar_whatsapp_cta" data-track-label="${post.slug}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.07c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.69-.17 1.37z"/>
            </svg>
            <span>Garantir grátis no WhatsApp</span>
          </a>
          <span class="article-sticky-promo__meta">WhatsApp comercial · ${SITE_CONFIG.channels.whatsappCommercialDisplay}</span>
        </div>
      </div>
    </aside>
  `;
}

function injectAfterTakeawaysAndSupplement(contentHtml, aiBarHtml, supplementHtml) {
  let out = contentHtml || '';
  if (aiBarHtml) {
    const marker = '<div class="article-takeaways">';
    const startIdx = out.indexOf(marker);
    if (startIdx !== -1) {
      const closeIdx = out.indexOf('</div>', startIdx);
      if (closeIdx !== -1) {
        const insertPos = closeIdx + '</div>'.length;
        out = `${out.slice(0, insertPos)}\n${aiBarHtml}\n${out.slice(insertPos)}`;
      } else {
        out = `${out}\n${aiBarHtml}`;
      }
    } else {
      out = `${out}\n${aiBarHtml}`;
    }
  }
  if (supplementHtml) {
    const ctaMarker = '<div class="article-cta-box">';
    const ctaIdx = out.lastIndexOf(ctaMarker);
    if (ctaIdx !== -1) {
      out = `${out.slice(0, ctaIdx)}\n${supplementHtml}\n${out.slice(ctaIdx)}`;
    } else {
      out = `${out}\n${supplementHtml}`;
    }
  }
  return out;
}

export function getBlogPostContent(slug) {
  const post = getBlogPostBySlug(slug);
  if (!post) throw new Error(`Artigo de blog não encontrado para o slug: ${slug}`);

  const supplementHtml = BLOG_SUPPLEMENTS[slug] || '';
  const composedContentHtml = injectAfterTakeawaysAndSupplement(
    post.contentHtml || '',
    renderAiSummaryBar(post),
    supplementHtml
  );
  const sections = extractArticleSections(composedContentHtml);
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);
  const relatedCardsHtml = relatedPosts.map((rel) => `
    <article class="blog-card blog-card--compact">
      <a href="${rel.path}" class="blog-card__thumb-link" tabindex="-1" aria-hidden="true">
        <div class="blog-card__thumb">
          <picture>
            <source type="image/webp" srcset="/assets/images/editorial/${rel.coverImage.slug}-480w.webp 480w, /assets/images/editorial/${rel.coverImage.slug}-800w.webp 800w" sizes="(max-width: 768px) 100vw, 420px">
            <img src="/assets/images/editorial/${rel.coverImage.slug}.jpg" alt="${rel.coverImage.alt}" width="1376" height="768" loading="lazy" decoding="async" class="blog-card__thumb-img">
          </picture>
        </div>
      </a>
      <div>
        <div class="blog-card__header">
          <span class="blog-card__category">${rel.category}</span>
          <span class="blog-card__meta">${rel.readingTime}</span>
        </div>
        <h3 class="blog-card__title">
          <a href="${rel.path}">${rel.h1}</a>
        </h3>
        <p class="blog-card__excerpt">${rel.excerpt}</p>
      </div>
      <div class="blog-card__footer">
        <a href="${rel.path}" class="blog-card__readmore">Ler artigo <span aria-hidden="true">→</span></a>
      </div>
    </article>
  `).join('');

  return `
    <!-- Hero do Artigo -->
    <article class="blog-article">
      ${renderEditorialHero({
        slug: post.coverImage.slug,
        alt: post.coverImage.alt,
        tag: 'header',
        extraClasses: 'blog-article-hero',
        bodyHtml: `
          <h1>${post.h1}</h1>
          <p class="lead">${post.lead}</p>

          <div class="blog-article-meta">
            <div>
              <span>Publicado por: </span>
              <strong><a href="${post.author.url || SITE_CONFIG.ceo.authorPath}">${post.author.name}</a></strong>
            </div>
            <div>
              <span>Tema: </span>
              <span>${post.category}</span>
            </div>
            <div>
              <span>Publicado em: </span>
              <strong><time datetime="${post.publishedAt}">${formatIsoDatePtBr(post.publishedAt)}</time></strong>
            </div>
            <div>
              <span>Atualizado em: </span>
              <strong><time datetime="${post.updatedAt}">${formatIsoDatePtBr(post.updatedAt)}</time> · ${post.readingTime}</strong>
            </div>
          </div>`
      })}

      <!-- Conteúdo do Artigo com Menu Sticky e Banner Lateral (Resposta e Evidência primeiro; barra IA após o resumo) -->
      <section class="section surface-light">
        <div class="container blog-article-layout">
          <div class="blog-article-main">
            ${composedContentHtml}
            ${renderArticleEntitiesStrip(post)}
            ${renderArticleExternalReferences(post)}
            ${renderArticleShareBox(post)}

            <aside class="article-author-box" aria-label="Sobre o autor do artigo">
              <picture>
                <source srcset="${SITE_CONFIG.ceo.photoWebp}" type="image/webp">
                <img src="${SITE_CONFIG.ceo.photoJpg}" alt="${SITE_CONFIG.ceo.name} — ${SITE_CONFIG.ceo.jobTitle}" width="${SITE_CONFIG.ceo.photoWidth}" height="${SITE_CONFIG.ceo.photoHeight}" loading="lazy" decoding="async" class="article-author-avatar">
              </picture>
              <div class="article-author-body">
                <strong>Escrito por ${SITE_CONFIG.ceo.name} · ${SITE_CONFIG.ceo.jobTitle} da PromoClicks</strong>
                <p>${SITE_CONFIG.ceo.shortBio}</p>
                <div class="cta-group" style="margin-top: 0.75rem;">
                  <a href="${SITE_CONFIG.ceo.authorPath}" class="btn btn--outline btn--sm">Ver perfil e artigos do autor</a>
                  <a href="${SITE_CONFIG.ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">LinkedIn ↗</a>
                </div>
              </div>
            </aside>

            ${renderArticlePagination(slug)}
            ${renderArticleComments(post)}
          </div>

          ${renderArticleStickySidebar(post, sections)}
        </div>
      </section>

      <!-- Artigos Relacionados -->
      <section class="section surface-warm" style="border-top: 1px solid var(--pc-border-light);">
        <div class="container">
          <div class="section-header" style="margin-bottom: 2rem;">
            <div>
              <h2>Artigos recomendados sobre estratégia promocional</h2>
            </div>
            <a href="/blog/" class="btn btn--secondary btn--sm">Ver todos os artigos <span aria-hidden="true">→</span></a>
          </div>

          <div class="cards-grid cards-grid--3">
            ${relatedCardsHtml}
          </div>
        </div>
      </section>
    </article>

    <!-- Faixa de Clientes Recomendados -->
    ${renderClientLogosTrustStrip({
      title: 'Empresas que Recomendam a PromoClicks',
      subtitle: 'A mesma tecnologia e conformidade jurídica utilizada por grandes referências industriais e do varejo brasileiro.',
      light: true
    })}
  `;
}
