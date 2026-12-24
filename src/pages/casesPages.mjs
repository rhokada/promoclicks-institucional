/**
 * PromoClicks — Catálogo de cases e páginas individuais de case
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG } from '../config/siteConfig.mjs';
import { CLIENT_LOGOS } from '../config/blogConfig.mjs';
import {
  CASES_CATALOG,
  getCaseBySlug,
  getCaseDates,
  getCaseResultsTableRows
} from '../config/casesConfig.mjs';
import { CASE_DECISION_NOTES } from '../config/casesGovernance.mjs';
import { renderClientLogosTrustStrip, getCaseSectorForSegment, DOCUMENTED_METRIC_CASE_IDS } from '../components/layoutComponents.mjs';
import { renderTimeStampBar, renderBenefitIcon, renderEditorialHero } from './pageHelpers.mjs';

export function getCasesContent() {
  const h1 = SITE_CONFIG.routes['/cases/'].h1;
  return `
    <!-- Hero Cases -->
    ${renderEditorialHero({
      slug: 'cases-sucesso-crescimento-comercial',
      alt: 'Equipe executiva celebrando resultados comerciais auditados e crescimento de vendas no varejo',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Conheça operações promocionais realizadas com foco em conformidade perante a SPA/MF e mensuração clara de funil: <strong>Urbano Alimentos</strong> (180 mil usuários únicos e 91 mil cadastros em 3 meses), <strong>Ultrafarma</strong> (163 mil acessos e 101 mil clientes cadastrados em 3 meses) e <strong>SIG Combibloc</strong>.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/contato/?assunto=Campanha+Exclusiva" class="btn btn--primary">Planejar campanha para minha marca ou loja <span aria-hidden="true">→</span></a>
            <a href="/servicos/" class="btn btn--secondary">Conhecer Soluções PromoClicks</a>
          </div>`
    })}

    <!-- Faixa de Marcas com Filtros Separados por Objetivo e Setor -->
    ${renderClientLogosTrustStrip({
      title: `Catálogo completo: ${CASES_CATALOG.length} marcas e operações realizadas`,
      subtitle: 'Filtre separadamente por objetivo comercial e por setor. Cada card sinaliza se exibe métricas documentadas ou arquitetura e mecânica aplicada.',
      light: true,
      enableFilter: true,
      enableSectorFilter: true
    })}

    <!-- Nota Metodológica Obrigatória -->
    <section class="section surface-light" style="padding-bottom: 1.5rem;">
      <div class="container">
        <div class="notice-banner" role="region" aria-label="Nota metodológica sobre métricas dos cases">
          <strong>Nota Metodológica — Distinção entre Acessos, Usuários Únicos e Cadastros</strong>
          Os totais apresentados abaixo refletem operações registradas em janelas de 3 meses e separam métricas de alcance/tráfego (como acessos e usuários únicos) de cadastros efetivados na promoção. Taxas percentuais compostas e variações de vendas só são publicadas quando acompanhadas de definição matemática, base comparável e período formalmente validados.
        </div>
      </div>
    </section>

    <!-- Cases Reais e Indicadores Verificados -->
    <section class="section surface-light" style="padding-top: 1rem;">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Cases Desafiadores e Indicadores Documentados</h2>
          </div>
          <p class="section-lede">
            Observe como mecânicas promocionais claras, tecnologia proprietária e governança jurídica SPA/MF sustentam operações de alto volume no varejo e na indústria.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card card--featured">
            <h3>Urbano Alimentos</h3>
            <p>
              Campanha promocional de abrangência nacional com foco em atração de visitantes para o ambiente digital e registro de participantes e cupons fiscais.
            </p>
            <div class="case-detail-block">
              <span class="case-detail-label">Desafio</span>
              <p class="case-detail-text">Realizar uma promoção comercial de grande escala durante o período desafiador da pandemia de COVID-19.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Ações</span>
              <p class="case-detail-text">Integração da campanha com mídias digitais, lives e shows digitais, engajando os consumidores no ambiente online.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Resultados registrados</span>
              <p class="case-detail-text">180 mil usuários únicos no ambiente digital e 91 mil cadastros concluídos em janela de 3 meses (serviço: <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas</a>).</p>
            </div>
            <a href="/cases/urbano-alimentos/" class="card-link" style="margin-top: 1rem;">Ver análise completa do case Urbano <span aria-hidden="true">→</span></a>
          </article>

          <article class="card">
            <h3>Ultrafarma</h3>
            <p>
              Ação promocional orientada ao engajamento no varejo farmacêutico e integração com os canais digitais de compra.
            </p>
            <div class="case-detail-block">
              <span class="case-detail-label">Desafio</span>
              <p class="case-detail-text">Ampliar o engajamento promocional da marca nos canais digitais de compra.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Ações</span>
              <p class="case-detail-text">Aplicação de mecânica de gamificação com roleta digital interativa integrada à jornada de participação.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Resultados registrados</span>
              <p class="case-detail-text">163 mil acessos ao ambiente da campanha e 101 mil clientes cadastrados em janela de 3 meses (métricas de acesso e cadastro separadas; variação comercial de vendas sujeita a verificação por canal).</p>
            </div>
            <a href="/cases/ultrafarma/" class="card-link" style="margin-top: 1rem;">Ver análise completa do case Ultrafarma <span aria-hidden="true">→</span></a>
          </article>

          <article class="card">
            <h3>SIG (Embalagens Longa Vida)</h3>
            <p>
              Projeto pioneiro conectando inovação industrial, tecnologia de validação promocional e rastreamento unitário de produtos.
            </p>
            <div class="case-detail-block">
              <span class="case-detail-label">Desafio</span>
              <p class="case-detail-text">Lançar uma promoção utilizando inovação desenvolvida pela SIG: rastreamento total da cadeia de produção de cada unidade de leite longa-vida, do mercado até a casa do consumidor.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Ações</span>
              <p class="case-detail-text">Desenvolvimento de integrações na arquitetura do sistema promocional PromoClicks para validação ponta a ponta de códigos únicos.</p>
            </div>
            <div class="case-detail-block">
              <span class="case-detail-label">Resultados registrados</span>
              <p class="case-detail-text">Rastreabilidade operacional dos códigos na cadeia produtiva e captura estruturada de dados de participação (serviço: <a href="/servicos/inteligencia-de-dados/" style="text-decoration: underline;">Inteligência de Dados</a>).</p>
            </div>
            <a href="/cases/sig-combibloc/" class="card-link" style="margin-top: 1rem;">Ver análise completa do case SIG <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </div>
    </section>

    <!-- Metodologia de Avaliação de Campanhas -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Como avaliamos uma campanha promocional no seu negócio.</h2>
          </div>
          <p>
            Seja uma campanha coletiva ou uma operação exclusiva, organizamos a leitura em três níveis distintos para evitar confusão entre tráfego e compra validada.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card">
            <h3>A comunicação atraiu atenção dos clientes?</h3>
            <p>Medimos acessos e leituras de QR Code na página dedicada da loja (ex.: <code>natalpremiado.promoclicks.com.br/SUALOJA</code>) sem misturar tráfego bruto com clientes únicos.</p>
          </article>
          <article class="card">
            <h3>Quantos consumidores concluíram o cadastro?</h3>
            <p>Contabilizamos cadastros individuais concluídos com consentimento LGPD ao longo da vigência oficial da ação.</p>
          </article>
          <article class="card">
            <h3>Qual foi o volume de cupons fiscais validados?</h3>
            <p>Analisamos comprovantes fiscais válidos registrados e o cumprimento das regras de premiação aprovadas pela SPA/MF.</p>
          </article>
        </div>

        <div class="cta-group" style="margin-top: 2.25rem;">
          <a href="/servicos/campanhas-exclusivas/" class="btn btn--primary">Conhecer Campanhas Exclusivas <span aria-hidden="true">→</span></a>
          <a href="/contato/?assunto=Campanha+Exclusiva" class="btn btn--outline">Solicitar apresentação comercial</a>
        </div>
      </div>
    </section>

    <!-- Índice Completo dos Cases Individuais -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Explore os ${CASES_CATALOG.length} cases individuais por marca</h2>
          </div>
          <p class="section-lede">
            Acesse a página dedicada de cada empresa para conhecer o segmento atendido, os banners oficiais das campanhas, a solução PromoClicks aplicada e os critérios de governança regulatória.
          </p>
        </div>

        <p class="clients-filter-status" data-cases-catalog-status hidden aria-live="polite" style="margin-bottom: 1.25rem;"></p>

        <div class="case-portfolio-grid" data-cases-catalog-sync>
          ${CASES_CATALOG.map((item) => {
            const thumb = item.banners && item.banners[0];
            const logoMeta = CLIENT_LOGOS.find((c) => c.casePath === `/cases/${item.slug}/`);
            const filterList = logoMeta && Array.isArray(logoMeta.filterTags) ? logoMeta.filterTags.join(' ') : '';
            const sector = getCaseSectorForSegment((logoMeta && logoMeta.segment) || item.segment);
            const hasMetrics = Boolean(logoMeta && DOCUMENTED_METRIC_CASE_IDS.has(logoMeta.id));
            const evidenceBadge = hasMetrics
              ? '<span class="client-evidence-badge client-evidence-badge--metrics" style="align-self: flex-start; margin-bottom: 0.35rem;">Métricas documentadas</span>'
              : '<span class="client-evidence-badge" style="align-self: flex-start; margin-bottom: 0.35rem;">Arquitetura e mecânica</span>';
            return `
          <article class="case-portfolio-card" data-case-filters="${filterList}" data-case-sector="${sector.id}">
            ${thumb ? `<div class="case-portfolio-thumb">
              <picture>
                <source srcset="/assets/images/cases/${thumb.slug}-480w.webp 480w, /assets/images/cases/${thumb.slug}-800w.webp 800w" sizes="(max-width: 720px) 100vw, 340px" type="image/webp">
                <img src="/assets/images/cases/${thumb.slug}.jpg" alt="${thumb.alt}" width="${thumb.width}" height="${thumb.height}" loading="lazy" decoding="async" class="case-portfolio-thumb__img">
              </picture>
            </div>` : ''}
            <div class="case-portfolio-body">
              <div class="case-portfolio-logo">
                <picture>
                  <source srcset="${item.logoImage}" type="image/webp">
                  <img src="${item.logoImage.replace('.webp', '.png')}" alt="Logotipo ${item.brandName}" width="${item.logoWidth}" height="${item.logoHeight}" loading="lazy" decoding="async">
                </picture>
              </div>
              ${evidenceBadge}
              <h3>${item.brandName}</h3>
              <p class="case-portfolio-segment">${item.segment}</p>
              <p>${item.markdownSummary}</p>
              <a href="/cases/${item.slug}/" class="card-link" data-track="case_portfolio_click" data-track-label="${item.brandName}">
                Abrir página do case <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>`;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

export function getCasePageContent(slug) {
  const item = getCaseBySlug(slug);
  if (!item) return '';
  const currentIdx = CASES_CATALOG.findIndex((c) => c.slug === slug);
  const nextCase = CASES_CATALOG[(currentIdx + 1) % CASES_CATALOG.length];
  const relatedCases = [1, 2, 3].map((offset) => CASES_CATALOG[(currentIdx + offset) % CASES_CATALOG.length]);
  const metricIcons = ['layers', 'target', 'shield'];
  const banners = Array.isArray(item.banners) ? item.banners : [];
  const hasBanners = banners.length > 0;
  const caseDates = getCaseDates(slug);
  const resultsRows = getCaseResultsTableRows(item);
  const decision = CASE_DECISION_NOTES[slug] || null;
  const decisionSectionHtml = decision
    ? `
    <section class="section ${hasBanners ? 'surface-light' : 'surface-warm'}" id="decisoes-operacionais">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>${decision.title}</h2>
          </div>
          <p class="section-lede">${decision.intro}</p>
        </div>
        ${Array.isArray(decision.rows) && Array.isArray(decision.columns)
          ? `<div class="table-wrapper">
          <table class="comparison-table">
            <thead>
              <tr>${decision.columns.map((c) => `<th scope="col">${c}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${decision.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('\n              ')}
            </tbody>
          </table>
        </div>`
          : ''}
        ${Array.isArray(decision.steps)
          ? `<div class="card">
          <ul class="check-list">
            ${decision.steps.map((step) => `<li>${step}</li>`).join('\n            ')}
          </ul>
        </div>`
          : ''}
        ${decision.note
          ? `<div class="notice-banner" role="note" style="margin-top: 1.25rem;">${decision.note}</div>`
          : ''}
      </div>
    </section>`
    : '';

  return `
    ${renderEditorialHero({
      slug: item.heroImageSlug,
      alt: item.heroImageAlt,
      bodyHtml: `
          <div class="case-hero-brand-pill">
            <picture>
              <source srcset="${item.logoImage}" type="image/webp">
              <img
                src="${item.logoImage.replace('.webp', '.png')}"
                alt="Logotipo oficial ${item.brandName}"
                width="${item.logoWidth}"
                height="${item.logoHeight}"
                loading="eager"
                decoding="async"
                class="case-hero-logo">
            </picture>
          </div>
          <h1>${item.h1}</h1>
          <p class="lead">${item.lead}</p>
          ${renderTimeStampBar(caseDates.publishedAt, caseDates.updatedAt, `${item.segment} · ${item.serviceName}`)}
          <div class="cta-group cta-group--centered">
            <a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" class="btn btn--primary">Solicitar proposta para minha marca <span aria-hidden="true">→</span></a>
            <a href="${item.servicePath}" class="btn btn--secondary">Conhecer ${item.serviceName}</a>
          </div>`
    })}

    <section class="section surface-light" id="resultados-em-numeros" aria-labelledby="resultados-numeros-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="resultados-numeros-titulo">Resultados e dados operacionais em números — ${item.brandName}</h2>
          </div>
          <p class="section-lede">
            Síntese estruturada da operação promocional para <strong>${item.brandName}</strong>, separando indicadores quantitativos públicos, entregáveis operacionais e limites de confidencialidade (NDA).
          </p>
        </div>

        <div class="table-wrapper">
          <table class="comparison-table case-results-table">
            <thead>
              <tr>
                <th scope="col">Dimensão da Operação</th>
                <th scope="col">Dado / Entregável Documentado</th>
                <th scope="col">Contexto e Limite Metodológico</th>
              </tr>
            </thead>
            <tbody>
              ${resultsRows
                .map(
                  (r) => `
              <tr>
                <th scope="row">${r.indicator}</th>
                <td><strong>${r.value}</strong></td>
                <td>${r.detail}</td>
              </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Arquitetura promocional e pilares aplicados</h2>
          </div>
          <p class="section-lede">
            Operação estruturada na solução <strong>${item.serviceName}</strong> para o segmento de <strong>${item.segment}</strong>, com foco em aderência comercial e segurança jurídica perante a SPA/MF.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          ${item.featuredMetrics
            .map(
              (m, idx) => `
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon(metricIcons[idx % metricIcons.length])}</div>
            <h3>${m.value}</h3>
            <p>${m.note}</p>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    ${hasBanners ? `<section class="section surface-light case-banners-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Peças e Banners Promocionais da Campanha</h2>
          </div>
          <p class="section-lede">
            Material promocional aplicado na divulgação da campanha da <strong>${item.brandName}</strong>, acompanhado do desafio comercial e dos resultados alcançados em operação.
          </p>
        </div>

        <div class="case-banners-grid${banners.length === 1 ? ' case-banners-grid--single' : ''}">
          ${banners
            .map(
              (banner) => `
          <article class="case-banner-card">
            <div class="case-banner-card__media">
              <picture>
                <source srcset="/assets/images/cases/${banner.slug}-480w.webp 480w, /assets/images/cases/${banner.slug}-800w.webp 800w, /assets/images/cases/${banner.slug}-1200w.webp 1200w" sizes="(max-width: 760px) 100vw, ${banners.length === 1 ? '920px' : '560px'}" type="image/webp">
                <img src="/assets/images/cases/${banner.slug}.jpg" alt="${banner.alt}" width="${banner.width}" height="${banner.height}" loading="lazy" decoding="async" class="case-banner-card__img">
              </picture>
            </div>
            <div class="case-banner-card__body">
              <h3 class="case-banner-card__title">${banner.title}</h3>
              <p class="case-banner-card__detail"><strong>Desafio:</strong> ${banner.challenge}</p>
              <p class="case-banner-card__detail"><strong>Resultados:</strong> ${banner.result}</p>
            </div>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>` : ''}

    <section class="section ${hasBanners ? 'surface-warm' : 'surface-light'}">
      <div class="container">
        <div class="cards-grid cards-grid--2">
          <article class="card card--featured">
            <h2>${item.challengeTitle}</h2>
            <ul class="check-list">
              ${item.challengeItems.map((li) => `<li>${li}</li>`).join('\n              ')}
            </ul>
          </article>

          <article class="card">
            <h2>${item.evidenceTitle}</h2>
            <ul class="check-list">
              ${item.evidenceItems.map((li) => `<li>${li}</li>`).join('\n              ')}
            </ul>
          </article>
        </div>

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/cases/" class="btn btn--outline">← Voltar para todos os cases</a>
          <a href="/cases/${nextCase.slug}/" class="btn btn--outline">Ver próximo case: ${nextCase.brandName} →</a>
          <a href="/calculadora-roi/" class="btn btn--primary">Simular ROI do meu segmento →</a>
        </div>
      </div>
    </section>
    ${decisionSectionHtml}

    <section class="section ${hasBanners ? 'surface-warm' : 'surface-light'}">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Conheça outros cases do portfólio por marca</h2>
          </div>
          <p class="section-lede">
            Navegue pelas operações individuais realizadas em varejo, indústria de consumo, cooperativismo e iniciativas sociais.
          </p>
        </div>

        <div class="case-portfolio-grid">
          ${relatedCases
            .map(
              (other) => `
          <article class="case-portfolio-card">
            <div class="case-portfolio-logo">
              <picture>
                <source srcset="${other.logoImage}" type="image/webp">
                <img src="${other.logoImage.replace('.webp', '.png')}" alt="Logotipo ${other.brandName}" width="${other.logoWidth}" height="${other.logoHeight}" loading="lazy" decoding="async">
              </picture>
            </div>
            <h3>${other.brandName}</h3>
            <p class="case-portfolio-segment">${other.segment}</p>
            <p>${other.markdownSummary}</p>
            <a href="/cases/${other.slug}/" class="card-link">Abrir case ${other.brandName} <span aria-hidden="true">→</span></a>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
