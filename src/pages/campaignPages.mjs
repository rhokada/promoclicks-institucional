/**
 * PromoClicks — Natal Premiado 2026 e página de regulamento
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG } from '../config/siteConfig.mjs';
import { NATAL_PREMIADO_2026, getCampaignPhase } from '../config/campaignConfig.mjs';
import { renderNatalTimeline } from '../components/interactiveComponents.mjs';
import { renderBenefitIcon, renderEditorialHero } from './pageHelpers.mjs';

export function getNatalPremiadoContent() {
  const h1 = SITE_CONFIG.routes['/natal-premiado/'].h1;
  const phase = getCampaignPhase(NATAL_PREMIADO_2026);
  const isRegistrationOpen = phase.phase === 'participation_active';
  const heroCtasHtml = isRegistrationOpen
    ? `
          <div class="cta-group cta-group--centered">
            <a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="natal_hero_cadastrar_compra">
              Cadastrar minha compra <span aria-hidden="true">↗</span>
            </a>
            <a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary" data-track="portal_access_click" data-track-label="natal_hero_ja_tenho_cadastro">
              Já tenho cadastro <span aria-hidden="true">↗</span>
            </a>
            <a href="/regulamento/" class="btn btn--secondary" data-track="natal_hero_regulamento" data-track-label="Natal Hero: Ver regulamento">
              Ver regulamento <span aria-hidden="true">→</span>
            </a>
          </div>
          <p class="hero-secondary-note">
            É empresa ou lojista? A adesão da edição 2026 foi encerrada. <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" data-track="commercial_cta_click" data-track-label="Natal Hero: Quero uma campanha como esta">Quero uma campanha como esta →</a>
          </p>`
    : `
          <div class="cta-group cta-group--centered">
            <a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="natal_hero_acompanhar_apuracao">
              Acompanhar apuração no portal <span aria-hidden="true">↗</span>
            </a>
            <a href="/regulamento/" class="btn btn--secondary" data-track="natal_hero_regulamento" data-track-label="Natal Hero: Ver regulamento">
              Ver regulamento <span aria-hidden="true">→</span>
            </a>
          </div>
          <p class="hero-secondary-note">
            O resultado oficial será divulgado no portal apenas após verificação e confirmação do contemplado. <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" data-track="commercial_cta_click" data-track-label="Natal Hero: Quero uma campanha como esta">Quero uma campanha como esta →</a>
          </p>`;

  return `
    <!-- Hero Natal Premiado (Prioridade ao Participante enquanto Cadastro Aberto) -->
    ${renderEditorialHero({
      slug: 'natal-premiado-experiencia-varejo-sazonal',
      alt: 'Experiência de compra natalina em loja participante do Natal Premiado com entrega de comprovante fiscal e sacola de presentes',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            <strong>${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes</strong> · Compras a partir de <strong>${NATAL_PREMIADO_2026.rules.minimumPurchaseValue}</strong> de <strong>${NATAL_PREMIADO_2026.dates.purchaseAndRegistrationLabel}</strong> geram 1 número da sorte para concorrer ao <span class="badge-prize">Prêmio de R$ 1.000</span> (${NATAL_PREMIADO_2026.certificateFull}).
          </p>
          ${heroCtasHtml}`,
      belowCopyHtml: `
          <div class="trust-strip trust-strip--centered" role="list" aria-label="Resumo das condições oficiais do Natal Premiado 2026">
            <div class="trust-pill trust-pill--icon" role="listitem">
              ${renderBenefitIcon('receipt', { dark: true })}
              <div>
                <strong>Período e Regra Oficial</strong>
                <span>01/12 a 25/12/2026 até 23h59 (Brasília) · R$ 50 = 1 número da sorte</span>
              </div>
            </div>
            <div class="trust-pill trust-pill--icon" role="listitem">
              ${renderBenefitIcon('fileCheck', { dark: true })}
              <div>
                <strong>Limites e Prêmio (SPA/MF ${NATAL_PREMIADO_2026.certificateNumber})</strong>
                <span>Cartão Pré-Pago de R$ 1.000 sem saque · Limites por CPF conforme regulamento</span>
              </div>
            </div>
            <div class="trust-pill trust-pill--icon" role="listitem">
              ${renderBenefitIcon('shield', { dark: true })}
              <div>
                <strong>Sorteio e Apuração</strong>
                <span>Loteria Federal em 30/12/2026 · Apuração em 04/01/2027 às 18h00</span>
              </div>
            </div>
          </div>`
    })}

    <!-- Regras Oficiais, Status e Acesso para Consumidores e Empresas -->
    <section class="section surface-light">
      <div class="container">
        <div class="notice-banner" role="region" aria-label="Status oficial do Natal Premiado 2026" style="margin-bottom: 1.75rem;">
          <strong>${phase.badgeLabel}:</strong>
          ${isRegistrationOpen
            ? `As compras elegíveis (a partir de ${NATAL_PREMIADO_2026.rules.minimumPurchaseValue}) e o cadastro de comprovantes nas ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes acontecem de <strong>${NATAL_PREMIADO_2026.dates.purchaseAndRegistrationLabel}</strong> sob o <strong>${NATAL_PREMIADO_2026.certificateFull}</strong>.`
            : `O prazo de compras e cadastros encerrou às 23h59 de 25/12/2026 (horário de Brasília). A extração da Loteria Federal ocorre em <strong>30/12/2026</strong> e a apuração em <strong>04/01/2027 às 18h00</strong>; nenhum resultado é anunciado antes da verificação e confirmação oficial do contemplado.`}
        </div>

        <div class="cards-grid cards-grid--2" style="margin-bottom: 2rem;">
          <article class="card card--featured">
            <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
            <h2>${isRegistrationOpen ? 'Como cadastrar sua compra e conferir seus limites' : 'Acompanhamento de sorteio, apuração e regulamento'}</h2>
            <ul class="check-list">
              <li><strong>Período de compras e cadastro:</strong> ${NATAL_PREMIADO_2026.dates.purchaseAndRegistrationLabel}.</li>
              <li><strong>Regra de participação:</strong> ${NATAL_PREMIADO_2026.rules.luckyNumberRule} em uma das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes.</li>
              <li><strong>Limites por CPF:</strong> ${NATAL_PREMIADO_2026.rules.cpfLimitsNote}</li>
              <li><strong>Documentos aceitos:</strong> ${NATAL_PREMIADO_2026.rules.acceptedDocuments}.</li>
              <li><strong>Premiação:</strong> ${NATAL_PREMIADO_2026.prizes.mainPrizeDescription}. ${NATAL_PREMIADO_2026.rules.extraPrizeNote}</li>
              <li><strong>Sorteio e divulgação:</strong> Loteria Federal em <strong>30/12/2026</strong> e apuração em <strong>04/01/2027 às 18h00</strong>; resultado publicado no portal somente após confirmação do contemplado.</li>
              <li><strong>Suporte ao consumidor:</strong> <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a> · <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Atendimento no portal ↗</a></li>
            </ul>
            <div class="cta-group" style="margin-top: 1.25rem;">
              ${isRegistrationOpen
                ? `<a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="natal_card_cadastrar">Cadastrar minha compra <span aria-hidden="true">↗</span></a>
              <a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="natal_card_login">Já tenho cadastro <span aria-hidden="true">↗</span></a>`
                : `<a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="natal_card_apuracao">Acompanhar apuração no portal <span aria-hidden="true">↗</span></a>`}
              <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="natal_card_regulamento">
                Ver regulamento oficial <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('store')}</div>
            <h2>Para empresas: quer uma campanha como esta?</h2>
            <p>
              A edição 2026 do Natal Premiado foi fechada com ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes sob coordenação da <strong>${NATAL_PREMIADO_2026.promoterLegalName}</strong> (CNPJ ${NATAL_PREMIADO_2026.promoterCnpj}).
            </p>
            <p>
              Se você gerencia uma loja, rede ou marca e deseja participar da próxima edição coletiva ou estruturar uma campanha exclusiva sob medida, fale com nossa equipe comercial ou simule cenários na calculadora.
            </p>
            <div class="cta-group" style="margin-top: 1.25rem;">
              <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--outline" data-track="commercial_cta_click" data-track-label="Natal Card: Quero uma campanha como esta">
                Quero uma campanha como esta <span aria-hidden="true">→</span>
              </a>
              <a href="${NATAL_PREMIADO_2026.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="natal_card_pdf">
                Baixar PDF do regulamento <span aria-hidden="true">↗</span>
              </a>
              <a href="/a-promoclicks-e-confiavel/" class="btn btn--outline">
                Verificar CNPJ e compliance <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>

        <figure class="natal-official-banner">
          <picture>
            <source srcset="/assets/images/cases/banner-natal-premiado-2026-480w.webp 480w, /assets/images/cases/banner-natal-premiado-2026-800w.webp 800w, /assets/images/cases/banner-natal-premiado-2026-1200w.webp 1200w" sizes="(max-width: 760px) 100vw, 1000px" type="image/webp">
            <img src="/assets/images/cases/banner-natal-premiado-2026.jpg" alt="Banner oficial da campanha coletiva Natal Premiado 2026 operada pela PromoClicks" width="1000" height="616" loading="lazy" decoding="async" class="natal-official-banner__img">
          </picture>
        </figure>
      </div>
    </section>

    <!-- Cronograma Oficial SPA/MF -->
    <section class="section surface-warm">
      <div class="container">
        ${renderNatalTimeline()}
      </div>
    </section>
  `;
}

export function getRegulamentoContent() {
  const h1 = SITE_CONFIG.routes['/regulamento/'].h1;
  return `
    ${renderEditorialHero({
      slug: 'blog-regulamentacao-spa-compliance',
      alt: 'Governança jurídica e documentação oficial de promoções regulamentadas perante a SPA/MF',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Página de encaminhamento ao documento oficial do Natal Premiado 2026, autorizado perante a Secretaria de Prêmios e Apostas do Ministério da Fazenda (${NATAL_PREMIADO_2026.certificateFull}).
        </p>
        <div class="cta-group cta-group--centered">
          <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
            Abrir Regulamento Oficial no Portal <span aria-hidden="true">↗</span>
          </a>
          <a href="${NATAL_PREMIADO_2026.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
            Acessar PDF Oficial do Regulamento <span aria-hidden="true">↗</span>
          </a>
        </div>`
    })}

    <section class="section surface-light">
      <div class="container">
        <div class="legal-document">
          <div class="notice-banner" role="region" aria-label="Autorização oficial SPA/MF" style="margin-bottom: 2rem;">
            <strong>Documento Oficial Publicado — ${NATAL_PREMIADO_2026.certificateFull}</strong>
            O regulamento integral, a relação das ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes (CNPJ e endereço), os limites individuais de números da sorte por CPF e as regras completas de sorteio e apuração estão disponíveis no portal oficial <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 600;">${NATAL_PREMIADO_2026.regulationUrl} ↗</a> e em <a href="${NATAL_PREMIADO_2026.regulationPdfUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 600;">Regulamento.pdf ↗</a>. Em caso de divergência, prevalece sempre o texto integral do regulamento homologado pela SPA/MF.
          </div>

          <h2>Quadro Resumido da Edição Oficial (Natal Premiado 2026)</h2>
          <p>
            Principais parâmetros conferidos no regulamento oficial em <strong>${NATAL_PREMIADO_2026.lastReviewedAt.split('-').reverse().join('/')}</strong>:
          </p>

          <p class="table-scroll-hint"><span>← Deslize horizontalmente para comparar os parâmetros da campanha →</span></p>
          <div class="table-wrapper" style="margin: 1.5rem 0;">
            <table class="comparison-table">
              <thead>
                <tr>
                  <th scope="col">Item da Campanha</th>
                  <th scope="col">Informação Oficial Confirmada</th>
                  <th scope="col">Referência</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Autorização SPA/MF</strong></td>
                  <td>${NATAL_PREMIADO_2026.certificateFull} (${NATAL_PREMIADO_2026.modality}, ${NATAL_PREMIADO_2026.territory})</td>
                  <td>Cláusula 17.8 / Portal Oficial</td>
                </tr>
                <tr>
                  <td><strong>Promotora e Participantes</strong></td>
                  <td>${NATAL_PREMIADO_2026.promoterLegalName} (CNPJ ${NATAL_PREMIADO_2026.promoterCnpj}) + ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes (adesão de empresas encerrada)</td>
                  <td>Cláusulas 1.1 e 1.2</td>
                </tr>
                <tr>
                  <td><strong>Vigência da Promoção</strong></td>
                  <td>${NATAL_PREMIADO_2026.dates.validityLabel}</td>
                  <td>Cláusula 4.1</td>
                </tr>
                <tr>
                  <td><strong>Compras Elegíveis e Cadastro</strong></td>
                  <td>${NATAL_PREMIADO_2026.dates.purchaseAndRegistrationLabel}</td>
                  <td>Cláusulas 4.2, 8.2.5.2 e 10.1</td>
                </tr>
                <tr>
                  <td><strong>Valor Mínimo e Números da Sorte</strong></td>
                  <td>${NATAL_PREMIADO_2026.rules.luckyNumberRule}. ${NATAL_PREMIADO_2026.rules.cpfLimitsNote}</td>
                  <td>Cláusulas 8.2 e 8.2.1.1</td>
                </tr>
                <tr>
                  <td><strong>Documentos Aceitos</strong></td>
                  <td>${NATAL_PREMIADO_2026.rules.acceptedDocuments}</td>
                  <td>Cláusula 8.2.5.1</td>
                </tr>
                <tr>
                  <td><strong>Premiação Oficial</strong></td>
                  <td>${NATAL_PREMIADO_2026.prizes.mainPrizeDescription}. ${NATAL_PREMIADO_2026.rules.extraPrizeNote} Total distribuído: ${NATAL_PREMIADO_2026.prizes.totalValue}.</td>
                  <td>Cláusula 5.1</td>
                </tr>
                <tr>
                  <td><strong>Extração da Loteria Federal e Apuração</strong></td>
                  <td>Extração prevista em <strong>30/12/2026</strong>; apuração em <strong>04/01/2027 às 18h00</strong>; ${NATAL_PREMIADO_2026.dates.resultDisclosureLabel}</td>
                  <td>Cláusulas 10.1, 10.2 e 11.2</td>
                </tr>
                <tr>
                  <td><strong>Suporte ao Participante</strong></td>
                  <td><a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="text-decoration: underline;">${NATAL_PREMIADO_2026.consumerSupportEmail}</a> · <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Fale Conosco no portal ↗</a></td>
                  <td>Cláusula 11.4</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="cta-group" style="margin-top: 2rem;">
            <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-track="portal_access_click" data-track-label="regulamento_portal">Ler Regulamento Completo no Portal <span aria-hidden="true">↗</span></a>
            ${getCampaignPhase(NATAL_PREMIADO_2026).phase === 'participation_active'
              ? `<a href="${NATAL_PREMIADO_2026.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="regulamento_cadastro">Cadastrar minha compra <span aria-hidden="true">↗</span></a>`
              : `<a href="${NATAL_PREMIADO_2026.portalHomeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-track="portal_access_click" data-track-label="regulamento_apuracao">Acompanhar apuração <span aria-hidden="true">↗</span></a>`}
            <a href="/natal-premiado/" class="btn btn--outline">Voltar para Natal Premiado 2026 <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}
