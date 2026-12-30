/**
 * PromoClicks — Componentes Compartilhados de Layout e Interface
 * Header global, Breadcrumbs, Imagens Responsivas (WebP + srcset), Planos e Footer Global
 */

import { SITE_CONFIG, getCommercialWhatsappUrl, getUniqueOgImageForRoute } from '../config/siteConfig.mjs';
import { NATAL_PREMIADO_2026 } from '../config/campaignConfig.mjs';
import { CLIENT_LOGOS, CLIENT_CASE_FILTERS, BLOG_POSTS } from '../config/blogConfig.mjs';
import { CASES_CATALOG } from '../config/casesConfig.mjs';
import { generateJsonLdForRoute } from '../seo/schemaGenerator.mjs';

// Versão do índice de busca: acompanha a data de modificação mais recente entre as rotas.
const SEARCH_INDEX_VERSION = Object.values(SITE_CONFIG.routes)
  .map((route) => route.lastModified || '')
  .sort()
  .pop()
  .replace(/-/g, '');

const CASE_LCP_MAP = Object.fromEntries(
  CASES_CATALOG.map((item) => [`/cases/${item.slug}/`, item.heroImageSlug])
);

const BLOG_LCP_MAP = Object.fromEntries(
  BLOG_POSTS.map((post) => [post.path, post.coverImage.slug])
);

const ROUTE_LCP_IMAGES = {
  '/': 'hero-bg-promoclicks',
  '/quem-somos/': 'quem-somos-governanca-estrategia-dados',
  '/a-promoclicks-e-confiavel/': 'quem-somos-governanca-estrategia-dados',
  '/servicos/': 'servicos-ecossistema-campanhas-varejo',
  '/servicos/campanhas-coletivas/': 'servicos-coletivas-comercio-local',
  '/servicos/campanhas-exclusivas/': 'servicos-exclusivas-flagship-store',
  '/servicos/inteligencia-de-dados/': 'servicos-dados-analytics-varejo',
  '/calculadora-roi/': 'hero-calculadora-roi',
  '/natal-premiado/': 'natal-premiado-experiencia-varejo-sazonal',
  '/cases/': 'cases-sucesso-crescimento-comercial',
  ...CASE_LCP_MAP,
  '/na-midia/': 'hero-na-midia',
  '/blog/': 'hero-varejo-inteligencia-promocional',
  '/blog/autor/roberto-okada/': 'hero-contato',
  '/glossario/': 'hero-glossario',
  '/glossario/spa-mf/': 'hero-glossario',
  '/glossario/taxa-gru/': 'hero-glossario',
  '/glossario/scpc/': 'hero-glossario',
  '/glossario/adimplencia-premiada/': 'hero-glossario',
  ...BLOG_LCP_MAP,
  '/participe/': 'participe-jornada-mobile-comprovante',
  '/contato/': 'hero-contato',
  '/politica-de-privacidade/': 'hero-glossario',
  '/termos-de-uso/': 'quem-somos-governanca-estrategia-dados',
  '/regulamento/': 'blog-regulamentacao-spa-compliance',
  '/atualizacoes-spa-mf/': 'blog-regulamentacao-spa-compliance',
  '/404.html': 'hero-psicologia-jogos'
};

export function renderHead(routeKey, customRoute = null) {
  const route = customRoute || SITE_CONFIG.routes[routeKey];
  if (!route) throw new Error(`Rota não configurada: ${routeKey}`);

  const canonicalUrl = `${SITE_CONFIG.baseUrl}${route.path}`;
  const blogPost = BLOG_POSTS.find((p) => p.path === routeKey);
  const ogImageRelative = getUniqueOgImageForRoute(route.path);
  const ogImageUrl = `${SITE_CONFIG.baseUrl}${ogImageRelative}`;
  const ogImageType = 'image/jpeg';
  const ogImageAlt = route.ogImageAlt || `${route.h1 || route.title} — PromoClicks`;
  const jsonLdScript = generateJsonLdForRoute(routeKey, route);
  const articleMetaTags = blogPost
    ? `\n  <meta property="article:published_time" content="${blogPost.publishedAt}T09:00:00-03:00">
  <meta property="article:modified_time" content="${blogPost.updatedAt}T18:00:00-03:00">
  <meta property="article:section" content="${blogPost.category}">
  <meta property="article:author" content="${SITE_CONFIG.baseUrl}${SITE_CONFIG.ceo.authorPath}">
${blogPost.keywords.slice(0, 5).map((kw) => `  <meta property="article:tag" content="${kw}">`).join('\n')}`
    : '';

  const lcpSlug = ROUTE_LCP_IMAGES[route.path];
  const lcpPreload = lcpSlug
    ? `\n  <!-- Preload da Imagem LCP (PageSpeed Insights Mobile & Desktop) -->\n  <link rel="preload" as="image" href="/assets/images/editorial/${lcpSlug}-480w.webp" imagesrcset="/assets/images/editorial/${lcpSlug}-480w.webp 480w, /assets/images/editorial/${lcpSlug}-800w.webp 800w, /assets/images/editorial/${lcpSlug}-1200w.webp 1200w" imagesizes="100vw" fetchpriority="high">`
    : '';

  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="${SITE_CONFIG.themeColor}">
  <!-- Google tag (gtag.js) + Consent Mode v2 (LGPD) -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted'
    });
    try {
      var savedConsent = localStorage.getItem('promoclicks_cookie_consent_v1');
      if (savedConsent) {
        var parsedConsent = JSON.parse(savedConsent);
        gtag('consent', 'update', {
          analytics_storage: parsedConsent && parsedConsent.analytics ? 'granted' : 'denied'
        });
      }
    } catch (e) {}
  </script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-46VFZQHG6N"></script>
  <script>
    gtag('js', new Date());
    gtag('config', 'G-46VFZQHG6N');
  </script>
  <title>${route.title}</title>
  <meta name="description" content="${route.description}">
  <meta name="robots" content="${route.robots}">
  ${routeKey !== '/404.html' ? `<link rel="canonical" href="${canonicalUrl}">` : ''}
  <link rel="icon" type="image/svg+xml" href="/assets/images/brand/favicon.svg">

  <!-- Open Graph / Social Media Preview -->
  <meta property="og:type" content="${blogPost ? 'article' : 'website'}">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="${SITE_CONFIG.brandName}">
  <meta property="og:title" content="${route.title}">
  <meta property="og:description" content="${route.description}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${ogImageUrl}">
  <meta property="og:image:secure_url" content="${ogImageUrl}">
  <meta property="og:image:type" content="${ogImageType}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${ogImageAlt}">${articleMetaTags}

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${route.title}">
  <meta name="twitter:description" content="${route.description}">
  <meta name="twitter:image" content="${ogImageUrl}">
  <meta name="twitter:image:alt" content="${ogImageAlt}">

  <!-- Tipografia Oficial do Manual: Alegreya Sans + Poppins Auto-Hospedadas (WOFF2 local com subset latin e preload, zero requisições a terceiros) -->
  <link rel="preload" as="font" href="/assets/fonts/alegreya-sans-800-latin.woff2" type="font/woff2" crossorigin>
  <link rel="preload" as="font" href="/assets/fonts/poppins-400-latin.woff2" type="font/woff2" crossorigin>
  <link rel="preload" as="font" href="/assets/fonts/poppins-600-latin.woff2" type="font/woff2" crossorigin>

  <link rel="preload" as="image" href="/assets/images/brand/promoclicks-logo-horizontal-light.webp" type="image/webp" fetchpriority="high">${lcpPreload}

  <link rel="stylesheet" href="/assets/css/main.css?v=6.2">
  <link rel="alternate" type="application/rss+xml" title="Blog PromoClicks — RSS" href="${SITE_CONFIG.baseUrl}/feed.xml">${route.path === '/atualizacoes-spa-mf/' ? `\n  <link rel="alternate" type="application/rss+xml" title="Atualizações da SPA/MF — RSS" href="${SITE_CONFIG.baseUrl}/spa-mf-feed.xml">` : ''}
  <!-- Descoberta de Agentes de IA e Catálogos de Recursos (RFC 8288, RFC 9727, ARD & llmstxt.org) -->
  <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Documentation">
  <link rel="api-catalog" href="/.well-known/api-catalog" type="application/linkset+json">
  <link rel="service-desc" href="/.well-known/ai-catalog.json" type="application/json">
  <link rel="service-doc" href="/auth.md" type="text/markdown">
  ${jsonLdScript}
</head>`;
}

const CALENDAR_TOOL_PATH = '/blog/calendario-promocional-2027-datas-e-prazos-spa-mf/#calculadora-de-prazo';

function renderNavDropdown({ id, label, href, isActive, navIndex, expanded, items, footer, currentPath }) {
  const itemsHtml = items
    .map((item, idx) => {
      const itemPath = item.href.split('#')[0];
      const itemActive = itemPath === currentPath && !item.href.includes('#');
      return `<a class="dropdown-item${itemActive ? ' dropdown-item--active' : ''}" href="${item.href}">
                <span class="dropdown-item-num">${String(idx + 1).padStart(2, '0')}</span>
                <div class="dropdown-item-text">
                  <strong class="dropdown-item-title">${item.title}</strong>
                  <span class="dropdown-item-desc">${item.desc}</span>
                </div>
              </a>`;
    })
    .join('\n              ');
  const footerHtml = footer
    ? `
              <div class="dropdown-footer">
                <a href="${footer.href}" class="dropdown-footer-link">${footer.label} <span aria-hidden="true">→</span></a>
              </div>`
    : '';
  const lowerLabel = label.toLowerCase();

  return `<div class="nav-item-dropdown ${expanded ? 'is-expanded' : 'is-collapsed'}${isActive ? ' is-active' : ''}" id="nav-dropdown-${id}" style="--nav-i: ${navIndex}">
            <div class="nav-link-dropdown-wrap">
              <a class="nav-link nav-link--parent${isActive ? ' nav-link--active' : ''}" href="${href}">
                <span>${label}</span>
                <span class="dropdown-chevron" aria-hidden="true">▾</span>
              </a>
              <button type="button" class="mobile-submenu-toggle" data-submenu-toggle data-submenu-label="${lowerLabel}" aria-expanded="${expanded ? 'true' : 'false'}" aria-controls="nav-submenu-${id}" aria-label="${expanded ? 'Recolher' : 'Expandir'} submenu de ${lowerLabel}">
                <span class="chevron-arrow" aria-hidden="true">▾</span>
              </button>
            </div>

            <div class="nav-dropdown-menu" id="nav-submenu-${id}">
              ${itemsHtml}${footerHtml}
            </div>
          </div>`;
}

export function renderHeader(currentPath) {
  const isCurrent = (p) => p === currentPath;
  const isServicos = currentPath.startsWith('/servicos/');
  const isCases = currentPath.startsWith('/cases/');
  const isRecursos =
    (currentPath.startsWith('/blog/') && currentPath !== '/blog/autor/roberto-okada/') ||
    currentPath.startsWith('/glossario/') ||
    isCurrent('/atualizacoes-spa-mf/') ||
    isCurrent('/na-midia/');
  const isQuemSomos = isCurrent('/quem-somos/') || isCurrent('/a-promoclicks-e-confiavel/') || isCurrent('/blog/autor/roberto-okada/');
  const isConsumidor = isCurrent('/natal-premiado/') || isCurrent('/participe/') || isCurrent('/regulamento/');
  const navLink = (href, label, active, navIndex, extraClass = '') =>
    `<a class="nav-link${extraClass}${active ? ' nav-link--active' : ''}" href="${href}" ${active ? 'aria-current="page"' : ''} style="--nav-i: ${navIndex}">
            <span>${label}</span>
          </a>`;

  return `<a class="skip-link" href="#conteudo-principal">Pular para o conteúdo principal</a>
  <div class="header-scroll-progress" id="header-scroll-progress" aria-hidden="true"></div>
  <header class="site-header" id="site-header">
    <div class="container header-inner">
      <a class="brand-logo" href="/" aria-label="PromoClicks — Ir para a página inicial">
        <picture>
          <source srcset="/assets/images/brand/promoclicks-logo-horizontal-light.webp" type="image/webp">
          <img src="/assets/images/brand/promoclicks-logo-horizontal-light.png" alt="Logotipo oficial PromoClicks" width="184" height="59" fetchpriority="high" decoding="async">
        </picture>
      </a>

      <!-- Navegação Principal (Desktop & Mobile Drawer) -->
      <nav class="site-nav" id="site-nav" aria-label="Navegação principal">
        <!-- Cabeçalho interno exclusivo do drawer mobile -->
        <div class="site-nav-drawer-header">
          <a class="drawer-brand" href="/" aria-label="PromoClicks — Ir para a página inicial">
            <img src="/assets/images/brand/promoclicks-logo-horizontal-light.webp" alt="PromoClicks" width="136" height="44">
          </a>
          <button type="button" class="drawer-close-btn" id="drawer-close-btn" aria-label="Fechar menu de navegação">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="site-nav-list">
          <!-- Soluções (para empresas) -->
          ${renderNavDropdown({
            id: 'solucoes',
            label: 'Soluções',
            href: '/servicos/',
            isActive: isServicos,
            navIndex: 1,
            expanded: true,
            currentPath,
            items: [
              { href: '/servicos/campanhas-coletivas/', title: 'Campanhas Coletivas', desc: 'Estrutura jurídica, operacional e premiação compartilhadas entre empresas participantes.' },
              { href: '/servicos/campanhas-exclusivas/', title: 'Campanhas Exclusivas', desc: 'Ações sob medida para marcas, indústrias e grandes redes.' },
              { href: '/servicos/inteligencia-de-dados/', title: 'Inteligência de Dados', desc: 'Validação antifraude de cupons e relatórios SPA em tempo real.' }
            ],
            footer: { href: '/servicos/', label: 'Ver visão geral das soluções' }
          })}

          <!-- Planos e preços -->
          ${navLink('/calculadora-roi/#precos', 'Planos e preços', isCurrent('/calculadora-roi/'), 2)}

          <!-- Cases -->
          ${navLink('/cases/', 'Cases', isCases, 3)}

          <!-- Recursos: conteúdo e ferramentas -->
          ${renderNavDropdown({
            id: 'recursos',
            label: 'Recursos',
            href: '/blog/',
            isActive: isRecursos,
            navIndex: 4,
            expanded: false,
            currentPath,
            items: [
              { href: '/blog/', title: 'Blog e guias', desc: 'Regulamentação SPA/MF, guias por segmento e estratégia promocional.' },
              { href: '/calculadora-roi/', title: 'Calculadora de ROI', desc: 'Simule faturamento extra, margem e retorno por segmento e por plano.' },
              { href: CALENDAR_TOOL_PATH, title: 'Prazo de protocolo', desc: 'Informe o início da campanha e veja a janela de protocolo no SCPC.' },
              { href: '/glossario/', title: 'Glossário promocional', desc: 'Termos da SPA/MF explicados em linguagem direta.' },
              { href: '/atualizacoes-spa-mf/', title: 'Atualizações da SPA/MF', desc: 'Normas e mudanças regulatórias acompanhadas pela equipe.' },
              { href: '/na-midia/', title: 'Na Mídia', desc: 'Reportagens verificadas sobre a PromoClicks.' }
            ]
          })}

          <!-- Quem somos -->
          ${navLink('/quem-somos/', 'Quem somos', isQuemSomos, 5)}

          <!-- Consumidor: campanha vigente, participação e regulamento -->
          ${renderNavDropdown({
            id: 'consumidor',
            label: 'Sou consumidor',
            href: '/participe/#consumidor',
            isActive: isConsumidor,
            navIndex: 6,
            expanded: false,
            currentPath,
            items: [
              { href: '/natal-premiado/', title: 'Natal Premiado 2026', desc: `Campanha coletiva com ${NATAL_PREMIADO_2026.certificateFull}.` },
              { href: '/participe/', title: 'Como participar', desc: 'Passo a passo para cadastrar a compra e concorrer.' },
              { href: '/regulamento/', title: 'Regulamento e documentos', desc: 'Resumo das regras, prazos e documentos oficiais da campanha.' }
            ]
          })}

          <!-- Contato (visível no drawer mobile; no desktop o botão do cabeçalho cumpre a função) -->
          ${navLink('/contato/', 'Contato', isCurrent('/contato/'), 7, ' nav-link--drawer-only')}
        </div>

        <!-- Rodapé Comercial do Drawer Mobile -->
        <div class="site-nav-drawer-footer">
          <a href="${getCommercialWhatsappUrl('Olá! Vim pelo menu mobile da PromoClicks e quero saber sobre o mês grátis de teste em Janeiro.')}" target="_blank" rel="noopener noreferrer" class="drawer-contact-pill" data-track="cta_drawer_whatsapp">
            <span class="status-dot-pulse" aria-hidden="true"></span>
            <span class="drawer-contact-text">WhatsApp · Mês Grátis Janeiro</span>
            <span class="pill-arrow" aria-hidden="true">↗</span>
          </a>
          <a href="/contato/?assunto=Quero+planejar+uma+campanha" class="btn btn--primary btn--full drawer-cta-btn" data-track="cta_mobile_drawer_click">
            Planejar Minha Campanha <span aria-hidden="true">→</span>
          </a>
          <div class="drawer-meta-info">
            <span>${SITE_CONFIG.channels.commercialEmail}</span>
            <span>Atendimento comercial B2B</span>
          </div>
        </div>
      </nav>

      <div class="nav-backdrop" id="nav-backdrop" aria-hidden="true"></div>

      <!-- Busca no site -->
      <button type="button" class="header-search-btn" id="site-search-open" aria-label="Buscar no site" aria-haspopup="dialog" aria-controls="site-search">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      </button>

      <!-- Ações Desktop do Header -->
      <div class="header-actions">
        <a href="/contato/?assunto=Quero+planejar+uma+campanha" class="btn btn--primary header-cta" data-track="commercial_cta_click" data-track-label="Header: Planejar Campanha">
          Planejar Campanha <span aria-hidden="true">→</span>
        </a>
      </div>

      <!-- Botão Hambúrguer Mobile -->
      <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menu de navegação">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;
}

export function renderSiteSearch() {
  const quickLinks = [
    ['/calculadora-roi/#precos', 'Planos e preços'],
    ['/calculadora-roi/', 'Calculadora de ROI'],
    [CALENDAR_TOOL_PATH, 'Prazo de protocolo'],
    ['/glossario/', 'Glossário'],
    ['/atualizacoes-spa-mf/', 'Atualizações da SPA/MF'],
    ['/contato/', 'Contato']
  ];
  return `
  <div class="site-search" id="site-search" role="dialog" aria-modal="true" aria-labelledby="site-search-title" data-search-index="/assets/data/search-index.json?v=${SEARCH_INDEX_VERSION}" hidden>
    <div class="site-search__backdrop" data-search-close></div>
    <div class="site-search__panel">
      <div class="site-search__head">
        <label id="site-search-title" for="site-search-input" class="site-search__label">Buscar no site</label>
        <button type="button" class="site-search__close" data-search-close aria-label="Fechar busca">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      <input type="search" id="site-search-input" class="site-search__input" placeholder="Ex.: taxa de fiscalização, farmácia, prazo" autocomplete="off" enterkeyhint="search" aria-controls="site-search-results" aria-describedby="site-search-status">
      <p class="site-search__status" id="site-search-status" role="status" aria-live="polite">Digite ao menos 2 letras para buscar em páginas, artigos, cases e glossário.</p>
      <ul class="site-search__results" id="site-search-results"></ul>
      <div class="site-search__quick" id="site-search-quick">
        <span class="site-search__quick-label">Atalhos</span>
        ${quickLinks.map(([href, label]) => `<a class="site-search__quick-link" href="${href}">${label}</a>`).join('\n        ')}
      </div>
    </div>
  </div>`;
}

export function renderBreadcrumbs(routeKey, customRoute = null) {
  const route = customRoute || SITE_CONFIG.routes[routeKey];
  if (!route || !route.breadcrumbs || route.breadcrumbs.length <= 1) return '';

  const items = route.breadcrumbs
    .map((item, idx) => {
      const isLast = idx === route.breadcrumbs.length - 1;
      if (isLast) {
        return `<li><span aria-current="page">${item.name}</span></li>`;
      }
      return `<li><a href="${item.path}">${item.name}</a></li>`;
    })
    .join('');

  return `<nav class="breadcrumb-bar" aria-label="Localização na estrutura do site">
    <div class="container">
      <ol class="breadcrumb-list">${items}</ol>
    </div>
  </nav>`;
}

export function renderResponsiveImage({
  slug,
  alt,
  caption = '',
  badge = '',
  width = 1200,
  height = 670,
  priority = false,
  lightCard = true,
  sizes = '(max-width: 920px) 100vw, 50vw'
}) {
  const loadingAttr = priority
    ? 'loading="eager" fetchpriority="high"'
    : 'loading="lazy" decoding="async"';

  const cardClass = lightCard ? 'media-card media-card--light' : 'media-card';

  return `<figure class="${cardClass}">
    <picture>
      <source
        type="image/webp"
        srcset="/assets/images/editorial/${slug}-480w.webp 480w, /assets/images/editorial/${slug}-800w.webp 800w, /assets/images/editorial/${slug}-1200w.webp 1200w"
        sizes="${sizes}">
      <img
        src="/assets/images/editorial/${slug}.jpg"
        alt="${alt}"
        width="${width}"
        height="${height}"
        ${loadingAttr}>
    </picture>
  </figure>`;
}

export function renderCompactBrandsStrip({
  title = 'Marcas atendidas em operações regulamentadas',
  ctaHref = '/cases/',
  ctaLabel = `Explorar catálogo completo (${CLIENT_LOGOS.length} cases)`
} = {}) {
  const featuredIds = ['urbano', 'ultrafarma', 'loreal', 'seara', 'sig', 'tcl', 'sococo', 'sicoob', 'nissin', 'colorama', 'languiru', 'instituto-galo'];
  const items = featuredIds
    .map((id) => CLIENT_LOGOS.find((c) => c.id === id))
    .filter(Boolean);

  const tilesHtml = items
    .map(
      (client) => `
        <a class="compact-brand-tile" href="${client.casePath}" aria-label="Ver case ${client.name} (${client.segment})">
          <picture>
            <source srcset="${client.image}" type="image/webp">
            <img
              src="${client.image.replace('.webp', '.png')}"
              alt="Logotipo oficial ${client.name}"
              width="${client.width}"
              height="${client.height}"
              loading="lazy"
              decoding="async">
          </picture>
        </a>`
    )
    .join('');

  return `<section class="compact-brands-band surface-light" aria-label="${title}">
    <div class="container compact-brands-band__inner">
      <div class="compact-brands-band__head">
        <p class="compact-brands-band__title">${title}</p>
        <a href="${ctaHref}" class="compact-brands-band__link">${ctaLabel} <span aria-hidden="true">→</span></a>
      </div>
      <div class="compact-brands-grid" role="list" aria-label="Logotipos de marcas atendidas pela PromoClicks">
        ${tilesHtml}
      </div>
    </div>
  </section>`;
}

export function getCaseSectorForSegment(segment) {
  const s = String(segment || '').toLowerCase();
  if (/aliment|latic|grão|coco|instant|prote/.test(s)) return { id: 'alimentos', label: 'Alimentos & Bebidas' };
  if (/farm|cosm|belez|dermo|esmalt/.test(s)) return { id: 'saude-beleza', label: 'Saúde & Beleza' };
  if (/cooperat|financ|educa|social|cidadan/.test(s)) return { id: 'cooperativas-servicos', label: 'Cooperativas, Educação & Social' };
  return { id: 'industria-varejo', label: 'Indústria, Eletrônicos & B2B' };
}

export const DOCUMENTED_METRIC_CASE_IDS = new Set(['urbano', 'ultrafarma', 'marksaint']);

export function renderClientLogosTrustStrip({
  title = 'Marcas e Redes com Operações Realizadas',
  subtitle = 'Soluções de promoções comerciais regulamentadas aplicadas em grandes referências da indústria de bens de consumo, varejo farmacêutico e embalagens.',
  light = false,
  enableFilter = false,
  enableSectorFilter = false
} = {}) {
  const sectionClass = light ? 'section clients-section surface-light' : 'section clients-section surface-dark';
  const sectorMap = getCaseSectorForSegment;
  const sectorDefinitions = [
    { id: 'todos', label: 'Todos os setores' },
    { id: 'alimentos', label: 'Alimentos & Bebidas' },
    { id: 'saude-beleza', label: 'Saúde & Beleza' },
    { id: 'industria-varejo', label: 'Indústria, Eletrônicos & B2B' },
    { id: 'cooperativas-servicos', label: 'Cooperativas, Educação & Social' }
  ];
  const documentedMetricIds = DOCUMENTED_METRIC_CASE_IDS;

  const filterBarHtml = enableFilter
    ? `
      <div class="clients-filter-wrap">
        <div class="clients-filter-group">
          <span class="clients-filter-group__label">Filtrar por objetivo:</span>
          <div class="clients-filter-bar" role="toolbar" aria-label="Filtrar cases realizados por objetivo">
            ${CLIENT_CASE_FILTERS.map((filter, idx) => {
              const count =
                filter.id === 'todos'
                  ? CLIENT_LOGOS.length
                  : CLIENT_LOGOS.filter((c) => Array.isArray(c.filterTags) && c.filterTags.includes(filter.id)).length;
              const activeClass = idx === 0 ? ' is-active' : '';
              return `<button type="button" class="clients-filter-btn${activeClass}" data-clients-filter="${filter.id}" data-clients-filter-label="${filter.label}" aria-pressed="${idx === 0 ? 'true' : 'false'}">
                <span>${filter.shortLabel}</span>
                <span class="clients-filter-btn__count">${count}</span>
              </button>`;
            }).join('\n            ')}
          </div>
        </div>
        ${enableSectorFilter ? `
        <div class="clients-filter-group">
          <span class="clients-filter-group__label">Filtrar por setor:</span>
          <div class="clients-filter-bar" role="toolbar" aria-label="Filtrar cases realizados por setor">
            ${sectorDefinitions.map((sec, idx) => {
              const count =
                sec.id === 'todos'
                  ? CLIENT_LOGOS.length
                  : CLIENT_LOGOS.filter((c) => sectorMap(c.segment).id === sec.id).length;
              const activeClass = idx === 0 ? ' is-active' : '';
              return `<button type="button" class="clients-filter-btn${activeClass}" data-clients-sector="${sec.id}" data-clients-sector-label="${sec.label}" aria-pressed="${idx === 0 ? 'true' : 'false'}">
                <span>${sec.label}</span>
                <span class="clients-filter-btn__count">${count}</span>
              </button>`;
            }).join('\n            ')}
          </div>
        </div>` : ''}
        <p class="clients-filter-status" data-clients-filter-status aria-live="polite">
          Exibindo todos os ${CLIENT_LOGOS.length} cases realizados — selecione um objetivo${enableSectorFilter ? ' ou setor' : ''} acima para filtrar.
        </p>
      </div>`
    : '';

  const logoCards = CLIENT_LOGOS.map((client) => {
    const filterList = Array.isArray(client.filterTags) ? client.filterTags.join(' ') : '';
    const sector = sectorMap(client.segment);
    const hasMetrics = documentedMetricIds.has(client.id);
    const evidenceBadge = hasMetrics
      ? '<span class="client-evidence-badge client-evidence-badge--metrics">Métricas documentadas</span>'
      : '<span class="client-evidence-badge">Arquitetura e mecânica</span>';
    const achievementHtml = client.achievementTag
      ? `<span class="client-logo-achievement">${client.achievementTag}</span>`
      : '';
    const detailHtml = client.achievementNote
      ? `<span class="client-logo-detail">${client.achievementNote}</span>`
      : '';

    return `
    <a class="client-logo-card client-logo-card--link" href="${client.casePath}" role="listitem" data-client="${client.id}" data-case-filters="${filterList}" data-case-sector="${sector.id}" aria-label="Ver case ${client.name} — ${client.achievementTag || client.segment}">
      <div class="client-logo-img-wrap">
        <picture>
          <source srcset="${client.image}" type="image/webp">
          <img
            src="${client.image.replace('.webp', '.png')}"
            alt="Logotipo oficial da marca ${client.name} — Cliente e parceiro PromoClicks"
            width="${client.width}"
            height="${client.height}"
            loading="lazy"
            decoding="async">
        </picture>
      </div>
      <div class="client-logo-info">
        ${evidenceBadge}
        <strong class="client-logo-name">${client.name}</strong>
        <span class="client-logo-segment">${client.segment}</span>
        ${achievementHtml}
        ${detailHtml}
        <span class="client-logo-cta">Ver case <span aria-hidden="true">→</span></span>
      </div>
    </a>`;
  }).join('');

  return `<section class="${sectionClass}"${enableFilter ? ' data-clients-filter-root' : ''}>
    <div class="container">
      <div class="clients-header text-center">
        <h2>${title}</h2>
        <p class="lead">${subtitle}</p>
      </div>${filterBarHtml}
      <div class="clients-grid" role="list" aria-label="Empresas parceiras e clientes da PromoClicks">
        ${logoCards}
      </div>
    </div>
  </section>`;
}

export function renderFooter(currentPath = '') {
  const roiScriptTag = currentPath === '/' || currentPath === '/calculadora-roi/'
    ? '\n  <script src="/assets/js/roi-calculator.js?v=3.1" defer></script>'
    : '';
  const inlineWaUrl = getCommercialWhatsappUrl('Olá! Vim pelo site da PromoClicks e gostaria de atendimento comercial.');
  return `
  <aside class="inline-whatsapp-strip" aria-label="Atendimento direto pelo WhatsApp">
    <div class="container inline-whatsapp-strip__inner">
      <div class="inline-whatsapp-strip__copy">
        <strong>Prefere conversar pelo WhatsApp?</strong>
        <span>Atendimento comercial de segunda a sexta, das 09h às 18h (Brasília) · ${SITE_CONFIG.channels.whatsappCommercialDisplay}.</span>
      </div>
      <div class="inline-whatsapp-strip__actions">
        <a href="${inlineWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm" data-track="whatsapp_click" data-track-label="inline_footer_whatsapp">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          <span>Falar no WhatsApp</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--outline btn--sm" data-track="commercial_cta_click" data-track-label="inline_footer_proposta">
          Solicitar proposta <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </aside>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="/" aria-label="PromoClicks — Voltar ao início">
            <picture>
              <source srcset="/assets/images/brand/promoclicks-logo-horizontal-dark.webp" type="image/webp">
              <img src="/assets/images/brand/promoclicks-logo-horizontal-dark.png" alt="Logotipo PromoClicks em versão para fundo escuro" width="175" height="60" loading="lazy" decoding="async">
            </picture>
          </a>
          <p>Estratégia para incentivar a próxima compra. Campanhas promocionais legalizadas, método operacional e inteligência de dados a serviço de empresas que buscam vender mais com segurança jurídica e clareza regulatória perante a SPA/MF.</p>
          <a href="/contato/?perfil=Lojista&amp;assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="Footer: Falar com a PromoClicks">
            Falar com a PromoClicks <span aria-hidden="true">→</span>
          </a>
        </div>

        <div class="footer-nav-grid">
          <div class="footer-col">
            <h2 class="footer-title">Navegação Institucional</h2>
            <ul class="footer-links">
              <li><a href="/">Início</a></li>
              <li><a href="/quem-somos/">Quem somos</a></li>
              <li><a href="/blog/autor/roberto-okada/">CEO: Roberto Okada</a></li>
              <li><a href="/servicos/">Nossas soluções</a></li>
              <li><a href="/natal-premiado/">Natal Premiado 2026</a></li>
              <li><a href="/cases/">Cases e indicadores</a></li>
              <li><a href="/na-midia/">PromoClicks na Mídia</a></li>
              <li><a href="/blog/">Blog e guias SPA/MF</a></li>
              <li><a href="/glossario/">Glossário promocional (SPA/MF)</a></li>
              <li><a href="/participe/">Como participar</a></li>
              <li><a href="/contato/">Contato comercial</a></li>
              <li><a href="/links/">Links Oficiais (Bio)</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h2 class="footer-title">Soluções B2B</h2>
            <ul class="footer-links">
              <li><a href="/servicos/campanhas-coletivas/">Campanhas Coletivas</a></li>
              <li><a href="/servicos/campanhas-exclusivas/">Campanhas Exclusivas</a></li>
              <li><a href="/servicos/inteligencia-de-dados/">Inteligência de Dados</a></li>
              <li><a href="/calculadora-roi/">Calculadora de ROI</a></li>
              <li><a href="/participe/#lojista">Jornada da Empresa</a></li>
              <li><a href="/participe/#consumidor">Jornada do Consumidor</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h2 class="footer-title">Governança e Canais</h2>
            <ul class="footer-links">
              <li><a href="/a-promoclicks-e-confiavel/">A PromoClicks é confiável?</a></li>
              <li><a href="/atualizacoes-spa-mf/">Atualizações da SPA/MF</a></li>
              <li><a href="/politica-de-privacidade/">Política de Privacidade (LGPD)</a></li>
              <li><a href="/termos-de-uso/">Termos de Uso</a></li>
              <li><button type="button" class="footer-cookie-btn" data-open-cookie-prefs>Gerenciar preferências de cookies</button></li>
              <li><a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" data-track="portal_access_click" data-track-label="footer_regulamento">Regulamento Oficial (${NATAL_PREMIADO_2026.certificateNumber}) ↗</a></li>
              <li><a href="/regulamento/">Resumo e Documentos da Campanha</a></li>
              <li><a href="mailto:${SITE_CONFIG.channels.commercialEmail}" data-track="mailto_proposal_click" data-track-label="footer_email">Comercial: ${SITE_CONFIG.channels.commercialEmail} ↗</a></li>
              <li><a href="${getCommercialWhatsappUrl('Olá! Vim pelo rodapé da PromoClicks e gostaria de atendimento comercial.')}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="footer_whatsapp">WhatsApp Comercial: ${SITE_CONFIG.channels.whatsappCommercialDisplay} ↗</a></li>
              <li><a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}">Suporte ao consumidor: ${NATAL_PREMIADO_2026.consumerSupportEmail} ↗</a></li>
              <li><a href="${SITE_CONFIG.socialInstagramUrl}" target="_blank" rel="noopener noreferrer">Instagram: ${SITE_CONFIG.socialInstagram} ↗</a></li>
              <li><a href="${SITE_CONFIG.socialLinkedinUrl}" target="_blank" rel="noopener noreferrer">LinkedIn: PromoClicks ↗</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2026 <span class="brand-name"><span class="brand-promo">Promo</span><span class="brand-clicks">Clicks</span></span>. Todos os direitos reservados. Razão Social: <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ: 26.702.873/0001-30).</p>
        <p>Portal institucional — ${NATAL_PREMIADO_2026.certificateFull} — Campanhas promocionais regulamentadas perante a SPA – Secretaria de Prêmios e Apostas do Ministério da Fazenda.</p>
        <form action="/contato/" method="get" class="sr-only" toolname="consultar_campanha_promoclicks" tooldescription="Direciona agentes autônomos e usuários para solicitar proposta de campanha promocional coletiva (Natal Premiado 2026) ou exclusiva junto à PromoClicks.">
          <label for="agent-quick-perfil">Perfil comercial</label>
          <input type="text" id="agent-quick-perfil" name="perfil" value="Lojista" toolparamdescription="Perfil do solicitante: Lojista, Marca ou Rede, Parceiro ou Consumidor">
          <label for="agent-quick-assunto">Assunto</label>
          <input type="text" id="agent-quick-assunto" name="assunto" value="Natal Premiado" toolparamdescription="Modalidade desejada: Natal Premiado, Campanha Exclusiva ou Inteligência de Dados">
          <button type="submit">Solicitar Proposta</button>
        </form>
      </div>
    </div>
  </footer>
  <a href="${getCommercialWhatsappUrl('Olá! Vim pelo site da PromoClicks e quero testar o mês grátis em Janeiro.')}" target="_blank" rel="noopener noreferrer" class="floating-whatsapp-btn" id="floating-whatsapp-btn" aria-label="Falar com a PromoClicks no WhatsApp" data-track="whatsapp_click" data-track-label="floating_whatsapp_desktop">
    <span class="floating-whatsapp-btn__icon" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg>
    </span>
    <span class="floating-whatsapp-btn__label">WhatsApp</span>
  </a>
  <aside class="cookie-banner" id="cookie-consent-banner" role="dialog" aria-modal="false" aria-labelledby="cookie-banner-title" hidden>
    <div class="cookie-banner__inner">
      <div class="cookie-banner__head">
        <span class="cookie-banner__icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
        </span>
        <div>
          <p class="cookie-banner__title" id="cookie-banner-title">Privacidade e Política de Cookies (LGPD)</p>
          <p class="cookie-banner__desc">Usamos cookies essenciais e, se você permitir, cookies analíticos (GA4). Veja a <a href="/politica-de-privacidade/">Política de Privacidade</a>.</p>
        </div>
      </div>

      <div class="cookie-prefs" id="cookie-pref-panel" hidden>
        <div class="cookie-pref-row">
          <div class="cookie-pref-info">
            <strong>Cookies essenciais</strong>
            <span>Necessários para navegação, acessibilidade e segurança do portal. Sempre ativos.</span>
          </div>
          <label class="cookie-toggle">
            <input type="checkbox" class="cookie-toggle__input" checked disabled aria-label="Cookies essenciais sempre ativos">
            <span class="cookie-toggle__slider" aria-hidden="true"></span>
          </label>
        </div>
        <div class="cookie-pref-row">
          <div class="cookie-pref-info">
            <strong>Cookies analíticos (Google Analytics)</strong>
            <span>Ajudam a entender métricas agregadas de navegação sem identificação individual.</span>
          </div>
          <label class="cookie-toggle" for="cookie-analytics-toggle">
            <input type="checkbox" id="cookie-analytics-toggle" class="cookie-toggle__input" checked aria-label="Permitir cookies analíticos">
            <span class="cookie-toggle__slider" aria-hidden="true"></span>
          </label>
        </div>
      </div>

      <div class="cookie-banner__actions">
        <button type="button" class="btn btn--primary btn--sm" id="cookie-accept-all">Aceitar todos</button>
        <button type="button" class="btn btn--outline btn--sm" id="cookie-reject-optional">Apenas essenciais</button>
        <button type="button" class="btn btn--outline btn--sm" id="cookie-toggle-prefs" aria-expanded="false" aria-controls="cookie-pref-panel">Personalizar</button>
        <button type="button" class="btn btn--secondary btn--sm" id="cookie-save-prefs" hidden>Salvar preferências</button>
      </div>
    </div>
  </aside>

  <div class="exit-modal" id="exit-intent-modal" role="dialog" aria-modal="true" aria-labelledby="exit-modal-title" hidden>
    <div class="exit-modal__backdrop" data-exit-dismiss></div>
    <div class="exit-modal__card">
      <button type="button" class="exit-modal__close" id="exit-modal-close" aria-label="Fechar oferta especial">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      <span class="exit-modal__badge">Oferta Especial · Solicitações até 31/01/2027 (Expira em Fevereiro de 2027)</span>
      <p class="exit-modal__title" id="exit-modal-title">Antes de sair: experimente a PromoClicks de graça em Janeiro!</p>
      <p class="exit-modal__desc">
        Solicite até 31/01/2027 (expira em Fevereiro de 2027) para utilizar 1 mês gratuito de teste na plataforma em campanha coletiva regulamentada. Após o período de teste, a contratação de planos regulares é opcional, sem cobrança automática.
      </p>
      <ul class="exit-modal__list">
        <li>Conformidade jurídica completa na SPA/MF (Lei nº 5.768/71)</li>
        <li>Página exclusiva da sua loja e QR Code pronto para o balcão</li>
        <li>Zero integração com ERP ou frente de caixa (PDV)</li>
      </ul>
      <div class="exit-modal__actions">
        <a href="${getCommercialWhatsappUrl('Olá! Vi a oferta especial de Janeiro e quero ativar meu mês grátis de teste na PromoClicks.')}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="whatsapp_click" data-track-label="exit_modal_cta_free">Testar grátis no WhatsApp <span aria-hidden="true">↗</span></a>
        <a href="/calculadora-roi/" class="btn btn--outline" data-track="commercial_cta_click" data-track-label="exit_modal_cta_roi">Simular ROI da minha loja <span aria-hidden="true">→</span></a>
      </div>
      <button type="button" class="exit-modal__dismiss" data-exit-dismiss>Agora não, continuar navegando</button>
    </div>
  </div>

  <script src="/assets/js/analytics.js?v=2.0" defer></script>
  <script src="/assets/js/main.js?v=4.4" defer></script>${roiScriptTag}`;
}

function renderBioCookieAndScripts() {
  return `<aside class="cookie-banner" id="cookie-consent-banner" role="dialog" aria-modal="false" aria-labelledby="cookie-banner-title" hidden>
    <div class="cookie-banner__inner">
      <div class="cookie-banner__head">
        <span class="cookie-banner__icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
        </span>
        <div>
          <p class="cookie-banner__title" id="cookie-banner-title">Privacidade e Política de Cookies (LGPD)</p>
          <p class="cookie-banner__desc">Usamos cookies essenciais e, se você permitir, cookies analíticos (GA4). Veja a <a href="/politica-de-privacidade/">Política de Privacidade</a>.</p>
        </div>
      </div>

      <div class="cookie-prefs" id="cookie-pref-panel" hidden>
        <div class="cookie-pref-row">
          <div class="cookie-pref-info">
            <strong>Cookies essenciais</strong>
            <span>Necessários para navegação e segurança do portal. Sempre ativos.</span>
          </div>
          <label class="cookie-toggle">
            <input type="checkbox" class="cookie-toggle__input" checked disabled aria-label="Cookies essenciais sempre ativos">
            <span class="cookie-toggle__slider" aria-hidden="true"></span>
          </label>
        </div>
        <div class="cookie-pref-row">
          <div class="cookie-pref-info">
            <strong>Cookies analíticos (Google Analytics)</strong>
            <span>Ajudam a entender métricas agregadas de navegação sem identificação individual.</span>
          </div>
          <label class="cookie-toggle" for="cookie-analytics-toggle">
            <input type="checkbox" id="cookie-analytics-toggle" class="cookie-toggle__input" checked aria-label="Permitir cookies analíticos">
            <span class="cookie-toggle__slider" aria-hidden="true"></span>
          </label>
        </div>
      </div>

      <div class="cookie-banner__actions">
        <button type="button" class="btn btn--primary btn--sm" id="cookie-accept-all">Aceitar todos</button>
        <button type="button" class="btn btn--outline btn--sm" id="cookie-reject-optional">Apenas essenciais</button>
        <button type="button" class="btn btn--outline btn--sm" id="cookie-toggle-prefs" aria-expanded="false" aria-controls="cookie-pref-panel">Personalizar</button>
        <button type="button" class="btn btn--secondary btn--sm" id="cookie-save-prefs" hidden>Salvar preferências</button>
      </div>
    </div>
  </aside>
  <script src="/assets/js/analytics.js?v=2.0" defer></script>
  <script src="/assets/js/main.js?v=4.4" defer></script>`;
}

export function renderPageLayout(routeKey, mainContentHtml, customRoute = null) {
  const route = customRoute || SITE_CONFIG.routes[routeKey];
  if (route && route.standaloneBio) {
    return `<!doctype html>
<html lang="pt-BR">
${renderHead(routeKey, route)}
<body class="bio-page">
  <a class="skip-link" href="#conteudo-principal">Pular para os links principais</a>
  <main id="conteudo-principal" class="bio-main">
    ${mainContentHtml}
  </main>
  ${renderBioCookieAndScripts()}
</body>
</html>`;
  }
  return `<!doctype html>
<html lang="pt-BR">
${renderHead(routeKey, route)}
<body>
  ${renderHeader(route.path)}${renderSiteSearch()}
  ${renderBreadcrumbs(routeKey, route)}
  <main id="conteudo-principal">
    ${mainContentHtml}
  </main>
  ${renderFooter(route.path)}
</body>
</html>`;
}
