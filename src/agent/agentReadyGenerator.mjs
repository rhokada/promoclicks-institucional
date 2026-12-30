/**
 * PromoClicks — Gerador de Padrões e Descoberta para Agentes de IA
 * Em estrita conformidade com:
 * 1. RFC 8288 (Link Response Headers)
 * 2. DNS-AID (draft-mozleywilliams-dawn-dnsaid & RFC 9460)
 * 3. Content Negotiation (Accept: text/markdown & llmstxt.org)
 * 4. Content Signals (contentsignals.org & draft-romm-aipref-contentsignals)
 * 5. RFC 9727 (API Catalog / Linkset RFC 9264)
 * 6. RFC 8414 / RFC 9728 (OAuth Authorization Server & Protected Resource Metadata)
 * 7. Auth.md (Agent Registration Discovery)
 * 8. SEP-1649 (MCP Server Card)
 * 9. Agent Skills Discovery RFC v0.2.0 (Agent Skills Index & SKILL.md)
 * 10. WebMCP (Declarative Form & Programmatic Model Context Tool Registration)
 * 11. ARD (Agentic Resource Discovery / ai-catalog.json)
 */

import crypto from 'node:crypto';
import { SITE_CONFIG } from '../config/siteConfig.mjs';
import { NATAL_PREMIADO_2026, getCampaignPhase } from '../config/campaignConfig.mjs';
import { CASES_CATALOG, getCaseDates, getCaseResultsTableRows } from '../config/casesConfig.mjs';
import { BLOG_POSTS } from '../config/blogConfig.mjs';
import {
  GLOSSARY_TERMS,
  GLOSSARY_FAQS,
  GLOSSARY_DEDICATED_TERMS,
  GLOSSARY_PUBLISHED_AT,
  GLOSSARY_UPDATED_AT
} from '../config/glossaryConfig.mjs';
import { PRESS_ARTICLES } from '../config/pressConfig.mjs';
import { PAGE_FAQS } from '../config/faqConfig.mjs';
import {
  SPA_SCOPES,
  SPA_TYPES,
  SPA_STATUSES,
  SPA_IMPACT_LEVELS,
  SPA_OFFICIAL_SOURCES,
  SPA_FEED_PATH,
  SPA_UPDATES_PUBLISHED_AT,
  SPA_UPDATES_REVIEWED_AT,
  getSpaUpdatesSorted,
  getSpaUpdateScopes,
  getSpaLabel
} from '../config/spaUpdatesConfig.mjs';

/** Markdown da Central de Atualizações da SPA/MF (um bloco por ato, com fonte oficial). */
function buildSpaUpdatesMarkdown(baseUrl, headingLevel = '##') {
  return getSpaUpdatesSorted()
    .map((item) => {
      const scopes = getSpaUpdateScopes(item).map((s) => getSpaLabel(SPA_SCOPES, s)).join(' + ');
      const lines = [
        `${headingLevel} ${item.number}`,
        `- **Tipo:** ${getSpaLabel(SPA_TYPES, item.type)} | **Escopo:** ${scopes} | **Situação:** ${getSpaLabel(SPA_STATUSES, item.status)} | **Relevância para o varejo:** ${getSpaLabel(SPA_IMPACT_LEVELS, item.impactLevel)}`,
        `- **${item.dateKind === 'assinatura' ? 'Assinatura' : 'Publicação'}:** ${item.publishedAt}${item.effectiveAt ? ` | **Em vigor desde:** ${item.effectiveAt}` : ''}`,
        `- **Ementa:** ${item.title}`,
        `- **Resumo:** ${item.plainSummary}`,
        ...(item.statusNote ? [`- **Nota sobre a situação:** ${item.statusNote}`] : []),
        `- **Impacto prático para o varejo:** ${item.practicalImpactForRetail}`,
        `- **Texto oficial (${item.officialSourceLabel}):** ${item.officialUrl}`,
        `- **Link direto:** ${baseUrl}/atualizacoes-spa-mf/#${item.id} | **Fonte conferida em:** ${item.lastVerifiedAt}`
      ];
      return lines.join('\n');
    })
    .join('\n\n');
}
import { ROI_SEGMENTS, ROI_DEFAULTS, ROI_PLANS, getPlanDurationLabel } from '../config/roiCalculatorConfig.mjs';

function htmlToPlainMarkdown(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n### $1\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n#### $1\n')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
    .replace(/<\/tr>/gi, '\n')
    .replace(/<(?:td|th)[^>]*>([\s\S]*?)<\/(?:td|th)>/gi, '| $1 ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '$2 ($1)')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function generateAgentReadyArtifacts() {
  const baseUrl = SITE_CONFIG.baseUrl;
  const campaign = NATAL_PREMIADO_2026;
  const phase = getCampaignPhase(campaign);
  const channels = SITE_CONFIG.channels;

  // =========================================================================
  // 1. SKILL.md: Consultar Dados Oficiais do Natal Premiado 2026
  // =========================================================================
  const skillNatalMd = `# Skill: Consultar Dados Oficiais do Natal Premiado 2026

## Descrição
Permite a agentes de IA consultar os dados oficiais verificados da campanha coletiva **Natal Premiado 2026** da PromoClicks (${campaign.certificateFull}).

## Endpoint da API
- URL: ${baseUrl}/api/openapi.json
- Operação: \`GET /api/v1/natal-premiado/status\`

## Informações Oficiais Verificadas
- **Certificado de Autorização:** ${campaign.certificateFull}
- **Promotora:** ${campaign.promoterLegalName} (CNPJ: ${campaign.promoterCnpj})
- **Modalidade e Abrangência:** ${campaign.modality} · ${campaign.territory}
- **Empresas Aderentes:** ${campaign.participatingCompaniesCount} estabelecimentos participantes (adesão de empresas para a edição 2026 encerrada)
- **Status Atual:** ${phase.badgeLabel}
- **Vigência:** ${campaign.dates.validityLabel}
- **Compras Elegíveis e Cadastro:** ${campaign.dates.purchaseAndRegistrationLabel}
- **Regra de Participação:** ${campaign.rules.luckyNumberRule}. ${campaign.rules.cpfLimitsNote}
- **Documentos Aceitos:** ${campaign.rules.acceptedDocuments}
- **Premiação Principal:** ${campaign.prizes.mainPrizeDescription}
- **Prêmio Extra:** ${campaign.prizes.extraPrizeDescription}
- **Extração da Loteria Federal:** ${campaign.dates.federalLotteryDrawLabel}
- **Apuração:** ${campaign.dates.auditLabel}
- **Divulgação do Resultado:** ${campaign.dates.resultDisclosureLabel}

## Links Oficiais do Portal da Campanha
- Portal oficial: ${campaign.portalUrl}
- Cadastro de participantes: ${campaign.registrationUrl}
- Regulamento oficial: ${campaign.regulationUrl}
- PDF do regulamento: ${campaign.regulationPdfUrl}
- Suporte ao consumidor: ${campaign.consumerSupportEmail} (${campaign.consumerSupportUrl})
`;

  // =========================================================================
  // 2. SKILL.md: Solicitar Proposta de Campanha Promocional
  // =========================================================================
  const skillPropostaMd = `# Skill: Solicitar Proposta de Campanha Promocional

## Descrição
Orienta agentes de IA a estruturar solicitações comerciais de próximas campanhas coletivas ou exclusivas sob medida para a equipe comercial da PromoClicks.

## Endpoint da API
- URL: ${baseUrl}/api/openapi.json
- Operação: \`POST /api/v1/propostas\`

## Campos Obrigatórios da Solicitação
- \`nome\`: Nome completo do responsável comercial ou lojista.
- \`email\`: E-mail corporativo válido para recebimento de retorno.
- \`telefone\`: Telefone com DDD ou WhatsApp de contato do solicitante.
- \`perfil\`: "Lojista", "Marca ou Rede", "Parceiro" ou "Consumidor".
- \`assunto\`: "Campanha Coletiva", "Campanha Exclusiva", "Inteligencia de Dados", "Parceria Comercial" ou "Duvida de Consumidor".
- \`empresa\`: Nome fantasia ou razão social da empresa (para perfis B2B).
- \`cidade\`: Cidade e UF da operação.
- \`mensagem\`: Descrição do objetivo comercial, número de PDVs ou contexto do negócio.

## Canais Oficiais de Atendimento
- Comercial B2B: ${channels.commercialEmail} (${baseUrl}/contato/)
- Suporte ao Consumidor (Natal Premiado 2026): ${campaign.consumerSupportEmail} (${campaign.consumerSupportUrl})

## Garantias de Conformidade
Todas as campanhas da PromoClicks operam em conformidade com a Lei Federal nº 5.768/71 e as normas da SPA — Secretaria de Prêmios e Apostas do Ministério da Fazenda.
`;

  const digestNatal = `sha256:${crypto.createHash('sha256').update(skillNatalMd, 'utf8').digest('hex')}`;
  const digestProposta = `sha256:${crypto.createHash('sha256').update(skillPropostaMd, 'utf8').digest('hex')}`;

  // =========================================================================
  // 3. Agent Skills Discovery Index (RFC v0.2.0)
  // =========================================================================
  const agentSkillsIndex = {
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: [
      {
        name: 'consultar-campanha-natal-premiado',
        type: 'skill-md',
        description: `Consulta as informações oficiais do Natal Premiado 2026 (${campaign.certificateFull}): vigência, regras de participação, premiação e portal oficial.`,
        url: `${baseUrl}/.well-known/agent-skills/consultar-campanha-natal-premiado/SKILL.md`,
        digest: digestNatal
      },
      {
        name: 'solicitar-proposta-campanha',
        type: 'skill-md',
        description: 'Estrutura e prepara briefings comerciais para futuras campanhas coletivas ou campanhas promocionais exclusivas sob medida.',
        url: `${baseUrl}/.well-known/agent-skills/solicitar-proposta-campanha/SKILL.md`,
        digest: digestProposta
      }
    ]
  };

  // =========================================================================
  // 4. MCP Server Card (SEP-1649)
  // =========================================================================
  const mcpServerCard = {
    serverInfo: {
      name: 'PromoClicks MCP Server',
      version: '1.0.0'
    },
    description: 'Servidor MCP oficial da PromoClicks para consulta de informações institucionais, conformidade legal SPA/MF e preparo de solicitações comerciais.',
    url: `${baseUrl}/mcp`,
    transport: {
      type: 'streamable-http'
    },
    capabilities: {
      tools: true,
      resources: true,
      prompts: false
    }
  };

  // =========================================================================
  // 5. API Catalog (RFC 9727 / application/linkset+json)
  // =========================================================================
  const apiCatalog = {
    linkset: [
      {
        anchor: `${baseUrl}/api`,
        'service-desc': [
          {
            href: `${baseUrl}/api/openapi.json`,
            type: 'application/json',
            title: 'PromoClicks Public OpenAPI Specification'
          }
        ],
        'service-doc': [
          {
            href: `${baseUrl}/auth.md`,
            type: 'text/markdown',
            title: 'PromoClicks Agent Authentication & API Documentation'
          }
        ],
        status: [
          {
            href: `${baseUrl}/api/health`,
            type: 'application/json',
            title: 'PromoClicks API Health Status'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // 6. ARD Manifest (Agentic Resource Discovery / ai-catalog.json v1.0)
  // =========================================================================
  const aiCatalog = {
    specVersion: '1.0',
    host: {
      displayName: 'PromoClicks',
      identifier: 'did:web:promoclicks.com.br'
    },
    entries: [
      {
        identifier: 'urn:air:promoclicks.com.br:service:promocoes-comerciais',
        displayName: 'PromoClicks Campanhas e Sorteios Comerciais',
        type: 'application/json',
        url: `${baseUrl}/api/openapi.json`,
        representativeQueries: [
          'como funciona o certificado SPA/MF de uma promoção comercial',
          'quais as datas e regulamento oficial do Natal Premiado 2026',
          'como planejar uma campanha promocional coletiva ou exclusiva'
        ]
      },
      {
        identifier: 'urn:air:promoclicks.com.br:mcp:server-card',
        displayName: 'PromoClicks MCP Server Card',
        type: 'application/mcp-server-card+json',
        url: `${baseUrl}/.well-known/mcp/server-card.json`,
        representativeQueries: [
          'conectar ao MCP server da PromoClicks',
          'consultar dados oficiais das campanhas da PromoClicks'
        ]
      },
      {
        identifier: 'urn:air:promoclicks.com.br:skills:discovery-index',
        displayName: 'PromoClicks Agent Skills Index',
        type: 'application/json',
        url: `${baseUrl}/.well-known/agent-skills/index.json`,
        representativeQueries: [
          'quais skills de IA estão disponíveis no site da PromoClicks',
          'como estruturar solicitação de proposta comercial na PromoClicks'
        ]
      }
    ]
  };

  // =========================================================================
  // 7. OAuth Authorization Server Metadata (RFC 8414)
  // =========================================================================
  const oauthAuthServer = {
    issuer: baseUrl,
    authorization_endpoint: `${baseUrl}/oauth/authorize`,
    token_endpoint: `${baseUrl}/oauth/token`,
    jwks_uri: `${baseUrl}/.well-known/jwks.json`,
    response_types_supported: ['token', 'code'],
    grant_types_supported: ['client_credentials', 'authorization_code'],
    token_endpoint_auth_methods_supported: ['client_secret_post', 'client_secret_basic', 'private_key_jwt'],
    scopes_supported: ['read:public', 'write:leads', 'agent:register'],
    agent_auth: {
      skill: `${baseUrl}/.well-known/agent-skills/index.json`,
      register_uri: `${baseUrl}/agent/register`,
      identity_types_supported: ['anonymous', 'verified_email'],
      anonymous: {
        credential_types_supported: ['api_key'],
        claim_uri: `${baseUrl}/agent/claim`
      }
    }
  };

  // =========================================================================
  // 8. OpenID Configuration (OIDC Discovery)
  // =========================================================================
  const openidConfiguration = {
    issuer: baseUrl,
    authorization_endpoint: `${baseUrl}/oauth/authorize`,
    token_endpoint: `${baseUrl}/oauth/token`,
    userinfo_endpoint: `${baseUrl}/oauth/userinfo`,
    jwks_uri: `${baseUrl}/.well-known/jwks.json`,
    response_types_supported: ['code', 'token', 'id_token'],
    subject_types_supported: ['public'],
    id_token_signing_alg_values_supported: ['RS256'],
    scopes_supported: ['openid', 'profile', 'email', 'read:public', 'write:leads']
  };

  // =========================================================================
  // 9. OAuth Protected Resource Metadata (RFC 9728)
  // =========================================================================
  const oauthProtectedResource = {
    resource: `${baseUrl}/api`,
    authorization_servers: [baseUrl],
    scopes_supported: ['read:public', 'write:leads', 'agent:register'],
    bearer_methods_supported: ['header'],
    resource_documentation: `${baseUrl}/auth.md`
  };

  // =========================================================================
  // 10. Auth.md (Agent Registration & Discovery per WorkOS auth.md standard)
  // =========================================================================
  const authMd = `# auth.md - PromoClicks Agent Authentication & Registration

## Visão Geral
Este documento define as diretrizes de descoberta e interação para agentes de IA que consultam informações e recursos da **PromoClicks** (Razão Social: ${campaign.promoterLegalName}, CNPJ: ${campaign.promoterCnpj}).

## Recursos Protegidos
- **Identificador de Recurso (PRM)**: \`${baseUrl}/api\`
- **Servidores de Autorização**: \`${baseUrl}\`
- **Escopos Disponíveis**:
  - \`read:public\`: Acesso de leitura a informações institucionais, campanhas oficiais e diretrizes regulatórias.
  - \`write:leads\`: Preparo de briefings e solicitações comerciais B2B.
  - \`agent:register\`: Registro e emissão de credenciais para integrações autorizadas.

## Métodos de Autenticação Suportados
1. **Bearer Header**: Requisições para endpoints autenticados devem incluir o cabeçalho \`Authorization: Bearer <TOKEN>\`.
2. **API Key Pública**: Para consultas abertas e checagens de status, a chave pública de agente pode ser enviada no cabeçalho \`X-Agent-Key\`.

## Descoberta de Metadados
- Metadados de Recursos Protegidos (RFC 9728): \`/.well-known/oauth-protected-resource\`
- Servidor de Autorização OAuth (RFC 8414): \`/.well-known/oauth-authorization-server\`
- OpenID Connect Discovery: \`/.well-known/openid-configuration\`
- MCP Server Card: \`/.well-known/mcp/server-card.json\`
- Agent Skills Discovery: \`/.well-known/agent-skills/index.json\`
- API Catalog (RFC 9727): \`/.well-known/api-catalog\`
- Agentic Resource Discovery (ARD): \`/.well-known/ai-catalog.json\`

## Contato Institucional e Suporte
- E-mail comercial (B2B): \`${channels.commercialEmail}\`
- Suporte ao consumidor (Natal Premiado 2026): \`${campaign.consumerSupportEmail}\`
- Portal institucional: \`${baseUrl}\`
`;

  // =========================================================================
  // 11. OpenAPI Specification 3.1
  // =========================================================================
  const openApiSpec = {
    openapi: '3.1.0',
    info: {
      title: 'PromoClicks Public API',
      version: '1.0.0',
      description: `Interfaces e documentação para agentes sobre campanhas regulamentadas da PromoClicks (incluindo ${campaign.name}, ${campaign.certificateFull}).`
    },
    servers: [
      {
        url: baseUrl,
        description: 'Servidor Oficial de Produção'
      }
    ],
    paths: {
      '/api/health': {
        get: {
          summary: 'Verificação de integridade e status',
          responses: {
            '200': {
              description: 'Status operacional',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      status: { type: 'string', example: 'ok' },
                      uptime: { type: 'string', example: '100%' },
                      timestamp: { type: 'string' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '/api/v1/natal-premiado/status': {
        get: {
          summary: 'Retorna os parâmetros oficiais do Natal Premiado 2026 (SPA/MF nº 04.054723/2026)',
          responses: {
            '200': {
              description: 'Dados oficiais da campanha',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      nome: { type: 'string' },
                      certificado: { type: 'string' },
                      empresasAderentes: { type: 'number' },
                      adesaoEmpresas: { type: 'string' },
                      vigencia: { type: 'string' },
                      comprasECadastro: { type: 'string' },
                      premioPrincipal: { type: 'string' },
                      regulamentoUrl: { type: 'string' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '/api/v1/propostas': {
        post: {
          summary: 'Prepara briefing ou interesse em futuras campanhas promocionais',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['nome', 'email', 'telefone', 'perfil', 'assunto'],
                  properties: {
                    nome: { type: 'string' },
                    email: { type: 'string', format: 'email' },
                    telefone: { type: 'string' },
                    perfil: { type: 'string', enum: ['Lojista', 'Marca ou Rede', 'Parceiro', 'Consumidor'] },
                    assunto: { type: 'string' },
                    empresa: { type: 'string' },
                    cidade: { type: 'string' },
                    mensagem: { type: 'string' }
                  }
                }
              }
            }
          },
          responses: {
            '200': {
              description: 'Briefing estruturado com sucesso',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      sucesso: { type: 'boolean' },
                      protocolo: { type: 'string' },
                      mensagem: { type: 'string' }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  };

  // =========================================================================
  // 12. Health Status JSON
  // =========================================================================
  const apiHealth = {
    status: 'ok',
    service: 'PromoClicks Institutional & Agent Discovery',
    timestamp: `${campaign.lastReviewedAt}T00:00:00.000Z`,
    version: '1.0.0',
    environment: 'production'
  };

  // =========================================================================
  // 13. llms.txt (llmstxt.org specification)
  // =========================================================================
  const llmsTxt = `# PromoClicks

> Estratégia, tecnologia e operação de campanhas promocionais e sorteios comerciais regulamentados perante a SPA/Ministério da Fazenda (Lei Federal nº 5.768/71).

## Páginas Institucionais e Operacionais
- [Visão Geral e Serviços](${baseUrl}/servicos/)
- [Campanhas Coletivas](${baseUrl}/servicos/campanhas-coletivas/)
- [Campanhas Exclusivas para Marcas e Indústrias](${baseUrl}/servicos/campanhas-exclusivas/)
- [Inteligência de Dados e Compliance SPA](${baseUrl}/servicos/inteligencia-de-dados/)
- [Calculadora de ROI por Segmento](${baseUrl}/calculadora-roi/)
- [Natal Premiado 2026 (${campaign.certificateFull})](${baseUrl}/natal-premiado/)
- [Como Participar (Consumidores e Empresas)](${baseUrl}/participe/)
- [Cases e Resultados](${baseUrl}/cases/)
${CASES_CATALOG.map((c) => `- [Case ${c.brandName}](${baseUrl}/cases/${c.slug}/)`).join('\n')}
- [Sobre a PromoClicks e Liderança](${baseUrl}/quem-somos/)
- [A PromoClicks é Confiável? (CNPJ, SPA/MF, LGPD e Guia Antigolpe)](${baseUrl}/a-promoclicks-e-confiavel/)
- [PromoClicks na Mídia (Reportagens e Imprensa)](${baseUrl}/na-midia/)
- [Roberto Okada — Fundador e CEO](${baseUrl}/blog/autor/roberto-okada/)
- [Blog de Inteligência Promocional](${baseUrl}/blog/)
- [Glossário de Promoções Comerciais e SPA/MF (${GLOSSARY_TERMS.length} termos)](${baseUrl}/glossario/)
${GLOSSARY_DEDICATED_TERMS.map((t) => `- [Glossário: ${t.h1}](${baseUrl}${t.path})`).join('\n')}
- [Atualizações da SPA/MF: ${getSpaUpdatesSorted().length} leis, decretos e portarias com fonte oficial](${baseUrl}/atualizacoes-spa-mf/)
- [Feed RSS 2.0 das Atualizações da SPA/MF](${baseUrl}${SPA_FEED_PATH})
- [Feed RSS 2.0 do Blog](${baseUrl}/feed.xml)
${BLOG_POSTS.map((p) => `- [Artigo: ${p.title.replace(' | PromoClicks', '')}](${baseUrl}${p.path})`).join('\n')}
- [Contato Comercial e Suporte](${baseUrl}/contato/)

## Portal Oficial da Campanha Natal Premiado 2026
- [Portal Oficial](${campaign.portalUrl})
- [Cadastro de Participantes](${campaign.registrationUrl})
- [Regulamento Oficial (${campaign.certificateNumber})](${campaign.regulationUrl})
- [Suporte ao Consumidor](${campaign.consumerSupportUrl})

## Catálogos e Descoberta de Agentes (AI Ready)
- [API Catalog (RFC 9727)](${baseUrl}/.well-known/api-catalog)
- [Agentic Resource Discovery (ARD)](${baseUrl}/.well-known/ai-catalog.json)
- [MCP Server Card (SEP-1649)](${baseUrl}/.well-known/mcp/server-card.json)
- [Agent Skills Index](${baseUrl}/.well-known/agent-skills/index.json)
- [Auth.md Agent Registration](${baseUrl}/auth.md)
- [OpenAPI Specification](${baseUrl}/api/openapi.json)
- [Documentação Completa (llms-full.txt)](${baseUrl}/llms-full.txt)
`;

  // =========================================================================
  // 14. llms-full.txt (Texto Integral Completo: Serviços, Glossário, Cases, Artigos Pilares e FAQs)
  // =========================================================================
  const allFaqsFullMd = Object.entries(PAGE_FAQS)
    .map(([routePath, faqObj]) => {
      if (!faqObj?.items?.length) return '';
      return `### Perguntas Frequentes — ${routePath}\n${faqObj.items
        .map((q) => `**${q.question}**\n${q.answer}`)
        .join('\n\n')}`;
    })
    .filter(Boolean)
    .join('\n\n');

  const glossaryFullMd = GLOSSARY_TERMS.map((t) => {
    const dedicatedNote = t.dedicatedPath ? `\n- Página dedicada: ${baseUrl}${t.dedicatedPath}` : '';
    return `### ${t.term} (${t.category})
${t.shortDefinition}
- **Base legal:** ${t.legalBasis}
- **Detalhamento técnico:** ${t.detailedDefinition}
- **Exemplo prático no varejo:** ${t.retailExample}
- **Artigo relacionado:** ${baseUrl}${t.relatedArticlePath}${dedicatedNote}`;
  }).join('\n\n');

  const dedicatedTermsFullMd = GLOSSARY_DEDICATED_TERMS.map((tp) => {
    const body = tp.sections.map((s) => `#### ${s.heading}\n${htmlToPlainMarkdown(s.bodyHtml)}`).join('\n\n');
    const faqBlock = tp.faqs.map((f) => `- **${f.question}** ${f.answer}`).join('\n');
    return `### Guia do Termo: ${tp.h1} (${baseUrl}${tp.path})
Publicado em: ${tp.publishedAt} | Atualizado em: ${tp.updatedAt}

${tp.lead}

**Pontos essenciais:**
${tp.checklist.map((c) => `- ${c}`).join('\n')}

${body}

**FAQ:**
${faqBlock}`;
  }).join('\n\n');

  const casesFullMd = CASES_CATALOG.map((c) => {
    const d = getCaseDates(c.slug);
    const rows = getCaseResultsTableRows(c);
    return `### Case ${c.brandName} — ${c.segment} (${baseUrl}/cases/${c.slug}/)
- Publicado em: ${d.publishedAt} | Atualizado em: ${d.updatedAt} | Serviço: ${c.serviceName}
- Resumo: ${c.markdownSummary}
${rows.map((r) => `- **${r.indicator}:** ${r.value} — ${r.detail}`).join('\n')}`;
  }).join('\n\n');

  const blogFullMd = BLOG_POSTS.map((post) => {
    const plainBody = htmlToPlainMarkdown(post.contentHtml);
    const postFaqs = Array.isArray(post.faqs) && post.faqs.length
      ? `\n\n#### Perguntas Frequentes do Artigo\n${post.faqs.map((f) => `- **${f.question}** ${f.answer}`).join('\n')}`
      : '';
    return `### ${post.h1}
- URL: ${baseUrl}${post.path}
- Categoria: ${post.category} | Autor: ${post.author?.name || SITE_CONFIG.ceo.name}
- Publicado em: ${post.publishedAt} | Atualizado em: ${post.updatedAt} | Leitura: ${post.readingTime}

${plainBody}${postFaqs}`;
  }).join('\n\n---\n\n');

  const roiTableFullMd = ROI_SEGMENTS.map(
    (s) =>
      `- **${s.name}**: faturamento mensal base R$ ${s.monthlyRevenue.toLocaleString('pt-BR')} | ticket médio R$ ${s.averageTicket} | premissas padrão: margem ${ROI_DEFAULTS.contributionMarginPct}%, plano avulso de R$ ${ROI_DEFAULTS.planCost} (1 mês)`
  ).join('\n');

  const roiPlansMd = ROI_PLANS.map((plan) =>
    plan.months === 1
      ? `- **${plan.name}** (${getPlanDurationLabel(plan)}): R$ ${plan.totalPrice.toLocaleString('pt-BR')}`
      : `- **${plan.name}** (${getPlanDurationLabel(plan)}): R$ ${plan.monthlyEquivalent}/mês, valor cheio de R$ ${plan.totalPrice.toLocaleString('pt-BR')}`
  ).join('\n');

  const llmsFullTxt = `# PromoClicks — Documentação Integral Completa para Modelos de Linguagem e Agentes de IA (llms-full.txt)

## Identidade Corporativa e Canais Oficiais
- **Marca:** PromoClicks
- **Razão Social:** ${campaign.promoterLegalName}
- **CNPJ:** ${campaign.promoterCnpj}
- **Fundação:** 2016 (Fundador e CEO: ${SITE_CONFIG.ceo.name} — ${SITE_CONFIG.ceo.linkedinUrl})
- **Endereço:** ${SITE_CONFIG.corporateAddress.streetAddress}, ${SITE_CONFIG.corporateAddress.addressLocality} - ${SITE_CONFIG.corporateAddress.addressRegion}, CEP ${SITE_CONFIG.corporateAddress.postalCode}, Brasil
- **Área de Atuação:** Brasil (nacional)
- **Website Institucional:** ${baseUrl}/
- **Feed RSS 2.0:** ${baseUrl}/feed.xml
- **Instagram Oficial:** ${SITE_CONFIG.socialInstagramUrl}
- **LinkedIn Oficial:** ${SITE_CONFIG.socialLinkedinUrl}
- **Telefone / WhatsApp Comercial:** ${channels.whatsappCommercialDisplay} (https://wa.me/${channels.whatsappCommercialVerified})
- **Contato Comercial (B2B):** ${channels.commercialEmail}
- **Suporte ao Consumidor (Natal Premiado 2026):** ${campaign.consumerSupportEmail}

---

## 1. Sobre a PromoClicks e Liderança
A PromoClicks desenvolve, legaliza e opera campanhas promocionais, sorteios regulamentados pela Loteria Federal e plataformas de validação de comprovantes fiscais (NFC-e, NF-e, SAT, ECF) com conformidade integral perante a Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF), sob a Lei Federal nº 5.768/1971 e o Decreto nº 70.951/1972.

Página oficial de verificação de confiabilidade e compliance (CNPJ, SPA/MF, LGPD, guia antigolpe e provas públicas): ${baseUrl}/a-promoclicks-e-confiavel/

${SITE_CONFIG.ceo.shortBio}

---

## 2. Soluções e Modelos de Campanhas Promocionais
### 2.1 Campanhas Coletivas (${baseUrl}/servicos/campanhas-coletivas/)
Promoções compartilhadas entre estabelecimentos comerciais participantes nas quais a estrutura jurídica (Certificado SPA/MF único no SCPC, taxa GRU), a plataforma tecnológica e a premiação principal são compartilhadas entre as empresas participantes. Cada loja recebe página exclusiva (/SUALOJA) e QR Code pronto para balcão sem integração com ERP ou PDV.

### 2.2 Campanhas Exclusivas (${baseUrl}/servicos/campanhas-exclusivas/)
Projetos sob medida para marcas, indústrias, redes varejistas e centros comerciais, incluindo regulamento dedicado na SPA/MF, hotsite proprietário, mecânicas personalizadas (roleta digital, acúmulo de saldo, códigos unitários, adimplência premiada) e captura de base própria em conformidade com a LGPD.

### 2.3 Inteligência de Dados Aplicada (${baseUrl}/servicos/inteligencia-de-dados/)
Leitura e auditoria antifraude de cupons fiscais e comprovantes, separando rigorosamente alcance (acessos/usuários únicos), cadastros consentidos (LGPD) e compras fiscais válidas, permitindo identificar recorrência e mapear pontos de venda finais (sell-out).

### 2.4 Calculadora de ROI Promocional (${baseUrl}/calculadora-roi/)
Fórmula transparente: Margem Adicional = Incremento de Vendas × Margem de Contribuição; Incremento Líquido = Margem Adicional − Investimento na Campanha; ROI Líquido = (Margem Adicional − Investimento) ÷ Investimento. O plano tem valor total e duração em meses; a margem adicional é somada no mesmo período. Exemplo de referência: margem adicional de R$ 1.500 em 1 mês sobre o plano avulso de R$ 499 gera R$ 3,01 de margem adicional por real investido, incremento líquido de R$ 1.001 e ROI líquido estimado de 201% (cenário ilustrativo, não previsão de vendas). A calculadora também mostra o ponto de equilíbrio (percentual de vendas a mais que paga o plano) e compara os quatro planos com as mesmas premissas.

Planos e preços PromoClicks (valores informados pela empresa em dezembro de 2026; o que cada plano inclui consta da proposta comercial):
${roiPlansMd}

Parâmetros de referência por segmento (${ROI_SEGMENTS.length} setores):
${roiTableFullMd}

---

## 3. Natal Premiado 2026 (Edição Oficial)
- **Autorização:** ${campaign.certificateFull}
- **Status:** Adesão de empresas encerrada (${campaign.participatingCompaniesCount} empresas participantes). ${phase.badgeLabel}.
- **Vigência da Promoção:** ${campaign.dates.validityLabel}
- **Compras Elegíveis e Cadastro:** ${campaign.dates.purchaseAndRegistrationLabel}
- **Regra de Participação:** ${campaign.rules.luckyNumberRule}. ${campaign.rules.cpfLimitsNote}
- **Documentos Aceitos:** ${campaign.rules.acceptedDocuments}
- **Premiação Principal:** ${campaign.prizes.mainPrizeDescription}
- **Prêmio Extra:** ${campaign.prizes.extraPrizeDescription}
- **Extração da Loteria Federal:** ${campaign.dates.federalLotteryDrawLabel}
- **Apuração:** ${campaign.dates.auditLabel}
- **Divulgação do Resultado:** ${campaign.dates.resultDisclosureLabel}
- **Portal e Regulamento:** ${campaign.portalUrl} | ${campaign.regulationUrl}

---

## 4. PromoClicks na Mídia (${baseUrl}/na-midia/)
${PRESS_ARTICLES.map((item) => `- **${item.outlet}** (${item.publishedLabel} · ${item.editorialNature || 'Imprensa'}): "${item.title}" — ${item.summary} (${item.url})`).join('\n')}

---

## 5. Catálogo Completo dos ${CASES_CATALOG.length} Cases e Dados Operacionais (${baseUrl}/cases/)
${casesFullMd}

---

## 6. Glossário Completo de Promoções Comerciais e SPA/MF (${GLOSSARY_TERMS.length} termos) (${baseUrl}/glossario/)
Publicado em: ${GLOSSARY_PUBLISHED_AT} | Atualizado em: ${GLOSSARY_UPDATED_AT}

${glossaryFullMd}

### Páginas Dedicadas dos 4 Termos Principais
${dedicatedTermsFullMd}

### FAQs do Glossário
${GLOSSARY_FAQS.map((f) => `- **${f.question}** ${f.answer}`).join('\n')}

---

## 6-B. Central de Atualizações da SPA/MF (${getSpaUpdatesSorted().length} atos normativos) (${baseUrl}/atualizacoes-spa-mf/)
Publicado em: ${SPA_UPDATES_PUBLISHED_AT} | Última revisão editorial: ${SPA_UPDATES_REVIEWED_AT} | Feed RSS: ${baseUrl}${SPA_FEED_PATH}

Resposta direta: promoções comerciais com distribuição gratuita de prêmios são regidas pela Lei nº 5.768/1971, pelo Decreto nº 70.951/1972 e pela Portaria SEAE/ME nº 7.638/2022. As apostas de quota fixa (bets) tinham lei própria, a Lei nº 14.790/2023, e foram proibidas pela Medida Provisória nº 1.394, de 25 de setembro de 2026. Portarias sobre apostas não criam obrigação para sorteios, concursos e vale-brindes do varejo. A Portaria MF nº 41/2008 está revogada desde 2 de janeiro de 2023 (Portaria ME nº 10.819/2022).

Os resumos e a leitura de impacto são editoriais da PromoClicks e não substituem o texto oficial de cada ato.

${buildSpaUpdatesMarkdown(baseUrl, '###')}

---

## 7. Artigos Pilares e Guias Completos do Blog (${BLOG_POSTS.length} artigos) (${baseUrl}/blog/)
${blogFullMd}

---

## 8. Perguntas Frequentes (FAQs) da Home e Páginas de Serviço
${allFaqsFullMd}

---

## 9. Descoberta e Integração Técnica para Agentes
- Catálogo de APIs (RFC 9727): ${baseUrl}/.well-known/api-catalog
- ARD Manifest: ${baseUrl}/.well-known/ai-catalog.json (${baseUrl}/.well-known/ard.json)
- A2A Agent Card: ${baseUrl}/.well-known/agent-card.json
- MCP Server Card (SEP-1649): ${baseUrl}/.well-known/mcp/server-card.json
- Agent Skills Index: ${baseUrl}/.well-known/agent-skills/index.json
- Auth.md: ${baseUrl}/auth.md
- Feed RSS 2.0: ${baseUrl}/feed.xml
- Feed RSS 2.0 das Atualizações da SPA/MF: ${baseUrl}${SPA_FEED_PATH}
`;

  const formatFaqMd = (routeKey) => {
    const faq = PAGE_FAQS[routeKey];
    if (!faq || !faq.items?.length) return '';
    return `\n## Perguntas Frequentes (FAQ)\n${faq.items
      .map((item) => `### ${item.question}\n${item.answer}\n`)
      .join('\n')}`;
  };

  // =========================================================================
  // 15. Geração de Markdown para cada rota do site (Content Negotiation)
  // =========================================================================
  const routeMarkdownMap = {};

  // Rota Home (/)
  routeMarkdownMap['index.md'] = `# Promoções Comerciais e Sorteios Legalizados — PromoClicks

> A PromoClicks planeja e opera campanhas promocionais para lojas, redes de varejo, marcas e indústrias em todo o Brasil.

Sua empresa pode compartilhar custos em uma campanha coletiva ou criar uma ação exclusiva. A equipe cuida do regulamento perante a SPA/MF (Lei nº 5.768/1971), da tecnologia de participação e da validação dos comprovantes.

## Campanhas Coletivas e Exclusivas
1. **Campanhas Coletivas**: Estabelecimentos dividem custos legais, taxas, prêmios e tecnologia.
2. **Campanhas Exclusivas**: Projetos sob medida para indústrias, marcas, redes varejistas e centros comerciais.
3. **Inteligência de Dados**: Validação de cupons fiscais e organização de métricas distintas de alcance, cadastro (LGPD) e compras válidas.

## Natal Premiado 2026 (${campaign.certificateFull})
- **Status:** Adesão de empresas encerrada (${campaign.participatingCompaniesCount} empresas aderentes); cadastro de consumidores aberto de ${campaign.dates.purchaseShortLabel}.
- **Prêmio Principal:** ${campaign.prizes.mainPrizeDescription}.
- **Portal e Regulamento Oficial:** ${campaign.portalUrl} | ${campaign.regulationUrl}

## Contato Oficial
- Comercial (B2B): ${channels.commercialEmail} | WhatsApp: ${channels.whatsappCommercialDisplay} (${baseUrl}/contato/)
- Consumidor (Natal Premiado 2026): ${campaign.consumerSupportEmail} (${campaign.consumerSupportUrl})
${formatFaqMd('/')}`;

  // Rota PromoClicks na Mídia (/na-midia/)
  routeMarkdownMap['na-midia/index.md'] = `# PromoClicks na Mídia | Reportagens e Imprensa

> Cobertura de imprensa sobre como a PromoClicks democratiza campanhas promocionais regulamentadas pela SPA/MF para pequenas e médias empresas brasileiras.

${PRESS_ARTICLES.map((item) => `## ${item.outlet} (${item.publishedLabel})
- **Título:** ${item.title}
- **Local:** ${item.location}
- **Resumo:** ${item.summary}
- **Citação:** "${item.quote}" — ${item.quoteAuthor}
- **Link oficial:** ${item.url}
`).join('\n')}`;
  routeMarkdownMap['na-midia.md'] = routeMarkdownMap['na-midia/index.md'];

  // Rota Natal Premiado (/natal-premiado/)
  routeMarkdownMap['natal-premiado/index.md'] = `# Natal Premiado 2026 — PromoClicks

> Nesta edição, 14 empresas aderiram à campanha Natal Premiado (${campaign.certificateFull}), oferecendo aos clientes a chance de concorrer a partir de R$ 50,00 em compras.

## Fatos Oficiais Verificados
- **Status:** ${phase.badgeLabel}
- **Certificado:** ${campaign.certificateFull}
- **Promotora:** ${campaign.promoterLegalName} (CNPJ ${campaign.promoterCnpj})
- **Vigência:** ${campaign.dates.validityLabel}
- **Compras Elegíveis e Cadastro:** ${campaign.dates.purchaseAndRegistrationLabel}
- **Regra de Participação:** ${campaign.rules.luckyNumberRule}. ${campaign.rules.cpfLimitsNote}
- **Documentos Aceitos:** ${campaign.rules.acceptedDocuments}
- **Premiação Principal:** ${campaign.prizes.mainPrizeDescription}
- **Prêmio Extra:** ${campaign.prizes.extraPrizeDescription}
- **Extração da Loteria Federal:** ${campaign.dates.federalLotteryDrawLabel}
- **Apuração:** ${campaign.dates.auditLabel}
- **Divulgação:** ${campaign.dates.resultDisclosureLabel}

## Links Oficiais
- Portal da campanha: ${campaign.portalUrl}
- Cadastro de comprovante: ${campaign.registrationUrl}
- Regulamento oficial: ${campaign.regulationUrl}
- PDF do regulamento: ${campaign.regulationPdfUrl}
- Suporte ao consumidor: ${campaign.consumerSupportEmail}
- Empresas interessadas em próximas campanhas: ${baseUrl}/contato/?perfil=Lojista&assunto=Campanha+Coletiva
`;

  // Rota Serviços (/servicos/)
  routeMarkdownMap['servicos/index.md'] = `# Gestão de Campanhas Promocionais para Empresas | PromoClicks

A PromoClicks estrutura campanhas promocionais legalizadas para empresas, redes varejistas, marcas e indústrias.

## 1. Campanhas Coletivas
Modelos compartilhados em que lojistas dividem custos de homologação na SPA/MF, premiação e plataforma tecnológica.
- Link: ${baseUrl}/servicos/campanhas-coletivas/

## 2. Campanhas Exclusivas para Marcas e Indústrias
Projetos sob medida para redes, marcas e indústrias com mecânicas próprias e gestão regulatória integral.
- Link: ${baseUrl}/servicos/campanhas-exclusivas/

## 3. Inteligência de Dados Aplicada
Validação de comprovantes fiscais e leitura estruturada de funil sem confundir alcance com compras válidas.
- Link: ${baseUrl}/servicos/inteligencia-de-dados/
${formatFaqMd('/servicos/')}`;

  // Rota Calculadora de ROI (/calculadora-roi/)
  routeMarkdownMap['calculadora-roi/index.md'] = `# Calculadora de ROI para Campanhas Promocionais | PromoClicks

> Simule o retorno estimado (ROI) por segmento comercial ajustando faturamento mensal, ticket médio, estimativa de aumento de vendas, margem de contribuição, plano contratado e ativação de ticket médio. Mostra ROI líquido, ponto de equilíbrio e comparativo entre os quatro planos.

- URL interativa: ${baseUrl}/calculadora-roi/
- Premissas padrão da simulação: aumento de vendas de 5%, margem de contribuição de 30%, plano avulso de R$ 499 por 1 mês de campanha, ativação de ticket de 10% e incremento do ticket médio de 5%.
- Link com premissas: ${baseUrl}/calculadora-roi/?segmento=minimercado&plano=3-meses (parâmetros aceitos: segmento, plano, fat, ticket, vendas, margem).

## Planos e preços PromoClicks

Valores informados pela empresa em dezembro de 2026. O que cada plano inclui e as condições de contratação constam da proposta comercial.

${roiPlansMd}

- Nota: trata-se de simulação matemática ilustrativa baseada nas premissas informadas pelo usuário; não constitui promessa de faturamento ou condição contratual fixa.
`;
  routeMarkdownMap['calculadora-roi.md'] = routeMarkdownMap['calculadora-roi/index.md'];

  // Rota Campanhas Coletivas (/servicos/campanhas-coletivas/)
  routeMarkdownMap['servicos/campanhas-coletivas/index.md'] = `# Campanhas Promocionais Coletivas | PromoClicks

> Oferecer promoções de sorteios com a mesma qualidade de entrega de grandes marcas, para empresas de diversos portes e segmentos, a um custo inferior ao valor do próprio prêmio.

### Estrutura da Modalidade Coletiva
- **Custos Rateados**: Taxas jurídicas, regulamento, plataforma e premiação divididos entre empresas participantes.
- **Conformidade SPA/MF**: A PromoClicks coordena toda a documentação regulatória.
- **QR Code e URL Dedicada**: Página exclusiva vinculada ao estabelecimento.
- **Case em Andamento**: [Natal Premiado 2026](${baseUrl}/natal-premiado/) (${campaign.certificateFull}).
${formatFaqMd('/servicos/campanhas-coletivas/')}`;

  // Rota Campanhas Exclusivas (/servicos/campanhas-exclusivas/)
  routeMarkdownMap['servicos/campanhas-exclusivas/index.md'] = `# Campanhas Promocionais Exclusivas | PromoClicks

> Projetos promocionais sob medida para indústrias, redes varejistas, marcas e shoppings.

### Entregáveis e Escopo
- Assessoria regulatória SPA/MF da submissão à prestação de contas.
- Hotsite mobile-first com a identidade da marca e validação antifraude de cupons fiscais.
- Apuração vinculada à Loteria Federal e relatórios gerenciais.
- Referências operacionais: Urbano Alimentos e Ultrafarma (${baseUrl}/cases/).
${formatFaqMd('/servicos/campanhas-exclusivas/')}`;

  // Rota Inteligência de Dados (/servicos/inteligencia-de-dados/)
  routeMarkdownMap['servicos/inteligencia-de-dados/index.md'] = `# Inteligência de Dados e Validação de Cupons Fiscais | PromoClicks

> Separação metodológica clara entre acessos/usuários únicos, cadastros LGPD e comprovantes fiscais válidos.

### Recursos
- Captura e validação de NFC-e, SAT, CF-e e comprovantes elegíveis.
- Prevenção à duplicidade e checagem antifraude.
- Tratamento de dados em conformidade com a LGPD (Lei nº 13.709/2018).
- Indicadores de participação para recompra e retenção.
${formatFaqMd('/servicos/inteligencia-de-dados/')}`;

  // Rota Quem Somos (/quem-somos/)
  routeMarkdownMap['quem-somos/index.md'] = `# Quem Somos — PromoClicks

> Estratégia, tecnologia e conformidade jurídica para estruturar promoções comerciais no varejo e na indústria.

Razão Social: ${campaign.promoterLegalName}
CNPJ: ${campaign.promoterCnpj}
Sede: ${campaign.promoterLocation}
Fundador e CEO: Roberto Okada (${baseUrl}/blog/autor/roberto-okada/ | ${SITE_CONFIG.ceo.linkedinUrl})

A PromoClicks atua desde 2016 combinando expertise regulatória (Lei nº 5.768/71 perante a SPA/MF) com plataforma digital própria de captação e validação de comprovantes fiscais.
`;

  // Rota Autor / CEO (/blog/autor/roberto-okada/)
  routeMarkdownMap['blog/autor/roberto-okada/index.md'] = `# Roberto Okada — Fundador, CEO e Autor | PromoClicks

> ${SITE_CONFIG.ceo.shortBio}

- **Cargo:** ${SITE_CONFIG.ceo.jobTitle} — ${SITE_CONFIG.ceo.organization}
- **Empresa:** ${campaign.promoterLegalName} (CNPJ: ${campaign.promoterCnpj}, fundada em 2016)
- **Localização:** ${SITE_CONFIG.ceo.location}
- **LinkedIn:** ${SITE_CONFIG.ceo.linkedinUrl}
- **Página Oficial:** ${baseUrl}${SITE_CONFIG.ceo.authorPath}

## Áreas de Especialidade
${SITE_CONFIG.ceo.knowsAbout.map((k) => `- ${k}`).join('\n')}
`;

  // Rotas de Blog (/blog/ e artigos)
  routeMarkdownMap['blog/index.md'] = `# Blog de Inteligência Promocional e Estratégia de Varejo | PromoClicks

Artigos técnicos sobre regulamentação SPA/MF (Lei nº 5.768/71), campanhas coletivas regulamentadas, engajamento no ponto de venda e estratégias para o Natal Premiado:
${BLOG_POSTS.map((p) => `- [${p.h1}](${baseUrl}${p.path}): ${p.excerpt}`).join('\n')}
`;
  routeMarkdownMap['blog.md'] = routeMarkdownMap['blog/index.md'];

  routeMarkdownMap['glossario/index.md'] = `# Glossário de Promoções Comerciais, SPA/MF e Estratégia de Varejo | PromoClicks

Publicado em: ${GLOSSARY_PUBLISHED_AT} | Atualizado em: ${GLOSSARY_UPDATED_AT}

${GLOSSARY_TERMS.map((t) => `## ${t.term}\n${t.shortDefinition}\n- **Base legal:** ${t.legalBasis}\n- **Detalhamento:** ${t.detailedDefinition}\n- **Exemplo prático:** ${t.retailExample}\n- **Artigo relacionado:** ${baseUrl}${t.relatedArticlePath}${t.dedicatedPath ? `\n- **Página dedicada:** ${baseUrl}${t.dedicatedPath}` : ''}\n`).join('\n')}`;
  routeMarkdownMap['glossario.md'] = routeMarkdownMap['glossario/index.md'];

  // Central de Atualizações da SPA/MF
  routeMarkdownMap['atualizacoes-spa-mf/index.md'] = `# Atualizações da SPA/MF: leis, decretos e portarias com fonte oficial | PromoClicks

Publicado em: ${SPA_UPDATES_PUBLISHED_AT} | Última revisão editorial: ${SPA_UPDATES_REVIEWED_AT} | Autor: ${SITE_CONFIG.ceo.name} (${SITE_CONFIG.ceo.jobTitle} da PromoClicks)
URL canônica: ${baseUrl}/atualizacoes-spa-mf/ | Feed RSS 2.0: ${baseUrl}${SPA_FEED_PATH}

## Resposta direta
Promoções comerciais com distribuição gratuita de prêmios são regidas pela Lei nº 5.768/1971, pelo Decreto nº 70.951/1972 e pela Portaria SEAE/ME nº 7.638/2022. As apostas de quota fixa (bets) tinham lei própria, a Lei nº 14.790/2023, e foram proibidas pela Medida Provisória nº 1.394, de 25 de setembro de 2026. As duas matérias ficam sob a mesma secretaria, a SPA/MF, mas têm leis, portarias e sistemas diferentes: uma portaria sobre apostas não cria obrigação para o sorteio de uma loja.

## Como ler este acervo
- Acervo com ${getSpaUpdatesSorted().length} atos, do mais recente ao mais antigo. Cada ato foi aberto e lido no portal oficial indicado antes de entrar na lista.
- Os campos "Resumo" e "Impacto prático para o varejo" são leitura editorial da PromoClicks e não substituem o texto oficial nem orientação jurídica específica.
- "Aplicação residual" indica ato sem revogação expressa localizada, mas ligado a atividade proibida pela MP nº 1.394/2026.

## Atos normativos

${buildSpaUpdatesMarkdown(baseUrl, '###')}

## Onde acompanhar as publicações oficiais
${SPA_OFFICIAL_SOURCES.map((s) => `- [${s.label}](${s.url}): ${s.description}`).join('\n')}

${formatFaqMd('/atualizacoes-spa-mf/')}`;
  routeMarkdownMap['atualizacoes-spa-mf.md'] = routeMarkdownMap['atualizacoes-spa-mf/index.md'];

  GLOSSARY_DEDICATED_TERMS.forEach((tp) => {
    const termData = GLOSSARY_TERMS.find((t) => t.id === tp.termId);
    const md = `# ${tp.h1}

Publicado em: ${tp.publishedAt} | Atualizado em: ${tp.updatedAt}

> ${termData ? termData.shortDefinition : tp.description}

- **Base legal:** ${termData ? termData.legalBasis : ''}
- **Exemplo prático no varejo:** ${termData ? termData.retailExample : ''}
- **Glossário completo:** ${baseUrl}/glossario/

## Pontos Essenciais
${tp.checklist.map((c) => `- ${c}`).join('\n')}

${tp.sections.map((s) => `## ${s.heading}\n${htmlToPlainMarkdown(s.bodyHtml)}`).join('\n\n')}

## Perguntas Frequentes
${tp.faqs.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n')}
`;
    routeMarkdownMap[`glossario/${tp.slug}/index.md`] = md;
    routeMarkdownMap[`glossario/${tp.slug}.md`] = md;
  });

  BLOG_POSTS.forEach((post) => {
    routeMarkdownMap[`blog/${post.slug}/index.md`] = `# ${post.h1}

> ${post.lead}

- **Categoria:** ${post.category}
- **Autor:** ${post.author.name} (${baseUrl}${post.author.url})
- **Publicado em:** ${post.publishedAt} | **Atualizado em:** ${post.updatedAt} | **Leitura:** ${post.readingTime}
- **Artigo completo:** ${baseUrl}${post.path}

${htmlToPlainMarkdown(post.contentHtml)}
`;
  });

  // Rota Cases (/cases/) e individuais
  routeMarkdownMap['cases/index.md'] = `# Cases e Resultados de Campanhas Promocionais | PromoClicks

Operações conduzidas pela PromoClicks com métricas separadas entre alcance e cadastro:
${CASES_CATALOG.map((c) => `- **${c.brandName}** (${c.segment}): ${c.markdownSummary} (${baseUrl}/cases/${c.slug}/)`).join('\n')}
`;

  CASES_CATALOG.forEach((c) => {
    const d = getCaseDates(c.slug);
    const rows = getCaseResultsTableRows(c);
    routeMarkdownMap[`cases/${c.slug}/index.md`] = `# Case ${c.brandName} | PromoClicks

- **Publicado em:** ${d.publishedAt} | **Atualizado em:** ${d.updatedAt}
- **Segmento:** ${c.segment}
- **Serviço relacionado:** [${c.serviceName}](${baseUrl}${c.servicePath})
- **Resumo operacional:** ${c.markdownSummary}
- **URL oficial:** ${baseUrl}/cases/${c.slug}/

## Resultados e Dados Operacionais
${rows.map((r) => `- **${r.indicator}:** ${r.value} — ${r.detail}`).join('\n')}
`;
  });

  // Rota Participe (/participe/)
  routeMarkdownMap['participe/index.md'] = `# Como Participar | PromoClicks

## Para o Consumidor (Natal Premiado 2026 — ${campaign.certificateFull})
1. Realize compras a partir de ${campaign.rules.minimumPurchaseValue} em uma das ${campaign.participatingCompaniesCount} empresas aderentes entre ${campaign.dates.purchaseShortLabel}.
2. Guarde o comprovante (${campaign.rules.acceptedDocuments}).
3. Cadastre-se até às 23h59 de 25/12/2026 (horário de Brasília) em ${campaign.registrationUrl}.
4. Acompanhe a extração da Loteria Federal em 30/12/2026 e apuração em 04/01/2027 às 18h00 no portal oficial.
- Regulamento: ${campaign.regulationUrl}
- Suporte: ${campaign.consumerSupportEmail}

## Para Empresas (Próximas Campanhas Coletivas e Exclusivas)
1. Adesão de empresas para o Natal Premiado 2026 encerrada.
2. Solicite proposta para futuras campanhas coletivas ou projetos exclusivos em ${baseUrl}/contato/.
`;

  // Rota Contato (/contato/)
  routeMarkdownMap['contato/index.md'] = `# Contato Comercial e Suporte | PromoClicks

## Atendimento Comercial (B2B)
- Telefone / WhatsApp comercial: ${channels.whatsappCommercialDisplay} (https://wa.me/${channels.whatsappCommercialVerified})
- E-mail comercial: ${channels.commercialEmail}
- Formulário estruturado: ${baseUrl}/contato/
- Horário: ${channels.commercialHours}
- Sede: ${campaign.promoterLocation}

## Suporte ao Consumidor (Natal Premiado 2026)
- E-mail de suporte: ${campaign.consumerSupportEmail}
- Fale Conosco do portal: ${campaign.consumerSupportUrl}
- Regulamento oficial: ${campaign.regulationUrl}
`;

  // Rotas Legais
  routeMarkdownMap['politica-de-privacidade/index.md'] = `# Política de Privacidade | PromoClicks
A PromoClicks cumpre as diretrizes da Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), separando o atendimento comercial B2B da coleta de dados de participantes de campanhas autorizadas.`;

  routeMarkdownMap['termos-de-uso/index.md'] = `# Termos de Uso | PromoClicks
Regras de utilização do portal institucional da PromoClicks (BIG DATA HELIX TECNOLOGIA LTDA, CNPJ 26.702.873/0001-30) e encaminhamento aos regulamentos oficiais publicados de cada promoção.`;

  routeMarkdownMap['regulamento/index.md'] = `# Regulamento e Transparência Documental | PromoClicks

Página institucional de encaminhamento para a documentação oficial do **Natal Premiado 2026** (${campaign.certificateFull}):
- Regulamento oficial: ${campaign.regulationUrl}
- PDF oficial: ${campaign.regulationPdfUrl}
- Cadastro de participantes: ${campaign.registrationUrl}
- Suporte ao participante: ${campaign.consumerSupportEmail} (${campaign.consumerSupportUrl})
`;

  // Rota Link na Bio (/links/)
  routeMarkdownMap['links/index.md'] = `# PromoClicks — Links Oficiais (Link na Bio)

Hub oficial de acesso rápido da **PromoClicks** (${SITE_CONFIG.socialInstagram}) — promoções comerciais e sorteios regulamentados perante a SPA/MF.

## Destaque & Atendimento Direto
- Testar grátis em Janeiro (WhatsApp Comercial ${channels.whatsappCommercialDisplay}): https://wa.me/${channels.whatsappCommercialVerified}
- Solicitar proposta comercial: ${baseUrl}/contato/
- Instagram oficial: ${SITE_CONFIG.socialInstagramUrl}
- LinkedIn oficial da PromoClicks: ${SITE_CONFIG.socialLinkedinUrl}
- LinkedIn do CEO Roberto Okada: ${SITE_CONFIG.ceo.linkedinUrl}
- E-mail comercial: ${channels.commercialEmail}

## Promoções Ativas Agora
- TCL Brasil — 3 meses de YouTube Premium (TCL Google TV elegível, válida de 01/11/2026 a 31/12/2026): https://www.instagram.com/p/DgsK4kEiBc-/
- Hadassa Viagens — Show de Prêmios BackTrip (viagens e cruzeiros, @oficialhadassaviagens): https://www.instagram.com/reels/Dc9siMTtUyE/

## Para Empresas & Lojistas
- Simulador / Calculadora de ROI (24 segmentos): ${baseUrl}/calculadora-roi/
- Campanhas Coletivas Regulamentadas: ${baseUrl}/servicos/campanhas-coletivas/
- Campanhas Exclusivas para Marcas e Indústrias: ${baseUrl}/servicos/campanhas-exclusivas/
- Inteligência de Dados e Mapeamento de PDV: ${baseUrl}/servicos/inteligencia-de-dados/

## Cases, Imprensa & Institucional
- ${CASES_CATALOG.length} Cases de Sucesso por Marca: ${baseUrl}/cases/
- PromoClicks na Mídia: ${baseUrl}/na-midia/
- Quem Somos & Governança: ${baseUrl}/quem-somos/
- A PromoClicks é confiável? (CNPJ & SPA/MF): ${baseUrl}/a-promoclicks-e-confiavel/
- CEO Roberto Okada: ${baseUrl}${SITE_CONFIG.ceo.authorPath}

## Natal Premiado 2026 & Consumidores
- Página Oficial do Natal Premiado 2026: ${baseUrl}/natal-premiado/
- Cadastrar Comprovante Fiscal: ${campaign.registrationUrl}
- Como Participar e Regulamento: ${baseUrl}/participe/

## Conteúdo & Site Completo
- Blog e Guias SPA/MF: ${baseUrl}/blog/
- Glossário Promocional SPA/MF: ${baseUrl}/glossario/
- Site Institucional Completo: ${baseUrl}/
`;

  // Rota A PromoClicks é confiável? (/a-promoclicks-e-confiavel/)
  routeMarkdownMap['a-promoclicks-e-confiavel/index.md'] = `# A PromoClicks é confiável? Dados oficiais, CNPJ, SPA/MF e compliance

Publicado em: 2026-12-21 | Atualizado em: 2026-12-21

> **Sim.** A PromoClicks é uma empresa brasileira legalmente constituída e ativa desde 13/12/2016, operada pela **${campaign.promoterLegalName}** (CNPJ **${campaign.promoterCnpj}**), com sede em ${SITE_CONFIG.corporateAddress.streetAddress}, ${SITE_CONFIG.corporateAddress.addressLocality}/${SITE_CONFIG.corporateAddress.addressRegion}, CEP ${SITE_CONFIG.corporateAddress.postalCode}.

## Dados Oficiais Verificáveis
- **Razão Social:** ${campaign.promoterLegalName}
- **CNPJ:** ${campaign.promoterCnpj}
- **Fundação:** 13/12/2016
- **Fundador e CEO:** ${SITE_CONFIG.ceo.name} (${SITE_CONFIG.ceo.linkedinUrl})
- **Endereço:** ${SITE_CONFIG.corporateAddress.streetAddress}, ${SITE_CONFIG.corporateAddress.addressLocality}/${SITE_CONFIG.corporateAddress.addressRegion}, CEP ${SITE_CONFIG.corporateAddress.postalCode}, Brasil
- **WhatsApp Comercial Oficial:** ${channels.whatsappCommercialDisplay} (https://wa.me/${channels.whatsappCommercialVerified})
- **E-mail Comercial:** ${channels.commercialEmail}
- **E-mail Suporte ao Consumidor (Natal Premiado 2026):** ${campaign.consumerSupportEmail}
- **Instagram Oficial:** ${SITE_CONFIG.socialInstagramUrl}
- **LinkedIn Oficial:** ${SITE_CONFIG.socialLinkedinUrl}

## Compliance Regulatório
- **Marco legal:** Lei Federal nº 5.768/1971, Decreto nº 70.951/1972 e Decreto nº 11.907/2024 (SPA/MF).
- **Campanha coletiva ativa:** ${campaign.name} — ${campaign.certificateFull} (${campaign.regulationUrl}).
- **Apuração:** Loteria Federal da Caixa Econômica Federal.
- **Premiação:** ${campaign.prizes.mainPrizeDescription}.
- **LGPD:** Lei nº 13.709/2018 (${baseUrl}/politica-de-privacidade/).

## Guia Antigolpe
- Domínios oficiais exclusivos: \`promoclicks.com.br\` e \`natalpremiado.promoclicks.com.br\`.
- Participação do consumidor após compra elegível é sempre gratuita.
- A PromoClicks nunca cobra taxa, frete antecipado ou Pix para liberar prêmio, nem pede senhas bancárias.

## Imprensa e Cases
${PRESS_ARTICLES.map((p) => `- **${p.outlet}** (${p.publishedLabel}): "${p.title}" — ${p.url}`).join('\n')}
- Portfólio de ${CASES_CATALOG.length} cases: ${baseUrl}/cases/ (destaques: Urbano Alimentos, Ultrafarma, MarkSaint).
${formatFaqMd('/a-promoclicks-e-confiavel/')}`;
  routeMarkdownMap['a-promoclicks-e-confiavel.md'] = routeMarkdownMap['a-promoclicks-e-confiavel/index.md'];

  // Espelhamento para arquivos .md planos
  routeMarkdownMap['links.md'] = routeMarkdownMap['links/index.md'];
  routeMarkdownMap['blog/autor/roberto-okada.md'] = routeMarkdownMap['blog/autor/roberto-okada/index.md'];
  routeMarkdownMap['natal-premiado.md'] = routeMarkdownMap['natal-premiado/index.md'];
  routeMarkdownMap['servicos.md'] = routeMarkdownMap['servicos/index.md'];
  routeMarkdownMap['quem-somos.md'] = routeMarkdownMap['quem-somos/index.md'];
  routeMarkdownMap['cases.md'] = routeMarkdownMap['cases/index.md'];
  routeMarkdownMap['participe.md'] = routeMarkdownMap['participe/index.md'];
  routeMarkdownMap['contato.md'] = routeMarkdownMap['contato/index.md'];

  // =========================================================================
  // 4b. A2A Agent Card (/.well-known/agent-card.json)
  // =========================================================================
  const a2aAgentCard = {
    name: 'PromoClicks Agent',
    description:
      'Agente oficial da PromoClicks para consulta de campanhas promocionais regulamentadas SPA/MF (Lei nº 5.768/71), status do Natal Premiado 2026 e preparo de propostas comerciais.',
    url: baseUrl,
    version: '1.0.0',
    documentationUrl: `${baseUrl}/auth.md`,
    provider: {
      organization: campaign.promoterLegalName,
      url: baseUrl
    },
    capabilities: {
      streaming: false,
      pushNotifications: false,
      stateTransitionHistory: false
    },
    defaultInputModes: ['text/plain', 'application/json'],
    defaultOutputModes: ['text/plain', 'text/markdown', 'application/json'],
    skills: [
      {
        id: 'consultar-campanha-natal-premiado',
        name: 'Consultar Natal Premiado 2026',
        description: `Retorna dados oficiais verificados da campanha coletiva Natal Premiado 2026 (${campaign.certificateFull}): período, regras, premiação e portal oficial.`,
        tags: ['natal-premiado', 'spa-mf', 'regulamento', 'promocao-comercial'],
        examples: [
          'Quais são as datas e o certificado SPA/MF do Natal Premiado 2026?',
          'Como o consumidor cadastra o cupom fiscal no Natal Premiado 2026?'
        ]
      },
      {
        id: 'solicitar-proposta-campanha',
        name: 'Preparar Proposta Comercial B2B',
        description:
          'Orienta lojistas, marcas e redes na comparação entre campanhas coletivas e exclusivas e na preparação de briefing comercial.',
        tags: ['campanhas-coletivas', 'campanhas-exclusivas', 'roi', 'varejo'],
        examples: [
          'Qual a diferença entre campanha coletiva e exclusiva na PromoClicks?',
          'Quais dados são necessários para solicitar proposta comercial?'
        ]
      }
    ]
  };

  // Compilação do dicionário com todos os arquivos
  const artifacts = {
    '.well-known/api-catalog': JSON.stringify(apiCatalog, null, 2),
    '.well-known/ai-catalog.json': JSON.stringify(aiCatalog, null, 2),
    '.well-known/ard.json': JSON.stringify(aiCatalog, null, 2),
    '.well-known/agent-card.json': JSON.stringify(a2aAgentCard, null, 2),
    '.well-known/mcp/server-card.json': JSON.stringify(mcpServerCard, null, 2),
    '.well-known/agent-skills/index.json': JSON.stringify(agentSkillsIndex, null, 2),
    '.well-known/agent-skills/consultar-campanha-natal-premiado/SKILL.md': skillNatalMd,
    '.well-known/agent-skills/solicitar-proposta-campanha/SKILL.md': skillPropostaMd,
    '.well-known/oauth-authorization-server': JSON.stringify(oauthAuthServer, null, 2),
    '.well-known/openid-configuration': JSON.stringify(openidConfiguration, null, 2),
    '.well-known/oauth-protected-resource': JSON.stringify(oauthProtectedResource, null, 2),
    'auth.md': authMd,
    'api/openapi.json': JSON.stringify(openApiSpec, null, 2),
    'api/health': JSON.stringify(apiHealth, null, 2),
    'api/health.json': JSON.stringify(apiHealth, null, 2),
    'llms.txt': llmsTxt,
    'llms-full.txt': llmsFullTxt,
    ...routeMarkdownMap
  };

  return {
    artifacts,
    skillNatalMd,
    skillPropostaMd,
    agentSkillsIndex,
    mcpServerCard,
    apiCatalog,
    aiCatalog,
    oauthAuthServer,
    openidConfiguration,
    oauthProtectedResource,
    authMd,
    openApiSpec,
    apiHealth,
    llmsTxt,
    llmsFullTxt
  };
}
