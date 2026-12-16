/**
 * PromoClicks — Configuração Centralizada de Marca, Conteúdo, Rotas e SEO
 * Fontes de autoridade:
 * 1. Manual de Marca PromoClicks (Documento 1)
 * 2. Estrutura Visual e Textualização (Documento 2) + Briefing Natal Premiado 2026
 */

import { NATAL_PREMIADO_2026 } from './campaignConfig.mjs';

export const SITE_CONFIG = {
  brandName: 'PromoClicks',
  baseUrl: process.env.SITE_URL || 'https://promoclicks.com.br',
  campaignPortalUrl: NATAL_PREMIADO_2026.portalUrl,
  locale: 'pt-BR',
  socialInstagram: '@promoclicks.oficial',
  socialInstagramUrl: 'https://www.instagram.com/promoclicks.oficial/',
  themeColor: '#141414',
  defaultOgImage: '/assets/images/brand/og-promoclicks-share.jpg',

  channels: {
    commercialFormPath: '/contato/',
    commercialEmail: 'contato@promoclicks.com.br',
    commercialHours: 'Segunda a sexta-feira, das 09h às 18h (horário de Brasília)',
    consumerPortalUrl: NATAL_PREMIADO_2026.portalUrl,
    consumerRegistrationUrl: NATAL_PREMIADO_2026.registrationUrl,
    consumerRegulationUrl: NATAL_PREMIADO_2026.regulationUrl,
    consumerRegulationPdfUrl: NATAL_PREMIADO_2026.regulationPdfUrl,
    consumerSupportUrl: NATAL_PREMIADO_2026.consumerSupportUrl,
    consumerSupportEmail: NATAL_PREMIADO_2026.consumerSupportEmail,
    // Números 5511998765432 (placeholder), (31) 98409-5406 (não validado) e 5511971596496 (titularidade não confirmada) mantidos fora do fluxo ativo
    whatsappCommercialVerified: null
  },

  ceo: {
    name: 'Roberto Okada',
    alternateName: 'Roberto H. Okada',
    jobTitle: 'Fundador e CEO',
    organization: 'PromoClicks (Big Data Helix Tecnologia Ltda.)',
    location: 'São Paulo, SP — Brasil',
    foundedYear: 2016,
    linkedinUrl: 'https://www.linkedin.com/in/robertookada',
    authorPath: '/blog/autor/roberto-okada/',
    photoWebp: '/assets/images/team/roberto-okada.webp',
    photoJpg: '/assets/images/team/roberto-okada.jpg',
    photoWidth: 400,
    photoHeight: 400,
    shortBio:
      'Fundador e CEO da PromoClicks e da Big Data Helix Tecnologia Ltda. (fundada em 2016 em São Paulo). Especialista em tecnologia aplicada a promoções comerciais legalizadas (SPA/MF), arquitetura de dados (Big Data) e soluções para aceleração de vendas no varejo e na indústria.',
    knowsAbout: [
      'Promoções Comerciais Regulamentadas (Lei nº 5.768/71 e SPA/MF)',
      'Marketing Promocional e Aceleração de Vendas no Varejo',
      'Big Data, Engenharia de Dados e Desenvolvimento de Sistemas',
      'Campanhas Promocionais Coletivas e Exclusivas',
      'Sorteios Eletrônicos pela Loteria Federal e Auditoria de Cupons Fiscais',
      'Governança Regulatória e Conformidade LGPD'
    ]
  },

  navigation: [
    { label: 'Início', path: '/' },
    { label: 'Quem somos', path: '/quem-somos/' },
    { label: 'Serviços', path: '/servicos/' },
    { label: 'Natal Premiado', path: '/natal-premiado/' },
    { label: 'Cases', path: '/cases/' },
    { label: 'Participe', path: '/participe/' },
    { label: 'Contato', path: '/contato/' }
  ],

  serviceItems: [
    {
      slug: 'campanhas-coletivas',
      path: '/servicos/campanhas-coletivas/',
      num: '01',
      title: 'Campanhas Coletivas',
      shortTitle: 'Campanhas coletivas',
      summary:
        'Seu estabelecimento participa de uma promoção compartilhada legalizada. Custos legais, impostos, burocracia e premiação são rateados, com investimento menor que o próprio prêmio.',
      ctaLabel: 'Explorar campanhas coletivas',
      featured: true
    },
    {
      slug: 'campanhas-exclusivas',
      path: '/servicos/campanhas-exclusivas/',
      num: '02',
      title: 'Campanhas Exclusivas para Marcas e Indústrias',
      shortTitle: 'Campanhas exclusivas',
      summary:
        'Ações desenhadas sob medida para indústrias, redes de varejo, marcas e centros comerciais, com modelos de participação inovadores e alcance de objetivos estratégicos avançados.',
      ctaLabel: 'Conhecer campanhas exclusivas',
      featured: false
    },
    {
      slug: 'inteligencia-de-dados',
      path: '/servicos/inteligencia-de-dados/',
      num: '03',
      title: 'Inteligência de Dados Aplicada',
      shortTitle: 'Inteligência aplicada',
      summary:
        'Transforme registros de participação em insumos estratégicos. Indicadores de alcance, cadastro, adesão e aprendizados para orientar decisões comerciais e recompra.',
      ctaLabel: 'Ver inteligência de dados',
      featured: false
    }
  ],

  natalFaqs: [
    {
      question: 'Como o consumidor participa do Natal Premiado 2026?',
      answer:
        'As compras elegíveis (a partir de R$ 50,00 e seus múltiplos nas 14 empresas aderentes) e o cadastro no portal oficial ocorrem de 01/12/2026 a 25/12/2026 (até às 23h59, horário de Brasília) em natalpremiado.promoclicks.com.br/novo-cadastro, conforme o Certificado de Autorização SPA/MF nº 04.054723/2026.'
    },
    {
      question: 'Qual é o prêmio e quando acontecem o sorteio e a apuração?',
      answer:
        'O prêmio principal é 1 Cartão Pré-Pago de R$ 1.000,00 sem função saque e/ou transferência (além de Prêmio Extra previsto em regulamento para aderente específica). A extração da Loteria Federal está prevista para 30/12/2026 e a apuração para 04/01/2027 às 18h00, com divulgação no portal oficial após confirmação do contemplado.'
    },
    {
      question: 'Empresas ainda podem contratar campanhas coletivas ou exclusivas?',
      answer:
        'A adesão de empresas para a edição Natal Premiado 2026 já foi encerrada com 14 aderentes. Lojistas, redes e marcas podem solicitar proposta para próximas campanhas coletivas ou projetos exclusivos sob medida pelo formulário comercial.'
    }
  ],

  routes: {
    '/': {
      path: '/',
      outputFile: 'index.html',
      title: 'Promoções Comerciais e Sorteios Legalizados – PromoClicks',
      description:
        'Planeje uma promoção comercial com a PromoClicks. Compare campanhas coletivas e exclusivas, conheça a plataforma e solicite uma proposta.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Promoções comerciais e sorteios legalizados para empresas',
      searchIntent: 'Institucional e Comercial B2B (Descoberta de soluções promocionais e encaminhamento ao portal)',
      primaryKeyword: 'promoções comerciais e sorteios legalizados',
      secondaryKeywords: [
        'campanhas promocionais coletivas',
        'campanhas promocionais exclusivas',
        'plataforma de promoções comerciais',
        'Natal Premiado PromoClicks'
      ],
      breadcrumbs: [{ name: 'Início', path: '/' }]
    },
    '/quem-somos/': {
      path: '/quem-somos/',
      outputFile: 'quem-somos/index.html',
      title: 'Empresa de Promoções Comerciais – Sobre a PromoClicks',
      description:
        'Conheça a PromoClicks (Big Data Helix Tecnologia): equipe especializada, governança regulatória perante a SPA/MF e trajetória em campanhas promocionais.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'PromoClicks: estratégia, tecnologia e operação de campanhas promocionais',
      searchIntent: 'Informacional e Institucional (Avaliação de equipe, trajetória e credenciais verificadas)',
      primaryKeyword: 'empresa de promoções comerciais legalizadas',
      secondaryKeywords: [
        'quem é a PromoClicks',
        'governança em campanhas promocionais',
        'inteligência comercial para varejo',
        'conformidade SPA promoções'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Quem somos', path: '/quem-somos/' }
      ]
    },
    '/servicos/': {
      path: '/servicos/',
      outputFile: 'servicos/index.html',
      title: 'Gestão de Campanhas Promocionais para Empresas – PromoClicks',
      description:
        'Compare formatos de campanhas promocionais, entregas jurídicas e responsabilidades operacionais entre ações coletivas compartilhadas e exclusivas sob medida.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Soluções em campanhas promocionais para lojas, marcas e indústrias',
      searchIntent: 'Comercial e Transacional B2B (Comparação de soluções de marketing promocional)',
      primaryKeyword: 'gestão de campanhas promocionais para empresas',
      secondaryKeywords: [
        'campanhas promocionais coletivas',
        'campanhas promocionais exclusivas',
        'compliance SPA MF promoções',
        'inteligência de dados em promoções'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Serviços', path: '/servicos/' }
      ]
    },
    '/servicos/campanhas-coletivas/': {
      path: '/servicos/campanhas-coletivas/',
      outputFile: 'servicos/campanhas-coletivas/index.html',
      title: 'Promoções Coletivas para Lojistas – PromoClicks',
      description:
        'Entenda o modelo de rateio em promoções coletivas para lojistas, as condições reais de operação perante a SPA/MF e o acompanhamento de novos ciclos.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Campanhas promocionais coletivas: estrutura compartilhada para movimentar sua loja.',
      searchIntent: 'Comercial B2B Específica (Rateio, condições reais e planejamento de próximos ciclos)',
      primaryKeyword: 'promoções coletivas para lojistas',
      secondaryKeywords: [
        'promoção compartilhada para lojistas',
        'sorteio coletivo para comércio',
        'campanha coletiva SPA MF'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Serviços', path: '/servicos/' },
        { name: 'Campanhas Coletivas', path: '/servicos/campanhas-coletivas/' }
      ]
    },
    '/servicos/campanhas-exclusivas/': {
      path: '/servicos/campanhas-exclusivas/',
      outputFile: 'servicos/campanhas-exclusivas/index.html',
      title: 'Campanhas Promocionais para Marcas e Indústrias – PromoClicks',
      description:
        'Projetos promocionais sob medida para marcas, redes e indústrias. Veja mecânicas, prazos de protocolo na SPA/MF e cases para solicitar orçamento.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Campanhas promocionais exclusivas: mecânica e identidade desenhadas para a sua marca.',
      searchIntent: 'Comercial B2B Enterprise (Contratação de campanha promocional customizada para marca ou rede)',
      primaryKeyword: 'campanhas promocionais exclusivas sob medida',
      secondaryKeywords: [
        'mecânica promocional personalizada',
        'promoções comerciais para indústrias',
        'planejamento de campanha promocional SPA'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Serviços', path: '/servicos/' },
        { name: 'Campanhas Exclusivas', path: '/servicos/campanhas-exclusivas/' }
      ]
    },
    '/servicos/inteligencia-de-dados/': {
      path: '/servicos/inteligencia-de-dados/',
      outputFile: 'servicos/inteligencia-de-dados/index.html',
      title: 'Validação de Cupons Fiscais e Dados Promocionais – PromoClicks',
      description:
        'Distinga visitas, cadastros consentidos (LGPD) e compras fiscais válidas. Transforme registros promocionais em leitura operacional para recompra.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Inteligência de dados aplicada: transforme participação promocional em resultados e recompra.',
      searchIntent: 'Comercial e Analítica B2B (Validação fiscal e mensuração de funil promocional)',
      primaryKeyword: 'validação de cupons fiscais e dados promocionais',
      secondaryKeywords: [
        'métricas de campanhas promocionais',
        'auditoria de notas fiscais promoções',
        'análise de jornada promocional'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Serviços', path: '/servicos/' },
        { name: 'Inteligência de Dados', path: '/servicos/inteligencia-de-dados/' }
      ]
    },
    '/calculadora-roi/': {
      path: '/calculadora-roi/',
      outputFile: 'calculadora-roi/index.html',
      title: 'Calculadora de ROI para Campanhas Promocionais – PromoClicks',
      description:
        'Simule o retorno estimado (ROI) de uma campanha promocional por segmento comercial com faturamento, ticket médio, margem de contribuição e impacto no caixa.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Calculadora de ROI para campanhas promocionais no varejo',
      searchIntent: 'Comercial e Ferramenta B2B (Simulação de retorno estimado por segmento e premissas editáveis)',
      primaryKeyword: 'calculadora de roi campanha promocional varejo',
      secondaryKeywords: [
        'simulador de retorno promoção comercial',
        'aumento de ticket médio varejo calculadora',
        'roi campanha coletiva PromoClicks'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Serviços', path: '/servicos/' },
        { name: 'Calculadora de ROI', path: '/calculadora-roi/' }
      ]
    },
    '/natal-premiado/': {
      path: '/natal-premiado/',
      outputFile: 'natal-premiado/index.html',
      title: 'Natal Premiado 2026 – Participação e Regulamento – PromoClicks',
      description:
        'Natal Premiado 2026 (Certificado SPA/MF nº 04.054723/2026): 14 empresas aderentes, compras elegíveis até 25/12/2026 e acesso direto ao portal oficial.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      ogImage: '/assets/images/brand/og-natal-premiado.jpg',
      ogImageAlt: 'Natal Premiado 2026 — Campanha Coletiva com Certificado SPA/MF nº 04.054723/2026 | PromoClicks',
      h1: 'Natal Premiado: mais um motivo para seus clientes comprarem na sua loja.',
      searchIntent: 'Informativa B2C e Institucional B2B (Status oficial da edição 2026, regulamento e portal)',
      primaryKeyword: 'Natal Premiado 2026 participação e regulamento',
      secondaryKeywords: [
        'regulamento Natal Premiado 04.054723/2026',
        'natalpremiado promoclicks com br',
        'campanha coletiva de Natal PromoClicks'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Natal Premiado', path: '/natal-premiado/' }
      ]
    },
    '/cases/': {
      path: '/cases/',
      outputFile: 'cases/index.html',
      title: 'Cases de Marketing Promocional e Resultados – PromoClicks',
      description:
        'Conheça o método operacional e resultados documentados da PromoClicks em campanhas para Urbano Alimentos, Ultrafarma e SIG Combibloc.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Cases e resultados de campanhas promocionais da PromoClicks',
      searchIntent: 'Comercial e Investigativa B2B (Avaliação de evidências e vínculo com os serviços)',
      primaryKeyword: 'cases de marketing promocional e resultados',
      secondaryKeywords: [
        'case Urbano Alimentos PromoClicks',
        'case Ultrafarma PromoClicks',
        'case SIG Combibloc PromoClicks'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Cases de Sucesso', path: '/cases/' }
      ]
    },
    '/cases/urbano-alimentos/': {
      path: '/cases/urbano-alimentos/',
      outputFile: 'cases/urbano-alimentos/index.html',
      title: 'Case Urbano Alimentos: Campanha Nacional 3 Meses – PromoClicks',
      description:
        'Detalhes operacionais do case Urbano Alimentos: desafio, execução digital em 3 meses, 180 mil usuários únicos, 91 mil cadastros e metodologia.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Case Urbano Alimentos: 180 mil usuários únicos e 91 mil cadastros em 3 meses.',
      searchIntent: 'Investigativa B2B (Prova de capacidade operacional em campanhas nacionais)',
      primaryKeyword: 'case Urbano Alimentos campanha promocional',
      secondaryKeywords: ['campanha promocional nacional alimentos', 'campanhas exclusivas PromoClicks'],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Cases de Sucesso', path: '/cases/' },
        { name: 'Urbano Alimentos', path: '/cases/urbano-alimentos/' }
      ]
    },
    '/cases/ultrafarma/': {
      path: '/cases/ultrafarma/',
      outputFile: 'cases/ultrafarma/index.html',
      title: 'Case Ultrafarma: Roleta Digital e Cadastros – PromoClicks',
      description:
        'Como a campanha gamificada para a Ultrafarma registrou 163 mil acessos e 101 mil clientes cadastrados em 3 meses, com distinção clara de métricas.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Case Ultrafarma: 163 mil acessos e 101 mil clientes cadastrados com roleta digital.',
      searchIntent: 'Investigativa B2B (Gamificação no varejo farmacêutico e captura de cadastros)',
      primaryKeyword: 'case Ultrafarma campanha promocional gamificada',
      secondaryKeywords: ['roleta digital promoção varejo', 'campanhas exclusivas varejo farmacêutico'],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Cases de Sucesso', path: '/cases/' },
        { name: 'Ultrafarma', path: '/cases/ultrafarma/' }
      ]
    },
    '/cases/sig-combibloc/': {
      path: '/cases/sig-combibloc/',
      outputFile: 'cases/sig-combibloc/index.html',
      title: 'Case SIG Combibloc: Rastreamento Unitário – PromoClicks',
      description:
        'Case SIG Combibloc: arquitetura promocional integrada ao rastreamento da cadeia produtiva ponta a ponta e captura estruturada de dados.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Case SIG Combibloc: promoção conectada ao rastreamento unitário na cadeia produtiva.',
      searchIntent: 'Investigativa B2B Industrial (Validação de códigos únicos e inteligência de dados)',
      primaryKeyword: 'case SIG Combibloc rastreamento promocional',
      secondaryKeywords: ['rastreamento unitário embalagens promoção', 'inteligência de dados indústria'],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Cases de Sucesso', path: '/cases/' },
        { name: 'SIG Combibloc', path: '/cases/sig-combibloc/' }
      ]
    },
    '/participe/': {
      path: '/participe/',
      outputFile: 'participe/index.html',
      title: 'Como participar das promoções da PromoClicks',
      description:
        'Passo a passo para consumidores cadastrarem cupons do Natal Premiado 2026 (SPA/MF nº 04.054723/2026) no portal oficial e guia para empresas.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Como participar do Natal Premiado 2026 ou planejar sua campanha.',
      searchIntent: 'Navegacional e Operacional B2C / B2B (Prioridade no cadastro e regulamento do consumidor)',
      primaryKeyword: 'como participar das promoções PromoClicks',
      secondaryKeywords: [
        'cadastrar cupom Natal Premiado 2026',
        'regulamento e suporte Natal Premiado',
        'planejar campanha comercial PromoClicks'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Participe', path: '/participe/' }
      ]
    },
    '/contato/': {
      path: '/contato/',
      outputFile: 'contato/index.html',
      title: 'Solicite uma Proposta de Campanha Promocional – PromoClicks',
      description:
        'Solicite uma proposta de campanha promocional coletiva ou exclusiva para sua empresa ou acesse os canais oficiais de suporte ao consumidor.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: 'Solicite uma proposta de campanha promocional ou fale com nossa equipe',
      searchIntent: 'Transacional B2B e Direcionamento B2C (Separação clara entre proposta comercial e suporte)',
      primaryKeyword: 'solicitar proposta campanha promocional PromoClicks',
      secondaryKeywords: [
        'contato comercial PromoClicks',
        'orçamento campanha promocional SPA MF',
        'suporte Natal Premiado consumidor'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Contato', path: '/contato/' }
      ]
    },
    '/blog/autor/roberto-okada/': {
      path: '/blog/autor/roberto-okada/',
      outputFile: 'blog/autor/roberto-okada/index.html',
      title: 'Roberto Okada — Fundador, CEO e Autor | PromoClicks',
      description:
        'Conheça Roberto Okada, fundador e CEO da PromoClicks (Big Data Helix Tecnologia). Especialista em promoções comerciais legalizadas SPA/MF, Big Data e varejo.',
      robots: 'index, follow',
      lastModified: '2026-12-16',
      ogImage: '/assets/images/team/roberto-okada.jpg',
      ogImageAlt: 'Roberto Okada — Fundador e CEO da PromoClicks',
      h1: 'Roberto Okada',
      searchIntent: 'Institucional e Autoridade Editorial (Perfil E-E-A-T do Fundador, CEO e Autor da PromoClicks)',
      primaryKeyword: 'Roberto Okada PromoClicks',
      secondaryKeywords: [
        'Roberto Okada CEO PromoClicks',
        'Roberto Okada Big Data Helix Tecnologia',
        'autor blog PromoClicks',
        'especialista em promoções comerciais SPA/MF'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Quem somos', path: '/quem-somos/' },
        { name: 'Roberto Okada', path: '/blog/autor/roberto-okada/' }
      ]
    },
    '/politica-de-privacidade/': {
      path: '/politica-de-privacidade/',
      outputFile: 'politica-de-privacidade/index.html',
      title: 'Política de Privacidade e Proteção de Dados (LGPD) | PromoClicks',
      description:
        'Estrutura institucional da Política de Privacidade e diretrizes de proteção de dados pessoais (LGPD) aplicáveis ao site e às operações da PromoClicks.',
      robots: 'noindex, follow',
      h1: 'Política de Privacidade e Diretrizes de Proteção de Dados.',
      searchIntent: 'Institucional / Governança Legal (Consulta de diretrizes de privacidade)',
      primaryKeyword: 'política de privacidade PromoClicks',
      secondaryKeywords: ['LGPD PromoClicks', 'proteção de dados pessoais em promoções'],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Política de Privacidade', path: '/politica-de-privacidade/' }
      ]
    },
    '/termos-de-uso/': {
      path: '/termos-de-uso/',
      outputFile: 'termos-de-uso/index.html',
      title: 'Termos de Uso do Site Institucional | PromoClicks',
      description:
        'Consulte o resumo institucional dos Termos de Uso do site da PromoClicks: finalidade do portal, propriedade intelectual da marca e acesso aos regulamentos oficiais.',
      robots: 'noindex, follow',
      h1: 'Termos e Condições de Uso do Site Institucional.',
      searchIntent: 'Institucional / Governança Legal',
      primaryKeyword: 'termos de uso PromoClicks',
      secondaryKeywords: ['condições de navegação PromoClicks'],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Termos de Uso', path: '/termos-de-uso/' }
      ]
    },
    '/regulamento/': {
      path: '/regulamento/',
      outputFile: 'regulamento/index.html',
      title: 'Regulamento e Condições Oficiais — Natal Premiado 2026 | PromoClicks',
      description:
        'Consulte o Certificado de Autorização SPA/MF nº 04.054723/2026, datas oficiais e acesso ao regulamento completo da campanha Natal Premiado 2026.',
      robots: 'noindex, follow',
      h1: 'Regulamento da Campanha e Transparência Documental.',
      searchIntent: 'Operacional e Regulatória (Consulta do status do regulamento da campanha)',
      primaryKeyword: 'regulamento Natal Premiado PromoClicks',
      secondaryKeywords: ['regras oficiais Natal Premiado', 'autorização SPA campanha'],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Natal Premiado', path: '/natal-premiado/' },
        { name: 'Regulamento', path: '/regulamento/' }
      ]
    },
    '/404.html': {
      path: '/404.html',
      outputFile: '404.html',
      title: 'Página Não Encontrada (404) | PromoClicks',
      description:
        'A página solicitada não foi encontrada. Navegue pelas soluções da PromoClicks, conheça o Natal Premiado ou fale com nossa equipe.',
      robots: 'noindex, nofollow',
      h1: 'Página não encontrada. Sua estratégia continua no caminho certo.',
      searchIntent: 'Recuperação de Navegação (Erro 404)',
      primaryKeyword: 'erro 404 PromoClicks',
      secondaryKeywords: [],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Página não encontrada', path: '/404.html' }
      ]
    }
  },

  /**
   * Rotas de rascunho em homologação (P2 — contratação avulsa pendente de confirmação).
   * Não geradas em dist/, raiz, sitemap.xml ou catálogos públicos até aprovação explícita.
   */
  draftRoutes: {
    '/servicos/legalizacao-de-promocoes/': {
      path: '/servicos/legalizacao-de-promocoes/',
      outputFile: 'servicos/legalizacao-de-promocoes/index.html',
      title: '[Rascunho] Legalização de Promoções na SPA/MF – PromoClicks',
      description:
        'Rascunho pendente de confirmação comercial: assessoria documental, regulamento e protocolo no SCPC/SPA do Ministério da Fazenda.',
      robots: 'noindex, nofollow',
      pendingConfirmation: true,
      h1: 'Assessoria documental e legalização de promoções na SPA/MF (Rascunho).',
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Serviços', path: '/servicos/' },
        { name: 'Legalização de Promoções (Rascunho)', path: '/servicos/legalizacao-de-promocoes/' }
      ]
    },
    '/servicos/sorteios-legalizados/': {
      path: '/servicos/sorteios-legalizados/',
      outputFile: 'servicos/sorteios-legalizados/index.html',
      title: '[Rascunho] Sorteios Legalizados pela Loteria Federal – PromoClicks',
      description:
        'Rascunho pendente de confirmação comercial: estruturação de mecânicas assemelhadas a sorteio com números da sorte pela Loteria Federal.',
      robots: 'noindex, nofollow',
      pendingConfirmation: true,
      h1: 'Mecânicas de sorteios legalizados vinculados à Loteria Federal (Rascunho).',
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Serviços', path: '/servicos/' },
        { name: 'Sorteios Legalizados (Rascunho)', path: '/servicos/sorteios-legalizados/' }
      ]
    },
    '/servicos/plataforma-de-promocoes/': {
      path: '/servicos/plataforma-de-promocoes/',
      outputFile: 'servicos/plataforma-de-promocoes/',
      title: '[Rascunho] Plataforma Tecnológica de Promoções – PromoClicks',
      description:
        'Rascunho pendente de confirmação comercial: hotsites dedicados, emissão de números da sorte, antifraude e gestão LGPD.',
      robots: 'noindex, nofollow',
      pendingConfirmation: true,
      h1: 'Plataforma tecnológica para operação de campanhas promocionais (Rascunho).',
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Serviços', path: '/servicos/' },
        { name: 'Plataforma de Promoções (Rascunho)', path: '/servicos/plataforma-de-promocoes/' }
      ]
    },
    '/servicos/validacao-de-cupons-fiscais/': {
      path: '/servicos/validacao-de-cupons-fiscais/',
      outputFile: 'servicos/validacao-de-cupons-fiscais/index.html',
      title: '[Rascunho] Validação e Auditoria de Cupons Fiscais – PromoClicks',
      description:
        'Rascunho pendente de confirmação comercial: validação automatizada de NFC-e, NF-e, CF-e-SAT, ECF e comprovantes contra duplicidades.',
      robots: 'noindex, nofollow',
      pendingConfirmation: true,
      h1: 'Validação eletrônica e auditoria de cupons fiscais em promoções (Rascunho).',
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Serviços', path: '/servicos/' },
        { name: 'Validação de Cupons Fiscais (Rascunho)', path: '/servicos/validacao-de-cupons-fiscais/' }
      ]
    }
  },

  /**
   * Rotas inativas / sob demanda (ex.: Blog retirado temporariamente a pedido do cliente)
   * Preservadas com todas as configurações para reativação imediata.
   */
  inactiveRoutes: {
    '/blog/': {
      path: '/blog/',
      outputFile: 'blog/index.html',
      title: 'Blog de Inteligência Promocional e Estratégia de Varejo | PromoClicks',
      description:
        'Artigos estratégicos sobre promoções comerciais, conformidade SPA/MF e aceleração de receita para marcas e redes varejistas.',
      robots: 'index, follow',
      h1: 'Inteligência Promocional e Estratégia de Varejo.',
      searchIntent: 'Informativa e Educacional B2B (Estratégias de trade marketing e promoções comerciais)',
      primaryKeyword: 'blog de inteligência promocional para varejo',
      secondaryKeywords: [
        'artigos sobre promoções comerciais',
        'como fazer sorteios no varejo',
        'regulamentação SPA MF promoções'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Blog', path: '/blog/' }
      ]
    },
    '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/': {
      path: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
      outputFile: 'blog/como-funciona-regulamentacao-spa-campanhas-promocionais/index.html',
      title: 'Regulamentação SPA/MF: Promoções no Varejo sem Risco Jurídico | PromoClicks',
      description:
        'Entenda os prazos da SPA/MF, taxas de fiscalização, regras para sorteios na Loteria Federal para proteger sua marca e faturar mais.',
      robots: 'index, follow',
      h1: 'Regulamentação SPA/MF: Como Homologar Promoções Comerciais na Lei nº 5.768/71 sem Risco Jurídico.',
      ogImage: '/assets/images/editorial/blog-regulamentacao-spa-compliance.jpg',
      ogImageAlt: 'Mesa corporativa de governança e auditoria fiscal em São Paulo analisando conformidade jurídica de campanhas comerciais na SPA/MF',
      searchIntent: 'Informativa Regulatória e Compliance B2B (Autorização de promoções na SPA/MF)',
      primaryKeyword: 'autorização SPA MF promoção comercial',
      secondaryKeywords: [
        'Secretaria de Prêmios e Apostas Ministério da Fazenda',
        'como registrar promoção no Ministério da Fazenda',
        'sorteio comercial Lei 5768 71'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Blog', path: '/blog/' },
        { name: 'Regulamentação SPA/MF', path: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/' }
      ]
    },
    '/blog/campanhas-coletivas-vs-exclusivas-qual-escolher/': {
      path: '/blog/campanhas-coletivas-vs-exclusivas-qual-escolher/',
      outputFile: 'blog/campanhas-coletivas-vs-exclusivas-qual-escolher/index.html',
      title: 'Campanhas Coletivas vs. Exclusivas: Qual o Modelo Ideal? | PromoClicks',
      description:
        'Compare custos, retorno sobre investimento, tempo de go-to-market e impacto de marca entre promoções compartilhadas e campanhas proprietárias no varejo.',
      robots: 'index, follow',
      h1: 'Campanhas Coletivas vs. Exclusivas: Qual o Modelo Ideal para a Escala Comercial do seu Varejo?',
      ogImage: '/assets/images/editorial/blog-campanhas-coletivas-vs-exclusivas.jpg',
      ogImageAlt: 'Galeria comercial sofisticada com vitrines iluminadas e consumidores com sacolas de compras em centro de varejo',
      searchIntent: 'Comercial e Comparativa B2B (Escolha entre campanha coletiva ou exclusiva)',
      primaryKeyword: 'campanha promocional coletiva ou exclusiva',
      secondaryKeywords: [
        'vantagens promoção coletiva lojistas',
        'campanha de vendas sob medida varejo',
        'estratégia promocional comparativo b2b'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Blog', path: '/blog/' },
        { name: 'Coletivas vs. Exclusivas', path: '/blog/campanhas-coletivas-vs-exclusivas-qual-escolher/' }
      ]
    },
    '/blog/gamificacao-no-pdv-aumento-ticket-medio-engajamento/': {
      path: '/blog/gamificacao-no-pdv-aumento-ticket-medio-engajamento/',
      outputFile: 'blog/gamificacao-no-pdv-aumento-ticket-medio-engajamento/index.html',
      title: 'Engajamento no PDV: Transforme Cupons em Dados e Recompra | PromoClicks',
      description:
        'Descubra como dinâmicas no ponto de venda aumentam o ticket médio, engajam o consumidor no PDV e constroem bases seguras.',
      robots: 'index, follow',
      h1: 'Engajamento no Ponto de Venda: Como Converter Cupons Fiscais em Recompra, Ticket Médio e Dados LGPD.',
      ogImage: '/assets/images/editorial/blog-gamificacao-pdv-ticket-medio.jpg',
      ogImageAlt: 'Consumidor no caixa de loja contemporânea utilizando smartphone com interface luminosa para escanear cupom fiscal em terminal de PDV',
      searchIntent: 'Educacional e Tecnológica B2B (Mecânicas de engajamento no ponto de venda)',
      primaryKeyword: 'engajamento ponto de venda varejo',
      secondaryKeywords: [
        'como aumentar ticket médio com promoção',
        'lgpd em campanhas promocionais varejo'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Blog', path: '/blog/' },
        { name: 'Engajamento no PDV', path: '/blog/gamificacao-no-pdv-aumento-ticket-medio-engajamento/' }
      ]
    },
    '/blog/como-lojistas-lucram-no-natal-premiado/': {
      path: '/blog/como-lojistas-lucram-no-natal-premiado/',
      outputFile: 'blog/como-lojistas-lucram-no-natal-premiado/index.html',
      title: 'Natal Premiado: Estratégias para Lojistas Lucrarem Mais | PromoClicks',
      description:
        'Aprenda como pequenos e médios varejistas utilizam os planos do Natal Premiado para competir com grandes magazines e atrair fluxo qualificado de compras.',
      robots: 'index, follow',
      h1: 'Natal Premiado 2026: Estratégias Táticas para Lojistas Multiplicarem Vendas no Fim de Ano.',
      ogImage: '/assets/images/editorial/blog-natal-premiado-estrategia-lojistas.jpg',
      ogImageAlt: 'Ambiente refinado de boutique brasileira no período natalino com iluminação festiva dourada e caixas de presente elegantes',
      searchIntent: 'Comercial e Tática B2B (Estratégias de vendas de Natal para lojistas)',
      primaryKeyword: 'natal premiado lojistas como funciona',
      secondaryKeywords: [
        'estratégia vendas fim de ano comércio',
        'campanha coletiva natal varejo',
        'planos natal premiado promoclicks'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Blog', path: '/blog/' },
        { name: 'Estratégias Natal Premiado', path: '/blog/como-lojistas-lucram-no-natal-premiado/' }
      ]
    }
  }
};
