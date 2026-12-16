/**
 * PromoClicks — Camada de Eventos CRO Preparada para Mensuração Futura
 *
 * Importante (Conformidade & Privacidade):
 * Esta camada estrutura os eventos de conversão no formato dataLayer / CustomEvent
 * sem enviar dados para servidores externos e sem simular coleta analítica ativa
 * antes da configuração de consentimento LGPD e de um ID real de GTM/GA4.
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
    'message'
  ]);

  function sanitizePayload(payload = {}) {
    const clean = {};
    Object.entries(payload || {}).forEach(([k, v]) => {
      if (!BLOCKED_PII_KEYS.has(String(k).toLowerCase())) {
        clean[k] = v;
      }
    });
    return clean;
  }

  /**
   * Registra eventos de interface sem enviar dados pessoais ao analytics.
   * Nota: eventos de preparo de resumo (`form_message_prepared`) representam apenas
   * geração local de texto e não devem ser tratados como conversão recebida em servidor.
   */
  function track(eventName, payload = {}) {
    const entry = {
      event: eventName,
      timestamp: new Date().toISOString(),
      path: window.location.pathname,
      ...sanitizePayload(payload)
    };
    eventQueue.push(entry);

    // Dispara CustomEvent no documento para integrações orientadas a consentimento LGPD
    document.dispatchEvent(new CustomEvent('promoclicks:track', { detail: entry }));
  }

  window.PromoClicksAnalytics = {
    track,
    getRecordedEvents: () => [...eventQueue]
  };
})();
