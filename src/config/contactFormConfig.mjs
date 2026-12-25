/**
 * PromoClicks — Dados de apoio do formulário de contato
 *
 * - BRAZIL_STATES: as 27 unidades federativas (lista estática; os municípios são
 *   carregados sob demanda da API de Localidades do IBGE).
 * - CNAE_SEGMENT_MAP: liga a atividade principal devolvida pela consulta de CNPJ
 *   (BrasilAPI) a um segmento da Calculadora de ROI. A chave é o prefixo do código
 *   CNAE (classe de 4 dígitos ou subclasse completa de 7 dígitos, sem pontuação).
 *   Só entram atividades com correspondência direta a um segmento existente.
 */

import { ROI_SEGMENTS } from './roiCalculatorConfig.mjs';

export const CNPJ_LOOKUP_ENDPOINT = 'https://brasilapi.com.br/api/cnpj/v1/';
export const IBGE_CITIES_ENDPOINT = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados/';

export const BRAZIL_STATES = [
  ['AC', 'Acre'], ['AL', 'Alagoas'], ['AP', 'Amapá'], ['AM', 'Amazonas'], ['BA', 'Bahia'],
  ['CE', 'Ceará'], ['DF', 'Distrito Federal'], ['ES', 'Espírito Santo'], ['GO', 'Goiás'],
  ['MA', 'Maranhão'], ['MT', 'Mato Grosso'], ['MS', 'Mato Grosso do Sul'], ['MG', 'Minas Gerais'],
  ['PA', 'Pará'], ['PB', 'Paraíba'], ['PR', 'Paraná'], ['PE', 'Pernambuco'], ['PI', 'Piauí'],
  ['RJ', 'Rio de Janeiro'], ['RN', 'Rio Grande do Norte'], ['RS', 'Rio Grande do Sul'],
  ['RO', 'Rondônia'], ['RR', 'Roraima'], ['SC', 'Santa Catarina'], ['SP', 'São Paulo'],
  ['SE', 'Sergipe'], ['TO', 'Tocantins']
];

const CNAE_TO_SEGMENT = {
  // Alimentação e conveniência
  4711: 'supermercado',
  4712: 'minimercado',
  4721102: 'padaria',
  1091: 'padaria',
  4722901: 'acougue',
  4724: 'hortifruti',
  4723: 'distribuidora-de-bebidas',
  4635: 'distribuidora-de-bebidas',
  4729602: 'loja-de-conveniencia',
  5611201: 'restaurante',
  5611203: 'lanchonete',
  // Saúde e beleza
  4771701: 'farmacia',
  4771702: 'farmacia',
  4771703: 'farmacia',
  4772: 'cosmeticos-perfumaria',
  4774: 'otica',
  // Moda
  4781: 'loja-de-roupas',
  4782: 'loja-de-calcados',
  // Casa, construção e eletro
  4741: 'material-de-construcao',
  4742: 'material-de-construcao',
  4743: 'material-de-construcao',
  4744: 'material-de-construcao',
  4754: 'loja-de-moveis',
  4753: 'eletrodomesticos',
  4751: 'eletronicos-e-celulares',
  4752: 'eletronicos-e-celulares',
  4759: 'utilidades-domesticas',
  // Automotivo
  4530: 'autopecas',
  4731: 'posto-de-combustiveis',
  // Outros
  4761: 'papelaria',
  4789004: 'pet-shop'
};

const SEGMENT_NAMES = Object.fromEntries(ROI_SEGMENTS.map((segment) => [segment.id, segment.name]));

/** { prefixoCNAE: { id, name } } — apenas segmentos que existem na calculadora. */
export const CNAE_SEGMENT_MAP = Object.fromEntries(
  Object.entries(CNAE_TO_SEGMENT)
    .filter(([, segmentId]) => SEGMENT_NAMES[segmentId])
    .map(([prefix, segmentId]) => [prefix, { id: segmentId, name: SEGMENT_NAMES[segmentId] }])
);
