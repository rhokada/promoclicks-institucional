/**
 * PromoClicks — Páginas institucionais: Quem somos, Confiabilidade, Autor/CEO, Participe, Contato e Link na Bio
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG, getCommercialWhatsappUrl } from '../config/siteConfig.mjs';
import { PRESS_ARTICLES } from '../config/pressConfig.mjs';
import { PAGE_FAQS } from '../config/faqConfig.mjs';
import { NATAL_PREMIADO_2026, getCampaignPhase } from '../config/campaignConfig.mjs';
import { BLOG_POSTS } from '../config/blogConfig.mjs';
import { GLOSSARY_TERMS } from '../config/glossaryConfig.mjs';
import { CASES_CATALOG } from '../config/casesConfig.mjs';
import { renderResponsiveImage, renderCompactBrandsStrip, renderClientLogosTrustStrip } from '../components/layoutComponents.mjs';
import { renderAuthorityPillars } from '../components/interactiveComponents.mjs';
import {
  BRAND_HTML,
  renderTimeStampBar,
  renderBenefitIcon,
  renderEditorialHero
} from './pageHelpers.mjs';

export function getQuemSomosContent() {
  const h1 = SITE_CONFIG.routes['/quem-somos/'].h1;
  return `
    <!-- Hero Institucional -->
    ${renderEditorialHero({
      slug: 'quem-somos-governanca-estrategia-dados',
      alt: 'Lideranças estratégicas analisando fluxo de jornada promocional e indicadores de dados em sala de reunião executiva',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            A ${BRAND_HTML} não é apenas uma plataforma: é uma empresa capacitada e habilitada para estruturar promoções comerciais legalizadas completas. Nossa razão social é <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ: 26.702.873/0001-30). Levamos a experiência obtida na operação de grandes promoções nacionais para empresas de diversos portes e segmentos, com segurança jurídica e clareza operacional.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/servicos/" class="btn btn--primary">Conhecer nossas soluções <span aria-hidden="true">→</span></a>
            <a href="/contato/?assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--secondary">Falar com nossa equipe</a>
          </div>`
    })}

    <!-- Quem Opera e o que a Equipe Assume (Abertura Operacional) -->
    <section class="section surface-light" id="quem-opera">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Quem opera a plataforma e o que nossa equipe assume na prática</h2>
          </div>
          <p class="section-lede">
            A <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ 26.702.873/0001-30, fundada em dezembro de 2016 em São Paulo) opera integralmente a plataforma ${BRAND_HTML} — da engenharia de validação fiscal à governança perante a SPA/MF.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card card--featured">
            <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
            <h3>Jurídico e protocolo SPA/MF</h3>
            <p>Elaboração do regulamento oficial, submissão no SCPC, acompanhamento da autorização, apuração vinculada à Loteria Federal e prestação final de contas.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
            <h3>Plataforma e validação antifraude</h3>
            <p>Hotsite mobile, geração de páginas individuais por loja (<code>/SUALOJA</code>) e QR Code de balcão, conferência de chaves fiscais e bloqueio de duplicidades sob a LGPD.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Operação e atendimento ao participante</h3>
            <p>Canal dedicado de suporte ao consumidor (ex.: <code>natalpremiado@promoclicks.com.br</code>), auditoria dos ganhadores e relatórios executivos pós-campanha.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Liderança Executiva: Fundador e CEO (Com Marcos Datados) -->
    <section class="section surface-warm" id="lideranca">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Quem está à frente da PromoClicks</h2>
          </div>
          <p class="section-lede">
            Trajetória executiva de ${SITE_CONFIG.ceo.name} ligada a marcos verificáveis de fundação, operações nacionais documentadas e artigos técnicos publicados.
          </p>
        </div>

        <article class="ceo-profile-card">
          <div class="ceo-photo-frame">
            <picture>
              <source srcset="${SITE_CONFIG.ceo.photoWebp}" type="image/webp">
              <img
                src="${SITE_CONFIG.ceo.photoJpg}"
                alt="${SITE_CONFIG.ceo.name} — ${SITE_CONFIG.ceo.jobTitle} da PromoClicks"
                width="${SITE_CONFIG.ceo.photoWidth}"
                height="${SITE_CONFIG.ceo.photoHeight}"
                loading="lazy"
                decoding="async"
                class="ceo-photo-img">
            </picture>
          </div>
          <div class="ceo-profile-body">
            <h3>${SITE_CONFIG.ceo.name}</h3>
            <p class="ceo-role-subtitle">${SITE_CONFIG.ceo.jobTitle} · ${SITE_CONFIG.ceo.organization}</p>
            <p>
              Fundador da <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ: 26.702.873/0001-30), constituída em dezembro de 2016 em São Paulo – SP para desenvolver sistemas de alta disponibilidade e soluções de análise de dados voltadas ao mercado promocional brasileiro.
            </p>
            <ul class="check-list" style="margin: 0.75rem 0 1rem;">
              <li><strong>Dez/2016:</strong> fundação da Big Data Helix Tecnologia Ltda. em São Paulo/SP.</li>
              <li><strong>Operações nacionais documentadas (janelas de 3 meses):</strong> condução técnica de campanhas para <a href="/cases/urbano-alimentos/" style="text-decoration: underline;">Urbano Alimentos</a> (180 mil usuários únicos e 91 mil cadastros), <a href="/cases/ultrafarma/" style="text-decoration: underline;">Ultrafarma</a> (163 mil acessos e 101 mil cadastros) e <a href="/cases/sig-combibloc/" style="text-decoration: underline;">SIG Combibloc</a> (rastreamento unitário).</li>
              <li><strong>Dez/2026:</strong> coordenação da campanha coletiva <a href="/natal-premiado/" style="text-decoration: underline;">Natal Premiado 2026</a> (${NATAL_PREMIADO_2026.certificateFull}, 14 empresas participantes) e autoria dos ${BLOG_POSTS.length} guias técnicos do blog.</li>
            </ul>
            <ul class="ceo-expertise-tags" aria-label="Áreas de especialidade de ${SITE_CONFIG.ceo.name}">
              ${SITE_CONFIG.ceo.knowsAbout.map((item) => `<li class="ceo-expertise-tag">${item}</li>`).join('\n              ')}
            </ul>
            <div class="cta-group">
              <a href="${SITE_CONFIG.ceo.authorPath}" class="btn btn--primary" data-track="quem_somos_ceo_author">
                Ver página de autor e artigos assinados <span aria-hidden="true">→</span>
              </a>
              <a href="${SITE_CONFIG.ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="quem_somos_ceo_linkedin">
                Perfil no LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Faixa Compacta de Clientes e Autoridade Corporativa -->
    ${renderCompactBrandsStrip({
      title: 'Marcas e redes atendidas pela Big Data Helix / PromoClicks',
      ctaHref: '/cases/',
      ctaLabel: `Explorar catálogo de ${CASES_CATALOG.length} cases`
    })}

    <!-- Manifesto e Tese Institucional -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Usamos nossa expertise de grandes campanhas nacionais ao alcance de empresas de todos os portes.</h2>
          </div>
          <p class="section-lede">
            Muitas empresas acreditam que realizar uma promoção comercial legalizada perante a SPA/MF é algo inacessível ou restrito a grandes conglomerados. A ${BRAND_HTML} foi criada para transformar essa realidade. Reunimos a bagagem de operações que movimentaram centenas de milhares de consumidores em todo o Brasil para entregar campanhas promocionais estruturadas, acessíveis e 100% legalizadas.
          </p>
        </div>

        ${renderAuthorityPillars()}
      </div>
    </section>

    <!-- Missão, Visão e Valores -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Missão, Visão e Valores que sustentam nossa entrega.</h2>
          </div>
          <p>
            Nossa cultura combina a disciplina de quem protege o investimento do lojista com a agilidade tecnológica necessária para engajar o consumidor moderno.
          </p>
        </div>

        <div class="cards-grid cards-grid--2" style="margin-bottom: 2rem;">
          <article class="card card--featured">
            <h3>Democratizar promoções legalizadas de alto impacto</h3>
            <p>
              Conectar nossa expertise na operação de grandes promoções a empresas e comércios de todos os segmentos e portes, impulsionando vendas com segurança jurídica inequívoca e excelente relação custo-benefício.
            </p>
          </article>
          <article class="card">
            <h3>Referência em promoções acessíveis e de alto impacto</h3>
            <p>
              Consolidar-se como a principal empresa no Brasil em soluções de promoções comerciais acessíveis e seguras para o varejo e indústrias, reconhecida pela excelência técnica, conformidade regulatória e geração de resultados.
            </p>
          </article>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card">
            <h3>Obsessão pela venda</h3>
            <p>Nossas campanhas são meios para um fim comercial concreto: aumentar o fluxo de clientes, estimular o giro de estoque e favorecer a recompra.</p>
          </article>
          <article class="card">
            <h3>Rigor regulatório SPA</h3>
            <p>Atuamos com total respeito às normas vigentes de promoções comerciais da Secretaria de Prêmios e Apostas (SPA/MF) e à proteção de dados pessoais (LGPD).</p>
          </article>
          <article class="card">
            <h3>Relação custo/benefício e viabilidade</h3>
            <p>Estruturamos modelos inteligentes com excelente relação custo-benefício para que empresas de diversos portes tenham acesso ao mesmo padrão promocional de grandes redes.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Como Estruturamos e Operamos Campanhas -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>O que torna uma campanha PromoClicks diferente no dia a dia da loja.</h2>
          </div>
          <p>
            Sabemos que o varejista não pode perder tempo com processos burocráticos no caixa. Por isso, estruturamos a operação em três camadas operacionais.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('qr')}</div>
            <h3>Identificação imediata por loja</h3>
            <p>Cada estabelecimento participante conta com página customizada (ex.: <code>natalpremiado.promoclicks.com.br/SUALOJA</code>) e QR Code próprio, facilitando a divulgação no balcão e nas redes sociais.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('gift')}</div>
            <h3>Captação fluida via mobile</h3>
            <p>O consumidor realiza o cadastro e o envio do comprovante fiscal diretamente pelo smartphone, sem filas na loja e com regras de participação apresentadas de forma transparente.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Acompanhamento e conformidade</h3>
            <p>Monitoramos os registros de participação, validamos os critérios previstos no regulamento e entregamos conformidade e segurança jurídica do início ao fim.</p>
          </article>
        </div>

        <div class="editorial-duo-grid">
          <article class="editorial-visual-card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'cases-sucesso-crescimento-comercial',
                alt: 'Equipe de varejo acompanhando crescimento comercial e indicadores de campanhas em operação',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 100vw, 50vw'
              })}
            </div>
            <div class="editorial-visual-card__body">
              <h3>Escala operacional validada em grandes campanhas nacionais</h3>
              <p>Conheça as operações já conduzidas com marcas líderes em alimentos, varejo farmacêutico e bens de consumo.</p>
            </div>
          </article>

          <article class="editorial-visual-card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'blog-regulamentacao-spa-compliance',
                alt: 'Processo regulatório e prestação de contas em conformidade com a SPA/MF',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 100vw, 50vw'
              })}
            </div>
            <div class="editorial-visual-card__body">
              <h3>Governança jurídica integral em todas as frentes</h3>
              <p>Da elaboração do regulamento oficial à validação dos comprovantes fiscais e entrega dos prêmios com total transparência.</p>
            </div>
          </article>
        </div>

        <div class="cta-group" style="margin-top: 2.5rem;">
          <a href="/a-promoclicks-e-confiavel/" class="btn btn--primary">Verificar CNPJ, SPA/MF e Compliance <span aria-hidden="true">→</span></a>
          <a href="/natal-premiado/" class="btn btn--outline">Ver aplicação prática no Natal Premiado 2026</a>
          <a href="/cases/" class="btn btn--outline">Consultar indicadores e referências de campanhas</a>
          <a href="/na-midia/" class="btn btn--outline">PromoClicks na Mídia</a>
        </div>
      </div>
    </section>
  `;
}

export function getConfiavelContent() {
  const h1 = SITE_CONFIG.routes['/a-promoclicks-e-confiavel/'].h1;
  const trustFaqs = PAGE_FAQS['/a-promoclicks-e-confiavel/']?.items || [];
  const addr = SITE_CONFIG.corporateAddress;
  const channels = SITE_CONFIG.channels;
  const ceo = SITE_CONFIG.ceo;
  const campaign = NATAL_PREMIADO_2026;
  const trustCommercialWa = getCommercialWhatsappUrl('Olá! Vim pela página de confiabilidade da PromoClicks e quero confirmar informações sobre uma campanha.');

  return `
    ${renderEditorialHero({
      slug: 'quem-somos-governanca-estrategia-dados',
      alt: 'Central institucional de verificação de confiabilidade, CNPJ, compliance SPA/MF e LGPD da PromoClicks',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          <strong>Sim.</strong> A PromoClicks é operada pela <strong>${campaign.promoterLegalName}</strong> (CNPJ <strong>${campaign.promoterCnpj}</strong>), empresa ativa desde <strong>13/12/2016</strong> em São Paulo/SP, com campanhas regulamentadas perante a <strong>SPA/MF</strong> (Lei nº 5.768/1971), apuração oficial pela Loteria Federal e portfólio de <strong>${CASES_CATALOG.length} marcas atendidas</strong>.
        </p>
        ${renderTimeStampBar('2026-12-21', '2026-12-21', `Revisão institucional: ${ceo.name}`)}
        <div class="cta-group cta-group--centered">
          <a href="#dados-cadastrais" class="btn btn--primary">Conferir CNPJ e dados oficiais <span aria-hidden="true">↓</span></a>
          <a href="#guia-antigolpe" class="btn btn--secondary">Verificar se um link é oficial</a>
        </div>`
    })}

    <!-- Resposta Direta para Usuários e Motores de Resposta (GEO) -->
    <section class="section surface-light" style="padding-bottom: 1.5rem;">
      <div class="container glossary-term-container">
        <div class="article-takeaways" role="region" aria-label="Resumo direto de confiabilidade">
          <h2>Resposta direta: a PromoClicks é confiável?</h2>
          <p>
            <strong>Sim. A PromoClicks é uma empresa brasileira legalmente constituída e ativa desde 2016.</strong> A plataforma opera sob a razão social <strong>${campaign.promoterLegalName}</strong> (CNPJ <strong>${campaign.promoterCnpj}</strong>), sediada em São Paulo/SP e fundada por <strong>${ceo.name}</strong>. Todas as promoções comerciais públicas seguem a <strong>Lei Federal nº 5.768/1971</strong> e o <strong>Decreto nº 70.951/1972</strong>, com autorização prévia da <strong>Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF)</strong> — como o <strong>${campaign.certificateFull}</strong> no <strong>${campaign.name}</strong>. A participação do consumidor após compra elegível é <strong>sempre gratuita</strong>: a empresa nunca cobra Pix ou taxa antecipada para liberar prêmio.
          </p>
        </div>
      </div>
    </section>

    <!-- 1. Dados Corporativos e Cadastrais -->
    <section class="section surface-warm" id="dados-cadastrais" aria-labelledby="dados-cadastrais-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="dados-cadastrais-titulo">1. Dados corporativos e registro legal verificáveis</h2>
          </div>
          <p class="section-lede">
            Confira abaixo os dados cadastrais oficiais e compare diretamente na <a href="https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">consulta pública de CNPJ da Receita Federal ↗</a>.
          </p>
        </div>

        <div class="table-wrapper">
          <table class="comparison-table case-results-table">
            <thead>
              <tr>
                <th scope="col">Campo Oficial</th>
                <th scope="col">Informação Verificada</th>
                <th scope="col">Como Conferir</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Marca / Plataforma</th>
                <td><strong>PromoClicks</strong></td>
                <td>Domínio oficial exclusivo: <code>promoclicks.com.br</code></td>
              </tr>
              <tr>
                <th scope="row">Razão Social</th>
                <td><strong>${campaign.promoterLegalName}</strong></td>
                <td>Emitente responsável no rodapé e no regulamento oficial SPA/MF</td>
              </tr>
              <tr>
                <th scope="row">CNPJ</th>
                <td><strong>${campaign.promoterCnpj}</strong></td>
                <td><a href="https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Consultar situação na Receita Federal ↗</a></td>
              </tr>
              <tr>
                <th scope="row">Data de Fundação</th>
                <td><strong>13/12/2016</strong></td>
                <td>Atuação contínua em tecnologia, dados e promoções comerciais</td>
              </tr>
              <tr>
                <th scope="row">Endereço Registrado</th>
                <td><strong>${addr.streetAddress}</strong><br>${addr.addressLocality}/${addr.addressRegion} · CEP ${addr.postalCode} · Brasil</td>
                <td>Correspondente ao registro empresarial da Big Data Helix Tecnologia</td>
              </tr>
              <tr>
                <th scope="row">Fundador e CEO</th>
                <td><strong>${ceo.name}</strong></td>
                <td><a href="${ceo.authorPath}" style="text-decoration: underline;">Página de autor e trajetória →</a> · <a href="${ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">LinkedIn ↗</a></td>
              </tr>
              <tr>
                <th scope="row">Área de Atuação</th>
                <td><strong>Todo o território brasileiro</strong></td>
                <td>Campanhas coletivas regionais/nacionais e projetos exclusivos B2B</td>
              </tr>
              <tr>
                <th scope="row">Telefone / WhatsApp Oficial</th>
                <td><strong>${channels.whatsappCommercialDisplay}</strong></td>
                <td>Atendimento comercial: ${channels.commercialHours}</td>
              </tr>
              <tr>
                <th scope="row">E-mails Oficiais</th>
                <td><strong>Comercial:</strong> ${channels.commercialEmail}<br><strong>Consumidor (Natal 2026):</strong> ${campaign.consumerSupportEmail}</td>
                <td>Domínio exclusivamente <code>@promoclicks.com.br</code></td>
              </tr>
              <tr>
                <th scope="row">Instagram Oficial</th>
                <td><strong>${SITE_CONFIG.socialInstagram}</strong></td>
                <td><a href="${SITE_CONFIG.socialInstagramUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Acessar perfil oficial ↗</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 2. Compliance Regulatório SPA/MF e LGPD -->
    <section class="section surface-light" id="compliance-regulatorio" aria-labelledby="compliance-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="compliance-titulo">2. Compliance regulatório: SPA/MF, Lei nº 5.768/71 e LGPD</h2>
          </div>
          <p class="section-lede">
            Promoções comerciais no Brasil são fiscalizadas pelo Ministério da Fazenda. Abaixo está cada pilar legal cumprido nas operações da PromoClicks.
          </p>
        </div>

        <div class="table-wrapper">
          <table class="comparison-table case-results-table">
            <thead>
              <tr>
                <th scope="col">Pilar de Compliance</th>
                <th scope="col">Base Legal / Evidência</th>
                <th scope="col">O Que Isso Garante na Prática</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Autorização Federal (SPA/MF)</th>
                <td><a href="https://www.planalto.gov.br/ccivil_03/leis/l5768.htm" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Lei nº 5.768/1971 ↗</a> · <a href="https://www.planalto.gov.br/ccivil_03/decreto/1970-1979/d70951.htm" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Decreto nº 70.951/1972 ↗</a> · Decreto nº 11.907/2024</td>
                <td>Protocolo eletrônico no <a href="/glossario/scpc/" style="text-decoration: underline;">SCPC</a> e recolhimento da <a href="/glossario/taxa-gru/" style="text-decoration: underline;">Taxa GRU</a> antes da divulgação de qualquer sorteio.</td>
              </tr>
              <tr>
                <th scope="row">Campanha Coletiva Ativa</th>
                <td><strong>${campaign.certificateFull}</strong><br>(${campaign.name} · ${campaign.participatingCompaniesCount} empresas participantes)</td>
                <td><a href="${campaign.regulationUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Regulamento público no portal ↗</a> · <a href="${campaign.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">PDF homologado ↗</a></td>
              </tr>
              <tr>
                <th scope="row">Auditoria dos Sorteios</th>
                <td>Extrações oficiais da <a href="https://loterias.caixa.gov.br/Paginas/Federal.aspx" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Loteria Federal (Caixa) ↗</a></td>
                <td>Critério matemático público e auditável por qualquer participante — sem sorteios internos manipuláveis.</td>
              </tr>
              <tr>
                <th scope="row">Formato dos Prêmios</th>
                <td>${campaign.prizes.mainPrizeDescription}</td>
                <td>Conformidade integral com o art. 15, § 5º do Decreto nº 70.951/72 (sem conversão em espécie).</td>
              </tr>
              <tr>
                <th scope="row">Prestação de Contas</th>
                <td>Obrigação legal no SCPC em até 30 dias após a entrega dos prêmios</td>
                <td>Envio de ata, recibos assinados e tributos (IRRF quando aplicável) à <a href="/glossario/spa-mf/" style="text-decoration: underline;">SPA/MF</a>.</td>
              </tr>
              <tr>
                <th scope="row">Proteção de Dados (LGPD)</th>
                <td><a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Lei nº 13.709/2018 (LGPD) ↗</a></td>
                <td>Finalidade clara, minimização de dados, separação entre consumidores e leads B2B e acesso à <a href="/politica-de-privacidade/" style="text-decoration: underline;">Política de Privacidade →</a>.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style="margin: 1.25rem 0 0; font-size: 0.95rem; color: var(--pc-text-secondary);">
          Para conferir cada lei, decreto e portaria citados, com link para o texto oficial e a situação atual de cada ato, consulte a <a href="/atualizacoes-spa-mf/" style="text-decoration: underline; font-weight: 700;">central de Atualizações da SPA/MF →</a>.
        </p>
      </div>
    </section>

    <!-- 3. Guia Antigolpe -->
    <section class="section surface-warm" id="guia-antigolpe" aria-labelledby="antigolpe-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="antigolpe-titulo">3. Como confirmar se uma mensagem ou link é oficial (guia antigolpe)</h2>
          </div>
          <p class="section-lede">
            Em períodos promocionais como o Natal, checar o endereço exato antes de enviar documentos protege você contra páginas falsas.
          </p>
        </div>

        <div class="cards-grid cards-grid--2">
          <article class="card card--featured">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Sinais de que o canal É oficial da PromoClicks</h3>
            <ul class="check-list">
              <li>Endereço começa com <strong>https://promoclicks.com.br</strong> ou <strong>https://natalpremiado.promoclicks.com.br</strong> (cadeado SSL válido).</li>
              <li>Todo material de campanha exibe o número completo do <strong>Certificado de Autorização SPA/MF</strong> (ex.: <code>${campaign.certificateNumber}</code>) e link direto para o regulamento PDF.</li>
              <li>E-mails oficiais terminam exclusivamente em <strong>@promoclicks.com.br</strong>.</li>
              <li>Comunicação comercial ocorre pelo WhatsApp oficial <strong>${channels.whatsappCommercialDisplay}</strong> e Instagram <strong>${SITE_CONFIG.socialInstagram}</strong>.</li>
            </ul>
          </article>

          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
            <h3>O que a PromoClicks NUNCA faz</h3>
            <ul class="check-list">
              <li><strong>Nunca cobra taxa, frete antecipado ou Pix</strong> para cadastrar nota fiscal, liberar número da sorte ou entregar prêmio ao consumidor.</li>
              <li><strong>Nunca pede senha bancária, código SMS ou token de aplicativo</strong> para validar participação ou premiar um ganhador.</li>
              <li><strong>Nunca anuncia resultado antes da apuração oficial</strong> descrita no regulamento (no Natal Premiado 2026: extração em 30/12/2026 e apuração em 04/01/2027 às 18h00).</li>
              <li><strong>Nunca utiliza domínios parecidos</strong> com erros de grafia ou e-mails gratuitos como canal oficial.</li>
            </ul>
          </article>
        </div>

        <div class="notice-banner" role="note" style="margin-top: 1.5rem;">
          <strong>Recebeu uma mensagem suspeita em nome da PromoClicks?</strong>
          Não clique em links desconhecidos nem faça pagamentos. Confirme diretamente pelo e-mail <a href="mailto:${campaign.consumerSupportEmail}" style="text-decoration: underline;">${campaign.consumerSupportEmail}</a> (consumidor) ou <a href="mailto:${channels.commercialEmail}" style="text-decoration: underline;">${channels.commercialEmail}</a> (empresas).
        </div>
      </div>
    </section>

    <!-- 4. Provas Públicas: Imprensa e Portfólio -->
    <section class="section surface-light" id="provas-publicas" aria-labelledby="provas-publicas-titulo">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 id="provas-publicas-titulo">4. Cobertura na imprensa e portfólio de ${CASES_CATALOG.length} marcas</h2>
          </div>
          <p class="section-lede">
            Além dos registros públicos federais, a atuação da PromoClicks é documentada em veículos independentes de imprensa e operações reais para grandes marcas e PMEs.
          </p>
        </div>

        <div class="cards-grid cards-grid--2">
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('megaphone')}</div>
            <h3>Presença na imprensa brasileira</h3>
            <ul class="check-list">
              ${PRESS_ARTICLES.map((item) => `<li><strong>${item.outlet}</strong> (${item.publishedLabel} · ${item.editorialNature || 'Imprensa'}): <a href="${item.url}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">"${item.title}" ↗</a></li>`).join('\n              ')}
            </ul>
            <a href="/na-midia/" class="card-link" style="margin-top: 1rem;">Ver página PromoClicks na Mídia <span aria-hidden="true">→</span></a>
          </article>

          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('target')}</div>
            <h3>Operações públicas e cases auditáveis</h3>
            <ul class="check-list">
              <li><a href="/cases/urbano-alimentos/" style="text-decoration: underline;"><strong>Urbano Alimentos</strong></a>: 180 mil usuários únicos e 91 mil cadastros concluídos em 3 meses.</li>
              <li><a href="/cases/ultrafarma/" style="text-decoration: underline;"><strong>Ultrafarma</strong></a>: 163 mil acessos e 101 mil clientes cadastrados em 3 meses (roleta digital).</li>
              <li><a href="/cases/marksaint/" style="text-decoration: underline;"><strong>MarkSaint</strong></a>: 43% de inadimplência revertidos a praticamente zero no Natal Premiado 2026.</li>
              <li>Outras marcas atendidas: <strong>L'Oréal Paris</strong>, <strong>Seara</strong>, <strong>SIG Combibloc</strong>, <strong>TCL</strong>, <strong>Sococo</strong>, <strong>Sicoob</strong>, <strong>Instituto Galo</strong> e <strong>Nissin Foods</strong>.</li>
            </ul>
            <a href="/cases/" class="card-link" style="margin-top: 1rem;">Explorar todos os ${CASES_CATALOG.length} cases <span aria-hidden="true">→</span></a>
          </article>
        </div>

        <div class="notice-banner" role="note" style="margin-top: 1.5rem;">
          <strong>Transparência sobre avaliações externas:</strong>
          Esta página reúne exclusivamente registros oficiais verificáveis (CNPJ, SPA/MF, LGPD, imprensa e cases publicados). Não exibimos notas fictícias nem selos inventados de reputação. Em caso de dúvida ou reclamação, utilize diretamente os canais oficiais abaixo.
        </div>
      </div>
    </section>

    <!-- 5. Perguntas Frequentes sobre Confiabilidade -->
    <section class="section surface-warm" id="faq-confiabilidade" aria-labelledby="faq-confiabilidade-titulo">
      <div class="container glossary-term-container">
        <div class="section-header" style="margin-bottom: 1.75rem;">
          <div>
            <h2 id="faq-confiabilidade-titulo">5. Perguntas frequentes sobre confiabilidade e compliance</h2>
          </div>
          <p class="section-lede">
            Dúvidas comuns de consumidores, lojistas e departamentos jurídicos antes de participar ou contratar uma campanha.
          </p>
        </div>

        <div class="article-faq">
          ${trustFaqs.map((faq) => `
          <div class="article-faq-item">
            <h3>${faq.question}</h3>
            <p>${faq.answer}</p>
          </div>`).join('')}
        </div>

        <div class="article-cta-box" style="margin: 2.5rem auto 0;">
          <h2>Precisa validar um contrato, regulamento ou participação?</h2>
          <p>Fale diretamente com nossos canais oficiais — atendemos empresas e consumidores em fluxos separados para resposta rápida.</p>
          <div class="cta-group">
            <a href="/contato/" class="btn btn--primary">Falar com a equipe oficial <span aria-hidden="true">→</span></a>
            <a href="${trustCommercialWa}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="whatsapp_click" data-track-label="trust_page_whatsapp">WhatsApp Comercial ↗</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function getAuthorRobertoOkadaContent() {
  const ceo = SITE_CONFIG.ceo;
  const h1 = SITE_CONFIG.routes['/blog/autor/roberto-okada/'].h1;
  const editorialGuides = BLOG_POSTS.map((post) => ({
    title: post.title.replace(' | PromoClicks', ''),
    excerpt: post.excerpt,
    href: post.path,
    ctaLabel: 'Ler artigo completo'
  }));

  return `
    <!-- Hero do Autor / Perfil Executivo -->
    ${renderEditorialHero({
      slug: 'hero-contato',
      alt: 'Ambiente executivo corporativo da PromoClicks em São Paulo',
      bodyHtml: `
        <div class="author-avatar-wrap">
          <picture>
            <source srcset="${ceo.photoWebp}" type="image/webp">
            <img
              src="${ceo.photoJpg}"
              alt="${ceo.name} — ${ceo.jobTitle} da PromoClicks"
              width="${ceo.photoWidth}"
              height="${ceo.photoHeight}"
              loading="eager"
              fetchpriority="high"
              class="author-avatar-img">
          </picture>
        </div>
        <h1>${h1}</h1>
        <p class="author-hero-role">${ceo.jobTitle} da ${BRAND_HTML} · BIG DATA HELIX TECNOLOGIA LTDA</p>
        <p class="lead">
          ${ceo.shortBio}
        </p>
        <div class="author-meta-pills" role="list" aria-label="Credenciais corporativas de ${ceo.name}">
          <span class="author-meta-pill" role="listitem">${ceo.location}</span>
          <span class="author-meta-pill" role="listitem">Fundador desde ${ceo.foundedYear}</span>
          <span class="author-meta-pill" role="listitem">CNPJ 26.702.873/0001-30</span>
        </div>
        <div class="cta-group cta-group--centered">
          <a href="${ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="author_linkedin_click">
            Conectar no LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href="/quem-somos/" class="btn btn--secondary">Sobre a PromoClicks</a>
          <a href="/contato/?assunto=Quero+falar+com+a+diretoria+PromoClicks" class="btn btn--secondary">Contato comercial</a>
        </div>`
    })}

    <!-- Áreas de Especialidade e Atuação Executiva -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Áreas de atuação em promoções regulamentadas, Big Data e varejo.</h2>
          </div>
          <p class="section-lede">
            A condução técnica e estratégica de ${ceo.name} integra infraestrutura de software, conformidade regulatória e inteligência de consumo.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card card--featured">
            <h3>Promoções Comerciais Legalizadas</h3>
            <p>
              Estruturação operacional e documental em conformidade com a Lei nº 5.768/71 e as diretrizes da Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF), com apurações vinculadas à Loteria Federal.
            </p>
          </article>
          <article class="card">
            <h3>Plataforma Web Mobile e Dados</h3>
            <p>
              Arquitetura pela Big Data Helix Tecnologia Ltda. (fundada em 2016) para captura ágil de cupons fiscais via QR Code, validação antifraude e geração de indicadores de conversão em conformidade com a LGPD.
            </p>
          </article>
          <article class="card">
            <h3>Aceleração de Vendas e Ticket Médio</h3>
            <p>
              Desenho de mecânicas coletivas com estrutura compartilhada para lojistas e projetos exclusivos sob medida para indústrias, redes de varejo e grandes marcas nacionais.
            </p>
          </article>
        </div>

        <div class="cards-grid cards-grid--2" style="margin-top: 1.5rem;">
          <article class="card">
            <h3>Projetos e Operações Assinadas</h3>
            <ul class="check-list">
              <li><strong>Dez/2016:</strong> fundação da <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong> (CNPJ 26.702.873/0001-30) em São Paulo/SP.</li>
              <li><strong>Operações nacionais documentadas:</strong> <a href="/cases/urbano-alimentos/" style="text-decoration: underline;">Urbano Alimentos</a> (180 mil usuários únicos e 91 mil cadastros em 3 meses), <a href="/cases/ultrafarma/" style="text-decoration: underline;">Ultrafarma</a> (163 mil acessos e 101 mil cadastros em 3 meses) e <a href="/cases/sig-combibloc/" style="text-decoration: underline;">SIG Combibloc</a> (rastreamento unitário).</li>
              <li><strong>Dez/2026:</strong> condução da campanha coletiva <a href="/natal-premiado/" style="text-decoration: underline;">Natal Premiado 2026</a> (${NATAL_PREMIADO_2026.certificateFull}, ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes).</li>
            </ul>
          </article>
          <article class="card">
            <h3>Governança Editorial e Revisão Regulatória</h3>
            <p>
              <strong>Responsabilidade técnica:</strong> ${ceo.name} assina e revisa os guias operacionais do blog da PromoClicks sobre engenharia promocional, SCPC, Lei nº 5.768/71, Decreto nº 70.951/72 e LGPD, com conferência contra fontes oficiais do Ministério da Fazenda e da Caixa.
            </p>
            <p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 0;">
              <strong>Escopo de revisão:</strong> os conteúdos editoriais têm caráter informativo e técnico-operacional; enquadramentos jurídicos específicos de cada campanha são formalizados no protocolo individual ou coletivo junto à SPA/MF.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Pautas e Guias Editoriais Assinados -->
    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Conteúdos estratégicos e frentes editoriais de ${ceo.name}.</h2>
          </div>
          <p class="section-lede">
            Temas técnicos conduzidos pela liderança da ${BRAND_HTML} para apoiar lojistas, gestores comerciais e departamentos de marketing em todo o Brasil.
          </p>
        </div>

        <div class="cards-grid cards-grid--2">
          ${editorialGuides
            .map(
              (guide) => `
          <article class="card">
            <h3>${guide.title}</h3>
            <p>${guide.excerpt}</p>
            <a href="${guide.href}" class="card-link">
              ${guide.ctaLabel} <span aria-hidden="true">→</span>
            </a>
          </article>`
            )
            .join('')}
        </div>

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/cases/" class="btn btn--primary">Ver cases e big numbers da PromoClicks <span aria-hidden="true">→</span></a>
          <a href="/contato/" class="btn btn--outline">Falar com nossa equipe</a>
        </div>
      </div>
    </section>

    <!-- Marcas Atendidas -->
    ${renderClientLogosTrustStrip({
      title: 'Marcas e Redes com Operações Realizadas',
      subtitle: 'Operações conduzidas pela Big Data Helix Tecnologia / PromoClicks em bens de consumo, varejo farmacêutico, eletroeletrônicos e cooperativas.',
      light: true
    })}
  `;
}

export function getParticipeContent() {
  const h1 = SITE_CONFIG.routes['/participe/'].h1;
  const phase = getCampaignPhase(NATAL_PREMIADO_2026);
  const isRegistrationOpen = phase.phase === 'participation_active';

  return `
    <!-- Hero Participe (Escolha Direta Sem Duplicidade de Abas) -->
    ${renderEditorialHero({
      slug: 'participe-jornada-mobile-comprovante',
      alt: 'Consumidor segurando smartphone ao lado de comprovante fiscal de compra e sacola de varejo para registro na campanha',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Escolha abaixo o seu caminho direto: ${isRegistrationOpen ? 'cadastre comprovantes de compras do <strong>Natal Premiado 2026</strong> até <strong>25/12/2026 às 23h59</strong> (horário de Brasília)' : 'acompanhe a apuração oficial do <strong>Natal Premiado 2026</strong>'} ou planeje uma promoção regulamentada para a sua empresa.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="#consumidor" class="btn btn--primary" data-track="participe_anchor_consumidor" data-track-label="Participe: Cadastrar minha compra">
              ${isRegistrationOpen ? 'Cadastrar minha compra' : 'Acompanhar Natal Premiado 2026'} <span aria-hidden="true">→</span>
            </a>
            <a href="#lojista" class="btn btn--secondary" data-track="participe_anchor_lojista" data-track-label="Participe: Planejar uma campanha">
              Planejar uma campanha <span aria-hidden="true">→</span>
            </a>
          </div>`
    })}

    <!-- Caminho 1: Cadastrar minha compra (Sempre visível, sem abas ocultas) -->
    <section class="section surface-light" id="consumidor">
      <div class="container">
        <div class="split-layout">
          <div>
            <h2>${isRegistrationOpen ? 'Cadastrar minha compra no Natal Premiado 2026' : 'Acompanhar apuração do Natal Premiado 2026'}</h2>
            <p>
              ${isRegistrationOpen
                ? `Se você realizou compras a partir de <strong>${NATAL_PREMIADO_2026.rules.minimumPurchaseValue}</strong> em uma das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes entre <strong>01/12/2026 e 25/12/2026</strong>, siga as etapas oficiais abaixo:`
                : `As compras e cadastros da edição 2026 encerraram às 23h59 de 25/12/2026 (horário de Brasília). Confira o calendário oficial de sorteio e apuração abaixo:`}
            </p>

            <ol class="step-timeline">
              <li class="step-item">
                <span class="step-badge">1</span>
                <div class="step-body">
                  <h3>Faça compras a partir de R$ 50,00 em empresa participante</h3>
                  <p>${NATAL_PREMIADO_2026.rules.luckyNumberRule}. Documentos aceitos: <strong>${NATAL_PREMIADO_2026.rules.acceptedDocuments}</strong>.</p>
                </div>
              </li>
              <li class="step-item">
                <span class="step-badge">2</span>
                <div class="step-body">
                  <h3>Acesse o portal oficial ou escaneie o QR Code da loja</h3>
                  <p>Entre em <a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;" data-track="portal_access_click" data-track-label="participe_step_register">natalpremiado.promoclicks.com.br/novo-cadastro ↗</a> para criar sua conta, ou acesse sua conta existente no portal.</p>
                </div>
              </li>
              <li class="step-item">
                <span class="step-badge">3</span>
                <div class="step-body">
                  <h3>Envie o comprovante até 25/12/2026 às 23h59 (Brasília)</h3>
                  <p>O envio do comprovante observa os limites de números da sorte por CPF definidos para cada empresa participante no regulamento oficial.</p>
                </div>
              </li>
              <li class="step-item">
                <span class="step-badge">4</span>
                <div class="step-body">
                  <h3>Acompanhe a extração (30/12) e a apuração (04/01/2027)</h3>
                  <p>Extração pela Loteria Federal em <strong>30/12/2026</strong> e apuração oficial em <strong>04/01/2027 às 18h00</strong>. O resultado será divulgado no portal após verificação e confirmação do contemplado.</p>
                </div>
              </li>
            </ol>

            <div class="cta-group" style="margin-top: 2rem;">
              ${isRegistrationOpen
                ? `<a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="participe_btn_cadastrar">Cadastrar minha compra <span aria-hidden="true">↗</span></a>
              <a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="participe_btn_login">Já tenho cadastro <span aria-hidden="true">↗</span></a>`
                : `<a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="participe_btn_apuracao">Acompanhar apuração no portal <span aria-hidden="true">↗</span></a>`}
              <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="participe_btn_regulamento">Ver regulamento oficial <span aria-hidden="true">↗</span></a>
              <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="participe_btn_suporte">Suporte ao consumidor <span aria-hidden="true">↗</span></a>
              <a href="/a-promoclicks-e-confiavel/" class="btn btn--outline">A PromoClicks é confiável? <span aria-hidden="true">→</span></a>
            </div>
          </div>

          <div>
            <article class="card card--featured">
              <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
              <h3>O que conferir antes de cadastrar</h3>
              <ul class="check-list">
                <li><strong>Guarde o comprovante original:</strong> o documento fiscal ou comprovante POS original pode ser exigido na validação de entrega do prêmio.</li>
                <li><strong>Formato da premiação:</strong> ${NATAL_PREMIADO_2026.prizes.mainPrizeDescription} (${NATAL_PREMIADO_2026.rules.extraPrizeNote}).</li>
                <li><strong>Limites por CPF por estabelecimento:</strong> ${NATAL_PREMIADO_2026.rules.cpfLimitsNote}</li>
                <li><strong>Atendimento oficial ao participante:</strong> dúvidas devem ser enviadas para <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a> ou pelo <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Atendimento do portal ↗</a>.</li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- Caminho 2: Planejar uma campanha para minha empresa -->
    <section class="section surface-warm" id="lojista">
      <div class="container">
        <div class="split-layout">
          <div>
            <h2>Planejar uma campanha para a sua empresa</h2>
            <p>
              A edição <strong>Natal Premiado 2026</strong> já teve a adesão de empresas encerrada com ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes. Para entrar na próxima edição coletiva ou estruturar uma promoção exclusiva sob medida, veja as 4 etapas:
            </p>

            <ol class="step-timeline">
              <li class="step-item">
                <span class="step-badge">1</span>
                <div class="step-body">
                  <h3>Definição do formato (coletivo ou exclusivo)</h3>
                  <p>Avalie com nossa equipe se o objetivo do seu negócio pede ingresso em uma campanha coletiva compartilhada ou um projeto exclusivo para sua marca/rede.</p>
                </div>
              </li>
              <li class="step-item">
                <span class="step-badge">2</span>
                <div class="step-body">
                  <h3>Alinhamento jurídico e protocolo SPA/MF</h3>
                  <p>Estruturamos o plano de operação, redigimos o regulamento e conduzimos o protocolo regulatório perante a Secretaria de Prêmios e Apostas do Ministério da Fazenda.</p>
                </div>
              </li>
              <li class="step-item">
                <span class="step-badge">3</span>
                <div class="step-body">
                  <h3>Ativação do portal e QR Code exclusivo</h3>
                  <p>Após a aprovação regulatória e validação cadastral, configuramos o hotsite da campanha, a URL dedicada da loja e os materiais de divulgação com QR Code.</p>
                </div>
              </li>
              <li class="step-item">
                <span class="step-badge">4</span>
                <div class="step-body">
                  <h3>Operação, auditoria e prestação de contas</h3>
                  <p>Acompanhamento de registros de participantes, auditoria de comprovantes vinculados à Loteria Federal e fechamento regulatório pós-campanha.</p>
                </div>
              </li>
            </ol>

            <div class="cta-group" style="margin-top: 2rem;">
              <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="Participe: Solicitar proposta comercial">
                Solicitar proposta comercial <span aria-hidden="true">→</span>
              </a>
              <a href="/calculadora-roi/" class="btn btn--outline">Simular cenário na Calculadora de ROI <span aria-hidden="true">→</span></a>
              <a href="/natal-premiado/" class="btn btn--outline">Ver Natal Premiado 2026 <span aria-hidden="true">→</span></a>
            </div>
          </div>

          <div>
            <article class="card card--featured">
              <div class="card-icon-top">${renderBenefitIcon('store')}</div>
              <h3>O que preparar para o briefing da sua campanha</h3>
              <ul class="check-list">
                <li>CNPJ ativo e Razão Social da empresa promotora ou participante</li>
                <li>Nome Fantasia e endereço dos estabelecimentos envolvidos</li>
                <li>Objetivo principal (aumento de ticket médio, fluxo ou giro de produtos)</li>
                <li>E-mail e contato do responsável comercial</li>
                <li>Previsão de janela promocional (considerando prazos legais na SPA/MF)</li>
                <li>Identidade visual e logotipo para aplicação no ambiente digital</li>
              </ul>
            </article>

            <div class="exclusive-cta-callout" role="complementary" aria-label="Campanhas Exclusivas" style="margin-top: 1.5rem;">
              <div class="exclusive-cta-callout__content">
                <h3 class="exclusive-cta-callout__title">Deseja uma campanha exclusiva apenas para a sua rede?</h3>
                <p class="exclusive-cta-callout__desc">Desenvolvemos mecânicas exclusivas sob medida, tecnologia dedicada e gestão integral na SPA/MF para marcas e indústrias.</p>
              </div>
              <a href="/servicos/campanhas-exclusivas/" class="btn btn--primary" style="margin-top: 0.75rem;">Acessar Campanhas Exclusivas <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function getContatoContent() {
  const h1 = SITE_CONFIG.routes['/contato/'].h1;
  return `
    <!-- Hero Contato (Seleção de Perfil logo no início) -->
    ${renderEditorialHero({
      slug: 'hero-contato',
      alt: 'Recepção executiva de atendimento consultivo da PromoClicks em São Paulo',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Escolha primeiro o seu perfil para seguir pelo canal correto: <strong>empresas e lojistas</strong> (proposta comercial em 2 etapas) ou <strong>consumidores participantes</strong> (suporte direto do Natal Premiado 2026).
        </p>
        <div class="cta-group cta-group--centered">
          <a href="#formulario-comercial" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="contato_hero_empresa">
            Sou empresa — Solicitar proposta <span aria-hidden="true">→</span>
          </a>
          <a href="#suporte-consumidor" class="btn btn--secondary" data-track="portal_access_click" data-track-label="contato_hero_consumidor">
            Sou consumidor — Suporte Natal Premiado <span aria-hidden="true">→</span>
          </a>
        </div>`
    })}

    <!-- Seleção de Perfil e Fluxo Transparente -->
    <section class="section surface-light">
      <div class="container">
        <div class="contact-profile-selector" role="region" aria-label="Selecione seu perfil antes de preencher">
          <p class="contact-profile-selector__label"><strong>Comece selecionando seu perfil:</strong></p>
          <div class="contact-profile-selector__btns" role="group" aria-label="Atalhos de perfil de atendimento">
            <button type="button" class="clients-filter-btn is-active" data-contact-profile-pick="Lojista" aria-pressed="true">Lojista / Comércio</button>
            <button type="button" class="clients-filter-btn" data-contact-profile-pick="Marca ou Rede" aria-pressed="false">Marca / Rede / Indústria</button>
            <button type="button" class="clients-filter-btn" data-contact-profile-pick="Parceiro" aria-pressed="false">Parceiro / Agência / CDL</button>
            <button type="button" class="clients-filter-btn" data-contact-profile-pick="Consumidor" aria-pressed="false">Consumidor Participante</button>
          </div>
          <div class="notice-banner" id="contact-consumer-callout" role="region" aria-label="Canal exclusivo para consumidores" style="margin-top: 1rem;" hidden>
            <strong>Atendimento direto para participantes do Natal Premiado 2026:</strong>
            Você não precisa preencher o briefing comercial abaixo. Acesse o <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 700;" data-track="portal_access_click" data-track-label="contato_callout_portal">Atendimento no portal oficial ↗</a>, envie e-mail para <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 700;">${NATAL_PREMIADO_2026.consumerSupportEmail} ↗</a> ou consulte o <a href="/regulamento/" style="text-decoration: underline;">Regulamento →</a>.
          </div>
        </div>

        <div class="contact-layout" style="margin-top: 2rem;">
          <!-- Coluna do Formulário Comercial (1. Preparar resumo -> 2. Enviar por e-mail) -->
          <div class="form-card" id="formulario-comercial">
            <div class="contact-stepper" aria-label="Etapas do atendimento por resumo">
              <span class="contact-stepper__step is-current">1. Preparar resumo</span>
              <span aria-hidden="true">→</span>
              <span class="contact-stepper__step">2. Enviar por e-mail</span>
            </div>
            <h2 style="font-size: 1.65rem; margin-bottom: 0.35rem;">Preparar resumo para proposta comercial</h2>
            <p style="font-size: 0.98rem; margin-bottom: 1.25rem;">
              <strong>Atenção:</strong> preencher e clicar em “Preparar resumo” <strong>não conclui o envio automaticamente</strong>. O resumo é gerado apenas no seu navegador para você conferir e clicar na <strong>Etapa 2 (Enviar por E-mail)</strong> ou enviar pelo WhatsApp.
            </p>

            <form id="contact-form" novalidate
              toolname="solicitar_proposta_campanha"
              tooldescription="Prepara resumo de solicitação comercial para campanhas promocionais coletivas ou exclusivas da PromoClicks.">
              <div class="form-grid">
                <div class="form-field form-field--full">
                  <label for="field-perfil">Seu perfil <span class="req" aria-hidden="true">*</span></label>
                  <select id="field-perfil" name="perfil" class="form-control" required toolparamdescription="Perfil do interessado: Lojista, Marca ou Rede, Parceiro ou Consumidor">
                    <option value="Lojista" selected>Lojista / Estabelecimento Comercial</option>
                    <option value="Marca ou Rede">Gestor de Marca / Rede / Shopping / Indústria</option>
                    <option value="Parceiro">Agência / Associação / Parceiro Comercial</option>
                    <option value="Consumidor">Consumidor Participante (dúvida sobre Natal Premiado)</option>
                  </select>
                </div>

                <div class="form-field">
                  <label for="field-nome">Nome completo <span class="req" aria-hidden="true">*</span></label>
                  <input type="text" id="field-nome" name="nome" class="form-control" placeholder="Seu nome e sobrenome" autocomplete="name" required toolparamdescription="Nome completo do responsável comercial, lojista ou contato">
                </div>

                <div class="form-field">
                  <label for="field-email">E-mail profissional ou de contato <span class="req" aria-hidden="true">*</span></label>
                  <input type="email" id="field-email" name="email" class="form-control" placeholder="voce@empresa.com.br" autocomplete="email" required toolparamdescription="E-mail profissional ou corporativo para recebimento da proposta e contato">
                </div>

                <div class="form-field">
                  <label for="field-telefone">Telefone / WhatsApp com DDD <span class="req" aria-hidden="true">*</span></label>
                  <input type="tel" id="field-telefone" name="telefone" class="form-control" placeholder="(00) 00000-0000" autocomplete="tel" required toolparamdescription="Telefone celular ou WhatsApp com DDD para contato direto">
                </div>

                <div class="form-field">
                  <label for="field-assunto">Assunto principal <span class="req" aria-hidden="true">*</span></label>
                  <select id="field-assunto" name="assunto" class="form-control" required toolparamdescription="Assunto da solicitação: Experimente Gratis, Campanha Coletiva, Campanha Exclusiva, Inteligência de Dados, Parceria Comercial ou Dúvida de Consumidor">
                    <option value="Quero incluir minha empresa / loja em uma campanha" selected>Quero incluir minha empresa / loja em uma campanha</option>
                    <option value="Experimente Gratis">1 mês grátis de teste (solicitações até 31/01/2027)</option>
                    <option value="Campanha Coletiva">Interesse em próximas Campanhas Coletivas</option>
                    <option value="Campanha Exclusiva">Orçamento de Campanha Exclusiva para Marca ou Indústria</option>
                    <option value="Inteligencia de Dados">Inteligência de Dados Aplicada ao Varejo</option>
                    <option value="Parceria Comercial">Parceria com Associação Comercial / Agência / Advocacia</option>
                    <option value="Duvida de Consumidor">Dúvida de Consumidor sobre participação (Natal Premiado 2026)</option>
                    <option value="Outro Assunto">Outro assunto institucional</option>
                  </select>
                </div>

                <!-- Campos Condicionais B2B (Empresa e Cidade) -->
                <div class="form-field conditional-group" id="group-empresa">
                  <label for="field-empresa">Nome da Empresa / Loja</label>
                  <input type="text" id="field-empresa" name="empresa" class="form-control" placeholder="Nome fantasia do estabelecimento" autocomplete="organization" toolparamdescription="Nome fantasia ou razão social da empresa ou estabelecimento">
                </div>

                <div class="form-field conditional-group" id="group-cidade">
                  <label for="field-cidade">Cidade / UF</label>
                  <input type="text" id="field-cidade" name="cidade" class="form-control" placeholder="Ex.: São Paulo / SP" toolparamdescription="Cidade e Estado (UF) do estabelecimento comercial">
                </div>

                <div class="form-field form-field--full">
                  <label for="field-mensagem">Mensagem ou objetivos da campanha <span class="req" aria-hidden="true">*</span></label>
                  <textarea id="field-mensagem" name="mensagem" class="form-control" placeholder="Conte brevemente sobre o seu estabelecimento, segmento ou dúvida para direcionarmos o atendimento..." required toolparamdescription="Detalhes do briefing, número de pontos de venda, dúvidas sobre regulamentação SPA ou solicitação"></textarea>
                </div>

                <div class="form-field form-field--full">
                  <label class="checkbox-row" for="field-consentimento">
                    <input type="checkbox" id="field-consentimento" name="consentimento" required>
                    <span>
                      Entendo que este passo apenas prepara o resumo localmente e concordo com a <a href="/politica-de-privacidade/" style="text-decoration: underline; font-weight: 600;">Política de Privacidade (LGPD)</a>. <span class="req" aria-hidden="true">*</span>
                    </span>
                  </label>
                </div>
              </div>

              <div class="cta-group" style="margin-top: 1.5rem;">
                <button type="submit" class="btn btn--primary" style="width: 100%;">
                  Etapa 1: Preparar resumo (não envia ainda) <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>

            <!-- Painel de Retorno Transparente (Etapa 2 obrigatória) -->
            <div class="form-feedback" id="form-feedback" role="status" aria-live="polite" tabindex="-1" hidden>
              <h3>Etapa 1 concluída — falta enviar sua solicitação</h3>
              <p id="feedback-intro" style="font-size: 1rem; margin-bottom: 0.75rem;"></p>
              <div class="cta-group" style="margin-bottom: 1.25rem;">
                <a href="mailto:${SITE_CONFIG.channels.commercialEmail}" class="btn btn--primary" id="email-summary-btn" data-track="mailto_proposal_click" data-track-label="contato_enviar_email">
                  Etapa 2: Enviar por E-mail (${SITE_CONFIG.channels.commercialEmail}) <span aria-hidden="true">↗</span>
                </a>
                <button type="button" class="btn btn--outline" id="copy-summary-btn" data-track="contact_copy_summary" data-track-label="Copiar resumo do contato">
                  Copiar texto do resumo
                </button>
              </div>
              <p id="consumer-support-note" style="font-size: 0.9rem; margin-bottom: 0.75rem;" hidden>
                Para suporte do Natal Premiado 2026, utilize também o portal <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;" data-track="portal_access_click" data-track-label="contato_feedback_suporte">natalpremiado.promoclicks.com.br/contato ↗</a> (${NATAL_PREMIADO_2026.consumerSupportEmail}).
              </p>
              <p style="font-size: 0.9rem; margin-bottom: 0.5rem; color: var(--color-text-muted);">
                <strong>Resumo gerado localmente (nenhum dado foi transmitido pela web):</strong>
              </p>
              <pre class="summary-box" id="form-summary-box"></pre>
            </div>
          </div>

          <!-- Coluna de Canais Diretos e Separação do Suporte ao Consumidor -->
          <div>
            <h2>Canais diretos separados por necessidade</h2>
            <p>
              Para garantir atendimento objetivo, mantemos os canais comerciais para empresas separados do suporte aos consumidores participantes.
            </p>

            <div class="card" style="margin-top: 1.25rem; background: var(--color-surface); border-left: 4px solid var(--color-brand-red);">
              <h3 style="font-size: 1.15rem; margin-bottom: 0.75rem;">Atendimento Comercial (Empresas e Lojistas)</h3>
              <p style="font-size: 0.95rem; margin-bottom: 0.5rem;">
                <strong>Telefone / WhatsApp comercial:</strong>
                <a href="${getCommercialWhatsappUrl('Olá! Vim pela página de Contato da PromoClicks e gostaria de atendimento comercial.')}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;" data-track="whatsapp_click" data-track-label="contato_canal_whatsapp">${SITE_CONFIG.channels.whatsappCommercialDisplay} (WhatsApp) ↗</a>
                · <a href="tel:${SITE_CONFIG.channels.commercialPhoneTel}" style="text-decoration: underline;">Ligar agora</a>
              </p>
              <p style="font-size: 0.95rem; margin-bottom: 0.5rem;">
                <strong>E-mail comercial:</strong> <a href="mailto:${SITE_CONFIG.channels.commercialEmail}" style="color: var(--color-brand-red); font-weight: 600;" data-track="mailto_proposal_click" data-track-label="contato_canal_email">${SITE_CONFIG.channels.commercialEmail} ↗</a>
              </p>
              <p style="font-size: 0.95rem; margin-bottom: 0.5rem;">
                <strong>Horário operacional:</strong> ${SITE_CONFIG.channels.commercialHours}.
              </p>
              <p style="font-size: 0.95rem; margin-bottom: 0;">
                <strong>Instagram oficial:</strong> <a href="${SITE_CONFIG.socialInstagramUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;">${SITE_CONFIG.socialInstagram} ↗</a>
              </p>
            </div>

            <article class="card card--featured" id="suporte-consumidor" style="margin-top: 1.5rem;">
              <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
              <h3>Suporte ao Participante (Natal Premiado 2026)</h3>
              <p>
                Comprou em uma das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes e tem dúvida sobre cadastro de comprovante, números da sorte ou regras do <strong>${NATAL_PREMIADO_2026.certificateFull}</strong>? Use os canais exclusivos da campanha:
              </p>
              <ul class="check-list">
                <li><strong>Atendimento no portal:</strong> <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--color-brand-red); font-weight: 600;" data-track="portal_access_click" data-track-label="contato_suporte_portal">natalpremiado.promoclicks.com.br/contato ↗</a></li>
                <li><strong>E-mail de suporte:</strong> <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail} ↗</a></li>
                <li><strong>Regulamento oficial:</strong> <a href="/regulamento/" style="text-decoration: underline;">Consultar resumo e PDF oficial →</a></li>
              </ul>
            </article>

            <div class="notice-banner" role="note" style="margin-top: 1.5rem;">
              <strong>Segurança ao Participante:</strong>
              Nenhuma taxa é cobrada de consumidores para participar ou receber prêmios contemplados em campanhas operadas pela PromoClicks.
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function getLinksBioContent() {
  const phase = getCampaignPhase(NATAL_PREMIADO_2026);
  const isRegistrationOpen = phase.phase === 'participation_active';
  const bioWhatsappUrl = getCommercialWhatsappUrl(
    'Olá! Vim pelo Link na Bio da PromoClicks (@promoclicks.oficial) e quero solicitar o mês grátis de teste (condição de Janeiro/2027).'
  );
  const bioWhatsappDirect = getCommercialWhatsappUrl(
    'Olá! Vim pelo Link na Bio da PromoClicks e gostaria de conversar com a equipe comercial.'
  );

  const bioIcon = (name) => {
    const map = {
      calculator: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/><line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/><line x1="8" y1="18" x2="12" y2="18"/><line x1="16" y1="18" x2="16.01" y2="18"/></svg>',
      users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      spark: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      chart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>',
      mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
      trophy: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
      news: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',
      shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
      fileCheck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>',
      user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      gift: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
      receipt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>',
      book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      glossary: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
      store: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/><path d="M10 20v-5h4v5"/></svg>'
    };
    return map[name] || map.store;
  };

  const groups = [
    {
      title: 'Promoções Ativas Agora',
      links: [
        {
          href: 'https://www.instagram.com/p/DgsK4kEiBc-/',
          external: true,
          icon: 'gift',
          title: 'TCL Brasil — 3 meses de YouTube Premium',
          sub: 'Na compra de uma TCL Google TV elegível · Envio da nota até 31/12/2026 (promotcl.com.br)',
          track: 'bio_promo_ativa_tcl'
        },
        {
          href: 'https://www.instagram.com/reels/Dc9siMTtUyE/',
          external: true,
          icon: 'trophy',
          title: 'Hadassa Viagens — Show de Prêmios BackTrip',
          sub: 'Benefícios, créditos de viagem e sorteios de viagens e cruzeiros (@oficialhadassaviagens)',
          track: 'bio_promo_ativa_hadassa'
        }
      ]
    },
    {
      title: 'Para Empresas & Lojistas',
      links: [
        {
          href: '/calculadora-roi/',
          icon: 'calculator',
          title: 'Simulador / Calculadora de ROI',
          sub: 'Compare margem adicional por real investido e ROI líquido em 24 segmentos',
          track: 'bio_roi'
        },
        {
          href: '/servicos/campanhas-coletivas/',
          icon: 'users',
          title: 'Campanhas Coletivas Regulamentadas',
          sub: 'Estrutura e premiação compartilhadas entre empresas participantes, com QR Code e página /SUALOJA',
          track: 'bio_coletivas'
        },
        {
          href: '/servicos/campanhas-exclusivas/',
          icon: 'spark',
          title: 'Campanhas Exclusivas para Marcas & Indústrias',
          sub: 'Projetos sob medida com gamificação, embalagem e auditoria SPA/MF',
          track: 'bio_exclusivas'
        },
        {
          href: '/servicos/inteligencia-de-dados/',
          icon: 'chart',
          title: 'Inteligência de Dados & Mapeamento de PDV',
          sub: 'Validação fiscal, prevenção de fraude e leitura de recompra',
          track: 'bio_dados'
        },
        {
          href: '/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva',
          icon: 'mail',
          title: 'Solicitar Proposta Comercial',
          sub: `Atendimento consultivo · ${SITE_CONFIG.channels.whatsappCommercialDisplay}`,
          track: 'bio_contato'
        }
      ]
    },
    {
      title: 'Natal Premiado 2026 & Regulamento',
      links: [
        {
          href: '/natal-premiado/',
          icon: 'gift',
          title: 'Natal Premiado 2026 — Regras e Datas Oficiais',
          sub: `${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes · Prêmio R$ 1.000 · ${NATAL_PREMIADO_2026.certificateNumber}`,
          track: 'bio_natal'
        },
        {
          href: NATAL_PREMIADO_2026.portalHomeUrl,
          external: true,
          icon: 'receipt',
          title: 'Já tenho cadastro — Entrar no Portal',
          sub: 'Consulte números da sorte, comprovantes e apuração oficial',
          track: 'portal_access_click'
        },
        {
          href: '/regulamento/',
          icon: 'fileCheck',
          title: 'Ver Regulamento e Suporte ao Participante',
          sub: 'Certificado SPA/MF, limites por CPF e datas da Loteria Federal',
          track: 'bio_regulamento'
        }
      ]
    },
    {
      title: 'Cases, Portfólio & Imprensa',
      links: [
        {
          href: '/cases/',
          icon: 'trophy',
          title: `${CASES_CATALOG.length} Cases de Sucesso por Marca`,
          sub: 'Urbano, Ultrafarma, L\'Oréal, Seara, TCL, Sicoob, Nissin e mais',
          track: 'bio_cases'
        },
        {
          href: '/na-midia/',
          icon: 'news',
          title: 'PromoClicks na Mídia',
          sub: 'Reportagens em O Vigilante Online e Araraquara News',
          track: 'bio_na_midia'
        },
        {
          href: '/quem-somos/',
          icon: 'shield',
          title: 'Quem Somos & Governança',
          sub: 'Big Data Helix Tecnologia (desde 2016) · SPA/MF e LGPD',
          track: 'bio_quem_somos'
        },
        {
          href: '/a-promoclicks-e-confiavel/',
          icon: 'shield',
          title: 'A PromoClicks é confiável? (CNPJ & SPA/MF)',
          sub: 'Verifique CNPJ 26.702.873/0001-30, compliance e guia antigolpe',
          track: 'bio_confiavel'
        },
        {
          href: SITE_CONFIG.ceo.authorPath,
          icon: 'user',
          title: 'CEO Roberto Okada — Perfil & Artigos',
          sub: 'Fundador da PromoClicks e especialista em promoções legais',
          track: 'bio_ceo'
        }
      ]
    },
    {
      title: 'Conteúdo, Guias & Site Completo',
      links: [
        {
          href: '/blog/',
          icon: 'book',
          title: 'Blog & Guias de Promoções por Segmento',
          sub: `${BLOG_POSTS.length} artigos sobre SPA/MF, gamificação, varejo e adimplência`,
          track: 'bio_blog'
        },
        {
          href: '/glossario/',
          icon: 'glossary',
          title: 'Glossário Promocional SPA/MF',
          sub: `${GLOSSARY_TERMS.length} termos essenciais de legislação e sorteios comerciais`,
          track: 'bio_glossario'
        },
        {
          href: '/atualizacoes-spa-mf/',
          icon: 'fileCheck',
          title: 'Atualizações da SPA/MF',
          sub: 'Leis, decretos e portarias com link para o texto oficial',
          track: 'bio_atualizacoes_spa_mf'
        },
        {
          href: '/',
          icon: 'store',
          title: 'Acessar Site Institucional Completo',
          sub: 'promoclicks.com.br — Conheça todas as soluções e ferramentas',
          track: 'bio_home'
        }
      ]
    }
  ];

  const groupsHtml = groups
    .map(
      (group) => `
      <section class="bio-group" aria-label="${group.title}">
        <h2 class="bio-group__title">${group.title}</h2>
        <div class="bio-list">
          ${group.links
            .map((link) => {
              const externalAttrs = link.external ? ' target="_blank" rel="noopener noreferrer"' : '';
              const arrowChar = link.external ? '↗' : '→';
              return `
          <a class="bio-link-card" href="${link.href}"${externalAttrs} data-track="${link.track}">
            <span class="bio-link-card__icon">${bioIcon(link.icon)}</span>
            <span class="bio-link-card__body">
              <strong class="bio-link-card__title">${link.title}</strong>
              <span class="bio-link-card__sub">${link.sub}</span>
            </span>
            <span class="bio-link-card__arrow" aria-hidden="true">${arrowChar}</span>
          </a>`;
            })
            .join('')}
        </div>
      </section>`
    )
    .join('\n');

  return `
    <div class="bio-shell">
      <header class="bio-header">
        <a href="/" class="bio-logo-link" aria-label="PromoClicks — Ir para o site oficial">
          <picture>
            <source srcset="/assets/images/brand/promoclicks-logo-horizontal-dark.webp" type="image/webp">
            <img
              src="/assets/images/brand/promoclicks-logo-horizontal-dark.png"
              alt="Logotipo oficial PromoClicks"
              width="175"
              height="60"
              loading="eager"
              fetchpriority="high"
              class="bio-logo">
          </picture>
        </a>
        <p class="bio-handle">${SITE_CONFIG.socialInstagram}</p>
        <h1 class="bio-title">PromoClicks — Links Oficiais</h1>
        <p class="bio-tagline">
          Promoções comerciais e sorteios regulamentados na SPA/MF para aumentar vendas, ticket médio e recorrência — sem burocracia.
        </p>
        <div class="bio-badges" aria-label="Diferenciais oficiais">
          <span class="bio-badge">100% Legal SPA/MF</span>
          <span class="bio-badge">${CASES_CATALOG.length} Cases Documentados</span>
          <span class="bio-badge">Desde 2016</span>
        </div>

        <nav class="bio-social-row" aria-label="Canais diretos e redes sociais">
          <a href="${bioWhatsappDirect}" target="_blank" rel="noopener noreferrer" class="bio-social-btn" aria-label="Falar no WhatsApp Comercial" data-track="whatsapp_click" data-track-label="bio_social_whatsapp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.07c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.69-.17 1.37z"/></svg>
          </a>
          <a href="${SITE_CONFIG.socialInstagramUrl}" target="_blank" rel="noopener noreferrer" class="bio-social-btn" aria-label="Instagram oficial @promoclicks.oficial" data-track="bio_social_instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="${SITE_CONFIG.ceo.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="bio-social-btn" aria-label="LinkedIn do CEO Roberto Okada" data-track="bio_social_linkedin">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a href="mailto:${SITE_CONFIG.channels.commercialEmail}" class="bio-social-btn" aria-label="Enviar e-mail comercial para ${SITE_CONFIG.channels.commercialEmail}" data-track="mailto_proposal_click" data-track-label="bio_social_email">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </a>
          <button type="button" class="bio-social-btn" data-bio-copy="${SITE_CONFIG.baseUrl}/links/" aria-label="Copiar link desta página de bio">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </nav>
        <p class="bio-copy-status" data-bio-copy-status aria-live="polite" hidden></p>
      </header>

      <div class="bio-priority-stack">
        <a href="${isRegistrationOpen ? NATAL_PREMIADO_2026.registrationUrl : NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="bio-consumer-highlight" data-track="portal_access_click" data-track-label="bio_top_cadastrar_cupom">
          <span class="bio-link-card__icon">${bioIcon('receipt')}</span>
          <span class="bio-featured__body">
            <span class="bio-featured__badge bio-featured__badge--consumer">${isRegistrationOpen ? 'Natal Premiado 2026 · Aberto até 25/12 às 23h59' : 'Natal Premiado 2026 · Acompanhar apuração'}</span>
            <strong class="bio-featured__title">${isRegistrationOpen ? 'Cadastrar cupom de compra (Consumidores)' : 'Acompanhar apuração do Natal Premiado 2026'}</strong>
            <span class="bio-featured__desc">Compras a partir de R$ 50 nas ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes · ${NATAL_PREMIADO_2026.certificateNumber}.</span>
          </span>
          <span class="bio-featured__arrow" aria-hidden="true">↗</span>
        </a>

        <a href="${bioWhatsappUrl}" target="_blank" rel="noopener noreferrer" class="bio-featured" data-track="whatsapp_click" data-track-label="bio_featured_offer">
          <span class="bio-featured__badge">Para Lojistas · Solicitações até 31/01/2027</span>
          <span class="bio-featured__body">
            <strong class="bio-featured__title">1 mês grátis de teste para sua loja</strong>
            <span class="bio-featured__desc">Solicite em Janeiro/2027 (expira em Fevereiro) pelo WhatsApp (${SITE_CONFIG.channels.whatsappCommercialDisplay}). Após o mês de teste, a adesão a planos pagos é opcional, sem cobrança automática.</span>
          </span>
          <span class="bio-featured__arrow" aria-hidden="true">↗</span>
        </a>
      </div>

      ${groupsHtml}

      <footer class="bio-footer">
        <nav class="bio-footer__links" aria-label="Links institucionais e privacidade">
          <a href="/politica-de-privacidade/">Privacidade</a>
          <span aria-hidden="true">·</span>
          <a href="/termos-de-uso/">Termos</a>
          <span aria-hidden="true">·</span>
          <a href="/regulamento/">Regulamento</a>
          <span aria-hidden="true">·</span>
          <button type="button" class="bio-footer__cookie-btn" data-open-cookie-prefs>Cookies</button>
        </nav>
        <p class="bio-footer__legal">
          © 2026 PromoClicks · BIG DATA HELIX TECNOLOGIA LTDA (CNPJ 26.702.873/0001-30)
        </p>
      </footer>
    </div>
  `;
}
