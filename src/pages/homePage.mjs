/**
 * PromoClicks — Página inicial
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG, getCommercialWhatsappUrl } from '../config/siteConfig.mjs';
import { PRESS_ARTICLES } from '../config/pressConfig.mjs';
import { NATAL_PREMIADO_2026, getCampaignPhase } from '../config/campaignConfig.mjs';
import { BLOG_POSTS } from '../config/blogConfig.mjs';
import { GLOSSARY_TERMS } from '../config/glossaryConfig.mjs';
import { CASES_CATALOG } from '../config/casesConfig.mjs';
import { renderCompactBrandsStrip } from '../components/layoutComponents.mjs';
import { renderVisualHowItWorks } from '../components/interactiveComponents.mjs';
import { renderInstitutionalVideoSection } from '../components/videoComponents.mjs';
import { renderBenefitIcon, renderPageFaqSection } from './pageHelpers.mjs';
import { renderRoiSimulatorSection } from './roiPages.mjs';
import { renderPressPreviewMedia } from './pressPages.mjs';

export function getHomeContent() {
  const h1 = SITE_CONFIG.routes['/'].h1;
  const phase = getCampaignPhase(NATAL_PREMIADO_2026);
  const isRegistrationOpen = phase.phase === 'participation_active';
  const offerWhatsappUrl = getCommercialWhatsappUrl(
    'Olá! Quero solicitar o mês grátis de teste da PromoClicks (condição de Janeiro/2027).'
  );
  const homeWhatsappHeroUrl = getCommercialWhatsappUrl(
    'Olá! Quero planejar minha campanha e aproveitar o mês grátis de teste da PromoClicks (solicitações até 31/01/2027).'
  );

  const pressCardsHtml = PRESS_ARTICLES.map((item) => `
    <article class="home-press-card">
      ${renderPressPreviewMedia(item, 'home_press_click')}
      <div class="home-press-card__body">
        <div class="home-press-card__meta">
          <span class="home-press-card__outlet">${item.outlet} · ${item.location}</span>
          <span class="home-press-card__date">${item.publishedLabel}</span>
        </div>
        <h3 class="home-press-card__title">
          <a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.title}</a>
        </h3>
        <p class="press-preview-snippet">${item.previewExcerpt}</p>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="home-press-card__link" data-track="home_press_click" data-track-label="${item.id}">
          Ler matéria completa no ${item.outlet} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `).join('');

  return `
    <!-- 1. Oferta: Hero Principal com Linha de Condição Junto ao Botão -->
    <section class="hero-section hero-section--centered">
      <div class="hero-bg-media" aria-hidden="true">
        <picture>
          <source type="image/webp" srcset="/assets/images/editorial/hero-bg-promoclicks-480w.webp 480w, /assets/images/editorial/hero-bg-promoclicks-800w.webp 800w, /assets/images/editorial/hero-bg-promoclicks-1200w.webp 1200w, /assets/images/editorial/hero-bg-promoclicks-1600w.webp 1600w" sizes="100vw">
          <img src="/assets/images/editorial/hero-bg-promoclicks.jpg" alt="Interior moderno de shopping brasileiro ao entardecer com iluminação ambiente para campanhas promocionais no varejo" width="1600" height="900" loading="eager" fetchpriority="high" class="hero-bg-media__img">
        </picture>
        <div class="hero-bg-scrim"></div>
      </div>

      <div class="container hero-centered-stack">
        <div class="hero-centered-copy">
          <h1>${h1}</h1>
          <p class="lead">
            Participe de <strong>campanhas coletivas regulamentadas pela SPA/MF</strong> — onde a estrutura e a premiação são compartilhadas entre as empresas participantes — ou estruture uma ação exclusiva para sua marca, com QR Code e auditoria de cupons sem integração com ERP.
          </p>
          <div class="hero-quick-chips" role="list" aria-label="Destaques operacionais">
            <span class="hero-quick-chip" role="listitem">✓ Autorizado SPA/MF</span>
            <span class="hero-quick-chip" role="listitem">✓ QR Code e página /SUALOJA</span>
            <span class="hero-quick-chip" role="listitem">✓ Zero integração ERP</span>
          </div>
          <div class="cta-group cta-group--centered">
            <a href="${homeWhatsappHeroUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="whatsapp_click" data-track-label="home_hero_whatsapp_free">
              Testar 1 mês grátis no WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--secondary" data-track="commercial_cta_click" data-track-label="home_hero_proposta">
              Solicitar proposta <span aria-hidden="true">→</span>
            </a>
          </div>
          <p class="hero-offer-condition" role="note">
            <strong>Mês grátis:</strong> para solicitações feitas em janeiro de 2027 (expira em fevereiro). Depois do teste, contratar um plano é opcional e sem cobrança automática.
          </p>
          <div class="hero-consumer-bar" role="region" aria-label="Acesso direto para consumidores participantes">
            <span class="hero-consumer-bar__text">
              ${renderBenefitIcon('receipt', { dark: true })}
              <span>${isRegistrationOpen ? 'Comprou no Natal Premiado 2026 até 25/12 às 23h59?' : 'Participou do Natal Premiado 2026?'}</span>
            </span>
            <span class="hero-consumer-bar__links">
              <a href="${isRegistrationOpen ? NATAL_PREMIADO_2026.registrationUrl : NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" data-track="portal_access_click" data-track-label="home_hero_consumer_portal">${isRegistrationOpen ? 'Cadastrar minha compra ↗' : 'Acompanhar apuração ↗'}</a>
              <span aria-hidden="true">·</span>
              <a href="/natal-premiado/">Ver regras e prazos →</a>
            </span>
          </div>
        </div>

        <div class="trust-strip trust-strip--centered" role="list" aria-label="Pilares estratégicos da PromoClicks">
          <div class="trust-pill trust-pill--icon" role="listitem">
            ${renderBenefitIcon('trending', { dark: true })}
            <div>
              <strong>Mais Giro e Ticket Médio</strong>
              <span>Incentivo direto em cada compra fiscal</span>
            </div>
          </div>
          <div class="trust-pill trust-pill--icon" role="listitem">
            ${renderBenefitIcon('store', { dark: true })}
            <div>
              <strong>Página Própria da Loja</strong>
              <span>Link /SUALOJA e QR Code de balcão</span>
            </div>
          </div>
          <div class="trust-pill trust-pill--icon" role="listitem">
            ${renderBenefitIcon('fileCheck', { dark: true })}
            <div>
              <strong>100% Legalizado SPA/MF</strong>
              <span>Lei nº 5.768/71 e prestação de contas</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Faixa Compacta de Marcas (Antecipa prova de experiência sem alongar a Home) -->
    ${renderCompactBrandsStrip({
      title: 'Marcas e redes que já operaram com a PromoClicks',
      ctaHref: '/cases/',
      ctaLabel: `Ver catálogo completo (${CASES_CATALOG.length} cases)`
    })}

    ${renderInstitutionalVideoSection({
      heading: 'Conheça a PromoClicks com Roberto Okada',
      text: 'Em pouco mais de um minuto, o fundador e CEO conta como a empresa nasceu e qual foi o primeiro projeto.',
      ctaHref: '/quem-somos/',
      ctaLabel: 'Conhecer a empresa',
      trackLabel: 'home'
    })}

    <!-- 2. Como Funciona na Prática (3 etapas visuais) -->
    <section class="section surface-warm" id="como-funciona">
      <div class="container">
        <div class="section-header section-header--centered">
          <div>
            <h2>Como funciona em 3 etapas simples</h2>
          </div>
          <p class="section-lede">
            Você ativa a campanha da sua loja, entrega um benefício oficial no comprovante de compra e acompanha participação e recompra sem integração no caixa.
          </p>
        </div>

        ${renderVisualHowItWorks()}

        <div class="cta-group" style="justify-content: center; margin-top: 2rem;">
          <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="home_hiw_proposta">
            Planejar minha campanha <span aria-hidden="true">→</span>
          </a>
          <a href="#roi-calculator-app" class="btn btn--outline" data-track="commercial_cta_click" data-track-label="home_hiw_roi">
            Simular cenário de ROI <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 3. Comparação de Modelos: Coletivas vs. Exclusivas -->
    <section class="section surface-light collective-spotlight" id="campanhas-coletivas-destaque">
      <div class="container">
        <div class="collective-spotlight__grid">
          <div>
            <h2>Campanhas coletivas vs. exclusivas: escolha o modelo ideal</h2>
            <p class="lead">
              Na modalidade <strong>coletiva</strong>, a estrutura jurídica, tecnológica e a premiação são compartilhadas entre as empresas participantes — com investimento abaixo do valor do prêmio. Na <strong>exclusiva</strong>, desenhamos mecânica e identidade 100% dedicadas para sua rede ou indústria.
            </p>

            <ul class="collective-benefits-list">
              <li class="collective-benefit-item">
                ${renderBenefitIcon('fileCheck')}
                <div>
                  <strong>Homologação SPA/MF inclusa</strong>
                  <span>Regulamento, taxas de fiscalização e prestação de contas sob a Lei nº 5.768/71.</span>
                </div>
              </li>
              <li class="collective-benefit-item">
                ${renderBenefitIcon('qr')}
                <div>
                  <strong>QR Code e página /SUALOJA</strong>
                  <span>Captura de comprovantes no celular sem instalar software no caixa.</span>
                </div>
              </li>
              <li class="collective-benefit-item">
                ${renderBenefitIcon('store')}
                <div>
                  <strong>Estrutura compartilhada ou exclusiva</strong>
                  <span>Comece em ciclos coletivos acessíveis ou crie um projeto proprietário nacional.</span>
                </div>
              </li>
              <li class="collective-benefit-item">
                ${renderBenefitIcon('receipt')}
                <div>
                  <strong>Validação antifraude de comprovantes</strong>
                  <span>Conferência automatizada de NFC-e, NF-e, CF-e-SAT e comprovantes elegíveis.</span>
                </div>
              </li>
            </ul>

            <div class="cta-group">
              <a href="/servicos/" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="home_compare_servicos">
                Comparar modelos em Serviços <span aria-hidden="true">→</span>
              </a>
              <a href="/servicos/campanhas-coletivas/" class="btn btn--outline">Campanhas Coletivas <span aria-hidden="true">→</span></a>
              <a href="/servicos/campanhas-exclusivas/" class="btn btn--outline">Campanhas Exclusivas <span aria-hidden="true">→</span></a>
            </div>
          </div>

          <div class="collective-spotlight__side">
            <div class="collective-compare-card" role="region" aria-label="Comparativo entre fazer sozinho, Campanha Coletiva e Campanha Exclusiva">
              <div class="collective-compare-head">
                <strong>Fazer sozinho vs. Coletiva PromoClicks</strong>
                <span>A estrutura e a premiação são compartilhadas entre as empresas participantes</span>
              </div>

              <div class="collective-compare-row">
                <div class="collective-compare-col collective-compare-col--alone">
                  <span>Fazer sozinho</span>
                  <strong>Arque com 100% do prêmio e taxas</strong>
                </div>
                <div class="collective-compare-col collective-compare-col--promo">
                  <span>Coletiva PromoClicks</span>
                  <strong>Cota compartilhada abaixo do prêmio</strong>
                </div>
              </div>

              <div class="collective-compare-row">
                <div class="collective-compare-col collective-compare-col--alone">
                  <span>Fazer sozinho</span>
                  <strong>Protocolo SCPC / SPA por sua conta</strong>
                </div>
                <div class="collective-compare-col collective-compare-col--promo">
                  <span>Coletiva PromoClicks</span>
                  <strong>Autorização e auditoria já conduzidas</strong>
                </div>
              </div>

              <div class="collective-compare-row">
                <div class="collective-compare-col collective-compare-col--alone">
                  <span>Fazer sozinho</span>
                  <strong>Desenvolver hotsite e antifraude</strong>
                </div>
                <div class="collective-compare-col collective-compare-col--promo">
                  <span>Coletiva PromoClicks</span>
                  <strong>Página /SUALOJA e QR Code prontos</strong>
                </div>
              </div>

              <div class="collective-compare-row">
                <div class="collective-compare-col collective-compare-col--alone">
                  <span>Fazer sozinho</span>
                  <strong>40 a 60 dias antes da ativação</strong>
                </div>
                <div class="collective-compare-col collective-compare-col--promo">
                  <span>Coletiva PromoClicks</span>
                  <strong>Entrada ágil no próximo ciclo aberto</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Três Cases em Destaque (Demais 18 marcas preservadas no catálogo /cases/) -->
    <section class="section surface-warm" id="cases-destaque">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Três operações de referência para avaliar nossa entrega</h2>
          </div>
          <p>
            Separamos claramente os cases com <strong>métricas operacionais documentadas</strong> de projetos com foco em <strong>arquitetura tecnológica</strong>. O portfólio completo com ${CASES_CATALOG.length} marcas está no catálogo.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card card--featured">
            <span class="client-evidence-badge client-evidence-badge--metrics">Métricas documentadas · 3 meses</span>
            <h3 style="margin-top: 0.65rem;">Urbano Alimentos</h3>
            <p>
              <strong>180 mil usuários únicos</strong> no ambiente digital e <strong>91 mil cadastros concluídos</strong> em janela de 3 meses, unindo lives digitais e divulgação na embalagem.
            </p>
            <p style="font-size: 0.88rem; color: var(--color-text-muted);">
              Solução aplicada: Campanhas Exclusivas · Usuários únicos e cadastros medidos separadamente.
            </p>
            <a class="card-link" href="/cases/urbano-alimentos/" data-track="home_case_click" data-track-label="urbano-alimentos">
              Ler análise do case Urbano <span aria-hidden="true">→</span>
            </a>
          </article>

          <article class="card">
            <span class="client-evidence-badge client-evidence-badge--metrics">Métricas documentadas · 3 meses</span>
            <h3 style="margin-top: 0.65rem;">Ultrafarma</h3>
            <p>
              <strong>163 mil acessos</strong> ao ambiente promocional e <strong>101 mil clientes cadastrados</strong> em 3 meses com mecânica gamificada de roleta digital em lojas e e-commerce.
            </p>
            <p style="font-size: 0.88rem; color: var(--color-text-muted);">
              Solução aplicada: Campanhas Exclusivas · Acessos (sessões) e cadastros reportados de forma independente.
            </p>
            <a class="card-link" href="/cases/ultrafarma/" data-track="home_case_click" data-track-label="ultrafarma">
              Ler análise do case Ultrafarma <span aria-hidden="true">→</span>
            </a>
          </article>

          <article class="card">
            <span class="client-evidence-badge">Arquitetura e mecânica</span>
            <h3 style="margin-top: 0.65rem;">SIG Combibloc</h3>
            <p>
              Integração da plataforma PromoClicks ao sistema de <strong>rastreamento unitário de embalagens longa vida</strong> por código único, do ponto de venda até a casa do consumidor.
            </p>
            <p style="font-size: 0.88rem; color: var(--color-text-muted);">
              Solução aplicada: Inteligência de Dados · Validação ponta a ponta contra duplicidade sob LGPD e SPA/MF.
            </p>
            <a class="card-link" href="/cases/sig-combibloc/" data-track="home_case_click" data-track-label="sig-combibloc">
              Ler análise do case SIG <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/cases/" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="home_cases_catalog">
            Explorar catálogo completo (${CASES_CATALOG.length} cases com filtros) <span aria-hidden="true">→</span>
          </a>
          <a href="/na-midia/" class="btn btn--outline">Ver PromoClicks na Mídia <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <!-- 5. Simulação (Calculadora Interativa de ROI) -->
    ${renderRoiSimulatorSection({ isHome: true })}

    <!-- 6. Imprensa & Guias Técnicos -->
    <section class="section surface-warm home-press-strip">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>PromoClicks na Mídia e Guias Práticos</h2>
          </div>
          <p>Cobertura na imprensa brasileira e artigos técnicos sobre legislação SPA/MF, campanhas coletivas e aplicações por setor.</p>
        </div>

        <div class="home-press-grid">
          ${pressCardsHtml}
        </div>

        <div class="cta-group" style="margin-top: 1.75rem;">
          <a href="/na-midia/" class="btn btn--outline" data-track="home_press_page_cta">
            Ver página PromoClicks na Mídia <span aria-hidden="true">→</span>
          </a>
          <a href="/blog/" class="btn btn--outline">
            Ler os ${BLOG_POSTS.length} guias do Blog <span aria-hidden="true">→</span>
          </a>
          <a href="/glossario/" class="btn btn--outline">
            Glossário SPA/MF (${GLOSSARY_TERMS.length} termos) <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 7. Perguntas Frequentes (FAQ com Schema.org FAQPage) -->
    ${renderPageFaqSection('/', { surface: 'surface-light' })}

    <!-- 8. Contato Comercial vs. Acesso do Consumidor (Separação Clara) -->
    <section class="section surface-warm" id="contato-e-participacao">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Próximo passo: empresa ou participante?</h2>
          </div>
          <p>
            Escolha o canal correspondente ao seu objetivo para evitar redirecionamentos desnecessários.
          </p>
        </div>

        <div class="cards-grid cards-grid--2">
          <article class="card card--featured">
            <div class="card-icon-top">${renderBenefitIcon('store')}</div>
            <h3>Para Empresas, Lojistas e Marcas</h3>
            <p>
              Solicite uma proposta para a próxima campanha coletiva, um projeto exclusivo sob medida ou ative a condição de 1 mês grátis de teste (solicitações até 31/01/2027; contratação opcional após o teste).
            </p>
            <div class="cta-group">
              <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="home_footer_fork_proposta">
                Solicitar proposta <span aria-hidden="true">→</span>
              </a>
              <a href="${offerWhatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="whatsapp_click" data-track-label="home_footer_fork_whatsapp">
                WhatsApp comercial <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
            <h3>Para Consumidores (Natal Premiado 2026)</h3>
            <p>
              ${isRegistrationOpen
                ? `Comprou a partir de ${NATAL_PREMIADO_2026.rules.minimumPurchaseValue} em uma das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes até 25/12/2026 às 23h59 (${NATAL_PREMIADO_2026.certificateFull})? Cadastre sua compra no portal oficial.`
                : `Acompanhe a extração da Loteria Federal (30/12/2026), a apuração (04/01/2027 às 18h00) e o regulamento oficial do ${NATAL_PREMIADO_2026.certificateFull}.`}
            </p>
            <div class="cta-group">
              <a href="${isRegistrationOpen ? NATAL_PREMIADO_2026.registrationUrl : NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="home_footer_fork_consumidor">
                ${isRegistrationOpen ? 'Cadastrar minha compra' : 'Acompanhar apuração'} <span aria-hidden="true">↗</span>
              </a>
              <a href="/natal-premiado/" class="btn btn--outline">Ver regulamento e prazos <span aria-hidden="true">→</span></a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}
