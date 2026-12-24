/**
 * PromoClicks — Páginas de serviços (hub, coletivas, exclusivas, dados e rascunhos em homologação)
 * Extraído de pagesContent.mjs sem alterar o HTML gerado.
 */

import { SITE_CONFIG } from '../config/siteConfig.mjs';
import { NATAL_PREMIADO_2026 } from '../config/campaignConfig.mjs';
import { CASES_CATALOG } from '../config/casesConfig.mjs';
import { renderResponsiveImage } from '../components/layoutComponents.mjs';
import { renderArchitecturePipeline, renderNatalTimeline, renderSolutionsMatrix } from '../components/interactiveComponents.mjs';
import {
  BRAND_HTML,
  renderBenefitIcon,
  renderEditorialHero,
  renderPageFaqSection
} from './pageHelpers.mjs';

export function getServicosContent() {
  const h1 = SITE_CONFIG.routes['/servicos/'].h1;
  return `
    <!-- Hero de Serviços -->
    ${renderEditorialHero({
      slug: 'servicos-ecossistema-campanhas-varejo',
      alt: 'Corredor de estabelecimento comercial moderno com iluminação arquitetônica quente simbolizando ecossistema de campanhas para varejo',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Estruturamos soluções promocionais legalizadas para diferentes necessidades: campanhas coletivas com custos compartilhados, projetos exclusivos sob medida para marcas e indústrias, além de campanhas inovadoras desenvolvidas pela ${BRAND_HTML}.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/contato/?assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--primary">Solicitar recomendação para minha empresa <span aria-hidden="true">→</span></a>
            <a href="/natal-premiado/" class="btn btn--secondary">Ver Natal Premiado 2026 (Case em andamento)</a>
          </div>`
    })}

    <!-- As Modalidades de Soluções -->
    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Soluções dimensionadas para diferentes portes e objetivos comerciais.</h2>
          </div>
          <p>
            Explore os formatos disponíveis ou acesse a página dedicada de cada modalidade para avaliar o formato ideal para as suas metas de vendas.
          </p>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card card--featured">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'servicos-coletivas-comercio-local',
                alt: 'Galeria comercial com lojistas locais em campanha coletiva',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw'
              })}
            </div>
            <h3>Campanhas Coletivas</h3>
            <p>
              Seu estabelecimento participa de uma promoção compartilhada legalizada perante a SPA/MF. Custos legais, impostos, burocracia e premiação são rateados, permitindo que sua loja ofereça uma grande campanha com investimento menor que o próprio prêmio.
            </p>
            <ul class="check-list">
              <li>Investimento menor que o próprio prêmio</li>
              <li>Custos legais, impostos e burocracia SPA rateados</li>
              <li>Página customizada e QR Code exclusivo para sua loja</li>
              <li>Total legalidade e aprovação na SPA/MF</li>
            </ul>
            <a href="/servicos/campanhas-coletivas/" class="btn btn--primary">Explorar Campanhas Coletivas <span aria-hidden="true">→</span></a>
          </article>

          <article class="card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'servicos-exclusivas-flagship-store',
                alt: 'Loja flagship com campanha promocional exclusiva sob medida',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw'
              })}
            </div>
            <h3>Campanhas Exclusivas para Marcas e Indústrias</h3>
            <p>
              Projetos desenhados sob medida para indústrias, redes varejistas e marcas. Modelos de participação dos consumidores exclusivos e inovadores, voltados ao alcance de objetivos estratégicos mais amplos e avançados.
            </p>
            <ul class="check-list">
              <li>Projetos sob medida para marcas e INDÚSTRIAS</li>
              <li>Modelos de participação inovadores e exclusivos</li>
              <li>Alcance de objetivos estratégicos amplos e avançados</li>
              <li>Gestão integral da homologação e prestação de contas na SPA/MF</li>
            </ul>
            <a href="/servicos/campanhas-exclusivas/" class="btn btn--outline">Conhecer Campanhas Exclusivas <span aria-hidden="true">→</span></a>
          </article>

          <article class="card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'servicos-dados-analytics-varejo',
                alt: 'Painel de inteligência de dados promocionais no varejo',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw'
              })}
            </div>
            <h3>Campanhas Inovadoras PromoClicks</h3>
            <p>
              Formatos originais e dinâmicas proprietárias desenvolvidas pela ${BRAND_HTML} que combinam tecnologia, engajamento sem atrito na sua loja e visibilidade estruturada de adesão.
            </p>
            <ul class="check-list">
              <li>Dinâmicas inovadoras e exclusivas PromoClicks</li>
              <li>Jornada mobile sem fricção no ponto de venda</li>
              <li>Acompanhamento de participação por unidade e região</li>
            </ul>
            <a href="/servicos/inteligencia-de-dados/" class="btn btn--outline">Ver Inteligência Aplicada <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </div>
    </section>

    <!-- Tabela Orientada à Decisão (Comparação Prática antes dos Nomes de Serviço) -->
    <section class="section surface-warm" id="comparacao-decisao">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Como escolher: compare quem pode aderir, personalização e o que sua loja faz</h2>
          </div>
          <p>
            Em vez de escolher apenas pelo nome do serviço, compare diretamente responsabilidades, nível de personalização e caminho para receber proposta.
          </p>
        </div>

        <p class="table-scroll-hint"><span>← Deslize horizontalmente para comparar todos os critérios →</span></p>
        <div class="table-wrapper" role="region" aria-label="Tabela comparativa orientada à decisão entre campanhas coletivas, exclusivas e inteligência de dados" tabindex="0">
          <table class="comparison-table">
            <thead>
              <tr>
                <th scope="col">Pergunta de decisão</th>
                <th scope="col">Campanhas Coletivas</th>
                <th scope="col">Campanhas Exclusivas</th>
                <th scope="col">Inteligência de Dados Aplicada</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Quem pode aderir?</strong></td>
                <td>Lojas de rua, pequenos e médios comércios, mercados, farmácias e serviços locais</td>
                <td>Indústrias, marcas nacionais, redes varejistas, franquias, cooperativas e shoppings</td>
                <td>Empresas que já operam ou contratarão campanhas e precisam de auditoria fiscal e leitura de recompra</td>
              </tr>
              <tr>
                <td><strong>O que é personalizável?</strong></td>
                <td>Página própria da loja (<code>/SUALOJA</code>), logotipo, peças de balcão e QR Code exclusivo</td>
                <td>Mecânica completa, prêmios, produtos aceleradores, hotsite próprio, gamificação e regulamento dedicado</td>
                <td>Regras antifraude, painéis por loja/SKU, leitura de preços na ponta e recortes de recompra sob LGPD</td>
              </tr>
              <tr>
                <td><strong>O que a loja precisa fazer?</strong></td>
                <td>Enviar logotipo/CNPJ, expor o QR Code no caixa e avisar os clientes no fechamento da compra (sem ERP)</td>
                <td>Definir verba de prêmios, mix participante, identidade de marca e aprovar cronograma (40–60 dias antes)</td>
                <td>Definir indicadores prioritários com a equipe PromoClicks e acompanhar os relatórios operacionais</td>
              </tr>
              <tr>
                <td><strong>Estrutura de custos</strong></td>
                <td>A estrutura e a premiação são compartilhadas entre as empresas participantes (investimento abaixo do prêmio)</td>
                <td>Orçamento sob medida conforme abrangência, mecânica e volume estimado</td>
                <td>Integrada ao projeto promocional ou escopo analítico contratado</td>
              </tr>
              <tr>
                <td><strong>Como obter uma proposta?</strong></td>
                <td><a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" style="color: var(--color-brand-red); font-weight: 600;">Entrar na fila do próximo ciclo →</a></td>
                <td><a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" style="color: var(--color-brand-red); font-weight: 600;">Enviar briefing exclusivo →</a></td>
                <td><a href="/contato/?assunto=Inteligencia+de+Dados" style="color: var(--color-brand-red); font-weight: 600;">Solicitar demonstração →</a></td>
              </tr>
            </tbody>
          </table>
        </div>

        ${renderSolutionsMatrix()}

        <div class="cta-group" style="margin-top: 2rem;">
          <a href="/contato/?assunto=Quero+incluir+minha+empresa+/+loja+em+uma+campanha" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="servicos_compare_proposta">Falar com um especialista em campanhas <span aria-hidden="true">→</span></a>
          <a href="/calculadora-roi/" class="btn btn--outline">Simular ROI por segmento comercial <span aria-hidden="true">→</span></a>
          <a href="/participe/#lojista" class="btn btn--outline">Ver jornada de adesão do lojista <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/', { surface: 'surface-light' })}
  `;
}

export function getServicoColetivasContent() {
  const h1 = SITE_CONFIG.routes['/servicos/campanhas-coletivas/'].h1;
  return `
    ${renderEditorialHero({
      slug: 'servicos-coletivas-comercio-local',
      alt: 'Galeria comercial com lojistas locais e consumidores participando de campanha promocional coletiva',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Ofereça promoções de sorteios legalizadas com a mesma qualidade de entrega de grandes redes, a um investimento inferior ao valor do próprio prêmio. Na modalidade coletiva, <strong>a estrutura e a premiação são compartilhadas entre as empresas participantes</strong>, sem burocracia no caixa.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/contato/?perfil=Lojista&amp;assunto=Campanha+Coletiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="coletivas_hero_proxima_edicao">Reservar vaga para o próximo ciclo coletivo <span aria-hidden="true">→</span></a>
            <a href="/natal-premiado/" class="btn btn--secondary">Ver edição vigente: Natal Premiado 2026 <span aria-hidden="true">→</span></a>
          </div>`
    })}

    <section class="section surface-light">
      <div class="container">
        <div class="notice-banner" role="region" aria-label="Próxima edição aberta de campanha coletiva" style="margin-bottom: 2rem;">
          <strong>Próxima edição aberta (Ciclo 2027):</strong>
          A adesão de estabelecimentos para o <strong>Natal Premiado 2026</strong> (${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes, ${NATAL_PREMIADO_2026.certificateFull}) já foi encerrada. As inscrições comerciais estão abertas para a <strong>próxima edição coletiva de 2027</strong> — inclusive com a condição de 1 mês grátis de teste para solicitações feitas em Janeiro de 2027 (contratação posterior opcional).
        </div>

        <div class="section-header">
          <div>
            <h2>O que vem pronto pela PromoClicks vs. o que fica com a sua loja</h2>
          </div>
          <p>
            Para que sua equipe mantenha o foco no atendimento, separamos exatamente o que já entregamos pronto do que depende do estabelecimento.
          </p>
        </div>

        <div class="cards-grid cards-grid--2" style="margin-bottom: 2.5rem;">
          <article class="card card--featured">
            <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
            <h3>O que vem pronto pela PromoClicks</h3>
            <ul class="check-list">
              <li><strong>Regulamento e autorização SPA/MF:</strong> plano de operação, protocolo no SCPC, taxas de fiscalização e prestação de contas inclusos.</li>
              <li><strong>Premiação compartilhada:</strong> a estrutura e a premiação são compartilhadas entre as empresas participantes, mantendo sua cota menor que o valor do prêmio.</li>
              <li><strong>Página própria e QR Code:</strong> URL dedicada (<code>/SUALOJA</code>) com identidade da sua loja e QR Code pronto para balcão e redes sociais.</li>
              <li><strong>Validação antifraude e suporte ao participante:</strong> conferência de comprovantes fiscais, sorteio pela Loteria Federal e atendimento ao consumidor.</li>
            </ul>
          </article>

          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('store')}</div>
            <h3>O que fica com a sua loja</h3>
            <ul class="check-list">
              <li><strong>Envio dos dados de cadastro:</strong> CNPJ ativo, razão social, nome fantasia, endereço e logotipo antes do fechamento da turma.</li>
              <li><strong>Divulgação no ponto de venda:</strong> posicionar o QR Code visível no balcão/caixa e orientar a equipe a avisar os clientes no pagamento.</li>
              <li><strong>Comunicação fiel às regras:</strong> respeitar valor mínimo de compra, datas oficiais e formato do prêmio previstos no certificado SPA/MF.</li>
              <li><strong>Zero instalação no ERP:</strong> não é necessário integrar frente de caixa ou baixar aplicativos para começar.</li>
            </ul>
          </article>
        </div>

        <div class="cards-grid cards-grid--3">
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('percent')}</div>
            <h3>Investimento menor que o prêmio</h3>
            <p>Como a estrutura e a premiação são compartilhadas entre as empresas participantes, sua loja oferece um prêmio atrativo (como o <span class="badge-prize">Cartão Pré-Pago de ${NATAL_PREMIADO_2026.prizes.mainPrizeValue}</span> no Natal Premiado 2026) por uma fração do custo de uma ação isolada.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('qr')}</div>
            <h3>Identidade visual e QR Code exclusivo</h3>
            <p>Seu estabelecimento recebe página exclusiva dentro do portal (<code>natalpremiado.promoclicks.com.br/SUALOJA</code>) e QR Code individual para o balcão e WhatsApp.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Conformidade integral na SPA/MF</h3>
            <p>A ${BRAND_HTML} conduz o processo regulatório junto à Secretaria de Prêmios e Apostas do Ministério da Fazenda (a exemplo do ${NATAL_PREMIADO_2026.certificateFull}), protegendo sua operação.</p>
          </article>
        </div>

        <div class="editorial-duo-grid">
          <article class="editorial-visual-card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'blog-natal-premiado-estrategia-lojistas',
                alt: 'Vitrine decorada de fim de ano em campanha coletiva para atração de clientes no varejo',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 100vw, 50vw'
              })}
            </div>
            <div class="editorial-visual-card__body">
              <h3>Atração qualificada no ponto de venda físico e digital</h3>
              <p>Campanhas sazonais coletivas incentivam o cliente a preferir sua loja e a completar o valor elegível no caixa para concorrer.</p>
            </div>
          </article>

          <article class="editorial-visual-card">
            <div class="card-media">
              ${renderResponsiveImage({
                slug: 'blog-gamificacao-pdv-ticket-medio',
                alt: 'Consumidor utilizando QR Code de promoção no balcão da loja após realizar compra',
                priority: false,
                lightCard: true,
                sizes: '(max-width: 768px) 100vw, 50vw'
              })}
            </div>
            <div class="editorial-visual-card__body">
              <h3>Cadastro instantâneo do comprovante direto pelo celular</h3>
              <p>Seus atendentes não perdem tempo no caixa: o cliente aponta a câmera para o QR Code da sua loja e conclui o cadastro sozinho.</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section surface-warm">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Natal Premiado 2026: exemplo real de campanha coletiva para o comércio.</h2>
          </div>
          <p class="section-lede">
            Nesta edição com ${NATAL_PREMIADO_2026.participatingCompaniesCount} empresas participantes (adesão 2026 encerrada), os consumidores compram a partir de ${NATAL_PREMIADO_2026.rules.minimumPurchaseValue} de 01 a 25/12/2026 e concorrem ao <span class="badge-prize">Cartão Pré-Pago de ${NATAL_PREMIADO_2026.prizes.mainPrizeValue}</span> (sem saque ou transferência).
          </p>
        </div>

        ${renderNatalTimeline()}

        <div class="exclusive-cta-callout" role="complementary" aria-label="Campanhas Exclusivas">
          <div class="exclusive-cta-callout__content">
            <h3 class="exclusive-cta-callout__title">Deseja uma campanha exclusiva apenas para a sua rede?</h3>
            <p class="exclusive-cta-callout__desc">Caso sua empresa busque um projeto individual fora do calendário coletivo, desenhamos mecânicas inovadoras, identidade própria e inteligência de dados dedicada.</p>
          </div>
          <a href="/servicos/campanhas-exclusivas/" class="btn btn--primary">Acessar Campanhas Exclusivas <span aria-hidden="true">→</span></a>
        </div>

        <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; margin-top: 1.5rem;">
          <a href="/calculadora-roi/" class="btn btn--primary">Simular ROI para o meu segmento <span aria-hidden="true">→</span></a>
          <a href="/natal-premiado/" class="btn btn--outline">Acessar página do Natal Premiado <span aria-hidden="true">→</span></a>
          <a href="/servicos/" class="btn btn--outline">Voltar para todas as soluções <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/campanhas-coletivas/', { surface: 'surface-light' })}
  `;
}

export function getServicoExclusivasContent() {
  const h1 = SITE_CONFIG.routes['/servicos/campanhas-exclusivas/'].h1;
  return `
    ${renderEditorialHero({
      slug: 'servicos-exclusivas-flagship-store',
      alt: 'Flagship store de grande rede varejista com atendimento exclusivo e experiência de compra personalizada',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Planejamos e operamos campanhas promocionais exclusivas para indústrias, marcas, redes varejistas e centros comerciais. Desenvolvemos modelos de participação dos consumidores exclusivos e inovadores, voltados ao alcance de objetivos estratégicos mais amplos e avançados.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" class="btn btn--primary">Solicitar proposta sob medida <span aria-hidden="true">→</span></a>
            <a href="/cases/" class="btn btn--secondary">Ver referências de escala e participação</a>
          </div>`
    })}

    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>Quando optar por uma campanha exclusiva da PromoClicks?</h2>
          </div>
          <p>
            Quando sua indústria ou rede comercial possui múltiplas unidades, metas específicas por categoria de produto ou necessita de modelos de participação inovadores e alinhados a objetivos corporativos avançados.
          </p>
        </div>

        <div class="cards-grid cards-grid--4">
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('target')}</div>
            <h3>Modelos inovadores e exclusivos</h3>
            <p>Criamos dinâmicas de participação customizadas para produtos aceleradores, ticket médio e sell-out de indústrias e redes em múltiplos pontos de venda.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
            <h3>Homologação integral SPA/MF</h3>
            <p>Conduzimos todo o processo regulatório perante a Secretaria de Prêmios e Apostas do Ministério da Fazenda, da submissão inicial à prestação final de contas.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('layers')}</div>
            <h3>Hotsite e jornada dedicados</h3>
            <p>Disponibilizamos ambiente digital responsivo com a identidade visual da sua marca ou indústria para cadastro de participantes e upload de notas fiscais.</p>
          </article>
          <article class="card">
            <div class="card-icon-top">${renderBenefitIcon('chart')}</div>
            <h3>Apuração e metas avançadas</h3>
            <p>Validamos os ganhadores com base no sorteio oficial e consolidamos os indicadores de adesão para orientar futuras decisões de expansão e recompra.</p>
          </article>
        </div>

        <!-- Briefing Resumido de Exemplo e Entregas por Fase -->
        <div style="margin-top: 3rem;">
          <div class="section-header">
            <div>
              <h2>Exemplo de briefing resumido, entregas por fase e escopo exclusivo</h2>
            </div>
            <p class="section-lede">
              Veja como estruturamos um projeto exclusivo do primeiro alinhamento à prestação de contas — e o que diferencia esse formato do teste gratuito coletivo.
            </p>
          </div>

          <div class="cards-grid cards-grid--2" style="margin-bottom: 1.5rem;">
            <article class="card card--featured">
              <div class="card-icon-top">${renderBenefitIcon('fileCheck')}</div>
              <h3>Modelo de briefing resumido (ilustrativo)</h3>
              <ul class="check-list">
                <li><strong>Perfil da contratante:</strong> indústria de alimentos ou rede com 25+ lojas em abrangência regional ou nacional.</li>
                <li><strong>Objetivo principal:</strong> acelerar giro de linha aceleradora e mapear PDVs finais via cupom fiscal.</li>
                <li><strong>Mecânica desenhada:</strong> compra de 2 itens + roleta digital ou saldo acumulado (a exemplo dos cases <a href="/cases/ultrafarma/" style="text-decoration: underline;">Ultrafarma</a> e <a href="/cases/broto-legal/" style="text-decoration: underline;">Broto Legal</a>).</li>
                <li><strong>Janela recomendada:</strong> 40 a 60 dias de antecedência para protocolo SCPC/SPA/MF, hotsite e validação.</li>
              </ul>
            </article>

            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
              <h3>O que NÃO está incluído no teste coletivo</h3>
              <p>A condição de 1 mês grátis de teste aplica-se exclusivamente à entrada em <strong>campanhas coletivas compartilhadas</strong>. Em campanhas exclusivas, são contratados sob projeto dedicado:</p>
              <ul class="check-list">
                <li>Hotsite com domínio/identidade exclusiva da marca e mecânica gamificada sob medida</li>
                <li>Protocolo SCPC individual, taxa GRU própria e verba dedicada de premiação</li>
                <li>Integrações customizadas (como códigos únicos em embalagem, a exemplo da <a href="/cases/sig-combibloc/" style="text-decoration: underline;">SIG Combibloc</a> e <a href="/cases/languiru/" style="text-decoration: underline;">Languiru</a>)</li>
              </ul>
            </article>
          </div>

          <div class="cards-grid cards-grid--3">
            <article class="card">
              <h3>Fase 1 · Desenho e Protocolo SPA</h3>
              <ul class="check-list">
                <li>Redação do regulamento oficial e plano de operação</li>
                <li>Submissão e acompanhamento no SCPC / SPA do Ministério da Fazenda</li>
                <li>Orientação de recolhimento GRU e obtenção do Certificado de Autorização</li>
              </ul>
            </article>

            <article class="card">
              <h3>Fase 2 · Plataforma e Validação</h3>
              <ul class="check-list">
                <li>Hotsite mobile-first sob domínio ou subdomínio exclusivo da sua marca</li>
                <li>Motor de captura e auditoria de comprovantes fiscais (NFC-e / SAT / ECF)</li>
                <li>Algoritmo antifraude com bloqueio de duplicidade de chave fiscal</li>
              </ul>
            </article>

            <article class="card">
              <h3>Fase 3 · Apuração e Prestação de Contas</h3>
              <ul class="check-list">
                <li>Geração de números da sorte vinculados à Loteria Federal</li>
                <li>Auditoria dos contemplados e acompanhamento de entrega de prêmios</li>
                <li>Prestação de contas documental final perante a SPA/MF</li>
              </ul>
            </article>
          </div>
        </div>

        <div class="notice-banner" role="note" style="margin-top: 2.5rem;">
          <strong>Case com mecânica exclusiva documentada:</strong>
          Na operação <a href="/cases/ultrafarma/" style="color: var(--color-brand-red); font-weight: 700;">Ultrafarma</a> (roleta digital interativa, 163 mil acessos e 101 mil clientes cadastrados em 3 meses) e na <a href="/cases/urbano-alimentos/" style="color: var(--color-brand-red); font-weight: 700;">Urbano Alimentos</a> (180 mil usuários únicos e 91 mil cadastros em 3 meses), a mecânica e o ambiente digital foram desenhados exclusivamente para cada anunciante. Veja também <a href="/cases/" style="color: var(--color-brand-red); font-weight: 700;">todos os ${CASES_CATALOG.length} cases →</a>.
        </div>

        <div class="cta-group" style="margin-top: 2.5rem;">
          <a href="/contato/?perfil=Marca+ou+Rede&amp;assunto=Campanha+Exclusiva" class="btn btn--primary" data-track="commercial_cta_click" data-track-label="exclusivas_orcamento">Solicitar orçamento de campanha exclusiva <span aria-hidden="true">→</span></a>
          <a href="/cases/urbano-alimentos/" class="btn btn--outline">Ver case Urbano Alimentos <span aria-hidden="true">→</span></a>
          <a href="/cases/ultrafarma/" class="btn btn--outline">Ver case Ultrafarma <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/campanhas-exclusivas/', { surface: 'surface-warm' })}
  `;
}

export function getServicoDadosContent() {
  const h1 = SITE_CONFIG.routes['/servicos/inteligencia-de-dados/'].h1;
  return `
    ${renderEditorialHero({
      slug: 'servicos-dados-analytics-varejo',
      alt: 'Painel operacional com métricas e analytics de campanhas promocionais de varejo em tablet corporativo',
      bodyHtml: `
          <h1>${h1}</h1>
          <p class="lead">
            Campanhas tradicionais terminam no dia do sorteio. Na PromoClicks, cada participação registrada gera aprendizado estruturado sobre alcance, conversão de cadastro e comportamento de compra no seu negócio.
          </p>
          <div class="cta-group cta-group--centered">
            <a href="/contato/?assunto=Inteligencia+de+Dados+Promocionais" class="btn btn--primary">Conversar sobre inteligência promocional <span aria-hidden="true">→</span></a>
            <a href="/cases/" class="btn btn--secondary">Ver aplicação nos cases de referência</a>
          </div>`
    })}

    <section class="section surface-light">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>O que medimos — e por que não confundimos métricas diferentes.</h2>
          </div>
          <p class="section-lede">
            Nossa metodologia organiza os indicadores em três níveis auditáveis: Alcance (topo), Participação (meio) e Compras Fiscais Elegíveis (fundo), garantindo clareza total para diretores e gestores de rede.
          </p>
        </div>

        ${renderArchitecturePipeline({
          title: 'Ciclo Dedicado para Inteligência Promocional',
          subtitle: 'Operação analítica desenhada para medir sell-out, ticket médio e comportamento de compra.',
          actionLink: '/contato/?assunto=Inteligencia+de+Dados+Promocionais',
          actionLabel: 'Falar com especialista em inteligência de dados'
        })}

        <!-- Dicionário Metodológico e Entregáveis de BI -->
        <div style="margin-top: 3rem;">
          <div class="section-header">
            <div>
              <h2>Como estruturamos os indicadores de campanha.</h2>
            </div>
            <p class="section-lede">
              Para orientar decisões gerenciais sem distorções, separamos rigorosamente cada métrica do funil promocional:
            </p>
          </div>

          <div class="cards-grid cards-grid--3">
            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('receipt')}</div>
              <h3>1. Validação de comprovantes fiscais</h3>
              <p>Conferência automatizada de chaves NFC-e, NF-e, CF-e-SAT e comprovantes elegíveis: verifica CNPJ emissor, data dentro da vigência, valor mínimo e itens participantes.</p>
              <div class="pipeline-card__footer" style="margin-top: 1rem;">
                <span class="pipeline-metric-tag">Camada Fiscal</span>
              </div>
            </article>

            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('shield')}</div>
              <h3>2. Prevenção de fraude e auditoria</h3>
              <p>Bloqueio imediato de chaves fiscais duplicadas, controle de teto de números da sorte por CPF/estabelecimento e fila de revisão manual para imagens divergentes.</p>
              <div class="pipeline-card__footer" style="margin-top: 1rem;">
                <span class="pipeline-metric-tag">Camada Antifraude</span>
              </div>
            </article>

            <article class="card">
              <div class="card-icon-top">${renderBenefitIcon('chart')}</div>
              <h3>3. Análise de vendas e recompra</h3>
              <p>Leitura gerencial separada de visitas, cadastros LGPD e comprovantes válidos, identificando <strong>recompra</strong> quando um mesmo consumidor validado envia compras em datas distintas.</p>
              <div class="pipeline-card__footer" style="margin-top: 1rem;">
                <span class="pipeline-metric-tag">Camada Analítica</span>
              </div>
            </article>
          </div>

          <!-- Relatório de Exemplo (Dados Fictícios Ilustrativos) -->
          <div class="sample-report-card" role="region" aria-label="Exemplo ilustrativo de relatório operacional com dados fictícios" style="margin-top: 2rem;">
            <div class="sample-report-card__head">
              <div>
                <span class="client-evidence-badge">Exemplo ilustrativo · Dados fictícios</span>
                <h3 style="margin-top: 0.45rem;">Como o painel separa funil e identifica recompra na prática</h3>
              </div>
              <p style="font-size: 0.9rem; color: var(--color-text-muted); margin: 0;">Simulação ilustrativa de uma loja hipotética em 30 dias — números fictícios apenas para demonstrar leitura.</p>
            </div>

            <div class="table-wrapper" style="margin-top: 1rem;">
              <table class="comparison-table">
                <thead>
                  <tr>
                    <th scope="col">Camada do Relatório</th>
                    <th scope="col">Exemplo Fictício</th>
                    <th scope="col">Critério Técnico de Apuração</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Leituras de QR Code / Acessos</strong></td>
                    <td>1.420 acessos</td>
                    <td>Sessões registradas na URL da loja (<code>/SUALOJA</code>); não equivale a compras.</td>
                  </tr>
                  <tr>
                    <td><strong>Consumidores cadastrados (LGPD)</strong></td>
                    <td>380 CPFs únicos</td>
                    <td>Participantes que concluíram cadastro com consentimento explícito.</td>
                  </tr>
                  <tr>
                    <td><strong>Comprovantes fiscais válidos</strong></td>
                    <td>512 notas aprovadas (18 barradas por duplicidade/prazo)</td>
                    <td>Chaves fiscais únicas dentro do período e valor mínimo previstos no regulamento.</td>
                  </tr>
                  <tr>
                    <td><strong>Recompra identificada</strong></td>
                    <td>94 CPFs com 2+ compras em datas distintas (intervalo médio: 11 dias)</td>
                    <td>Mesmo CPF validado em comprovantes emitidos em dias diferentes durante a vigência.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="cards-grid cards-grid--2" style="margin-top: 1.5rem;">
            <article class="card">
              <h3>Relatórios e Painéis Executivos</h3>
              <ul class="check-list">
                <li>Painel dinâmico para acompanhamento diário de participações</li>
                <li>Curva horária e dias da semana com maior registro de compras</li>
                <li>Distribuição geográfica por filial, cidade ou estabelecimento parceiro</li>
                <li>Mapeamento de ticket médio apurado nos comprovantes fiscais participantes</li>
              </ul>
            </article>

            <article class="card">
              <h3>Limites Metodológicos e Segurança LGPD</h3>
              <ul class="check-list">
                <li>Total conformidade com a Lei nº 13.709/2018 (LGPD) e finalidade promocional específica</li>
                <li>Auditoria eletrônica de cupons impedindo duplicidades e fraudes na emissão de números da sorte</li>
                <li>Métricas analisadas com notas conceituais (distinção entre acessos brutos e compras fiscais)</li>
                <li>Relatório final entregue pronto para auditoria da Secretaria de Prêmios e Apostas (SPA/MF)</li>
              </ul>
            </article>
          </div>
        </div>

        <div class="cta-group" style="justify-content: center; margin-top: 2.5rem;">
          <a href="/cases/sig-combibloc/" class="btn btn--outline">Ver case SIG Combibloc (Rastreamento Unitário) <span aria-hidden="true">→</span></a>
          <a href="/cases/urbano-alimentos/" class="btn btn--outline">Ver case Urbano Alimentos</a>
          <a href="/cases/ultrafarma/" class="btn btn--outline">Ver case Ultrafarma</a>
        </div>
      </div>
    </section>

    ${renderPageFaqSection('/servicos/inteligencia-de-dados/', { surface: 'surface-warm' })}
  `;
}

export function getDraftServiceContent(routeKey) {
  const draft = SITE_CONFIG.draftRoutes?.[routeKey];
  if (!draft) return '';
  return `
    <section class="page-hero">
      <div class="container">
        <h1>${draft.h1}</h1>
        <p class="lead">${draft.description}</p>
        <div class="notice-banner notice-banner--dark" role="note" style="margin-top: 1.5rem;">
          <strong>Página em rascunho (noindex):</strong> Conteúdo reservado para revisão editorial após confirmação do escopo de contratação avulsa pelo responsável da PromoClicks.
        </div>
        <div class="cta-group" style="margin-top: 1.5rem;">
          <a href="/servicos/" class="btn btn--primary">Voltar para Visão Geral de Serviços →</a>
          <a href="/contato/" class="btn btn--secondary">Solicitar atendimento comercial</a>
        </div>
      </div>
    </section>
  `;
}
