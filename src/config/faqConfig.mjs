/**
 * PromoClicks — Perguntas Frequentes (FAQ) da Home e Páginas de Serviços
 * Fonte única compartilhada entre a renderização HTML visível, Schema.org FAQPage (JSON-LD)
 * e versões Markdown para descoberta de agentes (llms / content negotiation).
 */

export const PAGE_FAQS = {
  '/': {
    title: 'Perguntas frequentes sobre campanhas da PromoClicks',
    subtitle:
      'Respostas objetivas sobre campanhas coletivas e exclusivas, legalização perante a SPA/MF, ativação no ponto de venda e teste gratuito.',
    items: [
      {
        question: 'O que a PromoClicks faz e para quais tipos de empresa as campanhas funcionam?',
        answer:
          'A PromoClicks planeja, legaliza perante a SPA/MF e opera campanhas promocionais com premiações e auditoria de cupons fiscais. Atendemos desde comércios locais, farmácias, mercados, postos e lojas de rua — por meio de campanhas coletivas compartilhadas — até grandes redes varejistas e indústrias com projetos exclusivos sob medida.'
      },
      {
        question: 'Como funciona uma campanha promocional coletiva regulamentada pela SPA/MF?',
        answer:
          'Na modalidade coletiva, vários estabelecimentos participam da mesma promoção oficial autorizada perante a Secretaria de Prêmios e Apostas do Ministério da Fazenda (Lei nº 5.768/71). Premiação, taxas de fiscalização (GRU), regulamento jurídico e plataforma tecnológica são rateados entre os participantes, tornando o investimento de cada loja menor que o próprio valor do prêmio.'
      },
      {
        question: 'Preciso integrar meu sistema de caixa (PDV) ou ERP para rodar uma promoção na minha loja?',
        answer:
          'Não. A ativação não exige integração com ERP, frente de caixa ou equipe de TI. Sua empresa recebe uma página personalizada e um QR Code exclusivo para o balcão: após pagar, o próprio cliente lê o QR Code com a câmera do celular, fotografa o comprovante fiscal (NFC-e, NF-e, CF-e-SAT ou ECF) e recebe seus números da sorte.'
      },
      {
        question: 'Promoção comercial com sorteio precisa de autorização do governo? Qual é o risco de fazer sem?',
        answer:
          'Sim. Conforme a Lei Federal nº 5.768/1971 e o Decreto nº 70.951/1972, promoções comerciais com distribuição gratuita de prêmios vinculada à compra ou sorteio exigem autorização prévia perante a SPA/MF (protocolada via SCPC). Realizar sorteios irregulares sem Certificado de Autorização expõe a empresa a multas, proibição de novas promoções e apreensão ou perda de bens.'
      },
      {
        question: 'Como funciona o mês grátis de teste da PromoClicks válido até Janeiro de 2027?',
        answer:
          'Empresas elegíveis que solicitarem a condição promocional de Janeiro (válida até Janeiro de 2027 e que expira em Fevereiro de 2027) podem experimentar a operação da PromoClicks por 1 mês sem custo de adesão, validando página própria da loja, QR Code de balcão e captação digital em campanha regulamentada.'
      },
      {
        question: 'Qual a diferença entre campanha coletiva e campanha exclusiva sob medida?',
        answer:
          'A campanha coletiva divide custos, regulamento e premiação entre diversos negócios, oferecendo entrada rápida e menor investimento individual. Já a campanha exclusiva é construída integralmente para uma única marca, rede ou indústria, com hotsite próprio, mecânica customizada, produtos aceleradores e protocolo regulatório dedicado.'
      }
    ]
  },

  '/servicos/': {
    title: 'Perguntas frequentes sobre nossas soluções promocionais',
    subtitle:
      'Esclareça dúvidas sobre contratação, prazos da SPA/MF, tipos de notas fiscais aceitas e simulação de retorno antes de escolher sua modalidade.',
    items: [
      {
        question: 'Como escolher entre campanha coletiva, campanha exclusiva e inteligência de dados?',
        answer:
          'Se você busca ativar vendas rapidamente com investimento rateado abaixo do valor do prêmio, escolha Campanhas Coletivas. Se precisa de identidade visual 100% própria, produtos aceleradores ou regras personalizadas para rede ou indústria, escolha Campanhas Exclusivas. Já Inteligência de Dados acompanha ambas para auditar cupons fiscais e transformar cadastros consentidos (LGPD) em leitura de recompra.'
      },
      {
        question: 'A PromoClicks cuida de toda a documentação e aprovação na SPA/MF?',
        answer:
          'Sim. Nossa equipe elabora o plano de operação e o regulamento oficial, conduz o protocolo eletrônico no Sistema de Controle de Promoções Comerciais (SCPC), acompanha eventuais exigências da SPA/MF, orienta o recolhimento da taxa de fiscalização (GRU) e entrega a prestação de contas final no prazo legal.'
      },
      {
        question: 'Qual o prazo recomendado para planejar e lançar uma promoção comercial legalizada?',
        answer:
          'Para campanhas coletivas com ciclo já estruturado pela PromoClicks, a adesão da loja ocorre de forma ágil dentro da janela do calendário vigente. Para campanhas exclusivas sob medida, recomenda-se iniciar o projeto com 40 a 60 dias de antecedência para cumprir os prazos regimentais de análise no SCPC/SPA antes da divulgação.'
      },
      {
        question: 'Quais tipos de comprovantes fiscais os consumidores podem cadastrar nas campanhas?',
        answer:
          'A plataforma audita comprovantes fiscais eletrônicos e impressos emitidos no varejo brasileiro, incluindo NFC-e, NF-e, CF-e-SAT, ECF e cupons equivalentes válidos previstos no regulamento oficial de cada promoção, com validação automatizada contra duplicidades.'
      },
      {
        question: 'Posso simular o retorno estimado (ROI) antes de contratar uma campanha?',
        answer:
          'Sim. Nossa Calculadora de ROI aberta permite selecionar entre 24 segmentos do varejo ou preencher seu faturamento mensal, ticket médio e margem de contribuição para projetar cenários matemáticos ilustrativos de faturamento adicional e impacto no caixa antes de solicitar uma proposta comercial.'
      }
    ]
  },

  '/servicos/campanhas-coletivas/': {
    title: 'Dúvidas frequentes sobre Campanhas Coletivas',
    subtitle:
      'Entenda como funciona o rateio de custos, a personalização da página da sua loja e o cumprimento legal pela SPA/MF.',
    items: [
      {
        question: 'Por que o investimento em uma campanha coletiva é menor que o valor do próprio prêmio?',
        answer:
          'Porque em vez de uma única empresa pagar sozinha a premiação total, os custos jurídicos de homologação na SPA/MF, as taxas governamentais (GRU) e a infraestrutura digital antifraude são compartilhados entre todos os estabelecimentos participantes da edição.'
      },
      {
        question: 'Minha loja ganha identidade própria ou fica misturada com outros estabelecimentos?',
        answer:
          'Cada estabelecimento recebe sua própria URL personalizada dentro do portal oficial da campanha (por exemplo, /SUALOJA) e um QR Code exclusivo de balcão com peças de apoio. Quando seus clientes cadastram compras por esse canal, os registros e indicadores permanecem associados à sua loja.'
      },
      {
        question: 'Como funciona a adesão para os próximos ciclos após o Natal Premiado 2026?',
        answer:
          'A janela de adesão de empresas para o Natal Premiado 2026 (Certificado SPA/MF nº 04.054723/2026, com 14 lojas aderentes) já está encerrada, com participação de consumidores até 25/12/2026 às 23h59 (horário de Brasília). Empresas interessadas podem solicitar reserva antecipada e avaliação para os próximos ciclos sazonais pelo formulário de contato ou WhatsApp comercial.'
      },
      {
        question: 'Como o consumidor cadastra o cupom fiscal e recebe seus números da sorte?',
        answer:
          'Após realizar uma compra elegível no valor mínimo previsto no regulamento, o consumidor escaneia o QR Code no ponto de venda, acessa a página mobile sem baixar aplicativo, envia a foto do documento fiscal e conclui um cadastro único consentido (LGPD) para gerar seus números da sorte.'
      },
      {
        question: 'Quem responde pela prestação de contas e conformidade jurídica perante a SPA/MF?',
        answer:
          'A PromoClicks (Big Data Helix Tecnologia Ltda.) centraliza a governança regulatória da promoção coletiva, conduzindo a autorização no SCPC/SPA, a verificação dos ganhadores pela extração da Loteria Federal, a entrega dos prêmios previstos no regulamento e a prestação de contas final.'
      }
    ]
  },

  '/servicos/campanhas-exclusivas/': {
    title: 'Dúvidas frequentes sobre Campanhas Exclusivas',
    subtitle:
      'Respostas para gestores de marketing, redes varejistas e indústrias sobre mecânicas sob medida, prazos SPA/MF e operação.',
    items: [
      {
        question: 'Quando vale a pena contratar uma campanha exclusiva em vez de aderir a uma coletiva?',
        answer:
          'A modalidade exclusiva é indicada quando a marca, rede de lojas ou indústria deseja controle total sobre o regulamento, prêmios dedicados ao seu público, hotsite sob domínio próprio, metas comerciais por SKU ou produtos aceleradores e captação proprietária em múltiplos canais de venda.'
      },
      {
        question: 'Quanto tempo antes do lançamento devemos iniciar o protocolo no SCPC da SPA/MF?',
        answer:
          'Recomendamos iniciar o desenho estratégico e a preparação documental entre 40 e 60 dias antes da data prevista de lançamento. Esse intervalo contempla a redação do regulamento, pagamento da GRU e prazos regimentais de análise e eventual exigência da SPA/MF antes de iniciar a divulgação.'
      },
      {
        question: 'Quais mecânicas promocionais podem ser criadas para marcas, redes e indústrias?',
        answer:
          'Estruturamos sorteios assemelhados vinculados à Loteria Federal, números da sorte em dobro para produtos aceleradores ou cestas de marcas, mecânicas de fidelização e recorrência por CPF, além de campanhas regionais ou nacionais adaptadas aos objetivos do plano de operação aprovado.'
      },
      {
        question: 'O que a PromoClicks entrega e o que fica sob responsabilidade da marca contratante?',
        answer:
          'A PromoClicks entrega assessoria regulatória completa (regulamento, protocolo SCPC/SPA e prestação de contas), hotsite mobile-first exclusivo, motor de leitura/antifraude de notas fiscais e geração de números da sorte. A empresa contratante fornece a verba de premiação, a lista de produtos/lojas participantes e o manual de identidade visual.'
      },
      {
        question: 'A plataforma suporta campanhas nacionais com alto volume de acessos e cupons?',
        answer:
          'Sim. A arquitetura da PromoClicks foi validada em campanhas nacionais de grande alcance para marcas de bens de consumo, varejo farmacêutico e embalagens — como Urbano Alimentos (180 mil usuários únicos e 91 mil cadastros), Ultrafarma (163 mil acessos e 101 mil cadastros) e SIG Combibloc (códigos unitários validados na embalagem, com volumes industriais mantidos sob confidencialidade contratual).'
      }
    ]
  },

  '/servicos/inteligencia-de-dados/': {
    title: 'Dúvidas frequentes sobre Inteligência de Dados e Auditoria',
    subtitle:
      'Entenda como auditamos cupons fiscais, garantimos conformidade LGPD e separamos métricas de alcance, cadastro e vendas válidas.',
    items: [
      {
        question: 'Qual a diferença entre alcance, cadastros consentidos e compras fiscais válidas?',
        answer:
          'Alcance mede visitas únicas ou leituras de QR Code no PDV; cadastros representam consumidores reais que aceitaram participar conforme a LGPD; já compras fiscais válidas refletem notas e cupons autenticados que cumpriram valor mínimo e vigência. Separar essas camadas evita misturar audiência bruta com conversão comercial real.'
      },
      {
        question: 'Como funciona a validação antifraude de cupons fiscais (NFC-e, NF-e, CF-e-SAT e ECF)?',
        answer:
          'Nosso motor verifica chaves de acesso, CNPJs emitentes aderentes, data da compra, valor mínimo elegível e duplicidades de envio, bloqueando cadastros repetidos do mesmo comprovante e garantindo integridade na emissão dos números da sorte.'
      },
      {
        question: 'Os dados coletados nas campanhas da PromoClicks seguem a LGPD (Lei nº 13.709/2018)?',
        answer:
          'Sim. Toda coleta ocorre com aceite explícito dos termos e do regulamento oficial da promoção, finalidade clara de participação/auditoria e separação estrita entre dados cadastrais de consumidores da campanha e atendimentos comerciais B2B da PromoClicks.'
      },
      {
        question: 'Quais relatórios e indicadores a equipe comercial recebe durante e após a campanha?',
        answer:
          'As equipes acompanham evolução diária de participações, distribuição por loja/unidade ou região, faixas de horário e dias de pico de compras no PDV, além do ticket médio registrado nos comprovantes válidos e dossiê completo para prestação de contas na SPA/MF.'
      },
      {
        question: 'Os dados das notas fiscais ajudam a planejar ações de recompra e aumento de ticket médio?',
        answer:
          'Sim. Ao identificar quais faixas de compra geram maior engajamento e em quais períodos o consumidor participa com mais frequência, a empresa ajusta patamares mínimos, combos de produto e campanhas de retorno com base em comportamento real de compra, não em estimativas soltas.'
      }
    ]
  },

  '/a-promoclicks-e-confiavel/': {
    title: 'Perguntas frequentes sobre confiabilidade e segurança da PromoClicks',
    subtitle:
      'Respostas diretas para consumidores, lojistas e marcas verificarem a identidade jurídica, autorizações federais e canais oficiais.',
    items: [
      {
        question: 'A PromoClicks é confiável?',
        answer:
          'Sim. A PromoClicks é a plataforma de promoções comerciais operada pela BIG DATA HELIX TECNOLOGIA LTDA (CNPJ 26.702.873/0001-30), empresa ativa em São Paulo/SP desde 13/12/2016 e liderada pelo fundador e CEO Roberto Okada. Suas campanhas seguem a Lei Federal nº 5.768/1971, com autorização prévia da SPA/MF, apuração pela Loteria Federal, cobertura na imprensa independente e portfólio de 22 marcas atendidas.'
      },
      {
        question: 'Qual é o CNPJ e o endereço oficial da PromoClicks?',
        answer:
          'A razão social é BIG DATA HELIX TECNOLOGIA LTDA, inscrita no CNPJ 26.702.873/0001-30, com sede registrada na Alameda Afonso Schmidt, 264 - Sala 143, Santa Teresinha, São Paulo/SP, CEP 02450-000, Brasil. Qualquer pessoa pode conferir a situação cadastral diretamente na consulta pública da Receita Federal.'
      },
      {
        question: 'O sorteio Natal Premiado 2026 da PromoClicks é legalizado?',
        answer:
          'Sim. O Natal Premiado 2026 é regulamentado pelo Certificado de Autorização SPA/MF nº 04.054723/2026, emitido pelo Ministério da Fazenda sob a Lei Federal nº 5.768/1971 na modalidade Assemelhada a Sorteio, com apuração vinculada à extração da Loteria Federal e regulamento público em natalpremiado.promoclicks.com.br/regulamento.'
      },
      {
        question: 'Preciso pagar alguma taxa ou fazer Pix para cadastrar cupom ou receber prêmio?',
        answer:
          'Não. A participação do consumidor nas promoções comerciais regulamentadas é gratuita após a compra elegível em uma empresa participante. A PromoClicks nunca cobra taxa, frete antecipado, Pix ou depósito bancário para liberar cadastro, número da sorte ou entrega de prêmio, nem solicita senhas bancárias ou códigos de verificação.'
      },
      {
        question: 'Como conferir se um site, e-mail ou WhatsApp é realmente da PromoClicks?',
        answer:
          'Verifique sempre o domínio oficial: promoclicks.com.br (institucional) e natalpremiado.promoclicks.com.br (portal do consumidor). Os e-mails oficiais usam apenas @promoclicks.com.br (contato@promoclicks.com.br para comercial e natalpremiado@promoclicks.com.br para suporte ao consumidor), o WhatsApp comercial oficial é +55 (15) 3247-1698, o Instagram oficial é @promoclicks.oficial e a página oficial no LinkedIn é linkedin.com/company/promoclicks-brasil.'
      },
      {
        question: 'Como a PromoClicks protege meus dados pessoais e notas fiscais (LGPD)?',
        answer:
          'Os dados pessoais e comprovantes fiscais enviados nas campanhas são tratados em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), com finalidade declarada de validação de participação, prevenção a fraude e prestação de contas legal perante a SPA/MF. O atendimento comercial B2B é mantido separado da base de consumidores.'
      },
      {
        question: 'Quais empresas e marcas já trabalharam com a PromoClicks?',
        answer:
          'O portfólio reúne 22 marcas e operações em diversos setores, incluindo Urbano Alimentos (180 mil usuários únicos e 91 mil cadastros em 3 meses), Ultrafarma (163 mil acessos e 101 mil clientes cadastrados em 3 meses), L\'Oréal Paris, Seara, SIG Combibloc, Broto Legal, Quatá Alimentos, TCL, Sococo, Sicoob, Instituto Galo, Nissin Foods e MarkSaint.'
      },
      {
        question: 'Onde tirar dúvidas sobre participação ou falar com o atendimento oficial?',
        answer:
          'Consumidores participantes do Natal Premiado 2026 devem utilizar o e-mail natalpremiado@promoclicks.com.br ou o portal natalpremiado.promoclicks.com.br/contato. Empresas interessadas em futuras campanhas coletivas ou exclusivas devem usar promoclicks.com.br/contato/, contato@promoclicks.com.br ou o WhatsApp comercial +55 (15) 3247-1698.'
      }
    ]
  },
  '/atualizacoes-spa-mf/': {
    title: 'Perguntas frequentes sobre as normas da SPA/MF',
    subtitle:
      'Respostas diretas para lojistas, marcas e agências sobre qual norma vale para promoções comerciais e onde conferir o texto oficial.',
    items: [
      {
        question: 'Qual portaria regula promoções comerciais?',
        answer:
          'A norma operacional em vigor é a Portaria SEAE/ME nº 7.638, de 18 de outubro de 2022, que regulamenta a distribuição gratuita de prêmios prevista na Lei nº 5.768/1971 e no Decreto nº 70.951/1972. Ela define as modalidades, os documentos do pedido de autorização e a prestação de contas pelo SCPC. As sanções e o termo de compromisso estão na Portaria SPA/MF nº 1.818/2026, e a tabela da taxa de autorização está no Decreto nº 12.307/2024.'
      },
      {
        question: 'Portarias de Bets se aplicam a sorteios no varejo?',
        answer:
          'Não. As portarias da SPA/MF sobre apostas de quota fixa regulamentavam operadores de apostas com base na Lei nº 14.790/2023 e não criam obrigação para sorteios, concursos e vale-brindes de lojas e marcas, que seguem a Lei nº 5.768/1971. Desde 25 de setembro de 2026, a Medida Provisória nº 1.394 proíbe a exploração, a oferta, a intermediação e a publicidade de apostas de quota fixa no país. A promoção comercial com distribuição gratuita de prêmios não foi alterada por essa medida.'
      },
      {
        question: 'Onde acompanhar o DOU oficial?',
        answer:
          'As portarias e instruções normativas da SPA/MF são publicadas na Seção 1 do Diário Oficial da União, em in.gov.br, no órgão Ministério da Fazenda/Secretaria de Prêmios e Apostas. A pesquisa do DOU permite buscar por “SPA/MF” e filtrar por data. Leis, decretos e medidas provisórias têm texto compilado no Portal da Legislação do Planalto, e a SPA/MF mantém uma página de legislação separada por tema. Esta central reúne o link direto de cada ato.'
      },
      {
        question: 'Qual é a diferença entre promoção comercial e aposta de quota fixa?',
        answer:
          'Promoção comercial é a distribuição gratuita de prêmios a título de propaganda, feita por empresas mediante sorteio, vale-brinde, concurso ou operação assemelhada, com autorização prévia do Ministério da Fazenda (Lei nº 5.768/1971). Aposta de quota fixa é o ato de colocar um valor em risco na expectativa de um prêmio definido por fator de multiplicação. A primeira é uma ferramenta de marketing do varejo; a segunda era uma modalidade lotérica e está proibida pela Medida Provisória nº 1.394/2026.'
      },
      {
        question: 'A Portaria MF nº 41/2008 ainda está em vigor?',
        answer:
          'Não. A Portaria MF nº 41/2008 foi revogada pela Portaria ME nº 10.819, de 21 de dezembro de 2022, com efeito a partir de 2 de janeiro de 2023. A mesma portaria revogou a Portaria MF nº 422/2013, que tratava de concursos exclusivamente culturais. A regulamentação em vigor é a Portaria SEAE/ME nº 7.638/2022; regulamentos e contratos que ainda citam a nº 41/2008 como norma atual precisam ser atualizados.'
      },
      {
        question: 'Quanto custa a taxa de autorização de uma promoção comercial?',
        answer:
          'O valor depende do valor total da promoção, conforme a tabela do Anexo I da Medida Provisória nº 2.158-35/2001, atualizada pelo Decreto nº 12.307/2024 e válida desde 1º de janeiro de 2025. A tabela começa em R$ 34,00, para promoções de até R$ 1.000,00, e chega a R$ 83.334,00, para promoções de valor igual ou superior a R$ 1.667.000,01. Consulte a tabela oficial antes de orçar a campanha.'
      },
      {
        question: 'Como saber se as informações desta central estão atualizadas?',
        answer:
          'Cada item mostra a data em que a fonte oficial foi conferida, e a data da última revisão editorial aparece no topo da página. Um ato só entra na central depois de aberto e lido no portal oficial. Como normas mudam, confirme sempre o texto vigente no link oficial antes de tomar decisões. Sugestões de inclusão ou correção podem ser enviadas pela página de contato da PromoClicks.'
      }
    ]
  }
};
