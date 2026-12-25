/**
 * PromoClicks — Formulário de contato com envio pelo WhatsApp
 *
 * O formulário não transmite dados a nenhum servidor da PromoClicks: ao enviar, ele monta a
 * mensagem no navegador e abre o WhatsApp comercial com o texto pronto. Os e-mails de contato
 * continuam publicados na página (coluna de canais e rodapé), fora do fluxo do formulário.
 *
 * Integrações públicas usadas no preenchimento (ambas opcionais para o visitante):
 * - BrasilAPI (CNPJ): preenche empresa, UF e cidade e sugere o segmento da Calculadora de ROI.
 * - IBGE Localidades: lista os municípios da UF escolhida.
 * Se alguma delas falhar, os campos continuam preenchíveis à mão.
 */

import { SITE_CONFIG } from '../config/siteConfig.mjs';
import { NATAL_PREMIADO_2026 } from '../config/campaignConfig.mjs';
import {
  BRAZIL_STATES,
  CNAE_SEGMENT_MAP,
  CNPJ_LOOKUP_ENDPOINT,
  IBGE_CITIES_ENDPOINT
} from '../config/contactFormConfig.mjs';

const WHATSAPP_ICON =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';

export function renderContactFormCard() {
  const whatsappNumber = SITE_CONFIG.channels.whatsappCommercialVerified;
  const whatsappDisplay = SITE_CONFIG.channels.whatsappCommercialDisplay;
  const formConfig = JSON.stringify({
    whatsappBase: `https://wa.me/${whatsappNumber}`,
    cnpjEndpoint: CNPJ_LOOKUP_ENDPOINT,
    citiesEndpoint: IBGE_CITIES_ENDPOINT,
    cnaeSegments: CNAE_SEGMENT_MAP
  }).replace(/</g, '\\u003c');

  return `<!-- Coluna do Formulário Comercial (envio direto pelo WhatsApp) -->
          <div class="form-card" id="formulario-comercial">
            <div class="contact-stepper" aria-label="Etapas do atendimento">
              <span class="contact-stepper__step is-current">1. Preencher</span>
              <span aria-hidden="true">→</span>
              <span class="contact-stepper__step">2. Enviar pelo WhatsApp</span>
            </div>
            <h2 class="form-card__title">Solicitar proposta pelo WhatsApp</h2>
            <p class="form-card__intro">
              Preencha os dados e toque em enviar: o WhatsApp abre com a mensagem pronta para o nosso comercial (<strong>${whatsappDisplay}</strong>). Nada é transmitido antes de você confirmar o envio no próprio WhatsApp.
            </p>

            <form id="contact-form" novalidate
              toolname="solicitar_proposta_campanha"
              tooldescription="Monta a solicitação comercial de campanha promocional coletiva ou exclusiva e abre o WhatsApp da PromoClicks com a mensagem pronta.">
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
                  <label for="field-assunto">Assunto principal <span class="req" aria-hidden="true">*</span></label>
                  <select id="field-assunto" name="assunto" class="form-control" required toolparamdescription="Assunto da solicitação: Experimente Gratis, Campanha Coletiva, Campanha Exclusiva, Inteligência de Dados, Parceria Comercial ou Dúvida de Consumidor">
                    <option value="Quero incluir minha empresa / loja em uma campanha" selected>Quero incluir minha empresa / loja em uma campanha</option>
                    <option value="Planos PromoClicks">Planos e preços (avulso, 3, 6 ou 12 meses)</option>
                    <option value="Experimente Gratis">1 mês grátis de teste (solicitações até 31/01/2027)</option>
                    <option value="Campanha Coletiva">Interesse em próximas Campanhas Coletivas</option>
                    <option value="Campanha Exclusiva">Orçamento de Campanha Exclusiva para Marca ou Indústria</option>
                    <option value="Inteligencia de Dados">Inteligência de Dados Aplicada ao Varejo</option>
                    <option value="Parceria Comercial">Parceria com Associação Comercial / Agência / Advocacia</option>
                    <option value="Duvida de Consumidor">Dúvida de Consumidor sobre participação (Natal Premiado 2026)</option>
                    <option value="Outro Assunto">Outro assunto institucional</option>
                  </select>
                </div>

                <!-- Campos condicionais B2B: CNPJ (BrasilAPI), empresa, UF e cidade (IBGE) -->
                <div class="form-field conditional-group" id="group-cnpj">
                  <label for="field-cnpj">CNPJ <span class="form-optional">(opcional)</span></label>
                  <input type="text" id="field-cnpj" name="cnpj" class="form-control" placeholder="00.000.000/0000-00" maxlength="18" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="cnpj-hint cnpj-status" toolparamdescription="CNPJ do estabelecimento (opcional)">
                  <span class="form-hint" id="cnpj-hint">Com um CNPJ válido, preenchemos empresa e cidade pela base pública da Receita Federal (consulta feita do seu navegador à BrasilAPI).</span>
                  <span class="form-status-line" id="cnpj-status" role="status" aria-live="polite"></span>
                </div>

                <div class="form-field conditional-group" id="group-empresa">
                  <label for="field-empresa">Nome da Empresa / Loja <span class="req" aria-hidden="true">*</span></label>
                  <input type="text" id="field-empresa" name="empresa" class="form-control" placeholder="Nome fantasia do estabelecimento" autocomplete="organization" toolparamdescription="Nome fantasia ou razão social da empresa ou estabelecimento">
                  <a class="form-hint form-hint--link" id="cnpj-segment-hint" href="/calculadora-roi/" hidden></a>
                </div>

                <div class="form-field conditional-group" id="group-uf">
                  <label for="field-uf">Estado (UF)</label>
                  <select id="field-uf" name="uf" class="form-control" autocomplete="address-level1" toolparamdescription="Sigla do estado (UF) do estabelecimento">
                    <option value="" selected>Selecione</option>
                    ${BRAZIL_STATES.map(([uf, name]) => `<option value="${uf}">${name} (${uf})</option>`).join('\n                    ')}
                  </select>
                </div>

                <div class="form-field conditional-group" id="group-cidade">
                  <label for="field-cidade">Cidade</label>
                  <input type="text" id="field-cidade" name="cidade" class="form-control" list="contact-cities-list" placeholder="Escolha o estado e digite a cidade" autocomplete="address-level2" aria-describedby="cidade-status" toolparamdescription="Cidade do estabelecimento comercial">
                  <datalist id="contact-cities-list"></datalist>
                  <span class="form-status-line" id="cidade-status" role="status" aria-live="polite"></span>
                </div>

                <div class="form-field form-field--full">
                  <label for="field-mensagem">Mensagem ou objetivos da campanha <span class="form-optional">(opcional)</span></label>
                  <textarea id="field-mensagem" name="mensagem" class="form-control" placeholder="Conte brevemente sobre o seu estabelecimento, segmento ou dúvida para direcionarmos o atendimento..." toolparamdescription="Detalhes do briefing, número de pontos de venda, dúvidas sobre regulamentação SPA ou solicitação"></textarea>
                </div>

                <div class="form-field form-field--full">
                  <label for="field-email">E-mail para receber a proposta <span class="form-optional">(opcional)</span></label>
                  <input type="email" id="field-email" name="email" class="form-control" placeholder="voce@empresa.com.br" autocomplete="email" toolparamdescription="E-mail profissional para recebimento da proposta (opcional)">
                </div>

                <div class="form-field form-field--full">
                  <label class="checkbox-row" for="field-consentimento">
                    <input type="checkbox" id="field-consentimento" name="consentimento" required>
                    <span>
                      Concordo em enviar estes dados pelo WhatsApp à PromoClicks e com a <a href="/politica-de-privacidade/" class="form-inline-link">Política de Privacidade (LGPD)</a>. <span class="req" aria-hidden="true">*</span>
                    </span>
                  </label>
                </div>
              </div>

              <div class="cta-group form-card__actions">
                <button type="submit" class="btn btn--whatsapp btn--full" data-track="whatsapp_click" data-track-label="contato_form_enviar_whatsapp">
                  ${WHATSAPP_ICON}
                  <span>Enviar pelo WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
              <script type="application/json" id="contact-form-config">${formConfig}</script>
            </form>

            <!-- Painel de retorno: o WhatsApp foi aberto com a mensagem pronta -->
            <div class="form-feedback" id="form-feedback" role="status" aria-live="polite" tabindex="-1" hidden>
              <h3>Falta só confirmar o envio no WhatsApp</h3>
              <p id="feedback-intro" class="form-feedback__intro"></p>
              <div class="cta-group form-feedback__actions">
                <a href="https://wa.me/${whatsappNumber}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp" id="whatsapp-summary-btn" data-track="whatsapp_click" data-track-label="contato_form_reabrir_whatsapp">
                  ${WHATSAPP_ICON}
                  <span>Abrir o WhatsApp com a mensagem</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <button type="button" class="btn btn--outline" id="copy-summary-btn" data-track="contact_copy_summary" data-track-label="Copiar mensagem do contato">
                  Copiar mensagem
                </button>
              </div>
              <p id="consumer-support-note" class="form-feedback__note" hidden>
                Para suporte do Natal Premiado 2026, você também pode usar o portal <a href="${NATAL_PREMIADO_2026.consumerSupportUrl}" target="_blank" rel="noopener noreferrer" class="form-inline-link" data-track="portal_access_click" data-track-label="contato_feedback_suporte">natalpremiado.promoclicks.com.br/contato ↗</a> ou o e-mail ${NATAL_PREMIADO_2026.consumerSupportEmail}.
              </p>
              <p class="form-feedback__note">
                <strong>Mensagem montada no seu navegador:</strong>
              </p>
              <pre class="summary-box" id="form-summary-box"></pre>
            </div>
          </div>

          `;
}
