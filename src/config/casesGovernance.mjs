/**
 * PromoClicks — Decisões Operacionais, Separação de Frentes e Critérios de Medição por Case
 * Cobre todos os 21 cases individuais sem inventar métricas não comprovadas ou não autorizadas.
 */

export const CASE_DECISION_NOTES = {
  'urbano-alimentos': {
    title: 'Separação das duas frentes e leitura metodológica dos indicadores',
    intro:
      'Para evitar mistura de bases, separamos a campanha nacional operada durante a pandemia (janela de 3 meses com totais documentados) da edição comemorativa de 65 anos na embalagem.',
    columns: ['Frente / Edição', 'Objetivo e canal principal', 'Indicadores documentados e limite de leitura'],
    rows: [
      [
        '<strong>Campanha Nacional (período COVID-19 · janela de 3 meses)</strong>',
        'Sustentar alcance e participação em todas as regiões com lives, shows digitais e cadastro online de cupons.',
        '<strong>180 mil usuários únicos</strong> no ambiente digital e <strong>91 mil cadastros concluídos</strong> na janela observada de 3 meses.'
      ],
      [
        '<strong>Promoção Urbano 65 Anos (ativação na embalagem)</strong>',
        'Utilizar a embalagem nos pontos de venda como mídia proprietária para a celebração dos 65 anos da marca.',
        'Operação nacional documentada como a maior campanha da trajetória da marca; totais volumétricos adicionais permanecem reservados ao anunciante.'
      ]
    ],
    note:
      'Nota de integridade: não inferimos taxa percentual única de conversão entre 180 mil usuários únicos e 91 mil cadastros porque cada métrica representa uma camada distinta de medição (alcance de ambiente vs. cadastros efetivados), cuja relação exige conciliação de sessões e critérios de deduplicação.'
  },
  ultrafarma: {
    title: 'Origem dos indicadores e diferença entre acessos, pessoas e cadastros',
    intro:
      'Os números registrados pela operação da Ultrafarma (janela de 3 meses, capturados nos registros operacionais da plataforma promocional) separam estritamente tráfego de base cadastrada:',
    columns: ['Indicador', 'O que mede na prática', 'Dado documentado (janela de 3 meses)'],
    rows: [
      [
        '<strong>Acessos (sessões/visitas)</strong>',
        'Total de entradas ao ambiente promocional da roleta digital (um mesmo cliente pode acessar mais de uma vez).',
        '<strong>163 mil acessos</strong> registrados na plataforma.'
      ],
      [
        '<strong>Pessoas únicas (usuários)</strong>',
        'Estimativa deduplicada de indivíduos distintos; não equivale diretamente a acessos nem a pedidos faturados.',
        'Não reportado separadamente sem conciliação de dispositivos e sessões.'
      ],
      [
        '<strong>Clientes cadastrados</strong>',
        'Participantes que concluíram identificação cadastral válida com consentimento LGPD para girar a roleta digital.',
        '<strong>101 mil clientes cadastrados</strong> na janela observada.'
      ]
    ],
    note:
      'Variações percentuais de faturamento entre loja física e e-commerce dependem de auditoria interna do varejista por canal e período comparativo.'
  },
  'sig-combibloc': {
    title: 'Percurso do código unitário: da embalagem à validação promocional',
    intro:
      'A operação conectou a tecnologia de identificação individual por embalagem longa vida da SIG à camada de validação antifraude da PromoClicks em quatro passos:',
    steps: [
      '<strong>1. Emissão industrial do código único:</strong> cada unidade recebe identificador individual rastreável na linha de envase.',
      '<strong>2. Escaneamento pelo consumidor:</strong> após a compra no varejo, o cliente lê o código da embalagem diretamente no celular.',
      '<strong>3. Validação em tempo real na PromoClicks:</strong> o motor verifica autenticidade do código, bloqueia reuso/duplicidade e gera a participação elegível.',
      '<strong>4. Consolidação de dados LGPD:</strong> registro estruturado de origem e engajamento ponta a ponta na cadeia, preservando confidencialidade de volumes industriais.'
    ],
    note:
      'A cobertura percentual da malha de rastreamento e o volume total de embalagens emitidas são informações confidenciais sob acordo industrial.'
  },
  'loreal-paris': {
    title: 'Separação das campanhas e uso prático do mapeamento de pontos de venda',
    intro:
      'As operações conduzidas para L\'Oréal Paris atenderam objetivos distintos de calendário e portfólio, unindo exposição digital à inteligência de distribuição no varejo:',
    columns: ['Campanha', 'Objetivo principal', 'Uso operacional do mapeamento de PDVs'],
    rows: [
      [
        '<strong>L\'Oréal Paris Verão</strong>',
        'Ampliar visibilidade nacional e participação de consumidoras em período sazonal de alta demanda.',
        'Identificação dos CNPJs e praças registradas nos comprovantes fiscais validados para mapear onde a procura se concentrou.'
      ],
      [
        '<strong>Passaporte Revitalift</strong>',
        'Estimular experimentação e relacionamento com a linha Revitalift em múltiplos canais de beleza e farmácias.',
        'Leitura da capilaridade real de pontos de venda finais participantes, apoiando o trade marketing sem depender apenas de sell-in.'
      ]
    ],
    note:
      'Volumes absolutos de sell-out, acessos e investimento permanecem reservados sob acordo comercial.'
  },
  seara: {
    title: 'Campanha Mestre do Sabor: separando alcance de mídia de leitura no varejo',
    intro:
      'Na ativação nacional <strong>Mestre do Sabor</strong>, a operação foi estruturada para conectar a visibilidade da campanha em mídia e redes sociais à verificação concreta de compras no ponto de venda:',
    steps: [
      '<strong>Alcance de mídia vs. comprovação no PDV:</strong> a divulgação da campanha gerou tração digital, mas a participação efetiva exigiu validação de comprovantes fiscais emitidos no varejo.',
      '<strong>Mapeamento de lojas finais:</strong> os registros fiscais permitiram identificar quais redes, cidades e estabelecimentos receberam compras elegíveis durante a vigência.',
      '<strong>Governança de resultados:</strong> não confundimos impressões ou alcance publicitário com faturamento consolidado de sell-out, cuja medição integral pertence aos controles comerciais da indústria.'
    ]
  },
  'broto-legal': {
    title: 'Como funciona o acúmulo de saldo em compras recorrentes (exemplo ilustrativo)',
    intro:
      'Para categorias de giro contínuo como arroz e feijão, a mecânica de saldo acumulado incentiva que o consumidor volte a comprar a mesma marca até atingir o valor elegível:',
    steps: [
      '<strong>Exemplo ilustrativo — Compra 1 (Dia 1):</strong> o consumidor compra R$ 30,00 em produtos participantes e cadastra o comprovante fiscal; o saldo fica registrado em sua conta.',
      '<strong>Exemplo ilustrativo — Compra 2 (Dia 12):</strong> em uma nova visita ao mercado, compra mais R$ 25,00 da marca; o sistema soma R$ 55,00 acumulados, libera a participação elegível e mantém o saldo excedente conforme o regulamento.',
      '<strong>Verificação de recorrência:</strong> a recompra é medida pela plataforma ao identificar múltiplos comprovantes válidos de um mesmo CPF em datas distintas dentro da janela oficial da promoção.'
    ],
    note:
      'Valores acima são meramente ilustrativos para explicar a mecânica de saldo; o valor mínimo exato e o período oficial constam do regulamento da edição.'
  },
  'quata-alimentos': {
    title: 'Separação das campanhas Quatá Kids e Quatazinho: mídia e ponto de venda',
    intro:
      'Cada frente de lançamento combinou divulgação de marca e incentivo de compra no varejo lácteo com papéis claros:',
    columns: ['Edição', 'Papel da mídia e redes sociais', 'Papel no ponto de venda (PDV)'],
    rows: [
      [
        '<strong>Quatá Kids (com Luccas Neto)</strong>',
        'Gerar lembrança e busca ativa junto ao público familiar por meio de associação licenciada e presença digital.',
        'Converter o interesse gerado na mídia em escolha na gôndola refrigerada com cadastro rápido de comprovante.'
      ],
      [
        '<strong>Lançamento Quatazinho</strong>',
        'Apresentar a nova linha de produtos e ampliar descoberta regional e nacional em canais digitais.',
        'Estimular primeira compra e recompra no autosserviço com validação antifraude de notas fiscais.'
      ]
    ]
  },
  tcl: {
    title: 'Validação de notas fiscais de alto valor e tratamento de divergências',
    intro:
      'Em campanhas de eletroeletrônicos (ticket médio elevado), o rigor na conferência documental protege a marca e garante isonomia aos participantes:',
    steps: [
      '<strong>1. Envio do documento fiscal (NF-e / NFC-e):</strong> o participante envia a chave de acesso ou imagem legível da nota emitida dentro da janela oficial, sem expor dados de terceiros.',
      '<strong>2. Conferência de elegibilidade:</strong> o sistema verifica CNPJ emissor, data de emissão, modelo/SKU participante e unicidade da chave fiscal (bloqueio de duplicidades).',
      '<strong>3. Revisão de divergências (sem exposição de PII):</strong> quando há foto ilegível, item fora da lista ou divergência de data, o registro entra em fila de auditoria controlada com retorno padronizado ao participante para regularização dentro do prazo previsto em regulamento.'
    ]
  },
  sococo: {
    title: 'Estímulo à compra no autosserviço e recorte de análise operacional',
    intro:
      'No canal de autosserviço alimentar, o incentivo promocional atua diretamente na decisão de gôndola e na ampliação de itens no carrinho:',
    steps: [
      '<strong>Jornada sem aplicativo:</strong> o consumidor acessa a campanha direto do navegador do celular após passar no caixa, reduzindo abandono no cadastro.',
      '<strong>Recorte de leitura:</strong> a análise operacional considera exclusivamente os produtos elegíveis, canais de varejo (autosserviço) e a janela de vigência definidos no regulamento oficial da edição.',
      '<strong>Governança:</strong> registros de participação e CNPJs de compra são tratados sob a LGPD, sem divulgar métricas comerciais confidenciais.'
    ]
  },
  sicoob: {
    title: 'Distinção entre adesão de cooperados e fidelização em campanhas financeiras',
    intro:
      'Em instituições financeiras cooperativas, a clareza de definições e o rigor de auditoria são indispensáveis:',
    steps: [
      '<strong>Adesão vs. fidelização:</strong> a plataforma distingue o ingresso inicial de novos participantes na ação (adesão) das interações recorrentes de cooperados já ativos ao longo do ciclo (fidelização).',
      '<strong>Critério de engajamento elegível:</strong> apenas ações aderentes às regras do regulamento homologado (como participação em produtos ou metas cooperativas válidas no período) geram números da sorte auditáveis.',
      '<strong>Governança e LGPD:</strong> arquitetura dedicada à proteção de dados sensíveis e trilhas de auditoria compatíveis com o ambiente cooperativo.'
    ]
  },
  'instituto-galo': {
    title: 'Mobilização comunitária, finalidade institucional e acompanhamento transparente',
    intro:
      'Em iniciativas ligadas a instituições sociais e torcidas engajadas, a separação de papéis e a transparência do sorteio sustentam a credibilidade da causa:',
    steps: [
      '<strong>Mobilização vs. finalidade institucional:</strong> a campanha promocional atua como instrumento regulamentado de mobilização da comunidade, mantendo separação clara entre regras do sorteio (SPA/MF) e as atividades socioinstitucionais da entidade.',
      '<strong>Acompanhamento pelo participante:</strong> cada participante acompanha sua inscrição e confere a apuração vinculada a critérios objetivos e auditáveis previstos em regulamento.'
    ]
  },
  'nissin-foods': {
    title: 'Escala operacional multicanal e leitura de preços no ponto de venda',
    intro:
      'Em operações nacionais de bens de consumo de alto giro, a arquitetura da PromoClicks prioriza estabilidade sob picos de acesso e inteligência de gôndola — sem depender de superlativos não quantificados:',
    steps: [
      '<strong>Canais e abrangência:</strong> atendimento a consumidores de supermercados, atacarejos e varejo de vizinhança em todo o Brasil via cadastro mobile de comprovantes.',
      '<strong>Mapeamento de PDV e preços:</strong> a leitura dos comprovantes fiscais validados oferece visibilidade sobre onde os produtos são comprados e faixas de preço praticadas na ponta, sempre respeitando sigilo contratual e LGPD.'
    ]
  },
  'sabor-maximo': {
    title: 'Como a embalagem conduziu a participação no estado do Rio de Janeiro',
    intro:
      'Na ativação regional de <strong>Arroz Sabor Máximo (RJ)</strong>, a embalagem promocional funcionou como ponto de entrada físico diretamente na casa e no carrinho do consumidor:',
    steps: [
      '<strong>Chamada na embalagem:</strong> comunicação direta do benefício e do caminho digital de cadastro sem depender apenas de promotores em loja.',
      '<strong>Medição regional no RJ:</strong> acompanhamento de cadastros validados e origem dos comprovantes fiscais concentrados nas praças do estado do Rio de Janeiro, mantendo dados volumétricos sob sigilo comercial.'
    ]
  },
  colorama: {
    title: 'Percurso da rede social à identificação do ponto de venda final',
    intro:
      'Na campanha nacional <strong>Colorama Dá Sorte</strong>, a arquitetura separou visibilidade digital de cobertura de lojas físicas:',
    steps: [
      '<strong>1. Descoberta em redes sociais:</strong> divulgação digital despertou interesse e direcionou consumidoras às regras de participação.',
      '<strong>2. Compra e cadastro fiscal:</strong> a validação da participação ocorreu a partir do comprovante fiscal da loja onde o produto foi adquirido.',
      '<strong>3. Alcance de mídia vs. cobertura de PDV:</strong> a PromoClicks separa interações de redes sociais do mapeamento efetivo de pontos de venda identificados nos cupons fiscais validados.'
    ]
  },
  gloria: {
    title: 'Escopo da estreia nacional em sorteios e critério de mapeamento de PDVs',
    intro:
      'A operação marcou a primeira campanha de sorteio de abrangência nacional da marca <strong>Glória</strong> operada com a plataforma PromoClicks:',
    steps: [
      '<strong>Abrangência nacional:</strong> regulamento estruturado para participação em todo o território brasileiro, acompanhado de comunicação em redes sociais.',
      '<strong>Critério de mapeamento de lojas:</strong> a identificação dos pontos de venda finais baseia-se exclusivamente nos dados fiscais de estabelecimentos presentes nos comprovantes válidos enviados pelos consumidores (sem extrapolação não auditada).'
    ]
  },
  languiru: {
    title: 'Fluxo do QR Code individual na região Sul: leituras vs. participantes validados',
    intro:
      'Na campanha <strong>Languiru Origem</strong>, a integração uniu rastreabilidade de origem do produto lácteo ao sorteio regulamentado para consumidores da região Sul:',
    steps: [
      '<strong>1. Leitura do QR Code único na embalagem:</strong> ao escanear o código individual, o consumidor acessa informações de origem e o convite para participar da promoção.',
      '<strong>2. Separação de métricas:</strong> a plataforma distingue claramente <em>leituras do QR Code</em> (curiosidade e consulta de origem) de <em>participantes validados</em> (consumidores que completaram cadastro e atenderam às regras do sorteio).',
      '<strong>3. Recorte regional:</strong> operação direcionada às praças atendidas pela cooperativa na região Sul do Brasil.'
    ]
  },
  'editora-moderna': {
    title: 'Comparativo das duas promoções simultâneas e integradas (B2C e B2B)',
    intro:
      'Para alinhar interesses na compra de material didático, a operação rodou duas frentes complementares com regras e indicadores próprios:',
    columns: ['Frente da Promoção', 'Público e canal', 'Ação esperada e leitura operacional'],
    rows: [
      [
        '<strong>Frente 1 — Famílias (B2C)</strong>',
        'Pais e responsáveis de alunos, via portal web mobile e divulgação escolar.',
        'Adquirir os livros elegíveis e cadastrar o comprovante de compra para concorrer aos prêmios previstos.'
      ],
      [
        '<strong>Frente 2 — Instituições (B2B)</strong>',
        'Diretores e gestores de escolas parceiras, via canais institucionais da editora.',
        'Engajar a comunidade escolar na adoção e divulgação da campanha, acompanhando adesão de unidades participantes.'
      ]
    ]
  },
  'caal-arroz-saboroso': {
    title: 'Jornada mobile de nota fiscal e resolução ilustrativa de divergência',
    intro:
      'Em campanhas de itens de cesta básica, a experiência no celular precisa ser direta mesmo para públicos menos habituados a formulários longos:',
    steps: [
      '<strong>1. Cadastro em poucos toques:</strong> o consumidor acessa pelo celular, informa dados básicos de identificação e envia a foto ou chave do cupom fiscal.',
      '<strong>2. Prevenção a duplicidades:</strong> a chave fiscal é validada automaticamente contra reenvios.',
      '<strong>3. Exemplo ilustrativo de divergência resolvida (sem dados reais):</strong> caso uma foto chegue borrada ou sem a data visível, o participante recebe aviso orientativo para reenviar uma imagem nítida do mesmo comprovante dentro do prazo regulamentar, preservando a auditoria sem expor dados pessoais.'
    ]
  },
  'grupo-vamos': {
    title: 'Organização por edição e categoria: caminhões, frotas e peças (B2B)',
    intro:
      'As operações conduzidas para o Grupo Vamos estruturaram frentes distintas para atender jornadas comerciais de alto ticket e pós-venda:',
    columns: ['Frente / Categoria', 'Público predominante', 'Critério de enquadramento'],
    rows: [
      [
        '<strong>Caminhões e Frotas (ex.: Mega Feirão)</strong>',
        'Empresas frotistas (CNPJ) e transportadores autônomos atendidos pela rede de concessionárias.',
        'Validação vinculada a negócios elegíveis e documentação comercial específica de cada edição.'
      ],
      [
        '<strong>Peças e Serviços</strong>',
        'Gestores de manutenção, oficinas e clientes recorrentes de pós-venda.',
        'Participação vinculada a notas fiscais de peças/serviços qualificados no período oficial.'
      ]
    ],
    note:
      'A elegibilidade de pessoas jurídicas (CNPJ) ou pessoas físicas (CPF) segue expressamente o definido no regulamento de cada edição.'
  },
  'grau-tecnico': {
    title: 'Ativação de unidades e diferença entre cadastro promocional e matrícula',
    intro:
      'Na campanha <strong>Missão Grau Técnico</strong>, a coordenação nacional conectou diversas unidades de ensino técnico sob uma mesma governança:',
    steps: [
      '<strong>Ativação das unidades:</strong> padronização de peças de divulgação e fluxo digital unificado para que cada unidade regional engajasse seus alunos e interessados sem criar regulamentos paralelos.',
      '<strong>Cadastro promocional vs. matrícula efetivada:</strong> a plataforma distingue o registro de participação na promoção (cadastro validado conforme regras do regulamento) da confirmação acadêmica de matrícula, cuja apuração pertence ao sistema educacional da rede.'
    ]
  },
  dermaclub: {
    title: 'Inscrições no clube, associados existentes e governança pós-ação',
    intro:
      'Em ações promocionais ligadas a programas de fidelidade de dermocosméticos, a leitura analítica precisa evitar mistura de públicos:',
    steps: [
      '<strong>Novas inscrições vs. associados existentes:</strong> a estrutura de dados permite separar participantes que ingressaram no clube durante a campanha daqueles que já faziam parte da base e interagiram novamente.',
      '<strong>Acompanhamento pós-ação:</strong> sob consentimento LGPD, os registros estruturados apoiam avaliações de recorrência do anunciante após o encerramento da vigência, mantendo métricas proprietárias sob sigilo comercial.'
    ]
  },
  marksaint: {
    title: 'Por que o gatilho positivo destravou 43% de inadimplência — leitura e limites',
    intro:
      'O case da agência MarkSaint (fundada por Marco Antonio Claro Santos) ilustra na prática como uma campanha coletiva regulamentada pela SPA/MF transforma a conversa financeira em um convite positivo:',
    columns: ['Frente da ação', 'O que foi feito', 'Resultado reportado e limite de leitura'],
    rows: [
      [
        '<strong>Recuperação de inadimplência</strong>',
        'Envio direto do cupom/link oficial do Natal Premiado 2026 aos clientes com faturas em aberto, substituindo a cobrança dura pelo benefício de concorrer a R$ 1.000,00 em Cartão Pré-Pago sem saque/transferência.',
        'Partindo de <strong>43% de inadimplência</strong>, praticamente todos os devedores regularizaram suas pendências durante a campanha.'
      ],
      [
        '<strong>Novas contratações e pontualidade</strong>',
        'Estímulo positivo também para clientes em dia e novos fechamentos de serviços de marketing digital e SEO.',
        'Aumento imediato de faturamento e percepção tangível de valor do produto da PromoClicks (criado por Roberto H. Okada).'
      ]
    ],
    note:
      'Nota de transparência: os valores absolutos de faturamento, o tamanho da carteira de clientes e o percentual residual exato pós-campanha permanecem confidenciais sob gestão interna da MarkSaint. A história completa pode ser lida em <a href="/blog/case-marksaint-adimplencia-premiada-natal-2026/">Case MarkSaint no Blog da PromoClicks →</a>.'
  }
};
