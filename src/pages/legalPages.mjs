/**
 * PromoClicks — Páginas legais e de sistema: Privacidade, Termos de Uso e 404
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG } from '../config/siteConfig.mjs';
import { NATAL_PREMIADO_2026 } from '../config/campaignConfig.mjs';
import { renderBenefitIcon, renderEditorialHero } from './pageHelpers.mjs';

export function getPoliticaPrivacidadeContent() {
  const h1 = SITE_CONFIG.routes['/politica-de-privacidade/'].h1;
  return `
    ${renderEditorialHero({
      slug: 'hero-glossario',
      alt: 'Biblioteca jurídica e de governança corporativa dedicada à conformidade LGPD',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Estrutura institucional dedicada à transparência sobre o tratamento de dados pessoais no site da PromoClicks e nos ambientes de campanhas promocionais.
        </p>`
    })}

    <section class="section surface-light">
      <div class="container">
        <div class="legal-document">
          <h2 style="margin-top: 0;">Resumo de Governança e Canais LGPD</h2>
          <div class="cards-grid cards-grid--3" style="margin: 1rem 0 2rem;">
            <article class="card card--featured">
              <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
              <h3>Responsável (Controlador)</h3>
              <p><strong>BIG DATA HELIX TECNOLOGIA LTDA</strong><br>CNPJ 26.702.873/0001-30 · São Paulo/SP</p>
            </article>
            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
              <h3>Canal de Privacidade / DPO</h3>
              <p><a href="mailto:${SITE_CONFIG.channels.commercialEmail}?subject=Requisicao%20LGPD%20-%20PromoClicks" style="color: var(--color-brand-red); font-weight: 600;">${SITE_CONFIG.channels.commercialEmail} ↗</a><br>Ou <a href="/contato/?assunto=Outro+Assunto" style="text-decoration: underline;">página de Contato →</a></p>
            </article>
            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
              <h3>Portal de Promoções (Natal Premiado)</h3>
              <p>Dados de cupons cadastrados em <code>natalpremiado.promoclicks.com.br</code> são atendidos via <a href="mailto:${NATAL_PREMIADO_2026.consumerSupportEmail}" style="color: var(--color-brand-red); font-weight: 600;">${NATAL_PREMIADO_2026.consumerSupportEmail} ↗</a> e regidos pelo <a href="/regulamento/" style="text-decoration: underline;">Regulamento →</a>.</p>
            </article>
          </div>

          <h2>1. Identificação do Controlador e Escopo</h2>
          <p>
            Esta Política de Privacidade aplica-se ao site institucional da <strong>PromoClicks</strong> (<code>promoclicks.com.br</code>) e estabelece a arquitetura de governança para os subdomínios de campanhas promocionais operados pela marca (incluindo o ambiente previsto <code>natalpremiado.promoclicks.com.br</code>).
          </p>
          <ul>
            <li><strong>Controlador de Dados:</strong> <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong>, inscrita no CNPJ sob o nº 26.702.873/0001-30, com sede na Alameda Afonso Schmidt, nº 264, sala 143, CEP 02450-000, São Paulo/SP.</li>
            <li><strong>Encarregado pelo Tratamento de Dados Pessoais (DPO):</strong> Canal oficial de atendimento e requisições LGPD via e-mail corporativo ou formulário institucional.</li>
          </ul>

          <h2>2. Categorias de Dados Tratados</h2>
          <p>
            A arquitetura do portal separa estritamente os dados coletados em duas jornadas distintas:
          </p>
          <ul>
            <li><strong>Jornada Institucional e Comercial (B2B):</strong> nome, perfil profissional, e-mail, telefone/WhatsApp, nome da empresa, cidade/UF e mensagem informados voluntariamente no formulário de contato para fins de atendimento comercial e envio de propostas.</li>
            <li><strong>Jornada de Participação em Campanhas Promocionais (B2C):</strong> dados cadastrais do consumidor participante (como nome completo, CPF, contato e dados do comprovante fiscal de compra elegível), coletados exclusivamente no ambiente específico de cada campanha e regidos pelo respectivo Regulamento Oficial.</li>
          </ul>

          <h2>3. Finalidades e Bases Legais de Tratamento</h2>
          <p>
            O tratamento de dados pessoais observa as hipóteses legais do art. 7º da Lei nº 13.709/2018 (LGPD):
          </p>
          <ul>
            <li><strong>Atendimento a solicitações comerciais e pré-contratuais:</strong> execução de procedimentos preliminares relacionados a contrato do qual seja parte o titular ou a empresa representada.</li>
            <li><strong>Execução de campanhas promocionais e apuração de sorteios:</strong> cumprimento de obrigação legal/regulatória perante os órgãos fiscalizadores (como a Secretaria de Prêmios e Apostas — SPA/MF) e execução do regulamento aceito pelo participante.</li>
            <li><strong>Prevenção à fraude e auditoria de comprovantes fiscais:</strong> garantia da lisura das participações e respeito aos limites de números da sorte por CPF.</li>
          </ul>

          <h2>4. Direitos dos Titulares (Art. 18 da LGPD)</h2>
          <p>
            É assegurado ao titular dos dados pessoais, a qualquer momento e mediante requisição formal ao canal oficial de privacidade da PromoClicks, o direito de solicitar: confirmação da existência de tratamento, acesso aos dados, correção de dados incompletos ou desatualizados, anonimização ou eliminação de dados desnecessários e informações sobre compartilhamento.
          </p>

          <div class="cta-group" style="margin-top: 2rem;">
            <a href="/contato/?assunto=Outro+Assunto" class="btn btn--outline">Entrar em contato com a equipe</a>
            <a href="/" class="card-link">Voltar para a página inicial <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function getTermosUsoContent() {
  const h1 = SITE_CONFIG.routes['/termos-de-uso/'].h1;
  return `
    ${renderEditorialHero({
      slug: 'quem-somos-governanca-estrategia-dados',
      alt: 'Ambiente institucional de governança e termos de utilização da plataforma PromoClicks',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          Regras de utilização, propriedade intelectual da marca PromoClicks e limites de responsabilidade sobre informações preliminares de campanhas.
        </p>`
    })}

    <section class="section surface-light">
      <div class="container">
        <div class="legal-document">
          <div class="notice-banner" role="note" style="margin-bottom: 2rem;">
            <strong>Versão 1.1 · Vigência atualizada em 17/12/2026 — Site Institucional vs. Regras da Campanha:</strong>
            Estes Termos regem exclusivamente a navegação neste site institucional (<code>promoclicks.com.br</code>). As regras de participação, prazos, prêmios e sorteios do <strong>Natal Premiado 2026 (${NATAL_PREMIADO_2026.certificateFull})</strong> constam exclusivamente no <a href="/regulamento/" style="color: var(--color-brand-red); font-weight: 700;">Regulamento Oficial da Campanha →</a> (e no <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">portal oficial ↗</a>).
          </div>

          <h2>1. Finalidade do Portal Institucional</h2>
          <p>
            O site institucional da <strong>PromoClicks</strong> (mantido pela <strong>BIG DATA HELIX TECNOLOGIA LTDA</strong>, CNPJ: 26.702.873/0001-30) tem por finalidade apresentar suas soluções de inteligência promocional e aceleração de vendas, bem como divulgar informações comerciais e operacionais sobre campanhas coletivas e exclusivas para lojistas, indústrias, marcas e consumidores.
          </p>

          <h2>2. Distinção entre Conteúdo Institucional e Regulamento Oficial</h2>
          <p>
            Este site institucional tem caráter informativo e de atendimento empresarial. As regras oficiais, datas, prêmios, limites por CPF e critérios de sorteio de qualquer campanha autorizada constam exclusivamente no respectivo <strong>Regulamento Oficial</strong> homologado perante a SPA/MF — como ocorre com o <strong>Natal Premiado 2026 (${NATAL_PREMIADO_2026.certificateFull})</strong> no portal <a href="${NATAL_PREMIADO_2026.regulationUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">natalpremiado.promoclicks.com.br/regulamento</a>.
          </p>

          <h2>3. Propriedade Intelectual e Manual de Marca</h2>
          <p>
            O nome empresarial, a marca <strong>PromoClicks</strong>, o logotipo oficial (cursor e sacola de compras em gradiente vermelho e laranja), os infográficos, textos, códigos-fonte e elementos visuais deste portal são protegidos pela legislação de propriedade intelectual. É vedada a reprodução, modificação ou utilização indevida do logotipo fora dos padrões estabelecidos no Manual de Marca da PromoClicks.
          </p>

          <h2>4. Responsabilidades do Visitante</h2>
          <p>
            Ao utilizar os formulários de contato deste portal, o usuário compromete-se a fornecer informações verídicas e atualizadas, respondendo pela exatidão dos dados informados em nome próprio ou do estabelecimento comercial que representa.
          </p>

          <div class="cta-group" style="margin-top: 2rem;">
            <a href="/regulamento/" class="btn btn--outline">Consultar Status do Regulamento de Campanhas</a>
            <a href="/politica-de-privacidade/" class="card-link">Ver Política de Privacidade <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function get404Content() {
  const h1 = SITE_CONFIG.routes['/404.html'].h1;
  return `
    ${renderEditorialHero({
      slug: 'hero-psicologia-jogos',
      alt: 'Arte arquitetônica abstrata em tons vermelhos e dourados da identidade visual PromoClicks',
      bodyHtml: `
        <h1>${h1}</h1>
        <p class="lead">
          O link que você acessou pode ter sido movido ou digitado incorretamente. Utilize os atalhos abaixo para continuar navegando pelas páginas oficiais da PromoClicks.
        </p>
        <div class="cta-group cta-group--centered">
          <a href="/" class="btn btn--primary">Voltar para a Página Inicial <span aria-hidden="true">→</span></a>
          <a href="/natal-premiado/" class="btn btn--secondary">Ver Natal Premiado 2026</a>
          <a href="/contato/" class="btn btn--outline">Falar com a PromoClicks <span aria-hidden="true">→</span></a>
        </div>`
    })}
  `;
}
