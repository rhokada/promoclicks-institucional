/**
 * PromoClicks — Glossário e páginas dedicadas de termos
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG } from '../config/siteConfig.mjs';
import { BLOG_POSTS } from '../config/blogConfig.mjs';
import {
  GLOSSARY_TERMS,
  GLOSSARY_FAQS,
  GLOSSARY_PUBLISHED_AT,
  GLOSSARY_UPDATED_AT,
  GLOSSARY_DEDICATED_TERMS,
  getDedicatedGlossaryTermBySlug
} from '../config/glossaryConfig.mjs';
import { renderClientLogosTrustStrip } from '../components/layoutComponents.mjs';
import { renderTimeStampBar, renderEditorialHero } from './pageHelpers.mjs';

export function getGlossarioContent() {
  const h1 = SITE_CONFIG.routes['/glossario/'].h1;
  const letters = [...new Set(GLOSSARY_TERMS.map((t) => t.letter))];

  const cardsHtml = GLOSSARY_TERMS.map((item) => `
    <article id="${item.id}" class="glossary-card" data-glossary-letter="${item.letter}" data-glossary-term="${item.term} ${item.category} ${item.shortDefinition} ${item.legalBasis || ''} ${item.detailedDefinition} ${item.retailExample || ''}">
      <div class="glossary-card__head">
        <span class="glossary-card__cat">${item.category}</span>
        <button type="button" class="glossary-copy-anchor" data-glossary-copy="${SITE_CONFIG.baseUrl}${item.dedicatedPath || `/glossario/#${item.id}`}" aria-label="Copiar link direto para o termo ${item.term}"># Link direto</button>
      </div>
      <h2 class="glossary-card__term"><a href="${item.dedicatedPath || `#${item.id}`}" class="glossary-term-anchor">${item.term}</a></h2>
      <p class="glossary-card__short">${item.shortDefinition}</p>
      ${item.legalBasis ? `<p class="glossary-card__legal"><strong>Base legal:</strong> ${item.legalBasis}</p>` : ''}
      <p class="glossary-card__detail">${item.detailedDefinition}</p>
      ${item.retailExample ? `<p class="glossary-card__example"><strong>Exemplo prático no varejo:</strong> ${item.retailExample}</p>` : ''}
      <div class="glossary-card__links">
        <span class="glossary-links-label">Aplicação prática:</span>
        ${item.dedicatedPath ? `<a href="${item.dedicatedPath}" class="glossary-dedicated-link"><strong>Guia completo do termo →</strong></a>` : ''}
        <a href="${item.relatedArticlePath}">${item.relatedArticleLabel} →</a>
        <a href="${item.relatedServicePath}">${item.relatedServiceLabel} →</a>
        ${item.externalUrl ? `<a href="${item.externalUrl}" target="_blank" rel="noopener noreferrer">Fonte oficial ↗</a>` : ''}
      </div>
    </article>
  `).join('');

  const featuredTermsHtml = GLOSSARY_DEDICATED_TERMS.map((tp) => {
    const base = GLOSSARY_TERMS.find((t) => t.id === tp.termId);
    return `
      <a href="${tp.path}" class="card glossary-pillar-card">
        <span class="glossary-card__cat">Página dedicada</span>
        <h3>${base ? base.term : tp.h1}</h3>
        <p>${base ? base.shortDefinition : tp.description}</p>
        <span class="card-link">Ler definição aprofundada <span aria-hidden="true">→</span></span>
      </a>`;
  }).join('');

  return `
    ${renderEditorialHero({
      slug: 'hero-glossario',
      alt: 'Biblioteca de referência executiva sobre regulamentação SPA/MF e promoções comerciais',
      extraClasses: 'glossary-hero',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Definições técnicas completas, fundamentação na Lei nº 5.768/71 e exemplos práticos no varejo sobre Secretaria de Prêmios e Apostas (SPA/MF), Taxa GRU, SCPC, campanhas coletivas, comunitárias, gamificação no PDV e adimplência premiada.
        </p>
        ${renderTimeStampBar(GLOSSARY_PUBLISHED_AT, GLOSSARY_UPDATED_AT, `${GLOSSARY_TERMS.length} termos aprofundados`)}
        <div class="glossary-search-bar">
          <label for="glossary-search" class="sr-only">Buscar conceito no glossário</label>
          <input type="search" id="glossary-search" class="glossary-search-input" data-glossary-search placeholder="Buscar termo (ex.: SPA/MF, GRU, Comunitária, Adimplência, LGPD)...">
        </div>
        <div class="glossary-alpha-nav" role="group" aria-label="Filtrar termos por letra inicial">
          <button type="button" class="glossary-alpha-link is-active" data-glossary-alpha="ALL" aria-pressed="true">Todos (${GLOSSARY_TERMS.length})</button>
          ${letters.map((l) => `<button type="button" class="glossary-alpha-link" data-glossary-alpha="${l}" aria-pressed="false">${l}</button>`).join('')}
        </div>`
    })}

    <section class="section surface-warm" aria-labelledby="termos-mais-buscados-titulo">
      <div class="container">
        <div class="section-header" style="margin-bottom: 1.5rem;">
          <div>
            <h2 id="termos-mais-buscados-titulo">Guias individuais dos 4 termos mais buscados</h2>
          </div>
          <p class="section-lede">Páginas dedicadas com base legal detalhada, checklists práticos e perguntas frequentes sobre as principais dúvidas da regulamentação promocional.</p>
        </div>
        <div class="cards-grid cards-grid--2">
          ${featuredTermsHtml}
        </div>
      </div>
    </section>

    <section class="section surface-light">
      <div class="container">
        <div class="blog-hub-tools">
          <p class="blog-hub-count" data-glossary-count>${GLOSSARY_TERMS.length} termos encontrados</p>
          <a href="/atualizacoes-spa-mf/" class="btn btn--outline btn--sm">Ver atualizações da SPA/MF <span aria-hidden="true">→</span></a>
          <a href="/blog/" class="btn btn--outline btn--sm">Explorar os ${BLOG_POSTS.length} artigos do Blog <span aria-hidden="true">→</span></a>
        </div>

        <p class="glossary-empty" data-glossary-empty hidden>Nenhum termo corresponde ao filtro digitado. Limpe a busca ou selecione "Todos" acima.</p>

        <div class="glossary-grid">
          ${cardsHtml}
        </div>

        <div class="glossary-faq-wrap">
          <h2>Dúvidas frequentes sobre definições da SPA/MF e promoções comerciais</h2>
          <div class="article-faq">
            ${GLOSSARY_FAQS.map((faq) => `
              <div class="article-faq-item">
                <h3>${faq.question}</h3>
                <p>${faq.answer}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="article-cta-box" style="margin: 0 auto;">
          <h2>Quer aplicar esses mecanismos na prática com segurança jurídica?</h2>
          <p>Simule o retorno do seu segmento na Calculadora de ROI ou converse com os especialistas da PromoClicks.</p>
          <div class="cta-group">
            <a href="/calculadora-roi/" class="btn btn--primary">Simular ROI do meu segmento <span aria-hidden="true">→</span></a>
            <a href="/contato/?assunto=Planejar+Campanha" class="btn btn--outline">Falar com Especialista</a>
          </div>
        </div>
      </div>
    </section>

    ${renderClientLogosTrustStrip({
      title: 'Empresas Atendidas com Conformidade SPA/MF',
      subtitle: 'Operações conduzidas com rigor documental e validação antifraude.',
      light: true
    })}
  `;
}

export function getGlossaryTermPageContent(slug) {
  const termPage = getDedicatedGlossaryTermBySlug(slug);
  if (!termPage) return '';
  const termData = GLOSSARY_TERMS.find((t) => t.id === termPage.termId);
  const siblingTerms = GLOSSARY_DEDICATED_TERMS.filter((t) => t.slug !== slug);

  return `
    ${renderEditorialHero({
      slug: 'hero-glossario',
      alt: `Guia de referência do Glossário PromoClicks sobre ${termData ? termData.term : termPage.h1}`,
      extraClasses: 'glossary-hero',
      bodyHtml: `
        <h1>${termPage.h1}</h1>
        <p class="lead">${termPage.lead}</p>
        ${renderTimeStampBar(termPage.publishedAt, termPage.updatedAt, `Revisão editorial: ${SITE_CONFIG.ceo.name}`)}
        <div class="cta-group cta-group--centered">
          <a href="${termData ? termData.relatedArticlePath : '/blog/'}" class="btn btn--primary">${termData ? termData.relatedArticleLabel : 'Ler artigos do Blog'} <span aria-hidden="true">→</span></a>
          <a href="/glossario/" class="btn btn--secondary">Ver todos os ${GLOSSARY_TERMS.length} termos</a>
        </div>`
    })}

    <section class="section surface-light">
      <div class="container glossary-term-container">
        <div class="article-takeaways">
          <h2>Definição direta e base legal</h2>
          <p><strong>${termData ? termData.shortDefinition : termPage.description}</strong></p>
          ${termData && termData.legalBasis ? `<p><strong>Base legal:</strong> ${termData.legalBasis}</p>` : ''}
          ${termData && termData.detailedDefinition ? `<p>${termData.detailedDefinition}</p>` : ''}
          ${termData && termData.retailExample ? `<p><strong>Exemplo prático no varejo:</strong> ${termData.retailExample}</p>` : ''}
        </div>

        <div class="card" style="margin-bottom: 2rem;">
          <h2>Pontos essenciais para gestores e lojistas</h2>
          <ul class="check-list">
            ${termPage.checklist.map((item) => `<li>${item}</li>`).join('\n            ')}
          </ul>
        </div>

        <div class="article-prose">
          ${termPage.sections
            .map(
              (sec) => `
          <h2>${sec.heading}</h2>
          ${sec.bodyHtml}`
            )
            .join('\n')}
        </div>

        <div class="glossary-faq-wrap" style="margin-top: 2.25rem;">
          <h2>Perguntas frequentes sobre ${termData ? termData.term : termPage.h1}</h2>
          <div class="article-faq">
            ${termPage.faqs
              .map(
                (faq) => `
              <div class="article-faq-item">
                <h3>${faq.question}</h3>
                <p>${faq.answer}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="card" style="margin-top: 2rem;">
          <h2>Outros termos aprofundados no Glossário PromoClicks</h2>
          <div class="cta-group" style="margin-top: 1rem;">
            ${siblingTerms
              .map((s) => `<a href="${s.path}" class="btn btn--outline btn--sm">${s.slug === 'spa-mf' ? 'SPA/MF' : s.slug === 'taxa-gru' ? 'Taxa GRU' : s.slug === 'scpc' ? 'SCPC' : 'Adimplência Premiada'} <span aria-hidden="true">→</span></a>`)
              .join('\n            ')}
            <a href="/atualizacoes-spa-mf/" class="btn btn--outline btn--sm">Atualizações da SPA/MF <span aria-hidden="true">→</span></a>
            <a href="/glossario/" class="btn btn--outline btn--sm">← Glossário completo (${GLOSSARY_TERMS.length} termos)</a>
            ${termData && termData.externalUrl ? `<a href="${termData.externalUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Consultar fonte oficial ↗</a>` : ''}
          </div>
        </div>

        <div class="article-cta-box" style="margin: 2.25rem auto 0;">
          <h2>Precisa estruturar sua promoção dentro da Lei nº 5.768/71?</h2>
          <p>Compare modelos coletivos e exclusivos ou simule o retorno estimado na Calculadora de ROI da PromoClicks.</p>
          <div class="cta-group">
            <a href="/contato/?assunto=Planejar+Campanha" class="btn btn--primary">Solicitar proposta comercial <span aria-hidden="true">→</span></a>
            <a href="/calculadora-roi/" class="btn btn--outline">Abrir Calculadora de ROI <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}
