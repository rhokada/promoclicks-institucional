/**
 * PromoClicks — Camada de Mensuração Sem Dados Pessoais (LGPD + GA4 Consent Mode v2)
 *
 * Separa explicitamente:
 * - portal_access_click (acesso ao portal Natal Premiado: cadastro, login, regulamento)
 * - commercial_cta_click (cliques comerciais em proposta/serviços)
 * - whatsapp_click (cliques de saída para WhatsApp comercial)
 * - contact_summary_started / contact_summary_prepared (preparo local de resumo, NUNCA lead recebido)
 * - mailto_proposal_click (abertura efetiva do cliente de e-mail para proposta)
 * - roi_calculator_segment_select / roi_calculator_reset (interações na calculadora)
 */

(() => {
  'use strict';

  const eventQueue = [];
  const BLOCKED_PII_KEYS = new Set([
    'nome',
    'name',
    'email',
    'e-mail',
    'telefone',
    'phone',
    'whatsapp',
    'cpf',
    'cnpj',
    'mensagem',
    'message',
    'empresa',
    'cidade',
    'body',
    'text'
  ]);

  function sanitizeValue(val) {
    if (typeof val !== 'string') return val;
    // Remove qualquer e-mail ou sequência longa de dígitos (telefone/CPF/CNPJ) eventualmente presente
    if (/@/.test(val) || /\d{8,}/.test(val)) return '[redacted]';
    return val.slice(0, 120);
  }

  function sanitizePayload(payload = {}) {
    const clean = {};
    Object.entries(payload || {}).forEach(([k, v]) => {
      const key = String(k).toLowerCase();
      if (!BLOCKED_PII_KEYS.has(key) && v !== undefined && v !== null) {
        clean[k] = sanitizeValue(v);
      }
    });
    return clean;
  }

  function hasAnalyticsConsent() {
    try {
      const raw = window.localStorage.getItem('promoclicks_cookie_consent_v1');
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed && parsed.analytics === true);
    } catch {
      return false;
    }
  }

  /**
   * Registra eventos de interface sem enviar dados pessoais ou campos de formulário.
   * Eventos de preparo de resumo (`contact_summary_prepared`) indicam apenas geração local
   * e são mantidos separados de propostas recebidas ou envios efetivos.
   */
  function track(eventName, payload = {}) {
    const safePayload = sanitizePayload(payload);
    const entry = {
      event: eventName,
      timestamp: new Date().toISOString(),
      path: window.location.pathname,
      ...safePayload
    };
    eventQueue.push(entry);

    if (typeof window.gtag === 'function' && hasAnalyticsConsent()) {
      window.gtag('event', eventName, {
        page_path: window.location.pathname,
        ...safePayload
      });
    }

    document.dispatchEvent(new CustomEvent('promoclicks:track', { detail: entry }));
  }

  window.PromoClicksAnalytics = {
    track,
    getRecordedEvents: () => [...eventQueue]
  };
})();
