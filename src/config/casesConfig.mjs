/**
 * PromoClicks — Catálogo Estruturado dos 12 Cases Individuais por Marca
 * Centraliza metadados SEO, rotas, evidências operacionais e limites metodológicos.
 */

export const CASES_CATALOG = [
  {
    slug: 'urbano-alimentos',
    clientId: 'urbano',
    brandName: 'Urbano Alimentos',
    segment: 'Bens de Consumo & Alimentação',
    badgeLabel: 'Case 01 · Bens de Consumo & Alimentos · Janela de 3 Meses',
    logoImage: '/assets/images/clients/logo-urbano-v2.webp',
    logoWidth: 174,
    logoHeight: 76,
    heroImageSlug: 'cases-sucesso-crescimento-comercial',
    heroImageAlt: 'Operação promocional nacional Urbano Alimentos operada pela PromoClicks',
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: 'Case Urbano Alimentos: Campanha Nacional 3 Meses – PromoClicks',
    description:
      'Detalhes operacionais do case Urbano Alimentos: desafio, execução digital em 3 meses, 180 mil usuários únicos, 91 mil cadastros e metodologia.',
    h1: 'Case Urbano Alimentos: 180 mil usuários únicos e 91 mil cadastros em 3 meses.',
    lead: 'Campanha promocional nacional estruturada para a <strong>Urbano Alimentos</strong> com foco em alcance digital, engajamento em transmissões ao vivo e captação de participantes com comprovação fiscal.',
    primaryKeyword: 'case Urbano Alimentos campanha promocional',
    secondaryKeywords: ['campanha promocional nacional alimentos', 'campanhas exclusivas PromoClicks'],
    featuredMetrics: [
      { label: 'Janela observada', value: '3 meses', note: 'Operação nacional contínua em período de restrições' },
      { label: 'Alcance digital', value: '180 mil', note: 'Usuários únicos no ambiente oficial da campanha' },
      { label: 'Participação', value: '91 mil', note: 'Cadastros concluídos com consentimento LGPD' }
    ],
    challengeTitle: 'Operação remota em grande escala',
    challengeItems: [
      '<strong>Desafio:</strong> realizar uma promoção comercial de alcance nacional durante o período de restrições da pandemia de COVID-19.',
      '<strong>Período de referência:</strong> janela operacional de 3 meses.',
      '<strong>Execução:</strong> integração do ambiente digital de cadastro com ativações de mídia, lives e transmissões digitais para orientar os consumidores ao registro online.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Totais comprovados e escopo de leitura',
    evidenceItems: [
      '<strong>Usuários únicos registrados:</strong> 180 mil usuários únicos no ambiente digital ao longo de 3 meses.',
      '<strong>Cadastros concluídos:</strong> 91 mil cadastros de participação no período.',
      '<strong>Limites metodológicos:</strong> usuários únicos e cadastros correspondem a camadas distintas do funil; não é publicada uma taxa percentual única sem detalhamento de base e critérios de sessões por usuário.'
    ],
    markdownSummary:
      'Janela observada de 3 meses com 180 mil usuários únicos no ambiente digital e 91 mil cadastros concluídos (serviço: Campanhas Exclusivas).'
  },
  {
    slug: 'ultrafarma',
    clientId: 'ultrafarma',
    brandName: 'Ultrafarma',
    segment: 'Varejo Farmacêutico & E-commerce',
    badgeLabel: 'Case 02 · Varejo Farmacêutico · Janela de 3 Meses',
    logoImage: '/assets/images/clients/logo-ultrafarma-v2.webp',
    logoWidth: 312,
    logoHeight: 76,
    heroImageSlug: 'cases-sucesso-crescimento-comercial',
    heroImageAlt: 'Campanha gamificada Ultrafarma com roleta digital operada pela PromoClicks',
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: 'Case Ultrafarma: Roleta Digital e Cadastros – PromoClicks',
    description:
      'Como a campanha gamificada para a Ultrafarma registrou 163 mil acessos e 101 mil clientes cadastrados em 3 meses, com distinção clara de métricas.',
    h1: 'Case Ultrafarma: 163 mil acessos e 101 mil clientes cadastrados com roleta digital.',
    lead: 'Operação gamificada estruturada para a <strong>Ultrafarma</strong> conectando o fluxo digital de compras a uma mecânica de roleta digital interativa e cadastro de participantes.',
    primaryKeyword: 'case Ultrafarma campanha promocional gamificada',
    secondaryKeywords: ['roleta digital promoção varejo', 'campanhas exclusivas varejo farmacêutico'],
    featuredMetrics: [
      { label: 'Mecânica ativa', value: 'Roleta Digital', note: 'Gamificação interativa integrada ao fluxo promocional' },
      { label: 'Tráfego registrado', value: '163 mil', note: 'Acessos ao ambiente digital da ação em 3 meses' },
      { label: 'Base cadastrada', value: '101 mil', note: 'Clientes participantes cadastrados na campanha' }
    ],
    challengeTitle: 'Gamificação aplicada ao varejo digital',
    challengeItems: [
      '<strong>Desafio:</strong> ampliar a participação promocional e o engajamento dos consumidores nos canais digitais de compra.',
      '<strong>Período de referência:</strong> janela operacional de 3 meses.',
      '<strong>Execução:</strong> implementação de roleta digital interativa integrada à jornada de cadastro e verificação de participação.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Acessos e cadastros separados',
    evidenceItems: [
      '<strong>Acessos registrados:</strong> 163 mil acessos ao ambiente digital da ação em 3 meses.',
      '<strong>Clientes cadastrados:</strong> 101 mil participantes cadastrados na mesma janela de 3 meses.',
      '<strong>Limites metodológicos:</strong> acessos refletem eventos de tráfego e não se confundem com usuários únicos ou pedidos faturados; variações percentuais de vendas dependem de conciliação interna de base, período comparativo e canal.'
    ],
    markdownSummary:
      'Janela observada de 3 meses com roleta digital interativa, 163 mil acessos ao ambiente digital e 101 mil clientes cadastrados.'
  },
  {
    slug: 'sig-combibloc',
    clientId: 'sig',
    brandName: 'SIG Combibloc',
    segment: 'Embalagens Assépticas & B2B',
    badgeLabel: 'Case 03 · Embalagens & Indústria · Inovação Tecnológica',
    logoImage: '/assets/images/clients/logo-sig-v2.webp',
    logoWidth: 116,
    logoHeight: 76,
    heroImageSlug: 'servicos-dados-analytics-varejo',
    heroImageAlt: 'Integração tecnológica e rastreamento unitário SIG Combibloc e PromoClicks',
    serviceName: 'Inteligência de Dados',
    servicePath: '/servicos/inteligencia-de-dados/',
    title: 'Case SIG Combibloc: Rastreamento Unitário – PromoClicks',
    description:
      'Case SIG Combibloc: arquitetura promocional integrada ao rastreamento da cadeia produtiva ponta a ponta e captura estruturada de dados.',
    h1: 'Case SIG Combibloc: promoção conectada ao rastreamento unitário na cadeia produtiva.',
    lead: 'Arquitetura tecnológica da PromoClicks integrada ao sistema de códigos únicos da <strong>SIG Combibloc</strong> para rastreamento unitário de embalagens longa vida em ação promocional.',
    primaryKeyword: 'case SIG Combibloc rastreamento promocional',
    secondaryKeywords: ['rastreamento unitário embalagens promoção', 'inteligência de dados indústria'],
    featuredMetrics: [
      { label: 'Integração', value: 'Código Único', note: 'Leitura individual de embalagens na cadeia produtiva' },
      { label: 'Antifraude', value: 'Ponta a Ponta', note: 'Prevenção a duplicidade e validação em tempo real' },
      { label: 'Conformidade', value: 'LGPD + SPA', note: 'Captura estruturada com governança regulatória' }
    ],
    challengeTitle: 'Integração promocional na cadeia produtiva',
    challengeItems: [
      '<strong>Desafio:</strong> viabilizar uma promoção conectada à tecnologia SIG de rastreamento individual de embalagens longa vida, do mercado até a casa do consumidor.',
      '<strong>Execução:</strong> adaptações na plataforma PromoClicks para recepção, validação e prevenção a duplicidade dos códigos únicos de embalagem.',
      '<strong>Serviço associado:</strong> <a href="/servicos/inteligencia-de-dados/" style="text-decoration: underline;">Inteligência de Dados e Validação</a>.'
    ],
    evidenceTitle: 'Entregas documentadas e governança',
    evidenceItems: [
      '<strong>Evidências observadas:</strong> validação operacional ponta a ponta de códigos unitários e captura estruturada de registros de participação ao longo da cadeia.',
      '<strong>Limites metodológicos:</strong> por acordo industrial, não são publicados volumes absolutos de embalagens nem faturamento do cliente sem autorização documental específica.'
    ],
    markdownSummary:
      'Rastreamento unitário na cadeia produtiva de embalagens longa vida integrado à validação de códigos únicos na plataforma PromoClicks.'
  },
  {
    slug: 'loreal-paris',
    clientId: 'loreal',
    brandName: "L'Oréal Paris",
    segment: 'Cosméticos & Beleza Global',
    badgeLabel: 'Case 04 · Cosméticos & Beleza Global',
    logoImage: '/assets/images/clients/logo-loreal-v2.webp',
    logoWidth: 283,
    logoHeight: 76,
    heroImageSlug: 'servicos-exclusivas-flagship-store',
    heroImageAlt: "Ambiente de marca de beleza com ativação promocional exclusiva operada para L'Oréal Paris",
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: "Case L'Oréal Paris: Engajamento Promocional – PromoClicks",
    description:
      "Operação promocional regulamentada SPA/MF para L'Oréal Paris com identidade dedicada, mecânica refinada e captura qualificada de participantes.",
    h1: "Case L'Oréal Paris: engajamento de consumidores com mecânica exclusiva e conformidade SPA/MF.",
    lead: "Arquitetura promocional dedicada para a <strong>L'Oréal Paris</strong>, combinando posicionamento premium de marca, jornada mobile fluida e gestão documental perante a Secretaria de Prêmios e Apostas.",
    primaryKeyword: "case L'Oréal Paris promoção comercial",
    secondaryKeywords: ['promoção cosméticos regulamentada SPA/MF', 'campanha exclusiva beleza'],
    featuredMetrics: [
      { label: 'Setor', value: 'Beleza Global', note: 'Jornada digital alinhada ao guia visual da marca' },
      { label: 'Mecânica', value: 'Exclusiva', note: 'Fluxo de premiação refinado para sell-out e marca' },
      { label: 'Governança', value: 'SPA/MF + LGPD', note: 'Regulamento, apuração e consentimento auditáveis' }
    ],
    challengeTitle: 'Experiência refinada de marca com controle regulatório',
    challengeItems: [
      '<strong>Objetivo operacional:</strong> engajar consumidoras no varejo físico e digital preservando integralmente os padrões visuais e editoriais da marca.',
      '<strong>Execução PromoClicks:</strong> desenvolvimento de hotsite responsivo dedicado, fluxo ágil de envio de comprovantes fiscais e verificação automatizada contra duplicidades.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Escopo atendido e transparência comercial',
    evidenceItems: [
      '<strong>Operação realizada:</strong> condução ponta a ponta de ambiente promocional, validação de comprovantes participantes e suporte jurídico-regulatório.',
      '<strong>Governança de divulgação:</strong> métricas volumétricas de sell-out, acessos e investimento permanecem confidenciais sob acordo comercial com o anunciante.'
    ],
    markdownSummary:
      "Operação promocional exclusiva para L'Oréal Paris no setor de cosméticos com jornada mobile dedicada e governança regulatória SPA/MF."
  },
  {
    slug: 'seara',
    clientId: 'seara',
    brandName: 'Seara',
    segment: 'Alimentos & Proteínas de Consumo',
    badgeLabel: 'Case 05 · Alimentos & Varejo Nacional',
    logoImage: '/assets/images/clients/logo-seara-v2.webp',
    logoWidth: 123,
    logoHeight: 76,
    heroImageSlug: 'blog-gamificacao-pdv-ticket-medio',
    heroImageAlt: 'Consumidor realizando compra e cadastro promocional no ponto de venda para indústria alimentícia Seara',
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: 'Case Seara: Ativação Promocional no PDV – PromoClicks',
    description:
      'Operação promocional para Seara orientada a giro no ponto de venda, validação de comprovantes fiscais e conformidade perante a SPA/MF.',
    h1: 'Case Seara: ativação promocional orientada ao giro de produtos no ponto de venda.',
    lead: 'Estrutura promocional de varejo alimentar para a <strong>Seara</strong>, conectando estímulos de compra no PDV à plataforma digital PromoClicks de cadastro rápido e validação antifraude.',
    primaryKeyword: 'case Seara promoção no ponto de venda',
    secondaryKeywords: ['promoção indústria alimentos PDV', 'validação cupom fiscal bens de consumo'],
    featuredMetrics: [
      { label: 'Canal', value: 'Varejo & PDV', note: 'Incentivo direto à escolha da marca na gôndola' },
      { label: 'Validação', value: 'Cupom Fiscal', note: 'Checagem estruturada de comprovantes e produtos' },
      { label: 'Governança', value: '100% Legal', note: 'Operação respaldada conforme Lei nº 5.768/71' }
    ],
    challengeTitle: 'Conversão no checkout de supermercados e atacarejos',
    challengeItems: [
      '<strong>Objetivo operacional:</strong> estimular a preferência pela linha participante no momento da decisão de compra em canais alimentares.',
      '<strong>Execução PromoClicks:</strong> captura simplificada de comprovantes via celular, sem necessidade de instalação de aplicativos pelo consumidor.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Entregáveis e política de confidencialidade',
    evidenceItems: [
      '<strong>Operação realizada:</strong> infraestrutura de cadastro mobile, regras de participação claras e controle de integridade documental dos comprovantes.',
      '<strong>Governança de divulgação:</strong> totais absolutos de notas cadastradas e variações de sell-out não são publicados sem autorização expressa do cliente.'
    ],
    markdownSummary:
      'Ativação promocional no ponto de venda para a Seara com validação digital de comprovantes fiscais e conformidade legal.'
  },
  {
    slug: 'broto-legal',
    clientId: 'broto-legal',
    brandName: 'Broto Legal',
    segment: 'Alimentos & Grãos Nobres',
    badgeLabel: 'Case 06 · Alimentos & Grãos Essenciais',
    logoImage: '/assets/images/clients/logo-broto-legal-v2.webp',
    logoWidth: 108,
    logoHeight: 76,
    heroImageSlug: 'servicos-coletivas-comercio-local',
    heroImageAlt: 'Operação promocional no varejo alimentar para marca de grãos essenciais Broto Legal',
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: 'Case Broto Legal: Promoção no Varejo Alimentar – PromoClicks',
    description:
      'Estrutura promocional para Broto Legal com estímulo à recorrência de compra no varejo alimentar, cadastro mobile e respaldo jurídico SPA/MF.',
    h1: 'Case Broto Legal: incentivo à compra e fidelização na categoria de alimentos essenciais.',
    lead: 'Campanha promocional desenhada para a <strong>Broto Legal</strong> com foco em destacar itens de giro diário no supermercado, incentivando recompra e captura qualificada de participantes.',
    primaryKeyword: 'case Broto Legal campanha promocional',
    secondaryKeywords: ['promoção supermercado alimentos', 'fidelização consumidores varejo alimentar'],
    featuredMetrics: [
      { label: 'Categoria', value: 'Alimentos Base', note: 'Estímulo de preferência e giro contínuo em loja' },
      { label: 'Acesso B2C', value: 'Mobile Web', note: 'Participação rápida por QR Code ou link direto' },
      { label: 'Auditoria', value: 'Antifraude', note: 'Prevenção à duplicidade por chave de nota fiscal' }
    ],
    challengeTitle: 'Diferenciação em categoria de alta recorrência',
    challengeItems: [
      '<strong>Objetivo operacional:</strong> criar um benefício concreto no ponto de venda para estimular a escolha dos produtos participantes em cestas recorrentes.',
      '<strong>Execução PromoClicks:</strong> hotsite responsivo de baixa fricção com leitura clara de regulamento e geração auditável de participações.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Escopo operacional e limites de divulgação',
    evidenceItems: [
      '<strong>Operação realizada:</strong> entrega tecnológica e regulatória completa para participação de consumidores no varejo alimentar.',
      '<strong>Governança de divulgação:</strong> dados internos de volume de vendas e base participante seguem sob sigilo comercial contratual.'
    ],
    markdownSummary:
      'Campanha de aceleração e fidelização no varejo alimentar para a Broto Legal com jornada mobile simplificada e auditoria fiscal.'
  },
  {
    slug: 'quata-alimentos',
    clientId: 'quata',
    brandName: 'Quatá Alimentos',
    segment: 'Laticínios & Derivados',
    badgeLabel: 'Case 07 · Laticínios & Grande Varejo',
    logoImage: '/assets/images/clients/logo-quata-v2.webp',
    logoWidth: 169,
    logoHeight: 76,
    heroImageSlug: 'servicos-ecossistema-campanhas-varejo',
    heroImageAlt: 'Corredor de supermercado representando ativação promocional para Quatá Alimentos',
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: 'Case Quatá Alimentos: Campanhas de Giro no Varejo – PromoClicks',
    description:
      'Arquitetura promocional para Quatá Alimentos com mecânicas de premiação voltadas ao giro de laticínios no grande varejo e conformidade SPA/MF.',
    h1: 'Case Quatá Alimentos: mecânicas de premiação para acelerar o giro no varejo lácteo.',
    lead: 'Projeto promocional operado pela PromoClicks para a <strong>Quatá Alimentos</strong>, integrando comunicação de gôndola e cadastro digital seguro para apoiar a saída de mix no varejo.',
    primaryKeyword: 'case Quatá Alimentos promoção laticínios',
    secondaryKeywords: ['promoção laticínios supermercados', 'mecânica de sorteio bens de consumo'],
    featuredMetrics: [
      { label: 'Foco', value: 'Sell-Out Lácteo', note: 'Atração de compradores no autosserviço alimentar' },
      { label: 'Plataforma', value: 'QR Code + Web', note: 'Cadastro guiado do comprovante fiscal pelo celular' },
      { label: 'Compliance', value: 'SPA / MF', note: 'Estrutura alinhada às exigências de sorteios oficiais' }
    ],
    challengeTitle: 'Agilidade promocional em mix diversificado de laticínios',
    challengeItems: [
      '<strong>Objetivo operacional:</strong> incentivar a experimentação e a recompra de produtos lácteos nas redes supermercadistas parceiras.',
      '<strong>Execução PromoClicks:</strong> motor de recebimento e validação de comprovantes preparado para múltiplos SKUs participantes em regulamento.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Escopo atendido e sigilo de indicadores',
    evidenceItems: [
      '<strong>Operação realizada:</strong> sustentação tecnológica do ambiente de participação, tratamento LGPD e geração de relatórios de campanha.',
      '<strong>Governança de divulgação:</strong> resultados internos de giro de estoque e faturamento pertencem exclusivamente à promotora.'
    ],
    markdownSummary:
      'Operação promocional no grande varejo para a Quatá Alimentos com validação multi-SKU de comprovantes e governança SPA/MF.'
  },
  {
    slug: 'tcl',
    clientId: 'tcl',
    brandName: 'TCL',
    segment: 'Eletrônicos & Tecnologia Global',
    badgeLabel: 'Case 08 · Eletrônicos & Tecnologia Global',
    logoImage: '/assets/images/clients/logo-tcl-v2.webp',
    logoWidth: 135,
    logoHeight: 76,
    heroImageSlug: 'servicos-exclusivas-flagship-store',
    heroImageAlt: 'Loja de eletrônicos de alto padrão com campanha promocional operada para a marca global TCL',
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: 'Case TCL: Ativação no Varejo de Eletrônicos – PromoClicks',
    description:
      'Operação promocional para a marca global TCL no varejo de eletroeletrônicos com auditoria de notas fiscais de alto ticket e conformidade SPA/MF.',
    h1: 'Case TCL: campanhas de ativação e incentivo a vendas no varejo eletroeletrônico.',
    lead: 'Estruturação promocional de alta confiabilidade para a <strong>TCL</strong>, preparada para validar compras de ticket elevado em redes varejistas e e-commerces de tecnologia em todo o Brasil.',
    primaryKeyword: 'case TCL promoção comercial eletrônicos',
    secondaryKeywords: ['promoção varejo eletroeletrônicos', 'validação nota fiscal alto ticket'],
    featuredMetrics: [
      { label: 'Segmento', value: 'Eletroeletrônicos', note: 'Operação nacional para produtos de alto valor agregado' },
      { label: 'Auditoria', value: 'Notas de Alto Ticket', note: 'Rigor documental e verificação contra duplicidade' },
      { label: 'Segurança', value: 'SPA/MF + LGPD', note: 'Proteção jurídica integral para marca e varejistas' }
    ],
    challengeTitle: 'Rigor antifraude em compras de eletroeletrônicos',
    challengeItems: [
      '<strong>Objetivo operacional:</strong> impulsionar vendas de linhas estratégicas em varejistas físicos e digitais com alto nível de segurança na validação documental.',
      '<strong>Execução PromoClicks:</strong> plataforma adaptada para comprovação de modelos elegíveis, controle de chaves fiscais e atendimento transparente ao consumidor.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Condução operacional e privacidade comercial',
    evidenceItems: [
      '<strong>Operação realizada:</strong> entrega do ambiente digital de cadastro, verificação de elegibilidade de compras e organização de dados com consentimento LGPD.',
      '<strong>Governança de divulgação:</strong> volumes de vendas por linha de produto e métricas financeiras seguem protegidos por confidencialidade empresarial.'
    ],
    markdownSummary:
      'Campanha exclusiva para a marca global TCL no varejo eletroeletrônico com auditoria documental para notas fiscais de alto ticket.'
  },
  {
    slug: 'sococo',
    clientId: 'sococo',
    brandName: 'Sococo',
    segment: 'Alimentos & Derivados de Coco',
    badgeLabel: 'Case 09 · Alimentos & Autosserviço',
    logoImage: '/assets/images/clients/logo-sococo-v2.webp',
    logoWidth: 273,
    logoHeight: 76,
    heroImageSlug: 'blog-gamificacao-pdv-ticket-medio',
    heroImageAlt: 'Participação promocional de consumidores em canal de autosserviço para a Sococo',
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: 'Case Sococo: Engajamento no Autosserviço – PromoClicks',
    description:
      'Campanha promocional operada para a Sococo com foco em engajamento de consumidores no autosserviço, cadastro mobile ágil e conformidade legal.',
    h1: 'Case Sococo: engajamento de consumidores e aceleração de giro nos canais de autosserviço.',
    lead: 'Solução promocional conduzida para a <strong>Sococo</strong> para aproximar a marca do consumidor final nas compras de supermercado, unindo comunicação de incentivo e cadastro simples pelo celular.',
    primaryKeyword: 'case Sococo campanha promocional alimentos',
    secondaryKeywords: ['promoção autosserviço alimentos', 'cadastro cupom fiscal mobile'],
    featuredMetrics: [
      { label: 'Presença', value: 'Autosserviço', note: 'Ativação direta na jornada de compra em supermercados' },
      { label: 'Experiência', value: 'Sem App', note: 'Registro web mobile direto por navegador' },
      { label: 'Auditoria', value: 'LGPD + SPA', note: 'Validação de comprovantes e gestão documental' }
    ],
    challengeTitle: 'Engajamento direto do shopper na compra cotidiana',
    challengeItems: [
      '<strong>Objetivo operacional:</strong> estimular maior adesão do shopper nos pontos de venda alimentares por meio de mecânica de fácil compreensão.',
      '<strong>Execução PromoClicks:</strong> fluxo de cadastro objetivo, validação eletrônica dos comprovantes fiscais e acompanhamento gerencial de participações.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Entregáveis e escopo de confidencialidade',
    evidenceItems: [
      '<strong>Operação realizada:</strong> suporte tecnológico integral de captura, prevenção à duplicidade e organização analítica de registros consentidos.',
      '<strong>Governança de divulgação:</strong> totais comerciais de volume e share por região são mantidos sob sigilo contratual.'
    ],
    markdownSummary:
      'Ativação promocional para a Sococo nos canais de autosserviço alimentar com cadastro mobile sem aplicativo.'
  },
  {
    slug: 'sicoob',
    clientId: 'sicoob',
    brandName: 'Sicoob',
    segment: 'Sistema Financeiro Cooperativo',
    badgeLabel: 'Case 10 · Sistema Financeiro Cooperativo',
    logoImage: '/assets/images/clients/logo-sicoob-v2.webp',
    logoWidth: 257,
    logoHeight: 76,
    heroImageSlug: 'quem-somos-governanca-estrategia-dados',
    heroImageAlt: 'Governança regulatória e tecnologia promocional aplicada ao sistema cooperativo Sicoob',
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: 'Case Sicoob: Campanhas de Incentivo Financeiro – PromoClicks',
    description:
      'Estrutura promocional conduzida para o Sicoob com alto rigor de governança, LGPD e conformidade regulatória para engajamento de cooperados.',
    h1: 'Case Sicoob: ações de incentivo, fidelização de cooperados e governança de alto rigor.',
    lead: 'Operação promocional apoiada pela <strong>PromoClicks</strong> para iniciativas ligadas ao ecossistema <strong>Sicoob</strong>, atendendo às exigências de segurança da informação, compliance regulatório e clareza para participantes.',
    primaryKeyword: 'case Sicoob promoção comercial cooperados',
    secondaryKeywords: ['promoção instituições financeiras cooperativas', 'compliance SPA LGPD finanças'],
    featuredMetrics: [
      { label: 'Público', value: 'Cooperados', note: 'Mecânicas de relacionamento e incentivo à adesão' },
      { label: 'Segurança', value: 'LGPD Estrita', note: 'Tratamento rigoroso de dados pessoais e consentimento' },
      { label: 'Compliance', value: 'SPA / MF', note: 'Alinhamento completo à legislação de premiações' }
    ],
    challengeTitle: 'Requisitos elevados de conformidade e transparência institucional',
    challengeItems: [
      '<strong>Objetivo operacional:</strong> viabilizar campanhas promocionais e de incentivo alinhadas às práticas de compliance de instituições financeiras cooperativas.',
      '<strong>Execução PromoClicks:</strong> arquitetura auditável de registro e validação de elegibilidade com rastreabilidade operacional e transparência nas regras.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Governança e sigilo bancário/comercial',
    evidenceItems: [
      '<strong>Operação realizada:</strong> condução tecnológica com controles de segurança, transparência de regulamento e apuração estruturada.',
      '<strong>Governança de divulgação:</strong> quantitativos de cooperados, contratos e transações financeiras permanecem estritamente confidenciais.'
    ],
    markdownSummary:
      'Campanhas de relacionamento e incentivo no ecossistema Sicoob com rigor regulatório SPA/MF e segurança de dados LGPD.'
  },
  {
    slug: 'instituto-galo',
    clientId: 'instituto-galo',
    brandName: 'Instituto Galo',
    segment: 'Iniciativas Sociais & Cidadania',
    badgeLabel: 'Case 11 · Impacto Social & Cidadania',
    logoImage: '/assets/images/clients/logo-instituto-galo-v2.webp',
    logoWidth: 67,
    logoHeight: 76,
    heroImageSlug: 'blog-regulamentacao-spa-compliance',
    heroImageAlt: 'Conformidade documental e transparência em campanhas operadas para o Instituto Galo',
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: 'Case Instituto Galo: Mobilização Transparente – PromoClicks',
    description:
      'Operação promocional para o Instituto Galo com transparência integral, auditoria documental perante a SPA/MF e mobilização de apoiadores.',
    h1: 'Case Instituto Galo: mecânicas transparentes e mobilização social com auditoria integral.',
    lead: 'Estrutura promocional operada pela PromoClicks para o <strong>Instituto Galo</strong>, assegurando clareza pública nas regras de participação, tecnologia acessível e respaldo completo para ações de impacto social.',
    primaryKeyword: 'case Instituto Galo campanha promocional',
    secondaryKeywords: ['promoção comercial impacto social auditada', 'transparência SPA Loteria Federal'],
    featuredMetrics: [
      { label: 'Propósito', value: 'Impacto Social', note: 'Mobilização engajada com regras abertas e claras' },
      { label: 'Confiança', value: 'Auditável', note: 'Critérios oficiais e rastreabilidade nas apurações' },
      { label: 'Acesso', value: 'Digital Rápido', note: 'Jornada inclusiva pelo celular para o público participante' }
    ],
    challengeTitle: 'Credibilidade e acessibilidade em mobilizações de grande apelo',
    challengeItems: [
      '<strong>Objetivo operacional:</strong> oferecer ao público participante uma experiência simples e confiável, preservando a credibilidade institucional da iniciativa.',
      '<strong>Execução PromoClicks:</strong> ambiente web preparado para picos simultâneos de acessos e transparência absoluta na validação e conferência de contemplados.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Compromisso regulatório e confidencialidade',
    evidenceItems: [
      '<strong>Operação realizada:</strong> suporte operacional e tecnológico para cadastro seguro, organização de participações e prestação de contas transparente.',
      '<strong>Governança de divulgação:</strong> dados individuais de participantes e valores de arrecadação seguem protegidos pela LGPD e governança institucional.'
    ],
    markdownSummary:
      'Ação promocional transparente para o Instituto Galo com infraestrutura resiliente a picos de acesso e conformidade SPA/MF.'
  },
  {
    slug: 'nissin-foods',
    clientId: 'nissin',
    brandName: 'Nissin Foods',
    segment: 'Alimentos & Linha Instantânea',
    badgeLabel: 'Case 12 · Alimentos & Grande Alcance Nacional',
    logoImage: '/assets/images/clients/logo-nissin-v2.webp',
    logoWidth: 151,
    logoHeight: 76,
    heroImageSlug: 'cases-sucesso-crescimento-comercial',
    heroImageAlt: 'Operação promocional de grande volume para a marca nacional Nissin Foods',
    serviceName: 'Campanhas Exclusivas',
    servicePath: '/servicos/campanhas-exclusivas/',
    title: 'Case Nissin Foods: Promoção em Alta Escala – PromoClicks',
    description:
      'Operação promocional para Nissin Foods com alta capacidade de processamento de cadastros, auditoria de comprovantes e governança SPA/MF.',
    h1: 'Case Nissin Foods: ações promocionais de grande volume e alto engajamento no PDV.',
    lead: 'Infraestrutura promocional para a <strong>Nissin Foods</strong> desenhada para sustentar campanhas de consumo massivo no varejo brasileiro, unindo simplicidade para o shopper e rigor antifraude na validação.',
    primaryKeyword: 'case Nissin Foods promoção nacional',
    secondaryKeywords: ['campanha promocional consumo massivo', 'plataforma sorteio alto volume PDV'],
    featuredMetrics: [
      { label: 'Escala', value: 'Consumo Massivo', note: 'Arquitetura resiliente para campanhas de alcance nacional' },
      { label: 'Jornada', value: 'PDV → Mobile', note: 'Cadastro direto do comprovante fiscal sem aplicativo' },
      { label: 'Segurança', value: 'Antifraude + SPA', note: 'Auditoria automatizada e respaldo legal completo' }
    ],
    challengeTitle: 'Sustentação técnica para alto giro e distribuição capilar',
    challengeItems: [
      '<strong>Objetivo operacional:</strong> atender consumidores em todo o território nacional com uma mecânica de sorteio envolvente e ágil no ponto de venda.',
      '<strong>Execução PromoClicks:</strong> infraestrutura em nuvem dimensionada para picos de acesso, validação de chaves fiscais e governança LGPD.',
      '<strong>Serviço associado:</strong> <a href="/servicos/campanhas-exclusivas/" style="text-decoration: underline;">Campanhas Exclusivas para Marcas e Indústrias</a>.'
    ],
    evidenceTitle: 'Capacidade técnica e sigilo contratual',
    evidenceItems: [
      '<strong>Operação realizada:</strong> gerenciamento tecnológico da jornada de participação, checagem antifraude e suporte documental à promotora.',
      '<strong>Governança de divulgação:</strong> indicadores proprietários de volume de cadastros, regiões e vendas não são divulgados sem autorização prévia.'
    ],
    markdownSummary:
      'Campanha promocional para Nissin Foods com infraestrutura resiliente ao consumo massivo no varejo e auditoria de cupons.'
  }
];

export const CASE_ROUTES_MAP = Object.fromEntries(
  CASES_CATALOG.map((item) => [
    `/cases/${item.slug}/`,
    {
      path: `/cases/${item.slug}/`,
      outputFile: `cases/${item.slug}/index.html`,
      title: item.title,
      description: item.description,
      robots: 'index, follow',
      lastModified: '2026-12-16',
      h1: item.h1,
      searchIntent: `Investigativa B2B (${item.segment} · ${item.serviceName})`,
      primaryKeyword: item.primaryKeyword,
      secondaryKeywords: item.secondaryKeywords,
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Cases de Sucesso', path: '/cases/' },
        { name: item.brandName, path: `/cases/${item.slug}/` }
      ]
    }
  ])
);

export function getCaseBySlug(slug) {
  return CASES_CATALOG.find((item) => item.slug === slug) || null;
}
