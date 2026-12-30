/**
 * PromoClicks — Configuração Centralizada de Marca, Conteúdo, Rotas e SEO
 * Fontes de autoridade:
 * 1. Manual de Marca PromoClicks (Documento 1)
 * 2. Estrutura Visual e Textualização (Documento 2) + Briefing Natal Premiado 2026
 */

import { NATAL_PREMIADO_2026 } from './campaignConfig.mjs';
import { CASE_ROUTES_MAP } from './casesConfig.mjs';
import { BLOG_ROUTES_MAP } from './blogConfig.mjs';
import { GLOSSARY_TERM_ROUTES_MAP, GLOSSARY_UPDATED_AT } from './glossaryConfig.mjs';
import { SPA_UPDATES_REVIEWED_AT } from './spaUpdatesConfig.mjs';

export const SITE_CONFIG = {
  brandName: 'PromoClicks',
  baseUrl: process.env.SITE_URL || 'https://promoclicks.com.br',
  campaignPortalUrl: NATAL_PREMIADO_2026.portalUrl,
  locale: 'pt-BR',
  socialInstagram: '@promoclicks.oficial',
  socialInstagramUrl: 'https://www.instagram.com/promoclicks.oficial/',
  // Página da empresa informada pelo proprietário; o perfil pessoal do CEO fica em ceo.linkedinUrl.
  socialLinkedinUrl: 'https://www.linkedin.com/company/promoclicks-brasil/',
  corporateAddress: {
    streetAddress: 'Alameda Afonso Schmidt, 264 - Sala 143, Santa Teresinha',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    postalCode: '02450-000',
    addressCountry: 'BR'
  },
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
    // Número comercial oficial confirmado pelo proprietário (+55 15 3247-1698).
    // Números 5511998765432 (placeholder), (31) 98409-5406 e 5511971596496 mantidos fora do fluxo ativo.
    whatsappCommercialVerified: '551532471698',
    whatsappCommercialDisplay: '+55 (15) 3247-1698',
    commercialPhoneTel: '+551532471698'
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
    { label: 'Na Mídia', path: '/na-midia/' },
    { label: 'Blog', path: '/blog/' },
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
        'Seu estabelecimento participa de uma promoção compartilhada legalizada. A estrutura jurídica, operacional e a premiação são compartilhadas entre as empresas participantes, com investimento menor que o próprio prêmio.',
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
        'As compras elegíveis (a partir de R$ 50,00 e seus múltiplos nas 14 empresas participantes) e o cadastro no portal oficial ocorrem de 01/12/2026 a 25/12/2026 (até às 23h59, horário de Brasília) em natalpremiado.promoclicks.com.br/novo-cadastro, conforme o Certificado de Autorização SPA/MF nº 04.054723/2026.'
    },
    {
      question: 'Qual é o prêmio e quando acontecem o sorteio e a apuração?',
      answer:
        'O prêmio principal é 1 Cartão Pré-Pago de R$ 1.000,00 sem função saque e/ou transferência (além de Prêmio Extra previsto em regulamento para empresa participante específica). A extração da Loteria Federal está prevista para 30/12/2026 e a apuração para 04/01/2027 às 18h00, com divulgação no portal oficial apenas após verificação e confirmação do contemplado.'
    },
    {
      question: 'Empresas ainda podem contratar campanhas coletivas ou exclusivas?',
      answer:
        'A adesão de empresas para a edição Natal Premiado 2026 já foi encerrada com 14 empresas participantes. Lojistas, redes e marcas podem solicitar proposta para próximas campanhas coletivas ou projetos exclusivos sob medida pelo formulário comercial.'
    }
  ],

  routes: {
    '/': {
      path: '/',
      outputFile: 'index.html',
      title: 'Promoções Comerciais e Sorteios Legalizados – PromoClicks',
      description:
        'Planeje uma promoção comercial regulamentada com a PromoClicks. Compare campanhas coletivas e exclusivas, conheça a plataforma e solicite uma proposta.',
      robots: 'index, follow',
      lastModified: '2026-12-30',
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
      lastModified: '2026-12-30',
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
    '/a-promoclicks-e-confiavel/': {
      path: '/a-promoclicks-e-confiavel/',
      outputFile: 'a-promoclicks-e-confiavel/index.html',
      title: 'A PromoClicks é Confiável? CNPJ e SPA/MF | PromoClicks',
      description:
        'Dados oficiais da PromoClicks (Big Data Helix Tecnologia, CNPJ 26.702.873/0001-30), Certificado SPA/MF nº 04.054723/2026, LGPD, imprensa e guia antigolpe.',
      robots: 'index, follow',
      lastModified: '2026-12-30',
      h1: 'A PromoClicks é confiável? Dados oficiais, CNPJ, SPA/MF e compliance.',
      searchIntent: 'Informacional / Verificação de Confiança e Entidade (GEO & Reputação)',
      primaryKeyword: 'A PromoClicks é confiável',
      secondaryKeywords: [
        'PromoClicks CNPJ',
        'Natal Premiado PromoClicks é verdade',
        'PromoClicks SPA MF certificado',
        'PromoClicks reclamação compliance'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'A PromoClicks é confiável?', path: '/a-promoclicks-e-confiavel/' }
      ]
    },
    '/servicos/': {
      path: '/servicos/',
      outputFile: 'servicos/index.html',
      title: 'Gestão de Campanhas Promocionais para Empresas – PromoClicks',
      description:
        'Compare formatos de campanhas promocionais, entregas jurídicas e responsabilidades operacionais entre ações coletivas compartilhadas e exclusivas sob medida.',
      robots: 'index, follow',
      lastModified: '2026-12-17',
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
      lastModified: '2026-12-17',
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
      title: 'Campanhas Exclusivas para Marcas e Indústrias – PromoClicks',
      description:
        'Projetos promocionais sob medida para marcas, redes e indústrias. Veja mecânicas, prazos de protocolo na SPA/MF e cases para solicitar orçamento.',
      robots: 'index, follow',
      lastModified: '2026-12-17',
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
      title: 'Validação de Cupom Fiscal e Dados Promocionais – PromoClicks',
      description:
        'Distinga visitas, cadastros consentidos (LGPD) e compras fiscais válidas. Transforme registros promocionais em leitura operacional para recompra.',
      robots: 'index, follow',
      lastModified: '2026-12-17',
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
      title: 'Calculadora de ROI e Planos de Promoção | PromoClicks',
      description:
        'Simule o ROI de uma campanha promocional por segmento e compare os quatro planos PromoClicks: R$ 499 no avulso e até R$ 199/mês no pacote de 12 meses.',
      robots: 'index, follow',
      lastModified: '2026-12-28',
      h1: 'Calculadora de ROI e planos para campanhas promocionais no varejo',
      searchIntent: 'Comercial e Ferramenta B2B (Simulação de retorno estimado por segmento e premissas editáveis)',
      primaryKeyword: 'calculadora de roi campanha promocional varejo',
      secondaryKeywords: [
        'simulador de retorno promoção comercial',
        'aumento de ticket médio varejo calculadora',
        'roi campanha coletiva PromoClicks',
        'quanto custa uma promoção comercial',
        'planos e preços PromoClicks'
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
      title: 'Natal Premiado 2026: Regras e Participação – PromoClicks',
      description:
        'Natal Premiado 2026 (Certificado SPA/MF nº 04.054723/2026): 14 empresas participantes, compras elegíveis até 25/12/2026 às 23h59 e acesso ao portal oficial.',
      robots: 'index, follow',
      lastModified: '2026-12-17',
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
        'Conheça o método operacional e os resultados documentados da PromoClicks em campanhas para Urbano Alimentos, Ultrafarma, SIG Combibloc e outras marcas.',
      robots: 'index, follow',
      lastModified: '2026-12-17',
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
    ...CASE_ROUTES_MAP,
    '/na-midia/': {
      path: '/na-midia/',
      outputFile: 'na-midia/index.html',
      title: 'PromoClicks na Mídia | Reportagens e Imprensa',
      description:
        'Confira reportagens sobre a PromoClicks no O Vigilante Online e Araraquara News sobre campanhas promocionais regulamentadas pela SPA/MF para PMEs.',
      robots: 'index, follow',
      lastModified: '2026-12-14',
      ogImage: '/assets/images/editorial/quem-somos-governanca-estrategia-dados-1200w.webp',
      ogImageAlt: 'PromoClicks na mídia — reportagens e entrevistas sobre campanhas promocionais regulamentadas',
      h1: 'PromoClicks na Mídia: nossa presença na imprensa brasileira',
      searchIntent: 'Institucional e Prova Social de Imprensa (Reportagens, entrevistas e cobertura editorial)',
      primaryKeyword: 'PromoClicks na mídia',
      secondaryKeywords: [
        'PromoClicks O Vigilante Online',
        'PromoClicks Araraquara News',
        'campanhas promocionais PMEs imprensa'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Na Mídia', path: '/na-midia/' }
      ]
    },
    '/participe/': {
      path: '/participe/',
      outputFile: 'participe/index.html',
      title: 'Como participar das promoções da PromoClicks',
      description:
        'Passo a passo para consumidores cadastrarem cupons do Natal Premiado 2026 (SPA/MF nº 04.054723/2026) no portal oficial e guia para empresas.',
      robots: 'index, follow',
      lastModified: '2026-12-17',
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
        'Solicite uma proposta de campanha promocional coletiva ou exclusiva para sua empresa ou acesse os canais oficiais de suporte ao consumidor da PromoClicks.',
      robots: 'index, follow',
      lastModified: '2026-12-30',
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
    '/links/': {
      path: '/links/',
      outputFile: 'links/index.html',
      standaloneBio: true,
      title: 'Links Oficiais PromoClicks | Promoções Regulamentadas SPA/MF',
      description:
        'Acesse os canais oficiais da PromoClicks: cadastro de compras do Natal Premiado 2026, WhatsApp comercial, calculadora de ROI, portfólio de 22 cases e blog.',
      robots: 'index, follow',
      lastModified: '2026-12-30',
      h1: 'PromoClicks — Links Oficiais',
      searchIntent: 'Navegacional Social / Link na Bio (Acesso rápido aos canais, soluções, cases e portais oficiais)',
      primaryKeyword: 'links oficiais PromoClicks',
      secondaryKeywords: [
        'link na bio PromoClicks',
        'WhatsApp comercial PromoClicks',
        'Natal Premiado 2026',
        'calculadora ROI promoções'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Links Oficiais', path: '/links/' }
      ]
    },
    '/blog/autor/roberto-okada/': {
      path: '/blog/autor/roberto-okada/',
      outputFile: 'blog/autor/roberto-okada/index.html',
      title: 'Roberto Okada — Fundador, CEO e Autor | PromoClicks',
      description:
        'Conheça Roberto Okada, fundador e CEO da PromoClicks (Big Data Helix Tecnologia). Especialista em promoções comerciais legalizadas SPA/MF, Big Data e varejo.',
      robots: 'index, follow',
      lastModified: '2026-12-15',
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
      title: 'Política de Privacidade e Dados (LGPD) | PromoClicks',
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
      title: 'Regulamento Oficial — Natal Premiado 2026 | PromoClicks',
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
    },
    '/blog/': {
      path: '/blog/',
      outputFile: 'blog/index.html',
      title: 'Blog de Inteligência Promocional e Varejo | PromoClicks',
      description:
        'Artigos estratégicos sobre SPA/MF, campanhas coletivas e comunitárias, psicologia dos jogos, adimplência premiada e aplicações por segmento.',
      robots: 'index, follow',
      lastModified: '2026-12-17',
      h1: 'Inteligência Promocional, Compliance SPA/MF e Estratégia de Varejo.',
      ogImage: '/assets/images/editorial/blog-regulamentacao-spa-compliance.jpg',
      ogImageAlt: 'Central de inteligência promocional e compliance regulatório SPA/MF da PromoClicks',
      searchIntent: 'Informativa e Educacional B2B (Estratégias de trade marketing e promoções comerciais)',
      primaryKeyword: 'blog de inteligência promocional para varejo',
      secondaryKeywords: [
        'o que é secretaria de prêmios e apostas',
        'campanhas coletivas e comunitárias varejo',
        'adimplência premiada SPA MF'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Blog', path: '/blog/' }
      ]
    },
    ...BLOG_ROUTES_MAP,
    '/atualizacoes-spa-mf/': {
      path: '/atualizacoes-spa-mf/',
      outputFile: 'atualizacoes-spa-mf/index.html',
      title: 'Atualizações da SPA/MF: Leis e Portarias | PromoClicks',
      description:
        'Central de leis, decretos e portarias da SPA/MF com link oficial: o que vale para promoções comerciais (Lei 5.768/71) e o que é regra de apostas de quota fixa.',
      robots: 'index, follow',
      lastModified: SPA_UPDATES_REVIEWED_AT,
      h1: 'Atualizações da SPA/MF: leis, decretos e portarias com fonte oficial.',
      ogImageAlt: 'Central de atualizações da SPA/MF da PromoClicks, com leis, decretos e portarias de promoções comerciais',
      searchIntent: 'Informacional / Consulta regulatória (normas da SPA/MF para promoções comerciais e distinção de apostas)',
      primaryKeyword: 'portarias SPA MF promoção comercial',
      secondaryKeywords: [
        'qual portaria regula promoções comerciais',
        'Portaria SEAE/ME 7.638/2022',
        'Portaria MF 41/2008 revogada',
        'legislação SPA MF atualizada',
        'diferença entre bets e promoção comercial'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Atualizações da SPA/MF', path: '/atualizacoes-spa-mf/' }
      ]
    },
    '/glossario/': {
      path: '/glossario/',
      outputFile: 'glossario/index.html',
      title: 'Glossário de Promoções Comerciais e SPA/MF | PromoClicks',
      description:
        'Glossário completo com 20 termos aprofundados sobre SPA/MF, Lei nº 5.768/71, SCPC, taxa GRU, campanhas coletivas, comunitárias, adimplência premiada e LGPD.',
      robots: 'index, follow',
      lastModified: GLOSSARY_UPDATED_AT,
      h1: 'Glossário de Promoções Comerciais, SPA/MF e Estratégia Promocional.',
      ogImage: '/assets/images/editorial/quem-somos-governanca-estrategia-dados.jpg',
      ogImageAlt: 'Glossário oficial da PromoClicks sobre legislação SPA/MF e estratégia promocional',
      searchIntent: 'Definição de Entidades para SERP (Glossário regulatório SPA/MF e promoções)',
      primaryKeyword: 'glossário promoção comercial SPA MF',
      secondaryKeywords: [
        'o que é certificado de autorização SPA MF',
        'o que é SCPC promoção comercial',
        'entidades Lei 5768 71'
      ],
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Blog', path: '/blog/' },
        { name: 'Glossário Promocional', path: '/glossario/' }
      ]
    },
    ...GLOSSARY_TERM_ROUTES_MAP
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

  inactiveRoutes: {}
};

export function getCommercialWhatsappUrl(
  message = 'Olá! Quero saber mais sobre o mês grátis de teste da PromoClicks em Janeiro.'
) {
  const phone = SITE_CONFIG.channels.whatsappCommercialVerified;
  if (!phone) return '/contato/';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function getOgSlugForRoute(routePath) {
  if (!routePath || routePath === '/') return 'home';
  if (routePath === '/404.html') return '404';
  return routePath.replace(/^\/+|\/+$/g, '').replace(/\//g, '--');
}

export function getUniqueOgImageForRoute(routePath) {
  return `/assets/images/og/og-${getOgSlugForRoute(routePath)}.jpg`;
}
