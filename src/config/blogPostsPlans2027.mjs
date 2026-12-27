/**
 * PromoClicks — Artigos do blog publicados em 24/12/2026 (planos, calendário 2027 e novos segmentos)
 *
 * Os artigos são montados por buildPost() a partir de uma especificação compacta: o quadro de
 * destaques, o sumário, as seções, a FAQ visível e a FAQ do JSON-LD saem dos mesmos dados, então
 * não há como a FAQ da página divergir da marcação estruturada.
 *
 * Todo número de plano, ROI, ponto de equilíbrio e prazo é calculado aqui a partir de
 * roiCalculatorConfig.mjs e do calendário — nenhum valor é digitado à mão no texto.
 */

import {
  ROI_PLANS,
  ROI_SEGMENTS,
  calculatePlanComparison,
  calculateRoiScenario,
  getPlanDurationLabel,
  getPlanSavings,
  getPlanStepSavings
} from './roiCalculatorConfig.mjs';

const PUBLISHED_AT = '2026-12-24';

const AUTHOR = {
  name: 'Roberto Okada',
  role: 'Fundador e CEO — PromoClicks',
  url: '/blog/autor/roberto-okada/'
};

/* ------------------------------------------------------------------ formatação */

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const money = (value) => brl.format(value).replace(/\u00a0/g, ' ');
const pct1 = (value) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(value);
const whole = (value) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(value);

/* ------------------------------------------------------------------ planos e simulações */

const PLAN_SINGLE = ROI_PLANS.find((plan) => plan.months === 1);
const PLAN_LONGEST = ROI_PLANS.reduce((a, b) => (b.months > a.months ? b : a));

const segment = (id) => {
  const found = ROI_SEGMENTS.find((s) => s.id === id);
  if (!found) throw new Error(`Segmento de ROI inexistente: ${id}`);
  return found;
};

/** Cenário de referência do segmento (5% de vendas, 30% de margem) para um plano. */
const scenario = (segmentId, plan = PLAN_SINGLE) => {
  const seg = segment(segmentId);
  return calculateRoiScenario({
    monthlyRevenue: seg.monthlyRevenue,
    averageTicket: seg.averageTicket,
    planCost: plan.totalPrice,
    planMonths: plan.months
  });
};

const PREMISES_NOTE =
  'Simulação com 5% de aumento de vendas e 30% de margem de contribuição, premissas ilustrativas que você altera na calculadora. Não é previsão nem garantia de resultado.';

/** Frase com a simulação do plano avulso para um segmento. */
const roiSentence = (segmentId) => {
  const seg = segment(segmentId);
  const r = scenario(segmentId);
  return `No cenário de referência da <a href="/calculadora-roi/?segmento=${seg.id}">Calculadora de ROI para ${seg.name}</a> (faturamento de ${money(seg.monthlyRevenue)} por mês e ticket médio de ${money(seg.averageTicket)}), 5% a mais de vendas com 30% de margem de contribuição geram ${money(r.extraMargin)} de margem adicional no mês. Frente ao plano avulso de ${money(PLAN_SINGLE.totalPrice)}, o ROI simulado é de ${whole(Math.round(r.roiPct))}%, e o plano se paga com ${pct1(r.breakEvenSalesLiftPct)}% a mais de vendas: cerca de ${whole(Math.ceil(r.breakEvenTransactions))} ${Math.ceil(r.breakEvenTransactions) === 1 ? 'venda' : 'vendas'} no ticket médio.`;
};

/** Tabela comparando segmentos no plano avulso e no plano mais longo. */
const segmentsTable = (segmentIds) => {
  const rows = segmentIds
    .map((id) => {
      const seg = segment(id);
      const single = scenario(id, PLAN_SINGLE);
      const longest = scenario(id, PLAN_LONGEST);
      return `<tr><td><strong>${seg.name}</strong></td><td>${money(seg.monthlyRevenue)}</td><td>${money(seg.averageTicket)}</td><td>${money(single.extraMargin)}</td><td><strong>${whole(Math.round(single.roiPct))}%</strong></td><td>${pct1(single.breakEvenSalesLiftPct)}% (${whole(Math.ceil(single.breakEvenTransactions))} vendas)</td><td><strong>${whole(Math.round(longest.roiPct))}%</strong></td><td><a href="/calculadora-roi/?segmento=${seg.id}">Simular →</a></td></tr>`;
    })
    .join('\n                ');
  return `
        <div class="article-roi-example">
          <h3>Simulações de referência editáveis (estimativa matemática, sem garantia de resultado)</h3>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th scope="col">Segmento</th>
                  <th scope="col">Faturamento mensal de referência</th>
                  <th scope="col">Ticket médio</th>
                  <th scope="col">Margem adicional por mês</th>
                  <th scope="col">ROI no plano avulso (${money(PLAN_SINGLE.totalPrice)})</th>
                  <th scope="col">Vendas a mais para pagar o avulso</th>
                  <th scope="col">ROI no plano de ${PLAN_LONGEST.name} (${money(PLAN_LONGEST.totalPrice)})</th>
                  <th scope="col">Calculadora</th>
                </tr>
              </thead>
              <tbody>
                ${rows}
              </tbody>
            </table>
          </div>
          <p style="margin-top: 0.75rem; margin-bottom: 0;">${PREMISES_NOTE}</p>
        </div>`;
};

/** Tabela dos quatro planos aplicada a um segmento. */
const plansForSegmentTable = (segmentId) => {
  const seg = segment(segmentId);
  const rows = calculatePlanComparison({ monthlyRevenue: seg.monthlyRevenue, averageTicket: seg.averageTicket })
    .map(
      ({ plan, result }) =>
        `<tr><td><strong>${plan.name}</strong></td><td>${money(plan.totalPrice)}</td><td>${money(result.extraMarginPeriod)}</td><td>${money(result.netIncrement)}</td><td><strong>${whole(Math.round(result.roiPct))}%</strong></td><td>${pct1(result.breakEvenSalesLiftPct)}%</td></tr>`
    )
    .join('\n                ');
  return `
        <div class="article-roi-example">
          <h3>Os quatro planos no cenário de referência de ${seg.name} (${money(seg.monthlyRevenue)} por mês)</h3>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th scope="col">Plano</th>
                  <th scope="col">Valor do plano</th>
                  <th scope="col">Margem adicional no período</th>
                  <th scope="col">Incremento líquido</th>
                  <th scope="col">ROI líquido simulado</th>
                  <th scope="col">Vendas a mais para se pagar</th>
                </tr>
              </thead>
              <tbody>
                ${rows}
              </tbody>
            </table>
          </div>
          <p style="margin-top: 0.75rem; margin-bottom: 0;">${PREMISES_NOTE}</p>
        </div>`;
};

/** Tabela de preços dos planos. */
const plansPriceTable = () => {
  const rows = ROI_PLANS.map((plan) => {
    const step = getPlanStepSavings(plan);
    const savingText = step
      ? `${money(step.monthlyAmount)} por mês (${Math.round(step.pct)}%) frente ${step.previous.months === 1 ? 'ao avulso' : `ao plano de ${step.previous.name}`}`
      : 'Referência de comparação';
    return `<tr><td><strong>${plan.name}</strong></td><td>${getPlanDurationLabel(plan)}</td><td><strong>${money(plan.monthlyEquivalent)}/mês</strong></td><td>${savingText}</td><td>${money(plan.totalPrice)}</td></tr>`;
  }).join('\n                ');
  return `
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th scope="col">Plano</th>
                <th scope="col">Tempo de campanha</th>
                <th scope="col">Valor por mês</th>
                <th scope="col">Economia frente ao pacote anterior</th>
                <th scope="col">Valor cheio</th>
              </tr>
            </thead>
            <tbody>
                ${rows}
            </tbody>
          </table>
        </div>`;
};

const PLANS_SENTENCE = (() => {
  const parts = ROI_PLANS.map((plan) =>
    plan.months === 1
      ? `${plan.name.toLowerCase()} por ${money(plan.totalPrice)} (1 mês de campanha)`
      : `${plan.name} por ${money(plan.monthlyEquivalent)}/mês (valor cheio de ${money(plan.totalPrice)})`
  );
  return `${parts.slice(0, -1).join(', ')} e ${parts.at(-1)}`;
})();

/* ------------------------------------------------------------------ calendário e prazos */

const DAY_MS = 86400000;
const utc = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
const addDays = (date, days) => new Date(date.getTime() + days * DAY_MS);
const WEEKDAYS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const dmy = (date) =>
  `${String(date.getUTCDate()).padStart(2, '0')}/${String(date.getUTCMonth() + 1).padStart(2, '0')}/${date.getUTCFullYear()}`;
const longDate = (date) => `${date.getUTCDate()} de ${MONTHS[date.getUTCMonth()]}`;
const weekday = (date) => WEEKDAYS[date.getUTCDay()];

/** Enésimo dia da semana de um mês (ex.: 2º domingo de maio). */
const nthWeekday = (year, month, weekdayIndex, nth) => {
  const first = utc(year, month, 1);
  const offset = (weekdayIndex - first.getUTCDay() + 7) % 7;
  return utc(year, month, 1 + offset + (nth - 1) * 7);
};

/** Domingo de Páscoa (algoritmo gregoriano anônimo). */
const easterSunday = (year) => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return utc(year, month, day);
};

const lastWeekday = (year, month, weekdayIndex) => {
  const last = utc(year, month + 1, 0);
  const offset = (last.getUTCDay() - weekdayIndex + 7) % 7;
  return addDays(last, -offset);
};

/** Black Friday: sexta-feira seguinte à quarta quinta-feira de novembro. */
const blackFriday = (year) => addDays(nthWeekday(year, 11, 4, 4), 1);

/** Janela de protocolo no SCPC: de 120 a 40 dias antes do início da campanha (Portaria SEAE/ME nº 7.638/2022). */
const PROTOCOL_MIN_DAYS = 40;
const PROTOCOL_MAX_DAYS = 120;
const protocolWindow = (campaignStart) => ({
  opens: addDays(campaignStart, -PROTOCOL_MAX_DAYS),
  closes: addDays(campaignStart, -PROTOCOL_MIN_DAYS)
});

const PUBLISHED_DATE = utc(2026, 12, 24);
const EARLIEST_START_IF_FILED_TODAY = addDays(PUBLISHED_DATE, PROTOCOL_MIN_DAYS);
const LEAD_IN_DAYS = 30;

const RETAIL_DATES_2027 = [
  { id: 'consumidor', name: 'Dia do Consumidor', date: utc(2027, 3, 15) },
  { id: 'pascoa', name: 'Páscoa', date: easterSunday(2027) },
  { id: 'maes', name: 'Dia das Mães', date: nthWeekday(2027, 5, 0, 2) },
  { id: 'namorados', name: 'Dia dos Namorados', date: utc(2027, 6, 12) },
  { id: 'pais', name: 'Dia dos Pais', date: nthWeekday(2027, 8, 0, 2) },
  { id: 'cliente', name: 'Dia do Cliente', date: utc(2027, 9, 15) },
  { id: 'criancas', name: 'Dia das Crianças', date: utc(2027, 10, 12) },
  { id: 'black-friday', name: 'Black Friday', date: blackFriday(2027) },
  { id: 'natal', name: 'Natal', date: utc(2027, 12, 25) }
].map((item) => {
  const start = addDays(item.date, -LEAD_IN_DAYS);
  const window = protocolWindow(start);
  const status =
    window.closes < PUBLISHED_DATE
      ? 'Janela encerrada'
      : window.opens <= PUBLISHED_DATE
        ? `Aberta: protocole até ${dmy(window.closes)}`
        : `Abre em ${dmy(window.opens)}`;
  return { ...item, start, window, status };
});

const retailDate = (id) => RETAIL_DATES_2027.find((item) => item.id === id);
const openNow = RETAIL_DATES_2027.filter((item) => item.window.opens <= PUBLISHED_DATE && item.window.closes >= PUBLISHED_DATE);

const calendarTable = () => `
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th scope="col">Data comercial</th>
                <th scope="col">Quando cai em 2027</th>
                <th scope="col">Campanha começando ${LEAD_IN_DAYS} dias antes</th>
                <th scope="col">Janela de protocolo no SCPC</th>
                <th scope="col">Situação em ${dmy(PUBLISHED_DATE)}</th>
              </tr>
            </thead>
            <tbody>
                ${RETAIL_DATES_2027.map(
                  (item) =>
                    `<tr><td><strong>${item.name}</strong></td><td>${dmy(item.date)} (${weekday(item.date)})</td><td>${dmy(item.start)}</td><td>${dmy(item.window.opens)} a ${dmy(item.window.closes)}</td><td>${item.status}</td></tr>`
                ).join('\n                ')}
            </tbody>
          </table>
        </div>`;

/** Calculadora interativa de prazo: o resultado inicial é renderizado no servidor (exemplo do Dia das Mães) e recalculado no navegador. */
const isoDate = (date) => date.toISOString().slice(0, 10);
const protocolTool = () => {
  const example = retailDate('maes');
  return `
<div class="protocol-tool" id="calculadora-de-prazo" data-protocol-tool data-min-days="${PROTOCOL_MIN_DAYS}" data-max-days="${PROTOCOL_MAX_DAYS}" data-holidays-endpoint="https://brasilapi.com.br/api/feriados/v1/">
  <h3 class="protocol-tool__title">Calcule a janela de protocolo da sua campanha</h3>
  <p class="protocol-tool__intro">Informe o primeiro dia da campanha. O cálculo é feito no seu navegador e os feriados nacionais vêm da base pública da BrasilAPI.</p>
  <div class="protocol-tool__field">
    <label for="protocol-start">Início previsto da campanha</label>
    <input type="date" id="protocol-start" class="protocol-tool__input" value="${isoDate(example.start)}" min="2026-01-01" max="2035-12-31">
  </div>
  <div class="protocol-tool__result" id="protocol-result" role="status" aria-live="polite">
    <p class="protocol-tool__line protocol-tool__line--main">Janela de protocolo: de ${dmy(example.window.opens)} (${weekday(example.window.opens)}) a ${dmy(example.window.closes)} (${weekday(example.window.closes)}).</p>
  </div>
  <button type="button" class="btn btn--outline btn--sm" id="protocol-ics-btn" hidden>Salvar o último dia na agenda (.ics)</button>
  <p class="protocol-tool__note">Regra aplicada: protocolo de ${PROTOCOL_MAX_DAYS} a ${PROTOCOL_MIN_DAYS} dias antes do início da campanha (Portaria SEAE/ME nº 7.638/2022). Confirme as datas no SCPC antes de protocolar.</p>
</div>`;
};

/* ------------------------------------------------------------------ fontes oficiais (URLs já usadas no site) */

const REF = {
  spa: {
    label: 'Secretaria de Prêmios e Apostas (SPA/MF) — Órgão que autoriza e fiscaliza promoções comerciais',
    source: 'Ministério da Fazenda (gov.br)',
    url: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas'
  },
  lei5768: {
    label: 'Lei Federal nº 5.768/1971 — Distribuição gratuita de prêmios a título de propaganda',
    source: 'Presidência da República (Planalto)',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l5768.htm'
  },
  decreto70951: {
    label: 'Decreto nº 70.951/1972 — Regulamenta a Lei nº 5.768/71 (itens vedados, premiação e prazos)',
    source: 'Presidência da República (Planalto)',
    url: 'https://www.planalto.gov.br/ccivil_03/decreto/antigos/d70951.htm'
  },
  portaria7638: {
    label: 'Portaria SEAE/ME nº 7.638/2022 — Regras de autorização e prazos de protocolo de promoções comerciais',
    source: 'Diário Oficial da União (Imprensa Nacional)',
    url: 'https://www.in.gov.br/en/web/dou/-/portaria-seae/me-n-7.638-de-18-de-outubro-de-2022-437720665'
  },
  mp2158: {
    label: 'Medida Provisória nº 2.158-35/2001 — Anexo I com a tabela da taxa de fiscalização',
    source: 'Presidência da República (Planalto)',
    url: 'https://www.planalto.gov.br/ccivil_03/mpv/2158-35.htm'
  },
  decreto12307: {
    label: 'Decreto nº 12.307/2024 — Atualiza os valores da taxa de fiscalização a partir de 1º de janeiro de 2025',
    source: 'Presidência da República (Planalto)',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/D12307.htm'
  },
  scpc: {
    label: 'SCPC — Sistema de Controle de Promoção Comercial, onde o pedido de autorização é protocolado',
    source: 'Ministério da Fazenda',
    url: 'https://scpc.seae.fazenda.gov.br/'
  },
  lgpd: {
    label: 'Lei nº 13.709/2018 (LGPD) — Consentimento e tratamento de dados dos participantes',
    source: 'Presidência da República (Planalto)',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'
  }
};

const ext = (ref, text) => `<a href="${ref.url}" target="_blank" rel="noopener noreferrer">${text}</a>`;

/* ------------------------------------------------------------------ montagem do artigo */

const COVER_DIMENSIONS = {
  'servicos-dados-analytics-varejo': [800, 447],
  'servicos-coletivas-comercio-local': [800, 447],
  'servicos-exclusivas-flagship-store': [800, 447],
  'hero-laticinios-alimentos': [1200, 675],
  'hero-beleza-cosmeticos': [1200, 675],
  'hero-educacao-cooperativas': [1200, 675]
};

function buildPost(spec) {
  const faqAnchor = `faq-${spec.anchor}`;
  const faqNumber = spec.sections.length + 1;
  const tocItems = [
    ...spec.sections.map((s, idx) => `<li><a href="#${s.id}">${idx + 1}. ${s.title}</a></li>`),
    `<li><a href="#${faqAnchor}">${faqNumber}. ${spec.faqTitle}</a></li>`
  ].join('\n            ');

  const sectionsHtml = spec.sections
    .map((s, idx) => `        <h2 id="${s.id}">${idx + 1}. ${s.title}</h2>\n${s.html.trim().replace(/^/gm, '        ').replace(/^ {8}(?= {8})/gm, '')}`)
    .join('\n\n');

  const faqHtml = spec.faqs
    .map(
      (faq) => `          <div class="article-faq-item">
            <h3>${faq.question}</h3>
            <p>${faq.answer}</p>
          </div>`
    )
    .join('\n');

  const contentHtml = `
      <section class="blog-article__body">
        <div class="article-takeaways">
          <p class="article-toc__title">${spec.takeawaysTitle}</p>
          <ul class="article-checklist">
            ${spec.takeaways.map((item) => `<li>${item}</li>`).join('\n            ')}
          </ul>
        </div>

        <nav class="article-toc" aria-label="Sumário do artigo: ${spec.breadcrumbLabel}">
          <p class="article-toc__title">Neste artigo</p>
          <ol class="article-toc__list">
            ${tocItems}
          </ol>
        </nav>

${sectionsHtml}

        <h2 id="${faqAnchor}">${faqNumber}. ${spec.faqTitle}</h2>
        <div class="article-faq">
${faqHtml}
        </div>

        <div class="article-cta-box">
          <h2>${spec.cta.title}</h2>
          <p>${spec.cta.text}</p>
          <div class="cta-group">
            <a href="${spec.cta.primary.href}" class="btn btn--primary">${spec.cta.primary.label} <span aria-hidden="true">→</span></a>
            <a href="${spec.cta.secondary.href}" class="btn btn--outline">${spec.cta.secondary.label}</a>
          </div>
        </div>
      </section>
    `;

  const words = contentHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(4, Math.round(words / 200));
  const [coverWidth, coverHeight] = COVER_DIMENSIONS[spec.cover.slug];

  return {
    slug: spec.slug,
    path: `/blog/${spec.slug}/`,
    outputFile: `blog/${spec.slug}/index.html`,
    title: spec.title,
    description: spec.description,
    category: spec.category,
    categorySlug: spec.categorySlug,
    publishedAt: PUBLISHED_AT,
    updatedAt: spec.updatedAt || PUBLISHED_AT,
    readingTime: `${minutes} min de leitura`,
    timeRequired: `PT${minutes}M`,
    breadcrumbLabel: spec.breadcrumbLabel,
    searchIntent: spec.searchIntent,
    definedEntities: spec.definedEntities,
    author: AUTHOR,
    coverImage: {
      slug: spec.cover.slug,
      src: `/assets/images/editorial/${spec.cover.slug}.webp`,
      alt: spec.cover.alt,
      width: coverWidth,
      height: coverHeight
    },
    h1: spec.h1,
    lead: spec.lead,
    excerpt: spec.excerpt,
    keywords: spec.keywords,
    externalReferences: spec.references,
    faqs: spec.faqs,
    contentHtml
  };
}

const ENTITY = {
  coletiva: { id: 'campanha-coletiva', label: 'Campanha Coletiva' },
  comunitaria: { id: 'campanha-comunitaria', label: 'Campanha Comunitária' },
  exclusiva: { id: 'campanha-exclusiva', label: 'Campanha Exclusiva' },
  taxa: { id: 'gru-taxa-fiscalizacao', label: 'Taxa de Fiscalização (GRU)' },
  prestacao: { id: 'prestacao-de-contas-spa', label: 'Prestação de Contas' },
  scpc: { id: 'scpc-sistema-promocoes', label: 'SCPC' },
  certificado: { id: 'certificado-de-autorizacao', label: 'Certificado de Autorização' },
  numero: { id: 'numero-da-sorte', label: 'Número da Sorte' },
  lgpd: { id: 'lgpd-promocoes', label: 'LGPD' },
  adimplencia: { id: 'adimplencia-premiada', label: 'Adimplência Premiada' },
  cartao: { id: 'cartao-pre-pago-sem-saque', label: 'Cartão Pré-Pago sem Saque' },
  decreto: { id: 'decreto-70951-72', label: 'Decreto nº 70.951/72' }
};

const CTA_PLANS = { href: '/calculadora-roi/#precos', label: 'Ver planos e simular o ROI' };
const ctaContact = (subject) => ({
  href: `/contato/?perfil=Lojista&amp;assunto=${subject}`,
  label: 'Falar com especialista'
});

const TRIAL_NOTE =
  'Solicitações feitas em janeiro de 2027 podem testar a plataforma por 1 mês sem custo; depois do teste, a contratação de um plano é opcional e sem cobrança automática.';

/* ------------------------------------------------------------------ números usados nos textos */

const miniSingle = scenario('minimercado');
const padaria = scenario('padaria');
const moveis = scenario('loja-de-moveis');
const papelaria = scenario('papelaria');
const cosmeticos = scenario('cosmeticos-perfumaria');
const maes = retailDate('maes');
const breakEvenSingleAt30 = PLAN_SINGLE.totalPrice / 0.3;

// Volta às aulas: início em 1º de julho (2º semestre) e na primeira segunda-feira de janeiro de 2028
const midYearStart = utc(2027, 7, 1);
const midYearWindow = protocolWindow(midYearStart);
const nextYearStart = nthWeekday(2028, 1, 1, 1);
const nextYearWindow = protocolWindow(nextYearStart);
const womensDay = utc(2027, 3, 8);

/* ------------------------------------------------------------------ artigos */

export const BLOG_POSTS_PLANS_2027 = [
  buildPost({
    slug: 'quanto-custa-fazer-uma-promocao-comercial',
    updatedAt: '2026-12-27',
    anchor: 'custos',
    title: 'Quanto Custa Fazer uma Promoção Comercial? | PromoClicks',
    description: `Veja o que compõe o custo de uma promoção comercial autorizada: plano da plataforma (de ${money(PLAN_SINGLE.totalPrice)} a ${money(PLAN_LONGEST.totalPrice)}), prêmios, taxa de fiscalização e IRRF.`,
    category: 'Estratégia Promocional B2B',
    categorySlug: 'estrategia',
    breadcrumbLabel: 'Quanto Custa uma Promoção',
    searchIntent: 'Comercial e Transacional B2B (custos, planos e preços de uma promoção comercial autorizada)',
    definedEntities: [ENTITY.taxa, ENTITY.coletiva, ENTITY.exclusiva, ENTITY.prestacao],
    cover: {
      slug: 'servicos-dados-analytics-varejo',
      alt: 'Gestora analisando indicadores de campanha em um tablet sobre a mesa de um escritório'
    },
    h1: 'Quanto custa fazer uma promoção comercial: planos, prêmios, taxa de fiscalização e retorno.',
    lead: 'O custo de um sorteio, concurso ou vale-brinde autorizado tem quatro partes: a plataforma que opera a campanha, os prêmios, a taxa de fiscalização paga ao governo e o imposto sobre a premiação. Este guia mostra cada uma, com os preços dos planos PromoClicks e a conta do retorno.',
    excerpt: `As quatro partes do custo de uma promoção autorizada, a tabela de planos PromoClicks (de ${money(PLAN_SINGLE.totalPrice)} a ${money(PLAN_LONGEST.totalPrice)}) e como calcular em quanto tempo o plano se paga.`,
    keywords: [
      'quanto custa fazer uma promoção comercial',
      'quanto custa fazer um sorteio legalizado',
      'preço de campanha promocional para loja',
      'valor da taxa de fiscalização de promoção comercial',
      'planos e preços PromoClicks'
    ],
    references: [REF.mp2158, REF.decreto12307, REF.decreto70951, REF.lei5768, REF.spa],
    takeawaysTitle: 'O custo em quatro linhas',
    takeaways: [
      `Os planos PromoClicks custam <strong>${money(PLAN_SINGLE.monthlyEquivalent)} no avulso</strong> e chegam a <strong>${money(PLAN_LONGEST.monthlyEquivalent)}/mês</strong> no pacote de ${PLAN_LONGEST.name} (valor cheio de ${money(PLAN_LONGEST.totalPrice)}).`,
      'A <a href="/glossario/taxa-gru/">taxa de fiscalização</a> é do governo e varia com o valor total da promoção: de <strong>R$ 34,00 a R$ 83.334,00</strong>.',
      'Em <a href="/servicos/campanhas-coletivas/">campanha coletiva</a>, a estrutura e a premiação são compartilhadas entre as empresas participantes; em campanha exclusiva, a marca assume sozinha prêmios, taxa e operação.',
      `No cenário de referência de um minimercado, o plano avulso se paga com <strong>${pct1(miniSingle.breakEvenSalesLiftPct)}% a mais de vendas</strong> no mês.`
    ],
    sections: [
      {
        id: 'partes-do-custo',
        title: 'As quatro partes do custo de uma promoção autorizada',
        html: `
<p>Toda distribuição gratuita de prêmios vinculada a compras depende de autorização prévia da ${ext(REF.spa, 'Secretaria de Prêmios e Apostas (SPA/MF)')}, nos termos da ${ext(REF.lei5768, 'Lei nº 5.768/1971')}. Por isso o orçamento tem itens que não existem em uma liquidação comum:</p>
<div class="table-wrapper">
  <table class="data-table">
    <thead>
      <tr>
        <th scope="col">Componente</th>
        <th scope="col">Quem recebe</th>
        <th scope="col">Como o valor é definido</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Plataforma e operação</strong></td><td>Empresa que opera a campanha</td><td>Plano contratado. Na PromoClicks, de ${money(PLAN_SINGLE.totalPrice)} a ${money(PLAN_LONGEST.totalPrice)}, conforme o tempo de campanha</td></tr>
      <tr><td><strong>Prêmios</strong></td><td>Contemplados</td><td>Definidos no plano de operação. Não podem ser convertidos em moeda corrente (${ext(REF.decreto70951, 'Decreto nº 70.951/72')}, art. 15, § 5º)</td></tr>
      <tr><td><strong>Taxa de fiscalização</strong></td><td>União, por GRU</td><td>Tabela por faixa de valor total da promoção, de R$ 34,00 a R$ 83.334,00</td></tr>
      <tr><td><strong>IRRF sobre a premiação</strong></td><td>Receita Federal, por DARF</td><td>20% sobre prêmios em bens e serviços, quando aplicável, comprovado na <a href="/glossario/#prestacao-de-contas-spa">prestação de contas</a></td></tr>
    </tbody>
  </table>
</div>
<p>Quem paga cada linha depende do formato. Na <a href="/blog/campanhas-coletivas-vs-exclusivas-qual-escolher/">campanha coletiva</a>, uma promotora mandatária conduz o protocolo no SCPC e a prestação de contas, e a estrutura e a premiação são compartilhadas entre as empresas participantes. Na campanha exclusiva, a marca responde sozinha por todas as linhas. O que está coberto pelo plano consta da proposta comercial.</p>`
      },
      {
        id: 'precos-promoclicks',
        title: 'Planos e preços da PromoClicks',
        html: `
<p>A PromoClicks trabalha com quatro planos por tempo de campanha: ${PLANS_SENTENCE}.</p>
${plansPriceTable()}
<p>Quanto maior o período contratado, menor o valor equivalente por mês: o plano de ${PLAN_LONGEST.name} custa ${money(getPlanSavings(PLAN_LONGEST).amount)} a menos do que ${PLAN_LONGEST.months} meses contratados no avulso. ${TRIAL_NOTE}</p>`
      },
      {
        id: 'taxa-de-fiscalizacao',
        title: 'Taxa de fiscalização: de R$ 34,00 a R$ 83.334,00',
        html: `
<p>A taxa é recolhida à União por GRU e depende do valor total da promoção; sem o pagamento confirmado, o pedido protocolado no SCPC não entra em análise. A tabela está no Anexo I da ${ext(REF.mp2158, 'Medida Provisória nº 2.158-35/2001')}, com os valores atualizados pelo ${ext(REF.decreto12307, 'Decreto nº 12.307/2024')} e válidos desde 1º de janeiro de 2025.</p>
<ul class="article-checklist">
  <li><strong>Menor faixa:</strong> R$ 34,00, para promoções de até R$ 1.000,00.</li>
  <li><strong>Maior faixa:</strong> R$ 83.334,00, para promoções de valor igual ou superior a R$ 1.667.000,01.</li>
  <li><strong>Antes de orçar:</strong> consulte a tabela oficial e o verbete <a href="/glossario/taxa-gru/">Taxa de Fiscalização (GRU)</a>. As mudanças de norma ficam registradas na central de <a href="/atualizacoes-spa-mf/">Atualizações da SPA/MF</a>.</li>
</ul>`
      },
      {
        id: 'quando-o-plano-se-paga',
        title: 'A conta que importa: quando o plano se paga',
        html: `
<p>O custo só faz sentido ao lado do retorno. A conta do ponto de equilíbrio é simples: divida o valor mensal do plano pela sua margem de contribuição. No plano avulso de ${money(PLAN_SINGLE.totalPrice)} com 30% de margem, a loja precisa de ${money(breakEvenSingleAt30)} em vendas adicionais no mês para empatar.</p>
<p>${roiSentence('minimercado')}</p>
${plansForSegmentTable('minimercado')}
<p>Troque os números pelos da sua loja na <a href="/calculadora-roi/?segmento=minimercado&amp;plano=3-meses">Calculadora de ROI</a>: ela mostra o ROI líquido, o ponto de equilíbrio e em quantos dias de campanha o plano se paga.</p>`
      },
      {
        id: 'como-gastar-menos',
        title: 'Como gastar menos sem sair da regra',
        html: `
<ul class="article-checklist">
  <li><strong>Comece pela campanha coletiva:</strong> estrutura e premiação compartilhadas reduzem o desembolso de quem está fazendo a primeira promoção.</li>
  <li><strong>Feche o calendário, não a data:</strong> quem já sabe que vai participar de mais de uma campanha no ano paga menos por mês nos planos de 3, 6 ou 12 meses.</li>
  <li><strong>Planeje com antecedência:</strong> o pedido precisa entrar no SCPC entre 40 e 120 dias antes do início. Veja as janelas no <a href="/blog/calendario-promocional-2027-datas-e-prazos-spa-mf/">calendário promocional de 2027</a>.</li>
  <li><strong>Dimensione a premiação:</strong> a taxa de fiscalização sobe por faixa de valor total; um prêmio bem escolhido pode manter a campanha em uma faixa menor.</li>
  <li><strong>Não rode sem autorização:</strong> promoção sem certificado está sujeita a sanção. A central de <a href="/atualizacoes-spa-mf/">Atualizações da SPA/MF</a> lista as normas em vigor.</li>
</ul>`
      }
    ],
    faqTitle: 'Perguntas frequentes sobre custos',
    faqs: [
      {
        question: 'Quanto custa participar de uma campanha com a PromoClicks?',
        answer: `São quatro planos por tempo de campanha: ${PLANS_SENTENCE}. O que cada plano inclui consta da proposta comercial.`
      },
      {
        question: 'Qual é o valor da taxa de fiscalização de uma promoção comercial?',
        answer:
          'Depende do valor total da promoção. A tabela do Anexo I da Medida Provisória nº 2.158-35/2001, atualizada pelo Decreto nº 12.307/2024 e válida desde 1º de janeiro de 2025, começa em R$ 34,00, para promoções de até R$ 1.000,00, e chega a R$ 83.334,00, para promoções de valor igual ou superior a R$ 1.667.000,01.'
      },
      {
        question: 'Como saber se o plano se paga na minha loja?',
        answer: `Divida o valor mensal do plano pela sua margem de contribuição: o resultado é quanto a loja precisa vender a mais por mês. No plano avulso de ${money(PLAN_SINGLE.totalPrice)} com 30% de margem, são ${money(breakEvenSingleAt30)} em vendas adicionais no mês. A Calculadora de ROI faz essa conta com os seus números.`
      }
    ],
    cta: {
      title: 'Quer saber quanto a campanha custa e rende na sua loja?',
      text: 'Compare os quatro planos com o seu faturamento e a sua margem, ou peça uma proposta com o que cada plano inclui.',
      primary: CTA_PLANS,
      secondary: { href: '/contato/?perfil=Lojista&amp;assunto=Planos+PromoClicks', label: 'Solicitar proposta' }
    }
  }),

  buildPost({
    slug: 'calendario-promocional-2027-datas-e-prazos-spa-mf',
    anchor: 'calendario',
    title: 'Calendário Promocional 2027: Datas e Prazos | PromoClicks',
    description:
      'Datas do varejo em 2027 (Consumidor, Páscoa, Mães, Namorados, Pais, Black Friday e Natal) e até quando protocolar cada promoção no SCPC da SPA/MF.',
    category: 'Varejo & Sazonalidade',
    categorySlug: 'varejo',
    breadcrumbLabel: 'Calendário Promocional 2027',
    searchIntent: 'Informativa e de planejamento B2B (datas comerciais de 2027 e prazo legal de protocolo de promoções)',
    definedEntities: [ENTITY.scpc, ENTITY.certificado, ENTITY.coletiva, ENTITY.taxa],
    cover: {
      slug: 'servicos-coletivas-comercio-local',
      alt: 'Consumidores caminhando com sacolas em um centro comercial a céu aberto com vitrines iluminadas'
    },
    h1: 'Calendário promocional 2027: as datas do varejo e o prazo para autorizar cada campanha.',
    lead: 'Promoção com sorteio, concurso ou vale-brinde precisa ser protocolada no SCPC entre 40 e 120 dias antes do início. Quem decide no mês da data comemorativa já perdeu o prazo. Veja as datas de 2027 e a janela de protocolo de cada uma.',
    excerpt:
      'As nove principais datas do varejo em 2027 com o dia da semana, o início sugerido da campanha e a janela legal de protocolo no SCPC para cada uma.',
    keywords: [
      'calendário promocional 2027 varejo',
      'datas comemorativas 2027 para o comércio',
      'prazo para autorizar promoção na SPA MF',
      'quando protocolar sorteio no SCPC',
      'promoção Dia das Mães 2027 para lojas'
    ],
    references: [REF.portaria7638, REF.scpc, REF.lei5768, REF.spa],
    takeawaysTitle: 'O que guardar deste calendário',
    takeaways: [
      'O pedido de autorização entra no <a href="/glossario/scpc/">SCPC</a> entre <strong>40 e 120 dias antes</strong> do início da campanha. Com menos de 40 dias, o sistema recusa.',
      `Um pedido feito em ${dmy(PUBLISHED_DATE)} só permite campanha própria a partir de <strong>${dmy(EARLIEST_START_IF_FILED_TODAY)}</strong>.`,
      `Em ${dmy(PUBLISHED_DATE)} estão abertas as janelas de ${openNow.map((item) => `<strong>${item.name}</strong> (até ${dmy(item.window.closes)})`).join(', ')}.`,
      'Loja que não quer protocolar sozinha entra no calendário por uma <a href="/servicos/campanhas-coletivas/">campanha coletiva</a>, em que a promotora mandatária conduz o processo.'
    ],
    sections: [
      {
        id: 'regra-dos-prazos',
        title: 'A regra dos 40 a 120 dias',
        html: `
<p>A ${ext(REF.portaria7638, 'Portaria SEAE/ME nº 7.638/2022')} fixa a janela: o protocolo completo precisa entrar no ${ext(REF.scpc, 'SCPC')} de 120 a 40 dias antes da data prevista de início da campanha, com o regulamento, o plano de operação e a <a href="/glossario/taxa-gru/">taxa de fiscalização</a> recolhida. Pedidos enviados com menos de 40 dias de antecedência são recusados pelo sistema.</p>
<p>Na prática, a data que manda no planejamento não é a data comemorativa: é o primeiro dia da campanha. Uma promoção de Dia das Mães costuma começar semanas antes do domingo, e é desse primeiro dia que se contam os 40 dias. O passo a passo do pedido está no <a href="/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/">guia de regulamentação SPA/MF</a>.</p>
${protocolTool()}`
      },
      {
        id: 'datas-2027',
        title: 'Datas de 2027 e a janela de protocolo de cada uma',
        html: `
<p>A tabela usa como exemplo uma campanha que começa ${LEAD_IN_DAYS} dias antes da data comercial. Se a sua começar antes ou depois, desloque a janela na mesma quantidade de dias.</p>
${calendarTable()}
<p>Páscoa e Black Friday mudam de dia a cada ano; em 2027 a Páscoa cai em ${longDate(retailDate('pascoa').date)} e a Black Friday em ${longDate(retailDate('black-friday').date)}. Dia das Mães e Dia dos Pais são sempre o segundo domingo de maio e de agosto.</p>`
      },
      {
        id: 'plano-por-trimestre',
        title: 'O que decidir em cada trimestre',
        html: `
<ul class="article-checklist">
  <li><strong>Janeiro a março:</strong> as janelas de ${retailDate('consumidor').name} e ${retailDate('pascoa').name} fecham em ${dmy(retailDate('consumidor').window.closes)} e ${dmy(retailDate('pascoa').window.closes)}. É o trimestre para protocolar ${maes.name} (até ${dmy(maes.window.closes)}) e ${retailDate('namorados').name} (de ${dmy(retailDate('namorados').window.opens)} a ${dmy(retailDate('namorados').window.closes)}).</li>
  <li><strong>Abril a junho:</strong> protocolo de ${retailDate('pais').name} (até ${dmy(retailDate('pais').window.closes)}) e de ${retailDate('cliente').name} (de ${dmy(retailDate('cliente').window.opens)} a ${dmy(retailDate('cliente').window.closes)}).</li>
  <li><strong>Julho a setembro:</strong> ${retailDate('criancas').name} fecha em ${dmy(retailDate('criancas').window.closes)}; ${retailDate('black-friday').name} vai de ${dmy(retailDate('black-friday').window.opens)} a ${dmy(retailDate('black-friday').window.closes)}; a janela de ${retailDate('natal').name} abre em ${dmy(retailDate('natal').window.opens)}.</li>
  <li><strong>Outubro a dezembro:</strong> ${retailDate('natal').name} fecha em ${dmy(retailDate('natal').window.closes)}. É também quando se protocola a campanha de volta às aulas de 2028.</li>
</ul>
<p>Quem participa de várias datas no ano paga menos por mês nos planos mais longos: veja a <a href="/calculadora-roi/#precos">tabela de planos e preços</a>.</p>`
      },
      {
        id: 'loja-pequena',
        title: 'Loja pequena: como entrar no calendário sem protocolar sozinha',
        html: `
<p>Protocolar uma campanha própria exige regulamento, plano de operação, recolhimento da taxa de fiscalização e prestação de contas. Na <a href="/glossario/campanha-coletiva/">campanha coletiva</a>, uma promotora mandatária conduz o protocolo no SCPC e cada loja participante recebe página própria e QR Code de balcão, sem integrar o sistema de caixa.</p>
<p>Foi o formato do Natal Premiado 2026 (Certificado SPA/MF nº 04.054723/2026), com 14 empresas participantes. ${TRIAL_NOTE}</p>`
      }
    ],
    faqTitle: 'Perguntas frequentes sobre prazos',
    faqs: [
      {
        question: 'Com quanta antecedência preciso pedir autorização para uma promoção?',
        answer:
          'O protocolo no SCPC deve ser feito entre 40 e 120 dias antes da data de início da campanha, conforme a Portaria SEAE/ME nº 7.638/2022. Pedidos com menos de 40 dias de antecedência são recusados pelo sistema.'
      },
      {
        question: 'Até quando protocolar uma promoção de Dia das Mães de 2027?',
        answer: `O Dia das Mães de 2027 cai em ${longDate(maes.date)}. Para uma campanha que comece em ${longDate(maes.start)}, ${LEAD_IN_DAYS} dias antes, o protocolo precisa ser feito entre ${dmy(maes.window.opens)} e ${dmy(maes.window.closes)}.`
      },
      {
        question: 'Perdi o prazo de protocolo. Ainda consigo fazer promoção na data?',
        answer:
          'Uma campanha própria não pode começar antes de 40 dias contados do protocolo. A alternativa é consultar as campanhas coletivas com inscrições abertas ou planejar a próxima data do calendário dentro da janela.'
      }
    ],
    cta: {
      title: 'Quer entrar no calendário de 2027 sem perder prazo?',
      text: 'Veja as campanhas coletivas com inscrições abertas ou simule o retorno de participar de várias datas no ano.',
      primary: { href: '/servicos/campanhas-coletivas/', label: 'Conhecer campanhas coletivas' },
      secondary: CTA_PLANS
    }
  }),

  buildPost({
    slug: 'promocoes-para-padarias-acougues-e-hortifrutis',
    anchor: 'alimentacao',
    title: 'Promoções para Padaria, Açougue e Hortifrúti | PromoClicks',
    description:
      'Como padarias, açougues e hortifrútis usam promoções autorizadas pela SPA/MF para aumentar o ticket médio e fidelizar o cliente do bairro. Veja o guia.',
    category: 'Aplicação por Segmento',
    categorySlug: 'segmentos',
    breadcrumbLabel: 'Padarias, Açougues e Hortifrútis',
    searchIntent: 'Aplicação Setorial B2B (ticket médio, frequência e fidelização em comércio de alimentação de bairro)',
    definedEntities: [ENTITY.coletiva, ENTITY.comunitaria, ENTITY.numero, ENTITY.decreto],
    cover: {
      slug: 'hero-laticinios-alimentos',
      alt: 'Empório de alimentos com garrafas de leite em prateleiras de madeira e balcão de atendimento ao fundo'
    },
    h1: 'Promoções para padarias, açougues e hortifrútis: como transformar a compra do dia a dia em cliente fiel.',
    lead: 'Comércio de alimentação de bairro vive de frequência: o cliente passa várias vezes por semana e gasta pouco em cada visita. Uma promoção autorizada pela SPA/MF usa essa frequência a favor da loja, sem baixar preço.',
    excerpt:
      'Guia para padarias, açougues e hortifrútis: régua de participação acima do ticket médio, campanha com os vizinhos e simulação de retorno por tipo de loja.',
    keywords: [
      'promoção para padaria',
      'sorteio para açougue',
      'como aumentar o ticket médio da padaria',
      'promoção para hortifrúti',
      'campanha promocional para comércio de bairro'
    ],
    references: [REF.spa, REF.lei5768, REF.decreto70951, REF.lgpd],
    takeawaysTitle: 'Principais pontos para alimentação de bairro',
    takeaways: [
      'Ticket baixo e visita frequente pedem uma <strong>régua de participação acima do ticket médio</strong>: o cliente completa a compra para ganhar o número da sorte.',
      `Na padaria de referência da calculadora, o plano avulso de ${money(PLAN_SINGLE.totalPrice)} se paga com <strong>${pct1(padaria.breakEvenSalesLiftPct)}% a mais de vendas</strong> no mês.`,
      'Padaria, açougue e hortifrúti atendem o mesmo cliente: uma <a href="/blog/campanhas-comunitarias-e-coletivas-no-varejo/">campanha coletiva do bairro</a> soma o fluxo dos três.',
      'Fumos e derivados e bebidas alcoólicas com teor acima de 13º Gay-Lussac não podem ser objeto da promoção (<a href="/glossario/#decreto-70951-72">Decreto nº 70.951/72</a>, art. 10).'
    ],
    sections: [
      {
        id: 'dores-alimentacao',
        title: 'O que pesa no caixa da alimentação de bairro',
        html: `
<p>Padarias, açougues e hortifrútis dividem as mesmas pressões: compras pequenas, produto perecível que vira perda quando não gira, e a concorrência de supermercados e atacarejos, que disputam o mesmo cliente pelo preço. Baixar preço para responder corrói a margem de quem trabalha com volume limitado.</p>
<p>O ativo dessas lojas é outro: proximidade e frequência. O cliente passa em frente todos os dias. A promoção autorizada dá a ele um motivo para entrar na sua loja, e não na do concorrente, e para levar um item a mais.</p>`
      },
      {
        id: 'mecanicas-balcao',
        title: 'Mecânicas que funcionam no balcão',
        html: `
<ul class="article-checklist">
  <li><strong>Régua acima do ticket médio:</strong> no Natal Premiado 2026, cada R$ 50,00 em compras gerava 1 <a href="/glossario/numero-da-sorte/">número da sorte</a>. Em uma loja com ticket médio abaixo disso, a régua incentiva o cliente a completar a compra.</li>
  <li><strong>QR Code no caixa e na balança:</strong> o cadastro acontece no celular do cliente, na hora do pagamento, sem integração com o sistema da loja.</li>
  <li><strong>Campanha com os vizinhos:</strong> em uma campanha coletiva, a estrutura e a premiação são compartilhadas, e o cliente que compra pão de manhã lembra do açougue e do hortifrúti participantes na hora do almoço.</li>
  <li><strong>Dias fracos:</strong> em campanha exclusiva, o regulamento pode prever regras específicas para dias e horários de menor movimento.</li>
  <li><strong>Cadastro com consentimento:</strong> a base formada segue a ${ext(REF.lgpd, 'LGPD')} e permite avisar o cliente das próximas campanhas.</li>
</ul>
<div class="article-callout">
  <p><strong>O que fica fora da promoção:</strong> o art. 10 do ${ext(REF.decreto70951, 'Decreto nº 70.951/72')} não admite como objeto de promoção comercial medicamentos, armas, bebidas alcoólicas com teor acima de 13º Gay-Lussac e fumos e derivados. Padarias e mercearias que vendem esses itens precisam deixá-los fora da mecânica.</p>
</div>`
      },
      {
        id: 'simulacao-alimentacao',
        title: 'Simulação por tipo de loja',
        html: `
<p>${roiSentence('padaria')}</p>
${segmentsTable(['padaria', 'acougue', 'hortifruti'])}
<p>Os três cenários partem de faturamentos de referência. Informe os seus números na <a href="/calculadora-roi/?segmento=padaria">Calculadora de ROI</a> e compare os quatro planos na <a href="/calculadora-roi/#precos">tabela de preços</a>.</p>`
      }
    ],
    faqTitle: 'Perguntas frequentes de padarias, açougues e hortifrútis',
    faqs: [
      {
        question: 'Padaria com ticket médio baixo consegue participar de sorteio autorizado?',
        answer: `Sim. Na Calculadora de ROI, a padaria de referência (faturamento de ${money(segment('padaria').monthlyRevenue)} por mês e ticket médio de ${money(segment('padaria').averageTicket)}) paga o plano avulso de ${money(PLAN_SINGLE.totalPrice)} com ${pct1(padaria.breakEvenSalesLiftPct)}% a mais de vendas no mês. Como a frequência de visitas é alta, a régua de participação pode ficar acima do ticket médio para incentivar compras maiores.`
      },
      {
        question: 'Cigarros e bebidas alcoólicas vendidos na loja entram na promoção?',
        answer:
          'O art. 10 do Decreto nº 70.951/72 não admite como objeto de promoção comercial medicamentos, armas, bebidas alcoólicas com teor acima de 13º Gay-Lussac e fumos e derivados. Esses itens precisam ficar fora da mecânica, conforme o regulamento da campanha.'
      },
      {
        question: 'Para comércio de bairro, vale mais campanha coletiva ou exclusiva?',
        answer:
          'A campanha coletiva costuma ser a porta de entrada: a estrutura e a premiação são compartilhadas entre as participantes e a promotora mandatária conduz o protocolo no SCPC. A exclusiva faz sentido para redes com verba própria e regras específicas por produto ou por loja.'
      }
    ],
    cta: {
      title: 'Quer levar a campanha para o balcão da sua loja?',
      text: 'Simule o retorno com o faturamento da sua padaria, açougue ou hortifrúti, ou fale com a equipe sobre os próximos ciclos coletivos.',
      primary: { href: '/calculadora-roi/?segmento=padaria', label: 'Simular ROI para Padaria' },
      secondary: ctaContact('Campanha+Alimentacao+de+Bairro')
    }
  }),

  buildPost({
    slug: 'promocoes-para-lojas-de-cosmeticos-e-perfumarias',
    anchor: 'beleza',
    title: 'Promoções para Cosméticos e Perfumarias | PromoClicks',
    description:
      'Como lojas de cosméticos e perfumarias usam promoções autorizadas pela SPA/MF para vender mais nas datas de presente e garantir a recompra. Veja o guia.',
    category: 'Aplicação por Segmento',
    categorySlug: 'segmentos',
    breadcrumbLabel: 'Cosméticos e Perfumarias',
    searchIntent: 'Aplicação Setorial B2B (recompra, datas de presente e ticket médio em lojas de beleza)',
    definedEntities: [ENTITY.coletiva, ENTITY.exclusiva, ENTITY.lgpd, ENTITY.numero],
    cover: {
      slug: 'hero-beleza-cosmeticos',
      alt: 'Frascos de perfume sobre balcão de mármore em uma perfumaria com iluminação suave'
    },
    h1: 'Promoções para lojas de cosméticos e perfumarias: recompra, datas de presente e ticket maior.',
    lead: 'Perfumaria vende dois tipos de compra: a reposição do produto de uso diário e o presente das datas comemorativas. Uma promoção autorizada trabalha as duas e ainda forma a base de clientes que a loja precisa para vender de novo.',
    excerpt:
      'Guia para lojas de beleza: calendário de 2027, mecânicas de balcão para kits e presentes, base de clientes com consentimento e simulação de retorno.',
    keywords: [
      'promoção para loja de cosméticos',
      'sorteio para perfumaria',
      'como fidelizar clientes em loja de cosméticos',
      'promoção de Dia das Mães para perfumaria',
      'como aumentar o ticket médio em loja de beleza'
    ],
    references: [REF.spa, REF.lei5768, REF.portaria7638, REF.lgpd],
    takeawaysTitle: 'Principais pontos para lojas de beleza',
    takeaways: [
      'A promoção dá um motivo para o cliente <strong>repor o produto na loja física</strong>, e não no primeiro anúncio que aparecer.',
      `Para o Dia das Mães de 2027 (${longDate(maes.date)}), uma campanha que comece ${LEAD_IN_DAYS} dias antes precisa ser protocolada até <strong>${dmy(maes.window.closes)}</strong>.`,
      `No cenário de referência de Cosméticos / Perfumaria, o plano avulso se paga com <strong>${pct1(cosmeticos.breakEvenSalesLiftPct)}% a mais de vendas</strong> no mês.`,
      'O cadastro com consentimento forma a base para avisar da próxima data comemorativa, dentro da <a href="/glossario/lgpd-em-promocoes/">LGPD</a>.'
    ],
    sections: [
      {
        id: 'dores-beleza',
        title: 'Onde a loja de beleza perde venda',
        html: `
<p>Xampu, hidratante, esmalte e perfume de uso diário são compras de reposição: o cliente já sabe o que quer e compara preço no celular antes de sair de casa. Quando a loja física não oferece nada além do produto, a reposição migra para o canal mais barato do dia.</p>
<p>O segundo problema é a concentração nas datas de presente: entre uma e outra, a loja precisa de um motivo para o cliente voltar. A promoção autorizada atua nos dois pontos, com um incentivo que não mexe na tabela de preços.</p>`
      },
      {
        id: 'calendario-beleza',
        title: 'O calendário da beleza em 2027',
        html: `
<ul class="article-checklist">
  <li><strong>Dia Internacional da Mulher:</strong> ${dmy(womensDay)} (${weekday(womensDay)}).</li>
  <li><strong>Dia das Mães:</strong> ${dmy(maes.date)} (${weekday(maes.date)}). Protocolo até ${dmy(maes.window.closes)} para campanha começando em ${dmy(maes.start)}.</li>
  <li><strong>Dia dos Namorados:</strong> ${dmy(retailDate('namorados').date)} (${weekday(retailDate('namorados').date)}). Janela de protocolo de ${dmy(retailDate('namorados').window.opens)} a ${dmy(retailDate('namorados').window.closes)}.</li>
  <li><strong>Dia dos Pais:</strong> ${dmy(retailDate('pais').date)} (${weekday(retailDate('pais').date)}). Janela de ${dmy(retailDate('pais').window.opens)} a ${dmy(retailDate('pais').window.closes)}.</li>
  <li><strong>Black Friday e Natal:</strong> ${dmy(retailDate('black-friday').date)} e ${dmy(retailDate('natal').date)}. A janela de Natal fecha em ${dmy(retailDate('natal').window.closes)}.</li>
</ul>
<p>As janelas consideram campanha começando ${LEAD_IN_DAYS} dias antes da data, dentro da regra de 40 a 120 dias da ${ext(REF.portaria7638, 'Portaria SEAE/ME nº 7.638/2022')}. O quadro completo está no <a href="/blog/calendario-promocional-2027-datas-e-prazos-spa-mf/">calendário promocional de 2027</a>.</p>`
      },
      {
        id: 'mecanicas-beleza',
        title: 'Mecânicas para o balcão da perfumaria',
        html: `
<ul class="article-checklist">
  <li><strong>Régua que puxa o kit:</strong> um valor de participação acima do ticket médio incentiva levar o kit ou o segundo item, em vez de um produto avulso.</li>
  <li><strong>Presente com motivo a mais:</strong> nas datas comemorativas, o número da sorte é argumento para fechar a compra na loja, na hora.</li>
  <li><strong>Base para recompra:</strong> com cadastro consentido nos termos da ${ext(REF.lgpd, 'LGPD')}, a loja avisa o cliente da próxima campanha quando o produto estiver acabando.</li>
  <li><strong>Galeria e rua comercial:</strong> em <a href="/servicos/campanhas-coletivas/">campanha coletiva</a>, a perfumaria divide estrutura e premiação com as lojas vizinhas.</li>
  <li><strong>Marca e indústria:</strong> fabricantes usam <a href="/servicos/campanhas-exclusivas/">campanhas exclusivas</a> para ativar o ponto de venda. Veja os cases de <a href="/cases/loreal-paris/">L'Oréal Paris</a>, <a href="/cases/colorama/">Colorama</a> e <a href="/cases/dermaclub/">Dermaclub</a>.</li>
</ul>`
      },
      {
        id: 'simulacao-beleza',
        title: 'Simulação para Cosméticos / Perfumaria',
        html: `
<p>${roiSentence('cosmeticos-perfumaria')}</p>
${plansForSegmentTable('cosmeticos-perfumaria')}
<p>Ajuste faturamento, ticket e margem na <a href="/calculadora-roi/?segmento=cosmeticos-perfumaria">Calculadora de ROI</a> e compare os planos na <a href="/calculadora-roi/#precos">tabela de preços</a>.</p>`
      }
    ],
    faqTitle: 'Perguntas frequentes de lojas de beleza',
    faqs: [
      {
        question: 'Loja de cosméticos pequena consegue fazer sorteio autorizado?',
        answer: `Sim. Em campanha coletiva, a estrutura e a premiação são compartilhadas entre as empresas participantes e a promotora mandatária conduz o protocolo no SCPC. No cenário de referência de Cosméticos / Perfumaria da Calculadora de ROI (faturamento de ${money(segment('cosmeticos-perfumaria').monthlyRevenue)} por mês), o plano avulso de ${money(PLAN_SINGLE.totalPrice)} se paga com ${pct1(cosmeticos.breakEvenSalesLiftPct)}% a mais de vendas no mês.`
      },
      {
        question: 'Posso usar a promoção para formar uma base de clientes?',
        answer:
          'Sim, desde que o cadastro colete o consentimento do participante e informe a finalidade, nos termos da LGPD (Lei nº 13.709/2018). A base permite comunicar as próximas campanhas a quem aceitou receber.'
      },
      {
        question: 'Até quando protocolar a promoção de Dia das Mães da perfumaria?',
        answer: `O Dia das Mães de 2027 cai em ${longDate(maes.date)}. Para uma campanha própria que comece em ${longDate(maes.start)}, o protocolo no SCPC precisa ser feito entre ${dmy(maes.window.opens)} e ${dmy(maes.window.closes)}.`
      }
    ],
    cta: {
      title: 'Quer chegar ao Dia das Mães com a campanha autorizada?',
      text: 'Simule o retorno para a sua loja de beleza ou fale com a equipe sobre campanhas coletivas e exclusivas.',
      primary: { href: '/calculadora-roi/?segmento=cosmeticos-perfumaria', label: 'Simular ROI para Perfumaria' },
      secondary: ctaContact('Campanha+Cosmeticos+e+Perfumaria')
    }
  }),

  buildPost({
    slug: 'promocoes-para-lojas-de-moveis-eletro-e-oticas',
    anchor: 'alto-valor',
    title: 'Promoções para Móveis, Eletro e Óticas | PromoClicks',
    description:
      'Como lojas de móveis, eletrodomésticos, eletrônicos e óticas usam promoções autorizadas para fechar vendas de maior valor e manter o carnê em dia.',
    category: 'Aplicação por Segmento',
    categorySlug: 'segmentos',
    breadcrumbLabel: 'Móveis, Eletro e Óticas',
    searchIntent: 'Aplicação Setorial B2B (fechamento de vendas de alto valor e crediário em móveis, eletro e óticas)',
    definedEntities: [ENTITY.adimplencia, ENTITY.cartao, ENTITY.coletiva, ENTITY.numero],
    cover: {
      slug: 'servicos-exclusivas-flagship-store',
      alt: 'Cliente e consultora de vendas conversando no balcão de uma loja de alto padrão'
    },
    h1: 'Promoções para lojas de móveis, eletrodomésticos e óticas: como decidir a venda de maior valor.',
    lead: 'Em móveis, eletrodomésticos, eletrônicos e óticas o cliente compra poucas vezes, pesquisa muito e compara preço em várias lojas. A promoção autorizada entra como argumento de fechamento e como motivo para manter o carnê em dia.',
    excerpt:
      'Guia para lojas de bens de maior valor: quantas vendas a mais pagam o plano, uso da promoção no fechamento e no crediário, e simulação por segmento.',
    keywords: [
      'promoção para loja de móveis',
      'sorteio para loja de eletrodomésticos',
      'promoção para ótica',
      'campanha promocional para loja com crediário próprio',
      'adimplência premiada em loja de móveis'
    ],
    references: [REF.spa, REF.lei5768, REF.decreto70951, REF.lgpd],
    takeawaysTitle: 'Principais pontos para vendas de maior valor',
    takeaways: [
      `Na loja de móveis de referência, <strong>${whole(Math.ceil(moveis.breakEvenTransactions))} vendas a mais no mês</strong> pagam o plano avulso de ${money(PLAN_SINGLE.totalPrice)}.`,
      'Quando o cliente está entre duas lojas com preço parecido, o número da sorte é o <strong>argumento de fechamento</strong> que não mexe no desconto.',
      'Lojas com crediário próprio usam a <a href="/blog/inadimplencia-no-brasil-campanhas-de-adimplencia-premiada/">adimplência premiada</a> para incentivar a parcela em dia.',
      'O prêmio não pode ser convertido em moeda corrente (Decreto nº 70.951/72, art. 15, § 5º); por isso campanhas usam bens ou <a href="/glossario/cartao-pre-pago-sem-saque/">cartão pré-pago sem saque</a>.'
    ],
    sections: [
      {
        id: 'poucas-vendas',
        title: 'Poucas transações, cada uma decisiva',
        html: `
<p>Nos cenários de referência da calculadora, a padaria fecha cerca de ${whole(Math.round(padaria.avgTransactions))} vendas por mês; a loja de móveis, cerca de ${whole(Math.round(moveis.avgTransactions))}. Com poucas transações, cada venda perdida para o concorrente pesa no resultado, e cada venda recuperada também.</p>
<p>${roiSentence('loja-de-moveis')}</p>
<p>Esse é o raciocínio para bens de maior valor: a campanha não precisa mover multidões, precisa decidir algumas compras que já estavam sendo pesquisadas.</p>`
      },
      {
        id: 'usos-da-promocao',
        title: 'Três usos da promoção em bens de maior valor',
        html: `
<ul class="article-checklist">
  <li><strong>Fechamento:</strong> o vendedor apresenta a campanha no momento da decisão. O cliente leva o produto que já queria e ganha números da sorte, sem que a loja mexa no preço.</li>
  <li><strong>Crediário em dia:</strong> na <a href="/glossario/#adimplencia-premiada">adimplência premiada</a>, clientes sem parcelas vencidas até a data de corte recebem números da sorte. Veja o <a href="/blog/case-marksaint-adimplencia-premiada-natal-2026/">case MarkSaint</a>.</li>
  <li><strong>Base para a próxima compra:</strong> o cadastro consentido nos termos da ${ext(REF.lgpd, 'LGPD')} permite avisar quem comprou o sofá da campanha de eletrodomésticos, ou quem fez os óculos da próxima troca de lentes.</li>
</ul>
<div class="article-callout">
  <p><strong>Sobre o prêmio:</strong> o ${ext(REF.decreto70951, 'Decreto nº 70.951/72')} (art. 15, § 5º) veda a conversão da premiação em moeda corrente. No Natal Premiado 2026, o prêmio principal foi um Cartão Pré-Pago de R$ 1.000,00 sem função saque e/ou transferência.</p>
</div>`
      },
      {
        id: 'simulacao-alto-valor',
        title: 'Simulação por segmento',
        html: `
${segmentsTable(['loja-de-moveis', 'eletrodomesticos', 'eletronicos-e-celulares', 'otica'])}
<p>Em todos os cenários, o número de vendas a mais para pagar o plano é pequeno porque o ticket é alto. Teste com a sua margem real na <a href="/calculadora-roi/?segmento=loja-de-moveis">Calculadora de ROI</a>; se a sua loja participa de mais de uma data no ano, compare os planos de 3, 6 e 12 meses na <a href="/calculadora-roi/#precos">tabela de preços</a>.</p>`
      }
    ],
    faqTitle: 'Perguntas frequentes de lojas de móveis, eletro e óticas',
    faqs: [
      {
        question: 'Quantas vendas a mais pagam o plano em uma loja de móveis?',
        answer: `No cenário de referência da Calculadora de ROI para Loja de móveis (faturamento de ${money(segment('loja-de-moveis').monthlyRevenue)} por mês, ticket médio de ${money(segment('loja-de-moveis').averageTicket)} e 30% de margem de contribuição), ${whole(Math.ceil(moveis.breakEvenTransactions))} vendas a mais no mês pagam o plano avulso de ${money(PLAN_SINGLE.totalPrice)}.`
      },
      {
        question: 'Posso premiar o cliente que paga o carnê em dia?',
        answer:
          'Sim. É a mecânica de adimplência premiada: clientes sem parcelas vencidas até a data de corte recebem números da sorte, dentro de uma campanha autorizada pela SPA/MF.'
      },
      {
        question: 'O prêmio da campanha pode ser pago em dinheiro?',
        answer:
          'Não. O Decreto nº 70.951/72 (art. 15, § 5º) veda a conversão da premiação em moeda corrente. Por isso as campanhas usam bens, serviços ou cartão pré-pago sem função de saque e transferência.'
      }
    ],
    cta: {
      title: 'Quer usar a campanha para fechar as vendas de maior valor?',
      text: 'Simule quantas vendas a mais pagam o plano na sua loja ou fale com a equipe sobre os próximos ciclos coletivos.',
      primary: { href: '/calculadora-roi/?segmento=loja-de-moveis', label: 'Simular ROI para Loja de Móveis' },
      secondary: ctaContact('Campanha+Moveis+Eletro+e+Oticas')
    }
  }),

  buildPost({
    slug: 'promocao-de-volta-as-aulas-para-papelarias-e-escolas',
    anchor: 'volta-as-aulas',
    title: 'Promoção de Volta às Aulas para Papelarias | PromoClicks',
    description:
      'O que papelarias, livrarias e escolas ainda conseguem fazer na volta às aulas de 2027, os prazos de protocolo na SPA/MF e a simulação de retorno.',
    category: 'Aplicação por Segmento',
    categorySlug: 'segmentos',
    breadcrumbLabel: 'Volta às Aulas',
    searchIntent: 'Aplicação Setorial e Sazonal B2B (volta às aulas em papelarias, livrarias e instituições de ensino)',
    definedEntities: [ENTITY.scpc, ENTITY.coletiva, ENTITY.adimplencia, ENTITY.lgpd],
    cover: {
      slug: 'hero-educacao-cooperativas',
      alt: 'Auditório escolar vazio com arquibancada de madeira e janelas amplas ao entardecer'
    },
    h1: 'Promoção de volta às aulas: o que papelarias, livrarias e escolas conseguem fazer em 2027.',
    lead: 'A lista de material concentra a venda da papelaria em poucas semanas. Para quem ainda não protocolou nada, o prazo legal já define o que é possível em janeiro e o que fica para o segundo semestre.',
    excerpt:
      'Prazos de protocolo para a volta às aulas, mecânicas para papelarias e livrarias, adimplência premiada para escolas e simulação de retorno.',
    keywords: [
      'promoção de volta às aulas para papelaria',
      'sorteio de volta às aulas',
      'campanha de matrícula e rematrícula para escola',
      'promoção para papelaria e livraria',
      'adimplência premiada em escola'
    ],
    references: [REF.portaria7638, REF.scpc, REF.lei5768, REF.lgpd],
    takeawaysTitle: 'Principais pontos para a volta às aulas',
    takeaways: [
      `Um pedido de campanha própria feito em ${dmy(PUBLISHED_DATE)} só permite início a partir de <strong>${dmy(EARLIEST_START_IF_FILED_TODAY)}</strong>, por causa da antecedência mínima de 40 dias.`,
      `Para a volta às aulas do segundo semestre, com início em ${dmy(midYearStart)}, o protocolo vai de <strong>${dmy(midYearWindow.opens)} a ${dmy(midYearWindow.closes)}</strong>.`,
      `Na papelaria de referência da calculadora, o plano avulso se paga com <strong>${pct1(papelaria.breakEvenSalesLiftPct)}% a mais de vendas</strong> no mês.`,
      'Escolas e cursos usam a <a href="/blog/inadimplencia-no-brasil-campanhas-de-adimplencia-premiada/">adimplência premiada</a> para incentivar mensalidade em dia.'
    ],
    sections: [
      {
        id: 'prazo-volta-as-aulas',
        title: 'O prazo já decidiu parte da resposta',
        html: `
<p>O pedido de autorização entra no ${ext(REF.scpc, 'SCPC')} entre 40 e 120 dias antes do início da campanha (${ext(REF.portaria7638, 'Portaria SEAE/ME nº 7.638/2022')}). Por isso, uma campanha própria protocolada em ${dmy(PUBLISHED_DATE)} não começa antes de ${dmy(EARLIEST_START_IF_FILED_TODAY)}, quando a lista de material de janeiro já foi comprada.</p>
<div class="table-wrapper">
  <table class="data-table">
    <thead>
      <tr>
        <th scope="col">Momento</th>
        <th scope="col">Início da campanha</th>
        <th scope="col">Janela de protocolo no SCPC</th>
        <th scope="col">Caminho</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Janeiro de 2027</strong></td><td>Já em curso</td><td>Encerrada para campanha própria</td><td>Consultar campanhas coletivas com inscrições abertas</td></tr>
      <tr><td><strong>Segundo semestre de 2027</strong></td><td>${dmy(midYearStart)}</td><td>${dmy(midYearWindow.opens)} a ${dmy(midYearWindow.closes)}</td><td>Campanha própria ou coletiva</td></tr>
      <tr><td><strong>Volta às aulas de 2028</strong></td><td>${dmy(nextYearStart)}</td><td>${dmy(nextYearWindow.opens)} a ${dmy(nextYearWindow.closes)}</td><td>Campanha própria ou coletiva</td></tr>
    </tbody>
  </table>
</div>
<p>As datas de início são exemplos; a janela acompanha o primeiro dia da sua campanha. ${TRIAL_NOTE}</p>`
      },
      {
        id: 'papelarias-e-livrarias',
        title: 'Papelarias e livrarias: mecânicas para a lista de material',
        html: `
<ul class="article-checklist">
  <li><strong>A lista inteira na mesma loja:</strong> uma régua de participação acima do ticket médio incentiva o responsável a fechar a lista em uma compra só, em vez de dividir entre papelaria, supermercado e internet.</li>
  <li><strong>Cadastro no caixa:</strong> o QR Code de balcão registra a participação no celular, sem integração com o sistema da loja.</li>
  <li><strong>Reposição ao longo do ano:</strong> com cadastro consentido nos termos da ${ext(REF.lgpd, 'LGPD')}, a papelaria avisa das campanhas seguintes quando cadernos e canetas acabam.</li>
  <li><strong>Vizinhos de calendário:</strong> lojas de uniforme, calçados e mochilas atendem o mesmo cliente no mesmo mês. Em <a href="/blog/campanhas-comunitarias-e-coletivas-no-varejo/">campanha coletiva</a>, todas dividem estrutura e premiação.</li>
</ul>`
      },
      {
        id: 'escolas-e-cursos',
        title: 'Escolas e cursos: mensalidade em dia',
        html: `
<p>Para instituições de ensino, o problema de caixa não é a lista de material, é a mensalidade atrasada. A <a href="/glossario/#adimplencia-premiada">adimplência premiada</a> trata disso com incentivo no lugar de cobrança: alunos ou responsáveis sem parcelas vencidas até a data de corte recebem números da sorte, dentro de uma campanha autorizada pela SPA/MF.</p>
<p>O portfólio da PromoClicks tem campanhas no setor de educação: veja os cases de <a href="/cases/grau-tecnico/">Grau Técnico</a> e <a href="/cases/editora-moderna/">Editora Moderna</a>.</p>`
      },
      {
        id: 'simulacao-papelaria',
        title: 'Simulação para papelaria',
        html: `
<p>${roiSentence('papelaria')}</p>
${plansForSegmentTable('papelaria')}
<p>A venda da papelaria é concentrada, então teste também o seu faturamento de janeiro e de julho na <a href="/calculadora-roi/?segmento=papelaria">Calculadora de ROI</a>.</p>`
      }
    ],
    faqTitle: 'Perguntas frequentes sobre a volta às aulas',
    faqs: [
      {
        question: 'Ainda dá tempo de fazer promoção própria de volta às aulas em janeiro de 2027?',
        answer: `Com campanha própria, não: o protocolo no SCPC exige de 40 a 120 dias de antecedência, então um pedido feito em ${dmy(PUBLISHED_DATE)} só permite início a partir de ${dmy(EARLIEST_START_IF_FILED_TODAY)}. A alternativa imediata é consultar as campanhas coletivas com inscrições abertas.`
      },
      {
        question: 'Escola pode sortear prêmios para quem paga a mensalidade em dia?',
        answer:
          'Sim, pela mecânica de adimplência premiada, em campanha autorizada pela SPA/MF: alunos ou responsáveis sem parcelas vencidas até a data de corte recebem números da sorte.'
      },
      {
        question: 'Quanto uma papelaria precisa vender a mais para pagar o plano?',
        answer: `No cenário de referência da Calculadora de ROI para Papelaria (faturamento de ${money(segment('papelaria').monthlyRevenue)} por mês, ticket médio de ${money(segment('papelaria').averageTicket)} e 30% de margem de contribuição), o plano avulso de ${money(PLAN_SINGLE.totalPrice)} se paga com ${pct1(papelaria.breakEvenSalesLiftPct)}% a mais de vendas no mês, cerca de ${whole(Math.ceil(papelaria.breakEvenTransactions))} vendas no ticket médio.`
      }
    ],
    cta: {
      title: 'Quer preparar a próxima volta às aulas dentro do prazo?',
      text: 'Simule o retorno para a sua papelaria ou fale com a equipe sobre campanhas coletivas e adimplência premiada para escolas.',
      primary: { href: '/calculadora-roi/?segmento=papelaria', label: 'Simular ROI para Papelaria' },
      secondary: ctaContact('Campanha+Volta+as+Aulas')
    }
  })
];
