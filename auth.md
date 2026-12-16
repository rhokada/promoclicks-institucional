# auth.md - PromoClicks Agent Authentication & Registration

## Visão Geral
Este documento define as diretrizes de descoberta e interação para agentes de IA que consultam informações e recursos da **PromoClicks** (Razão Social: BIG DATA HELIX TECNOLOGIA LTDA, CNPJ: 26.702.873/0001-30).

## Recursos Protegidos
- **Identificador de Recurso (PRM)**: `https://promoclicks.com.br/api`
- **Servidores de Autorização**: `https://promoclicks.com.br`
- **Escopos Disponíveis**:
  - `read:public`: Acesso de leitura a informações institucionais, campanhas oficiais e diretrizes regulatórias.
  - `write:leads`: Preparo de briefings e solicitações comerciais B2B.
  - `agent:register`: Registro e emissão de credenciais para integrações autorizadas.

## Métodos de Autenticação Suportados
1. **Bearer Header**: Requisições para endpoints autenticados devem incluir o cabeçalho `Authorization: Bearer <TOKEN>`.
2. **API Key Pública**: Para consultas abertas e checagens de status, a chave pública de agente pode ser enviada no cabeçalho `X-Agent-Key`.

## Descoberta de Metadados
- Metadados de Recursos Protegidos (RFC 9728): `/.well-known/oauth-protected-resource`
- Servidor de Autorização OAuth (RFC 8414): `/.well-known/oauth-authorization-server`
- OpenID Connect Discovery: `/.well-known/openid-configuration`
- MCP Server Card: `/.well-known/mcp/server-card.json`
- Agent Skills Discovery: `/.well-known/agent-skills/index.json`
- API Catalog (RFC 9727): `/.well-known/api-catalog`
- Agentic Resource Discovery (ARD): `/.well-known/ai-catalog.json`

## Contato Institucional e Suporte
- E-mail comercial (B2B): `contato@promoclicks.com.br`
- Suporte ao consumidor (Natal Premiado 2026): `natalpremiado@promoclicks.com.br`
- Portal institucional: `https://promoclicks.com.br`
