/**
 * PromoClicks — Gerador Modular de Dados Estruturados Schema.org (JSON-LD)
 *
 * Diretrizes de Integridade Semântica (Seção 7 e Seção 12):
 * - Nenhuma avaliação (AggregateRating/Review), preço não confirmado como Offer definitiva
 *   ou evento não homologado (Event) é emitido.
 * - Cada rota recebe exatamente os tipos compatíveis com o conteúdo visível na página.
 */

import { SITE_CONFIG, getUniqueOgImageForRoute } from '../config/siteConfig.mjs';
import { BLOG_POSTS, CLIENT_LOGOS } from '../config/blogConfig.mjs';
import { getInstitutionalVideoSchema } from '../config/videoConfig.mjs';
import {
  GLOSSARY_TERMS,
  GLOSSARY_FAQS,
  GLOSSARY_PUBLISHED_AT,
  GLOSSARY_UPDATED_AT,
  GLOSSARY_DEDICATED_TERMS
} from '../config/glossaryConfig.mjs';
import { CASES_CATALOG, getCaseDates } from '../config/casesConfig.mjs';
import { PRESS_ARTICLES } from '../config/pressConfig.mjs';
import { PAGE_FAQS } from '../config/faqConfig.mjs';
import {
  SPA_TYPES,
  SPA_SCOPES,
  SPA_UPDATES_PUBLISHED_AT,
  SPA_UPDATES_REVIEWED_AT,
  getSpaUpdatesSorted,
  getSpaUpdateScopes,
  getSpaLabel
} from '../config/spaUpdatesConfig.mjs';

export function getOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.baseUrl}/#organization`,
    name: SITE_CONFIG.brandName,
    legalName: 'BIG DATA HELIX TECNOLOGIA LTDA',
    taxID: '26.702.873/0001-30',
    foundingDate: '2016-12-13',
    url: `${SITE_CONFIG.baseUrl}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.baseUrl}/assets/images/brand/promoclicks-logo-horizontal-light.png`,
      width: 541,
      height: 173
    },
    description:
      'Empresa especializada em promoções comerciais regulamentadas perante a SPA/MF para empresas e redes de diversos portes e segmentos.',
    knowsAbout: [
      'Marketing Promocional',
      'Promoções Comerciais Regulamentadas',
      'Regulamentação SPA/MF e Lei 5.768/71',
      'Campanhas Promocionais Coletivas e Exclusivas',
      'Sorteios Eletrônicos pela Loteria Federal',
      'Auditoria de Cupons Fiscais e Compliance'
    ],
    brand: {
      '@type': 'Brand',
      name: SITE_CONFIG.brandName
    },
    founder: {
      '@id': `${SITE_CONFIG.baseUrl}${SITE_CONFIG.ceo.authorPath}#person`
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.corporateAddress.streetAddress,
      addressLocality: SITE_CONFIG.corporateAddress.addressLocality,
      addressRegion: SITE_CONFIG.corporateAddress.addressRegion,
      postalCode: SITE_CONFIG.corporateAddress.postalCode,
      addressCountry: SITE_CONFIG.corporateAddress.addressCountry
    },
    areaServed: {
      '@type': 'Country',
      name: 'Brasil'
    },
    telephone: '+55-15-3247-1698',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+55-15-3247-1698',
      email: SITE_CONFIG.channels.commercialEmail,
      contactType: 'sales',
      areaServed: 'BR',
      availableLanguage: 'Portuguese'
    },
    sameAs: [
      SITE_CONFIG.socialInstagramUrl,
      SITE_CONFIG.socialLinkedinUrl,
      SITE_CONFIG.campaignPortalUrl,
      ...PRESS_ARTICLES.map((p) => p.url)
    ],
    subjectOf: PRESS_ARTICLES.map((p) => ({
      '@type': 'NewsArticle',
      headline: p.title,
      url: p.url,
      datePublished: p.publishedAt,
      publisher: {
        '@type': 'Organization',
        name: p.outlet
      }
    }))
  };
}

export function getCeoPersonSchema() {
  const ceo = SITE_CONFIG.ceo;
  const authorUrl = `${SITE_CONFIG.baseUrl}${ceo.authorPath}`;
  return {
    '@type': 'Person',
    '@id': `${authorUrl}#person`,
    name: ceo.name,
    alternateName: ceo.alternateName,
    jobTitle: ceo.jobTitle,
    description: ceo.shortBio,
    url: authorUrl,
    image: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.baseUrl}${ceo.photoJpg}`,
      width: ceo.photoWidth,
      height: ceo.photoHeight
    },
    worksFor: {
      '@id': `${SITE_CONFIG.baseUrl}/#organization`
    },
    affiliation: {
      '@id': `${SITE_CONFIG.baseUrl}/#organization`
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'São Paulo',
      addressRegion: 'SP',
      addressCountry: 'BR'
    },
    knowsAbout: ceo.knowsAbout,
    sameAs: [ceo.linkedinUrl]
  };
}

export function getWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.baseUrl}/#website`,
    url: `${SITE_CONFIG.baseUrl}/`,
    name: SITE_CONFIG.brandName,
    inLanguage: SITE_CONFIG.locale,
    publisher: {
      '@id': `${SITE_CONFIG.baseUrl}/#organization`
    }
  };
}

export function getBreadcrumbSchema(breadcrumbs) {
  if (!breadcrumbs || breadcrumbs.length <= 1) return null;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.baseUrl}${item.path}`
    }))
  };
}

export function getFaqPageSchema(canonicalUrl, items) {
  return {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    url: canonicalUrl,
    inLanguage: SITE_CONFIG.locale,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

export function generateJsonLdForRoute(routeKey, customRoute = null) {
  const route = customRoute || SITE_CONFIG.routes[routeKey];
  if (!route) return '';

  const canonicalUrl = `${SITE_CONFIG.baseUrl}${route.path}`;
  const graph = [];

  if (routeKey === '/') {
    graph.push(getOrganizationSchema());
    graph.push(getWebSiteSchema());
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      isPartOf: { '@id': `${SITE_CONFIG.baseUrl}/#website` },
      about: { '@id': `${SITE_CONFIG.baseUrl}/#organization` }
    });
    graph.push(getInstitutionalVideoSchema());
  } else if (routeKey === '/quem-somos/') {
    graph.push(getOrganizationSchema());
    graph.push(getInstitutionalVideoSchema());
    graph.push(getCeoPersonSchema());
    graph.push({
      '@type': 'AboutPage',
      '@id': `${canonicalUrl}#aboutpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      mainEntity: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      mentions: { '@id': `${SITE_CONFIG.baseUrl}${SITE_CONFIG.ceo.authorPath}#person` }
    });
  } else if (routeKey === '/a-promoclicks-e-confiavel/') {
    const ogImgUrl = `${SITE_CONFIG.baseUrl}${getUniqueOgImageForRoute(routeKey)}`;
    graph.push(getOrganizationSchema());
    graph.push(getCeoPersonSchema());
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      datePublished: '2026-12-21',
      dateModified: '2026-12-21',
      inLanguage: SITE_CONFIG.locale,
      isPartOf: { '@id': `${SITE_CONFIG.baseUrl}/#website` },
      about: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      mainEntity: { '@id': `${canonicalUrl}#article` }
    });
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
      headline: route.h1,
      name: route.title,
      description: route.description,
      articleSection: 'Governança, Compliance e Confiança',
      datePublished: '2026-12-21',
      dateModified: '2026-12-21',
      inLanguage: SITE_CONFIG.locale,
      isAccessibleForFree: true,
      author: { '@id': `${SITE_CONFIG.baseUrl}${SITE_CONFIG.ceo.authorPath}#person` },
      publisher: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      about: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.lead', '.article-takeaways']
      },
      image: {
        '@type': 'ImageObject',
        url: ogImgUrl,
        width: 1200,
        height: 630
      },
      citation: [
        'https://www.planalto.gov.br/ccivil_03/leis/l5768.htm',
        'https://www.planalto.gov.br/ccivil_03/decreto/antigos/d70951.htm',
        'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas',
        'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
        'https://natalpremiado.promoclicks.com.br/regulamento',
        ...PRESS_ARTICLES.map((p) => p.url)
      ],
      mentions: [
        {
          '@type': 'GovernmentOrganization',
          name: 'Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF)',
          url: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas'
        },
        {
          '@type': 'Legislation',
          name: 'Lei Federal nº 5.768/1971',
          url: 'https://www.planalto.gov.br/ccivil_03/leis/l5768.htm'
        },
        {
          '@type': 'Legislation',
          name: 'Lei Geral de Proteção de Dados (Lei nº 13.709/2018)',
          url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'
        },
        {
          '@type': 'GovernmentOrganization',
          name: 'Loteria Federal — Caixa Econômica Federal',
          url: 'https://loterias.caixa.gov.br/Paginas/Federal.aspx'
        }
      ]
    });
  } else if (routeKey === '/servicos/') {
    graph.push(getOrganizationSchema());
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collectionpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: SITE_CONFIG.serviceItems.map((srv, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Service',
            name: srv.title,
            description: srv.summary,
            url: `${SITE_CONFIG.baseUrl}${srv.path}`,
            provider: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
            areaServed: { '@type': 'Country', name: 'Brasil' }
          }
        }))
      }
    });
  } else if (routeKey.startsWith('/servicos/')) {
    const srv = SITE_CONFIG.serviceItems.find((s) => s.path === routeKey);
    graph.push(getOrganizationSchema());
    if (srv) {
      graph.push({
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: srv.title,
        description: route.description,
        url: canonicalUrl,
        provider: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
        serviceType: srv.title,
        areaServed: { '@type': 'Country', name: 'Brasil' },
        audience: {
          '@type': 'BusinessAudience',
          audienceType: 'Lojistas, estabelecimentos comerciais, redes varejistas e gestores de marketing'
        }
      });
    }
  } else if (routeKey === '/calculadora-roi/') {
    graph.push(getOrganizationSchema());
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      isPartOf: { '@id': `${SITE_CONFIG.baseUrl}/#website` },
      about: { '@id': `${SITE_CONFIG.baseUrl}/#organization` }
    });
    graph.push({
      '@type': 'WebApplication',
      '@id': `${canonicalUrl}#webapp`,
      name: 'Calculadora de ROI PromoClicks',
      url: canonicalUrl,
      description: route.description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      inLanguage: SITE_CONFIG.locale,
      provider: { '@id': `${SITE_CONFIG.baseUrl}/#organization` }
    });
  } else if (routeKey === '/natal-premiado/') {
    // Natal Premiado: WebPage (sem FAQPage visível nem Event/Offer definitivo)
    graph.push(getOrganizationSchema());
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      publisher: { '@id': `${SITE_CONFIG.baseUrl}/#organization` }
    });
  } else if (routeKey === '/cases/') {
    graph.push(getOrganizationSchema());
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collectionpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      about: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      hasPart: CASES_CATALOG.map((c) => ({
        '@type': 'CreativeWork',
        name: `Case ${c.brandName}`,
        url: `${SITE_CONFIG.baseUrl}/cases/${c.slug}/`,
        description: c.description
      }))
    });
  } else if (routeKey.startsWith('/cases/')) {
    const slug = routeKey.replace(/^\/cases\/|\/$/g, '');
    const caseItem = CASES_CATALOG.find((c) => c.slug === slug);
    const caseDates = getCaseDates(slug);
    const ogImgUrl = `${SITE_CONFIG.baseUrl}${getUniqueOgImageForRoute(routeKey)}`;
    graph.push(getOrganizationSchema());
    graph.push(getCeoPersonSchema());
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      datePublished: caseDates.publishedAt,
      dateModified: caseDates.updatedAt,
      inLanguage: SITE_CONFIG.locale,
      isPartOf: { '@id': `${SITE_CONFIG.baseUrl}/#website` },
      mainEntity: { '@id': `${canonicalUrl}#article` }
    });
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
      headline: route.h1,
      name: route.title,
      description: route.description,
      articleSection: caseItem ? `Cases — ${caseItem.segment}` : 'Cases de Sucesso',
      datePublished: caseDates.publishedAt,
      dateModified: caseDates.updatedAt,
      inLanguage: SITE_CONFIG.locale,
      author: { '@id': `${SITE_CONFIG.baseUrl}${SITE_CONFIG.ceo.authorPath}#person` },
      publisher: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      image: {
        '@type': 'ImageObject',
        url: ogImgUrl,
        width: 1200,
        height: 630
      },
      about: caseItem
        ? {
            '@type': 'Organization',
            name: caseItem.brandName,
            description: `Cliente e operação promocional da marca ${caseItem.brandName} no segmento de ${caseItem.segment}.`
          }
        : { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      mentions: [
        {
          '@type': 'GovernmentOrganization',
          name: 'Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF)',
          url: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas'
        },
        {
          '@type': 'Legislation',
          name: 'Lei Federal nº 5.768/1971',
          url: 'https://www.planalto.gov.br/ccivil_03/leis/l5768.htm'
        },
        ...(caseItem
          ? [
              {
                '@type': 'Service',
                name: caseItem.serviceName,
                url: `${SITE_CONFIG.baseUrl}${caseItem.servicePath}`
              },
              {
                '@type': 'Thing',
                name: caseItem.segment
              }
            ]
          : [])
      ]
    });
  } else if (routeKey === '/na-midia/') {
    graph.push(getOrganizationSchema());
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collectionpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      about: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: PRESS_ARTICLES.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'NewsArticle',
            headline: item.title,
            url: item.url,
            datePublished: item.publishedAt,
            articleSection: item.category,
            description: item.summary,
            publisher: {
              '@type': 'Organization',
              name: item.outlet
            },
            about: { '@id': `${SITE_CONFIG.baseUrl}/#organization` }
          }
        }))
      }
    });
  } else if (routeKey === '/participe/') {
    graph.push(getOrganizationSchema());
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      publisher: { '@id': `${SITE_CONFIG.baseUrl}/#organization` }
    });
  } else if (routeKey === '/contato/') {
    graph.push(getOrganizationSchema());
    graph.push({
      '@type': 'ContactPage',
      '@id': `${canonicalUrl}#contactpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      mainEntity: { '@id': `${SITE_CONFIG.baseUrl}/#organization` }
    });
  } else if (routeKey === '/blog/autor/roberto-okada/') {
    graph.push(getOrganizationSchema());
    graph.push(getCeoPersonSchema());
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${canonicalUrl}#profilepage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      dateCreated: '2026-12-11',
      dateModified: '2026-12-11',
      mainEntity: { '@id': `${SITE_CONFIG.baseUrl}${SITE_CONFIG.ceo.authorPath}#person` }
    });
  } else if (routeKey === '/blog/') {
    graph.push(getOrganizationSchema());
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collectionpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      about: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      mainEntity: {
        '@type': 'Blog',
        '@id': `${canonicalUrl}#blog`,
        name: 'Blog de Inteligência Promocional PromoClicks',
        description: route.description,
        blogPost: BLOG_POSTS.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.h1 || post.title,
          url: `${SITE_CONFIG.baseUrl}${post.path}`,
          description: post.excerpt,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          articleSection: post.category,
          image: post.coverImage ? `${SITE_CONFIG.baseUrl}${post.coverImage.src}` : `${SITE_CONFIG.baseUrl}${SITE_CONFIG.defaultOgImage}`
        }))
      }
    });
  } else if (routeKey.startsWith('/blog/')) {
    const post = BLOG_POSTS.find((p) => p.path === routeKey);
    graph.push(getOrganizationSchema());
    graph.push(getCeoPersonSchema());
    if (post) {
      const coverUrl = post.coverImage
        ? `${SITE_CONFIG.baseUrl}${post.coverImage.src}`
        : `${SITE_CONFIG.baseUrl}${SITE_CONFIG.defaultOgImage}`;
      const coverWidth = post.coverImage?.width || 1200;
      const coverHeight = post.coverImage?.height || 630;
      const plainWords = (post.contentHtml || '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const wordCount = plainWords ? plainWords.split(' ').length : 0;

      graph.push({
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl
        },
        headline: post.h1 || post.title,
        name: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        inLanguage: SITE_CONFIG.locale,
        isAccessibleForFree: true,
        timeRequired: post.timeRequired || 'PT9M',
        wordCount,
        articleSection: post.category,
        keywords: post.keywords.join(', '),
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.blog-article-hero h1', '.blog-article-hero .lead', '.article-takeaways']
        },
        about: (post.definedEntities || []).map((entity) => {
          const glossaryTerm = GLOSSARY_TERMS.find((term) => term.id === entity.id);
          return {
            '@type': 'DefinedTerm',
            '@id': `${SITE_CONFIG.baseUrl}/glossario/#${entity.id}`,
            name: entity.label,
            url: glossaryTerm && glossaryTerm.dedicatedPath
              ? `${SITE_CONFIG.baseUrl}${glossaryTerm.dedicatedPath}`
              : `${SITE_CONFIG.baseUrl}/glossario/#${entity.id}`
          };
        }),
        citation: (post.externalReferences || []).map((ref) => ref.url),
        author: {
          '@id': `${SITE_CONFIG.baseUrl}${SITE_CONFIG.ceo.authorPath}#person`
        },
        publisher: {
          '@id': `${SITE_CONFIG.baseUrl}/#organization`
        },
        image: {
          '@type': 'ImageObject',
          url: coverUrl,
          width: coverWidth,
          height: coverHeight
        }
      });

      if (Array.isArray(post.faqs) && post.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: post.faqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer
            }
          }))
        });
      }
    }
  } else if (routeKey === '/glossario/') {
    graph.push(getOrganizationSchema());
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      datePublished: GLOSSARY_PUBLISHED_AT,
      dateModified: GLOSSARY_UPDATED_AT,
      inLanguage: SITE_CONFIG.locale,
      publisher: { '@id': `${SITE_CONFIG.baseUrl}/#organization` }
    });
    graph.push({
      '@type': 'DefinedTermSet',
      '@id': `${canonicalUrl}#termset`,
      name: 'Glossário de Promoções Comerciais, SPA/MF e Estratégia de Varejo',
      description: route.description,
      url: canonicalUrl,
      inLanguage: SITE_CONFIG.locale,
      hasDefinedTerm: GLOSSARY_TERMS.map((t) => ({
        '@type': 'DefinedTerm',
        '@id': `${canonicalUrl}#${t.id}`,
        name: t.term,
        description: `${t.shortDefinition} Base legal: ${t.legalBasis} ${t.detailedDefinition}`,
        url: t.dedicatedPath ? `${SITE_CONFIG.baseUrl}${t.dedicatedPath}` : `${canonicalUrl}#${t.id}`,
        inDefinedTermSet: { '@id': `${canonicalUrl}#termset` }
      }))
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: GLOSSARY_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    });
  } else if (routeKey.startsWith('/glossario/')) {
    const termPage = GLOSSARY_DEDICATED_TERMS.find((t) => t.path === routeKey);
    const termData = termPage ? GLOSSARY_TERMS.find((t) => t.id === termPage.termId) : null;
    const ogImgUrl = `${SITE_CONFIG.baseUrl}${getUniqueOgImageForRoute(routeKey)}`;
    graph.push(getOrganizationSchema());
    graph.push(getCeoPersonSchema());
    if (termPage && termData) {
      graph.push({
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: termPage.title,
        description: termPage.description,
        datePublished: termPage.publishedAt,
        dateModified: termPage.updatedAt,
        inLanguage: SITE_CONFIG.locale,
        isPartOf: { '@id': `${SITE_CONFIG.baseUrl}/#website` },
        mainEntity: { '@id': `${canonicalUrl}#definedterm` }
      });
      graph.push({
        '@type': 'DefinedTerm',
        '@id': `${canonicalUrl}#definedterm`,
        name: termData.term,
        description: `${termData.shortDefinition} Base legal: ${termData.legalBasis} ${termData.detailedDefinition}`,
        url: canonicalUrl,
        inDefinedTermSet: { '@id': `${SITE_CONFIG.baseUrl}/glossario/#termset` }
      });
      graph.push({
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
        headline: termPage.h1,
        description: termPage.description,
        datePublished: termPage.publishedAt,
        dateModified: termPage.updatedAt,
        inLanguage: SITE_CONFIG.locale,
        author: { '@id': `${SITE_CONFIG.baseUrl}${SITE_CONFIG.ceo.authorPath}#person` },
        publisher: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
        image: {
          '@type': 'ImageObject',
          url: ogImgUrl,
          width: 1200,
          height: 630
        },
        about: { '@id': `${canonicalUrl}#definedterm` }
      });
      if (Array.isArray(termPage.faqs) && termPage.faqs.length > 0) {
        graph.push(getFaqPageSchema(canonicalUrl, termPage.faqs));
      }
    }
  } else if (routeKey === '/atualizacoes-spa-mf/') {
    const spaUpdates = getSpaUpdatesSorted();
    const legalForce = { vigente: 'InForce', alterada: 'InForce', revogada: 'NotInForce', 'aplicacao-residual': 'PartiallyInForce' };
    graph.push(getOrganizationSchema());
    graph.push(getCeoPersonSchema());
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      headline: route.h1,
      description: route.description,
      datePublished: SPA_UPDATES_PUBLISHED_AT,
      dateModified: SPA_UPDATES_REVIEWED_AT,
      inLanguage: SITE_CONFIG.locale,
      isAccessibleForFree: true,
      isPartOf: { '@id': `${SITE_CONFIG.baseUrl}/#website` },
      author: { '@id': `${SITE_CONFIG.baseUrl}${SITE_CONFIG.ceo.authorPath}#person` },
      publisher: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      about: [
        {
          '@type': 'GovernmentOrganization',
          name: 'Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF)',
          url: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas'
        },
        { '@type': 'Thing', name: 'Promoção comercial (distribuição gratuita de prêmios, Lei nº 5.768/1971)' }
      ],
      image: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.baseUrl}${getUniqueOgImageForRoute(routeKey)}`,
        width: 1200,
        height: 630
      },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.lead', '.spa-direct-answer']
      },
      mainEntity: { '@id': `${canonicalUrl}#lista-normas` }
    });
    graph.push({
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#lista-normas`,
      name: 'Atos normativos da SPA/MF, do mais recente ao mais antigo',
      numberOfItems: spaUpdates.length,
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      itemListElement: spaUpdates.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Legislation',
          '@id': `${canonicalUrl}#${item.id}`,
          name: item.number,
          legislationIdentifier: item.number,
          legislationType: getSpaLabel(SPA_TYPES, item.type),
          description: item.plainSummary,
          abstract: item.title,
          datePublished: item.publishedAt,
          ...(item.effectiveAt ? { legislationDateVersion: item.effectiveAt } : {}),
          legislationLegalForce: `https://schema.org/${item.legalForce || legalForce[item.status] || 'InForce'}`,
          legislationJurisdiction: { '@type': 'Country', name: 'Brasil' },
          inLanguage: SITE_CONFIG.locale,
          keywords: getSpaUpdateScopes(item).map((s) => getSpaLabel(SPA_SCOPES, s)).join(', '),
          url: `${canonicalUrl}#${item.id}`,
          sameAs: item.officialUrl,
          isBasedOn: item.officialUrl
        }
      }))
    });
  } else if (routeKey === '/links/') {
    graph.push(getOrganizationSchema());
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale,
      about: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      publisher: { '@id': `${SITE_CONFIG.baseUrl}/#organization` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Calculadora de ROI Promocional', url: `${SITE_CONFIG.baseUrl}/calculadora-roi/` },
          { '@type': 'ListItem', position: 2, name: 'Campanhas Coletivas Regulamentadas', url: `${SITE_CONFIG.baseUrl}/servicos/campanhas-coletivas/` },
          { '@type': 'ListItem', position: 3, name: 'Campanhas Exclusivas para Marcas', url: `${SITE_CONFIG.baseUrl}/servicos/campanhas-exclusivas/` },
          { '@type': 'ListItem', position: 4, name: `${CASES_CATALOG.length} Cases de Sucesso por Marca`, url: `${SITE_CONFIG.baseUrl}/cases/` },
          { '@type': 'ListItem', position: 5, name: 'Natal Premiado 2026', url: `${SITE_CONFIG.baseUrl}/natal-premiado/` },
          { '@type': 'ListItem', position: 6, name: 'PromoClicks na Mídia', url: `${SITE_CONFIG.baseUrl}/na-midia/` },
          { '@type': 'ListItem', position: 7, name: 'Blog e Guias SPA/MF', url: `${SITE_CONFIG.baseUrl}/blog/` },
          { '@type': 'ListItem', position: 8, name: 'Contato Comercial', url: `${SITE_CONFIG.baseUrl}/contato/` }
        ]
      }
    });
  } else {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: SITE_CONFIG.locale
    });
  }

  const pageFaq = PAGE_FAQS[routeKey];
  if (pageFaq && Array.isArray(pageFaq.items) && pageFaq.items.length > 0) {
    graph.push(getFaqPageSchema(canonicalUrl, pageFaq.items));
  }

  const breadcrumbSchema = getBreadcrumbSchema(route.breadcrumbs);
  if (breadcrumbSchema) {
    graph.push(breadcrumbSchema);
  }

  const payload = {
    '@context': 'https://schema.org',
    '@graph': graph
  };

  return `<script type="application/ld+json">${JSON.stringify(payload)}</script>`;
}
