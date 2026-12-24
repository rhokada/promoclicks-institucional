/**
 * PromoClicks — Central de Atualizações da SPA/MF (/atualizacoes-spa-mf/)
 *
 * Progressive enhancement: todo o acervo é renderizado no HTML estático (linha do tempo,
 * tabela-resumo e FAQ). O JavaScript apenas filtra, conta, copia links e exporta CSV.
 * Fonte única dos dados: src/config/spaUpdatesConfig.mjs.
 */

import { SITE_CONFIG } from '../config/siteConfig.mjs';
import {
  SPA_UPDATES,
  SPA_SCOPES,
  SPA_TYPES,
  SPA_STATUSES,
  SPA_IMPACT_LEVELS,
  SPA_UPDATES_PUBLISHED_AT,
  SPA_UPDATES_REVIEWED_AT,
  SPA_OFFICIAL_SOURCES,
  SPA_FEED_PATH,
  getSpaUpdatesSorted,
  getSpaUpdateYear,
  getSpaUpdateScopes,
  getSpaLabel
} from '../config/spaUpdatesConfig.mjs';
import { formatIsoDatePtBr, renderTimeStampBar, renderEditorialHero, renderPageFaqSection } from './pageHelpers.mjs';

const ROUTE_KEY = '/atualizacoes-spa-mf/';

const escapeAttr = (value) =>
  String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

function renderTime(isoDate) {
  return `<time datetime="${isoDate}">${formatIsoDatePtBr(isoDate)}</time>`;
}

function renderFilterGroup({ label, attr, options, total }) {
  const buttons = [
    `<button type="button" class="spa-chip is-active" data-spa-filter="${attr}" data-spa-value="todos" aria-pressed="true">Todos <span class="spa-chip__count">${total}</span></button>`,
    ...options.map(
      (opt) =>
        `<button type="button" class="spa-chip" data-spa-filter="${attr}" data-spa-value="${opt.id}" aria-pressed="false">${opt.label} <span class="spa-chip__count">${opt.count}</span></button>`
    )
  ].join('\n              ');

  return `
          <div class="spa-filter-group">
            <span class="spa-filter-group__label" id="spa-filter-${attr}-label">${label}</span>
            <div class="spa-chip-row" role="group" aria-labelledby="spa-filter-${attr}-label">
              ${buttons}
            </div>
          </div>`;
}

function renderUpdateCard(item) {
  const scopes = getSpaUpdateScopes(item);
  const year = getSpaUpdateYear(item);
  const typeLabel = getSpaLabel(SPA_TYPES, item.type);
  const statusLabel = getSpaLabel(SPA_STATUSES, item.status);
  const impactLabel = getSpaLabel(SPA_IMPACT_LEVELS, item.impactLevel);
  const directLink = `${SITE_CONFIG.baseUrl}${ROUTE_KEY}#${item.id}`;
  const searchIndex = [
    item.number,
    item.title,
    typeLabel,
    scopes.map((s) => getSpaLabel(SPA_SCOPES, s)).join(' '),
    statusLabel,
    year,
    item.plainSummary,
    item.practicalImpactForRetail,
    (item.keywords || []).join(' ')
  ].join(' ');

  const scopeBadges = scopes
    .map((s) => `<span class="spa-badge spa-badge--${s}">${getSpaLabel(SPA_SCOPES, s)}</span>`)
    .join('\n          ');

  const effectiveHtml = item.effectiveAt
    ? ` <span aria-hidden="true">·</span> Em vigor desde ${renderTime(item.effectiveAt)}`
    : '';
  const statusNoteHtml = item.statusNote ? `<p class="spa-update-card__status-note"><strong>Situação:</strong> ${item.statusNote}</p>` : '';

  const relatedHtml = (item.relatedPromoClicksPaths || [])
    .map((rel) => `<a href="${rel.path}">${rel.label} <span aria-hidden="true">→</span></a>`)
    .join('\n          ');

  return `
      <article id="${item.id}" class="spa-update-card" data-spa-item data-spa-scope="${scopes.join(' ')}" data-spa-type="${item.type}" data-spa-year="${year}" data-spa-status="${item.status}" data-spa-search="${escapeAttr(searchIndex)}">
        <div class="spa-update-card__head">
          <div class="spa-update-card__badges">
          ${scopeBadges}
          <span class="spa-badge spa-badge--type">${typeLabel}</span>
          <span class="spa-badge spa-badge--status-${item.status}">${statusLabel}</span>
          </div>
          <button type="button" class="glossary-copy-anchor spa-copy-link" data-glossary-copy="${directLink}" aria-label="Copiar link direto para ${escapeAttr(item.number)}"># Link direto</button>
        </div>
        <h4 class="spa-update-card__number"><a href="#${item.id}" class="glossary-term-anchor">${item.number}</a></h4>
        <p class="spa-update-card__meta">
          ${item.dateKind === 'assinatura' ? 'Assinada em' : 'Publicada em'} ${renderTime(item.publishedAt)}${effectiveHtml}
          <span aria-hidden="true">·</span> Relevância para o varejo: <strong>${impactLabel}</strong>
        </p>
        <p class="spa-update-card__title">${item.title}</p>
        <p class="spa-update-card__summary">${item.plainSummary}</p>
        ${statusNoteHtml}
        <p class="spa-update-card__impact"><strong>Impacto prático para lojistas, marcas e agências:</strong> ${item.practicalImpactForRetail}</p>
        <div class="spa-update-card__links">
          <a href="${item.officialUrl}" target="_blank" rel="noopener noreferrer" class="spa-official-link">Texto oficial (${item.officialSourceLabel}) <span aria-hidden="true">↗</span></a>
          ${relatedHtml}
        </div>
        <p class="spa-update-card__verified">Fonte oficial conferida em ${renderTime(item.lastVerifiedAt)}</p>
      </article>`;
}

function renderTimeline(sorted) {
  const years = [...new Set(sorted.map(getSpaUpdateYear))];
  return years
    .map((year) => {
      const items = sorted.filter((item) => getSpaUpdateYear(item) === year);
      return `
    <section class="spa-year-group" data-spa-year-group="${year}" aria-labelledby="spa-ano-${year}">
      <h3 class="spa-year-group__title" id="spa-ano-${year}"><span class="spa-year-group__dot" aria-hidden="true"></span>${year} <span class="spa-year-group__count">${items.length} ${items.length === 1 ? 'ato' : 'atos'}</span></h3>
      <div class="spa-year-group__items">
        ${items.map(renderUpdateCard).join('\n')}
      </div>
    </section>`;
    })
    .join('\n');
}

function renderSummaryTable(sorted) {
  const rows = sorted
    .map((item) => {
      const scopes = getSpaUpdateScopes(item);
      return `
              <tr data-spa-row data-spa-scope="${scopes.join(' ')}" data-spa-type="${item.type}" data-spa-year="${getSpaUpdateYear(item)}" data-spa-status="${item.status}" data-spa-ref="${item.id}">
                <th scope="row"><a href="#${item.id}">${item.number}</a></th>
                <td>${getSpaLabel(SPA_TYPES, item.type)}</td>
                <td>${scopes.map((s) => getSpaLabel(SPA_SCOPES, s)).join(' + ')}</td>
                <td>${renderTime(item.publishedAt)}</td>
                <td>${getSpaLabel(SPA_STATUSES, item.status)}</td>
                <td><a href="${item.officialUrl}" target="_blank" rel="noopener noreferrer">${item.officialSourceLabel} <span aria-hidden="true">↗</span></a></td>
              </tr>`;
    })
    .join('');

  return `
          <div class="table-wrapper spa-table-wrap" tabindex="0" role="region" aria-label="Tabela-resumo das normas da SPA/MF (role horizontalmente em telas pequenas)">
            <table class="comparison-table spa-summary-table" data-spa-table>
              <caption class="sr-only">Resumo dos atos normativos: número, tipo, escopo, data de publicação, situação e fonte oficial</caption>
              <thead>
                <tr>
                  <th scope="col">Ato normativo</th>
                  <th scope="col">Tipo</th>
                  <th scope="col">Escopo</th>
                  <th scope="col">Publicação</th>
                  <th scope="col">Situação</th>
                  <th scope="col">Fonte oficial</th>
                </tr>
              </thead>
              <tbody>${rows}
              </tbody>
            </table>
          </div>`;
}

function renderScopeComparison(sorted) {
  const keyActs = (scopeId) =>
    sorted
      .filter((item) => item.scope === scopeId && item.impactLevel === 'alta')
      .sort((a, b) => a.publishedAt.localeCompare(b.publishedAt))
      .map((item) => `<li><a href="#${item.id}">${item.number}</a> — ${item.shortRole}</li>`)
      .join('\n              ');

  return `
        <div class="spa-compare-grid">
          <div class="card spa-compare-card spa-compare-card--promo">
            <span class="spa-badge spa-badge--promocoes-comerciais">Promoções comerciais</span>
            <h3>Sorteio, concurso, vale-brinde e operação assemelhada</h3>
            <p>Distribuição gratuita de prêmios a título de propaganda, feita por empresas para vender mais. É o que lojistas, marcas e agências fazem quando lançam uma campanha com premiação.</p>
            <ul class="check-list">
              ${keyActs('promocoes-comerciais')}
            </ul>
          </div>
          <div class="card spa-compare-card spa-compare-card--bets">
            <span class="spa-badge spa-badge--apostas-quota-fixa">Apostas de quota fixa</span>
            <h3>Bets, apostas esportivas e jogos on-line</h3>
            <p>Atividade em que a pessoa coloca um valor em risco na expectativa de um prêmio definido por fator de multiplicação. Dependia de autorização própria de operador, está proibida desde a MP nº 1.394/2026 e <strong>não se confunde</strong> com promoção comercial no varejo.</p>
            <ul class="check-list">
              ${keyActs('apostas-quota-fixa')}
            </ul>
          </div>
        </div>`;
}

export function getAtualizacoesSpaMfContent() {
  const route = SITE_CONFIG.routes[ROUTE_KEY];
  const sorted = getSpaUpdatesSorted();
  const total = sorted.length;
  const countBy = (predicate) => sorted.filter(predicate).length;
  const promoCount = countBy((item) => getSpaUpdateScopes(item).includes('promocoes-comerciais'));

  const scopeOptions = SPA_SCOPES.map((s) => ({
    ...s,
    count: countBy((item) => getSpaUpdateScopes(item).includes(s.id))
  })).filter((s) => s.count > 0);
  const typeOptions = SPA_TYPES.map((t) => ({ ...t, count: countBy((item) => item.type === t.id) })).filter((t) => t.count > 0);
  const statusOptions = SPA_STATUSES.map((s) => ({ ...s, count: countBy((item) => item.status === s.id) })).filter((s) => s.count > 0);
  const yearOptions = [...new Set(sorted.map(getSpaUpdateYear))].map((year) => ({
    id: year,
    label: year,
    count: countBy((item) => getSpaUpdateYear(item) === year)
  }));

  const sourcesHtml = SPA_OFFICIAL_SOURCES.map(
    (src) =>
      `<li><a href="${src.url}" target="_blank" rel="noopener noreferrer">${src.label} <span aria-hidden="true">↗</span></a> — ${src.description}</li>`
  ).join('\n              ');

  return `
    ${renderEditorialHero({
      slug: 'blog-regulamentacao-spa-compliance',
      alt: 'Mesa de trabalho com documentos regulatórios de promoções comerciais e conformidade perante a SPA/MF',
      extraClasses: 'glossary-hero spa-updates-hero',
      bodyHtml: `
        <h1>${route.h1}</h1>
        <p class="lead">
          Acervo de ${total} atos normativos ligados à Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF), cada um com link direto para o texto oficial. A central separa o que vale para <strong>promoções comerciais</strong> (Lei nº 5.768/71) do que era regra de <strong>apostas de quota fixa</strong> (Lei nº 14.790/23), proibidas pela MP nº 1.394/2026.
        </p>
        ${renderTimeStampBar(SPA_UPDATES_PUBLISHED_AT, SPA_UPDATES_REVIEWED_AT, `${total} atos com fonte oficial conferida`)}
        <div class="spa-mode-toggle" role="group" aria-label="Escolher o recorte das normas exibidas">
          <button type="button" class="spa-mode-toggle__btn" data-spa-mode="promocoes-comerciais" aria-pressed="false">Apenas Promoções Comerciais (Lei 5.768/71) <span class="spa-chip__count">${promoCount}</span></button>
          <button type="button" class="spa-mode-toggle__btn is-active" data-spa-mode="todos" aria-pressed="true">Todas as Normas da SPA/MF <span class="spa-chip__count">${total}</span></button>
        </div>
        <div class="glossary-search-bar spa-search-bar">
          <label for="spa-search" class="sr-only">Buscar norma por número, palavra-chave ou tema</label>
          <input type="search" id="spa-search" class="glossary-search-input" data-spa-search autocomplete="off" placeholder="Buscar norma: 5.768, SCPC, taxa…" aria-describedby="spa-search-hint">
          <p class="spa-search-hint" id="spa-search-hint">Busque por número do ato, palavra-chave ou tema, como “prestação de contas”.</p>
        </div>`
    })}

    <section class="section surface-warm" aria-labelledby="spa-resposta-direta-titulo">
      <div class="container">
        <div class="article-takeaways spa-direct-answer">
          <h2 id="spa-resposta-direta-titulo">Qual norma vale para promoção comercial e qual vale para bets?</h2>
          <p><strong>Promoções comerciais com distribuição gratuita de prêmios são regidas pela Lei nº 5.768/1971, pelo Decreto nº 70.951/1972 e pela Portaria SEAE/ME nº 7.638/2022.</strong> As apostas de quota fixa (bets) tinham lei própria, a Lei nº 14.790/2023, e foram proibidas pela Medida Provisória nº 1.394, de 25 de setembro de 2026. As duas matérias ficam sob a mesma secretaria, a SPA/MF, mas têm leis, portarias e sistemas diferentes: uma portaria sobre apostas não cria obrigação para o sorteio de uma loja, e o certificado de autorização de uma promoção nunca permitiu explorar apostas.</p>
        </div>
        ${renderScopeComparison(sorted)}
      </div>
    </section>

    <section class="section surface-light" id="normas" aria-labelledby="spa-normas-titulo" data-spa-root>
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="spa-normas-titulo">Linha do tempo das normas, da mais recente à mais antiga</h2>
          </div>
          <p class="section-lede">Combine os filtros de escopo, tipo de ato, ano e situação. Cada item traz resumo em linguagem direta, impacto prático no varejo e o link do texto oficial.</p>
        </div>

        <div class="spa-filters" aria-label="Filtros das normas">
          ${renderFilterGroup({ label: 'Escopo', attr: 'scope', options: scopeOptions, total })}
          ${renderFilterGroup({ label: 'Tipo de ato', attr: 'type', options: typeOptions, total })}
          ${renderFilterGroup({ label: 'Ano', attr: 'year', options: yearOptions, total })}
          ${renderFilterGroup({ label: 'Situação', attr: 'status', options: statusOptions, total })}
        </div>

        <div class="spa-results-bar">
          <p class="spa-results-count" data-spa-count aria-live="polite">Exibindo ${total} de ${total} atualizações oficiais</p>
          <button type="button" class="btn btn--outline btn--sm spa-clear-btn" data-spa-clear disabled>Limpar filtros</button>
        </div>

        <p class="glossary-empty" data-spa-empty hidden>Nenhuma norma corresponde aos filtros escolhidos. Use “Limpar filtros” ou <a href="/contato/?assunto=Sugest%C3%A3o+de+norma+SPA%2FMF">sugira uma norma que deveria constar aqui</a>.</p>

        <div class="spa-timeline">
          ${renderTimeline(sorted)}
        </div>
      </div>
    </section>

    <section class="section surface-warm" id="tabela-resumo" aria-labelledby="spa-tabela-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="spa-tabela-titulo">Tabela-resumo para consulta rápida</h2>
          </div>
          <p class="section-lede">A tabela acompanha os mesmos filtros da linha do tempo e pode ser exportada em CSV para uso em planilhas e relatórios de compliance.</p>
        </div>
        <div class="spa-table-tools">
          <p class="table-scroll-hint">Deslize a tabela para o lado para ver todas as colunas.</p>
          <button type="button" class="btn btn--outline btn--sm" data-spa-export hidden>Exportar CSV das normas exibidas</button>
        </div>
        ${renderSummaryTable(sorted)}
      </div>
    </section>

    <section class="section surface-light" id="metodologia" aria-labelledby="spa-metodologia-titulo">
      <div class="container">
        <div class="spa-method-grid">
          <div class="card spa-method-card">
            <h2 id="spa-metodologia-titulo">Como esta central é mantida</h2>
            <ul class="check-list">
              <li><strong>Só entra ato com texto oficial conferido.</strong> Cada norma foi aberta no portal oficial indicado e teve número, data e ementa confirmados antes de ser publicada aqui.</li>
              <li><strong>Última revisão editorial:</strong> ${renderTime(SPA_UPDATES_REVIEWED_AT)}, por ${SITE_CONFIG.ceo.name} (${SITE_CONFIG.ceo.jobTitle} da PromoClicks). A data de conferência de cada fonte aparece no próprio item.</li>
              <li><strong>Resumos são editoriais.</strong> Os textos “em linguagem direta” e de “impacto prático” são leitura da PromoClicks para o varejo e não substituem o texto oficial nem orientação jurídica específica.</li>
              <li><strong>Situação do ato:</strong> “Vigente”, “Vigente com alterações” e “Revogada” refletem as notas do texto compilado do Planalto, as revogações expressas encontradas nos atos posteriores deste acervo e a lista de legislação da SPA/MF, na data de conferência. “Aplicação residual” indica ato sem revogação expressa localizada, mas ligado a atividade proibida pela MP nº 1.394/2026.</li>
            </ul>
            <div class="cta-group">
              <a href="/contato/?assunto=Sugest%C3%A3o+de+norma+SPA%2FMF" class="btn btn--primary btn--sm">Enviar dúvida ou sugerir uma norma <span aria-hidden="true">→</span></a>
              <a href="${SPA_FEED_PATH}" class="btn btn--outline btn--sm">Assinar o feed RSS desta central</a>
            </div>
          </div>
          <div class="card spa-method-card">
            <h2>Onde acompanhar as publicações oficiais</h2>
            <ul class="check-list">
              ${sourcesHtml}
            </ul>
          </div>
        </div>
      </div>
    </section>

    ${renderPageFaqSection(ROUTE_KEY, { surface: 'surface-warm' })}

    <section class="section surface-light" aria-labelledby="spa-relacionados-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="spa-relacionados-titulo">Continue pelo cluster regulatório da PromoClicks</h2>
          </div>
          <p class="section-lede">Definições, guias e serviços que aplicam essas normas a campanhas reais no varejo.</p>
        </div>
        <div class="cards-grid cards-grid--3">
          <a href="/glossario/spa-mf/" class="card glossary-pillar-card">
            <span class="glossary-card__cat">Glossário</span>
            <h3>O que é a SPA/MF</h3>
            <p>Competências da secretaria e como ela se relaciona com promoções comerciais.</p>
            <span class="card-link">Ler definição <span aria-hidden="true">→</span></span>
          </a>
          <a href="/glossario/scpc/" class="card glossary-pillar-card">
            <span class="glossary-card__cat">Glossário</span>
            <h3>SCPC</h3>
            <p>O sistema em que o pedido de autorização e a prestação de contas são protocolados.</p>
            <span class="card-link">Ler definição <span aria-hidden="true">→</span></span>
          </a>
          <a href="/glossario/taxa-gru/" class="card glossary-pillar-card">
            <span class="glossary-card__cat">Glossário</span>
            <h3>Taxa de fiscalização (GRU)</h3>
            <p>Como a taxa é calculada sobre o valor dos prêmios e quando é recolhida.</p>
            <span class="card-link">Ler definição <span aria-hidden="true">→</span></span>
          </a>
          <a href="/blog/o-que-e-secretaria-de-premios-e-apostas-spa-mf/" class="card glossary-pillar-card">
            <span class="glossary-card__cat">Artigo pilar</span>
            <h3>Guia da Secretaria de Prêmios e Apostas</h3>
            <p>Papel da SPA/MF explicado para gestores de marketing e lojistas.</p>
            <span class="card-link">Ler artigo <span aria-hidden="true">→</span></span>
          </a>
          <a href="/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/" class="card glossary-pillar-card">
            <span class="glossary-card__cat">Artigo pilar</span>
            <h3>Como funciona a regulamentação de campanhas</h3>
            <p>Etapas do pedido de autorização até a prestação de contas.</p>
            <span class="card-link">Ler artigo <span aria-hidden="true">→</span></span>
          </a>
          <a href="/a-promoclicks-e-confiavel/" class="card glossary-pillar-card">
            <span class="glossary-card__cat">Verificação</span>
            <h3>A PromoClicks é confiável?</h3>
            <p>CNPJ, certificado de autorização vigente e canais oficiais para conferência.</p>
            <span class="card-link">Conferir dados <span aria-hidden="true">→</span></span>
          </a>
        </div>

        <div class="article-cta-box" style="margin: 2.5rem auto 0;">
          <h2>Quer lançar uma promoção dentro dessas normas?</h2>
          <p>A PromoClicks cuida do regulamento, do protocolo de autorização e da prestação de contas em campanhas coletivas e exclusivas.</p>
          <div class="cta-group">
            <a href="/contato/?assunto=Planejar+Campanha" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="atualizacoes_spa_mf_proposta">Solicitar proposta <span aria-hidden="true">→</span></a>
            <a href="/servicos/campanhas-coletivas/" class="btn btn--outline">Ver campanhas coletivas <span aria-hidden="true">→</span></a>
            <a href="/calculadora-roi/" class="btn btn--outline">Simular ROI <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export { SPA_UPDATES };
