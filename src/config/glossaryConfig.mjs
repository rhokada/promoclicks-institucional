/**
 * PromoClicks — Glossário Técnico de Promoções Comerciais, SPA/MF e Estratégia de Varejo
 * Entidades estruturadas para Schema.org (DefinedTermSet / DefinedTerm) e respostas diretas à SERP.
 */

export const GLOSSARY_TERMS = [
  {
    id: 'adimplencia-premiada',
    letter: 'A',
    term: 'Adimplência Premiada',
    category: 'Varejo & Recorrência',
    shortDefinition:
      'Estratégia promocional regulamentada na SPA/MF que recompensa clientes que mantêm mensalidades, parcelas ou faturas pagas até a data de vencimento com números da sorte para sorteios oficiais.',
    detailedDefinition:
      'Aplicada por cooperativas, escolas, provedores, consórcios, serviços recorrentes e redes com crediário próprio, a adimplência premiada utiliza prêmios autorizados (como Cartão Pré-Pago sem saque) vinculados à Loteria Federal para incentivar o pagamento pontual sem corrosão de margem por descontos lineares.',
    relatedArticlePath: '/blog/inadimplencia-no-brasil-campanhas-de-adimplencia-premiada/',
    relatedArticleLabel: 'Ler artigo: Inadimplência e Adimplência Premiada',
    relatedServicePath: '/servicos/campanhas-exclusivas/',
    relatedServiceLabel: 'Ver Campanhas Exclusivas',
    externalUrl: 'https://www.bcb.gov.br/cidadaniafinanceira'
  },
  {
    id: 'aposta-quota-fixa-vs-promocao',
    letter: 'A',
    term: 'Aposta de Quota Fixa vs. Promoção Comercial',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Aposta de quota fixa (Lei nº 14.790/2023) envolve risco financeiro direto com pagamento em dinheiro pelo apostador; promoção comercial (Lei nº 5.768/1971) distribui prêmios gratuitos a título de propaganda de bens ou serviços.',
    detailedDefinition:
      'Embora ambos os mercados sejam supervisionados pela Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF), possuem regimes tributários, outorgas e regras totalmente distintos. No varejo e na indústria, a promoção comercial não exige outorga de casa de apostas, mas sim Certificado de Autorização SCPC por campanha.',
    relatedArticlePath: '/blog/o-que-e-secretaria-de-premios-e-apostas-spa-mf/',
    relatedArticleLabel: 'Ler artigo: O que é a SPA/MF',
    relatedServicePath: '/servicos/',
    relatedServiceLabel: 'Conhecer Gestão de Campanhas',
    externalUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm'
  },
  {
    id: 'assemelhada-a-sorteio',
    letter: 'A',
    term: 'Modalidade Assemelhada a Sorteio',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Formato legal mais comum no varejo brasileiro em que consumidores recebem números da sorte ao cumprir critérios de compra e os ganhadores são apurados pela Loteria Federal.',
    detailedDefinition:
      'Regida pela Lei nº 5.768/71 e pelo Decreto nº 70.951/72, garante auditabilidade pública sem necessidade de extração física própria da empresa promotora, bastando definir séries, faixas de participação e regra de aproximação no regulamento homologado.',
    relatedArticlePath: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
    relatedArticleLabel: 'Ler guia completo da SPA/MF',
    relatedServicePath: '/natal-premiado/',
    relatedServiceLabel: 'Ver exemplo ativo (Natal Premiado 2026)',
    externalUrl: 'https://loterias.caixa.gov.br/Paginas/Federal.aspx'
  },
  {
    id: 'campanha-coletiva',
    letter: 'C',
    term: 'Campanha Promocional Coletiva',
    category: 'Estratégia B2B',
    shortDefinition:
      'Promoção comercial autorizada na SPA/MF na qual diversas empresas compartilham o mesmo certificado, regulamento, plataforma tecnológica, taxa GRU e premiação principal.',
    detailedDefinition:
      'Permite que pequenos e médios estabelecimentos ofereçam prêmios atrativos com investimento menor que o valor do próprio prêmio. Cada loja participante recebe página dedicada (/SUALOJA) e QR Code exclusivo para ativação no balcão sem alterar o sistema de caixa.',
    relatedArticlePath: '/blog/campanhas-coletivas-vs-exclusivas-qual-escolher/',
    relatedArticleLabel: 'Ler comparativo: Coletivas vs. Exclusivas',
    relatedServicePath: '/servicos/campanhas-coletivas/',
    relatedServiceLabel: 'Explorar Campanhas Coletivas',
    externalUrl: 'https://natalpremiado.promoclicks.com.br/regulamento'
  },
  {
    id: 'campanha-comunitaria',
    letter: 'C',
    term: 'Campanha Comunitária de Comércio Local',
    category: 'Estratégia B2B',
    shortDefinition:
      'Iniciativa promocional coletiva articulada entre lojas de rua, galerias, associações comerciais ou polos regionais para reter o consumo da comunidade dentro dos estabelecimentos locais.',
    detailedDefinition:
      'Ao unir comércios complementares de um bairro ou cidade sob um mesmo certificado SPA/MF, a campanha comunitária cria escala de mídia compartilhada, reduz o custo unitário por lojista e estimula o consumidor a concentrar compras nos negócios da vizinhança.',
    relatedArticlePath: '/blog/campanhas-comunitarias-e-coletivas-no-varejo/',
    relatedArticleLabel: 'Ler artigo: Campanhas Comunitárias no Varejo',
    relatedServicePath: '/servicos/campanhas-coletivas/',
    relatedServiceLabel: 'Ver modelo coletivo PromoClicks'
  },
  {
    id: 'campanha-exclusiva',
    letter: 'C',
    term: 'Campanha Promocional Exclusiva',
    category: 'Estratégia B2B',
    shortDefinition:
      'Projeto promocional desenhado integralmente sob medida para uma única marca, indústria, shopping ou grande rede de varejo, com domínio próprio e regras customizadas.',
    detailedDefinition:
      'Indicada para estratégias de sell-out, lançamento de linha, fidelização proprietária ou incentivo por SKUs específicos, contando com hotsite exclusivo, protocolo SCPC dedicado e captura de base de clientes conforme a LGPD.',
    relatedArticlePath: '/blog/campanhas-coletivas-vs-exclusivas-qual-escolher/',
    relatedArticleLabel: 'Ler artigo: Quando escolher Exclusiva',
    relatedServicePath: '/servicos/campanhas-exclusivas/',
    relatedServiceLabel: 'Conhecer Campanhas Exclusivas'
  },
  {
    id: 'cartao-pre-pago-sem-saque',
    letter: 'C',
    term: 'Cartão Pré-Pago sem Função Saque/Transferência',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Meio de pagamento utilizado como prêmio em campanhas autorizadas pela SPA/MF em substituição à entrega direta de dinheiro em espécie, proibida pelo Decreto nº 70.951/72.',
    detailedDefinition:
      'Permite ao contemplado utilizar o saldo do prêmio livremente para compras em estabelecimentos físicos e digitais sem converter o benefício em saque em caixa eletrônico ou transferência bancária via Pix/TED, atendendo integralmente à legislação promocional.',
    relatedArticlePath: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
    relatedArticleLabel: 'Ler regras de premiação SPA/MF',
    relatedServicePath: '/natal-premiado/',
    relatedServiceLabel: 'Exemplo no Natal Premiado 2026'
  },
  {
    id: 'certificado-de-autorizacao',
    letter: 'C',
    term: 'Certificado de Autorização SPA/MF',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Código oficial emitido pelo Ministério da Fazenda no SCPC que comprova que a campanha promocional foi analisada, teve taxa GRU recolhida e está legalmente liberada para divulgação.',
    detailedDefinition:
      'Todo material impresso, display de PDV, postagem digital e página promocional deve exibir o número completo do Certificado de Autorização (ex.: Certificado SPA/MF nº 04.054723/2026) antes da veiculação pública.',
    relatedArticlePath: '/blog/o-que-e-secretaria-de-premios-e-apostas-spa-mf/',
    relatedArticleLabel: 'Ler artigo sobre a SPA/MF',
    relatedServicePath: '/servicos/',
    relatedServiceLabel: 'Solicitar assessoria regulatória',
    externalUrl: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas'
  },
  {
    id: 'concurso-comercial-vs-cultural',
    letter: 'C',
    term: 'Concurso Comercial vs. Concurso Cultural',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Concurso comercial vincula participação a compra ou divulgação de marca e exige autorização da SPA/MF; concurso exclusivamente cultural ou esportivo sem vínculo comercial é dispensado de autorização.',
    detailedDefinition:
      'Se o participante precisar comprar produto, enviar nota fiscal ou responder perguntas associadas a consumo para concorrer, descaracteriza-se a isenção cultural e o registro no SCPC torna-se obrigatório para evitar autuações administrativas.',
    relatedArticlePath: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
    relatedArticleLabel: 'Ler modalidades oficiais SPA/MF',
    relatedServicePath: '/servicos/',
    relatedServiceLabel: 'Consultar enquadramento legal'
  },
  {
    id: 'decreto-70951-72',
    letter: 'D',
    term: 'Decreto nº 70.951/1972',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Norma federal que regulamenta a Lei nº 5.768/71, detalhando prazos de protocolo, regras contra distribuição de moeda corrente, obrigações de regulamento e prazos de entrega de prêmios.',
    detailedDefinition:
      'Define limitações práticas essenciais das campanhas promocionais, como a vedação à conversão de prêmios em espécie (art. 15), o prazo de entrega após apuração e a obrigação de prestação de contas documentada perante o órgão fiscalizador.',
    relatedArticlePath: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
    relatedArticleLabel: 'Ler guia jurídico da Lei 5.768 e Decreto 70.951',
    relatedServicePath: '/servicos/',
    relatedServiceLabel: 'Ver Serviços PromoClicks'
  },
  {
    id: 'gamificacao-pdv',
    letter: 'G',
    term: 'Gamificação no Ponto de Venda (PDV)',
    category: 'Gamificação & Dados',
    shortDefinition:
      'Uso de mecânicas interativas digitais via QR Code no caixa (como números da sorte progressivos, roletas e validação imediata de NFC-e) para engajar compradores sem criar filas físicas.',
    detailedDefinition:
      'Substitui as antigas urnas e cupons de papel por fluxos web mobile sem download de aplicativo, incentivando o cliente a atingir a faixa de ticket elegível e transformando comprovantes fiscais em base própria auditada segundo a LGPD.',
    relatedArticlePath: '/blog/gamificacao-no-pdv-aumento-ticket-medio-engajamento/',
    relatedArticleLabel: 'Ler artigo: Gamificação no PDV',
    relatedServicePath: '/servicos/inteligencia-de-dados/',
    relatedServiceLabel: 'Ver Inteligência de Dados'
  },
  {
    id: 'gru-taxa-fiscalizacao',
    letter: 'G',
    term: 'GRU — Taxa de Fiscalização SPA/MF',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Guia de Recolhimento da União obrigatória para protocolar pedidos de autorização promocional no SCPC, calculada em faixas progressivas conforme o valor total dos prêmios.',
    detailedDefinition:
      'Na tabela vigente de promoções comerciais, as faixas variam desde R$ 27,00 (para prêmios de até R$ 1.000,00) até R$ 66.667,00 (acima de R$ 500.000,00), devendo ser quitada antes da análise técnica no sistema federal.',
    relatedArticlePath: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
    relatedArticleLabel: 'Consultar tabela completa da GRU',
    relatedServicePath: '/servicos/campanhas-coletivas/',
    relatedServiceLabel: 'Como ratear a taxa em coletivas'
  },
  {
    id: 'lei-5768-71',
    letter: 'L',
    term: 'Lei Federal nº 5.768/1971',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Principal lei brasileira que disciplina a distribuição gratuita de prêmios mediante sorteio, vale-brinde ou concurso a título de propaganda comercial.',
    detailedDefinition:
      'Estabelece que campanhas promocionais com premiação vinculada à compra ou fidelização exigem autorização estatal prévia e prevê sanções administrativas como multas de até 100% sobre os prêmios em caso de operação irregular.',
    relatedArticlePath: '/blog/o-que-e-secretaria-de-premios-e-apostas-spa-mf/',
    relatedArticleLabel: 'Ler artigo: SPA/MF e Lei nº 5.768/71',
    relatedServicePath: '/servicos/',
    relatedServiceLabel: 'Garantir conformidade legal',
    externalUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l5768.htm'
  },
  {
    id: 'lgpd-promocoes',
    letter: 'L',
    term: 'LGPD em Promoções Comerciais (Lei nº 13.709/2018)',
    category: 'Gamificação & Dados',
    shortDefinition:
      'Aplicação da Lei Geral de Proteção de Dados no cadastro de participantes e notas fiscais, exigindo finalidade explícita, minimização de dados e consentimento rastreável para comunicações.',
    detailedDefinition:
      'Uma campanha em conformidade separa claramente o consentimento para fins de auditoria/sorteio na SPA/MF do aceite opcional para relacionamento comercial futuro, garantindo segurança jurídica à marca promotora.',
    relatedArticlePath: '/blog/gamificacao-no-pdv-aumento-ticket-medio-engajamento/',
    relatedArticleLabel: 'Ler artigo: Governança LGPD no PDV',
    relatedServicePath: '/politica-de-privacidade/',
    relatedServiceLabel: 'Ler Política de Privacidade',
    externalUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'
  },
  {
    id: 'loteria-federal-apuracao',
    letter: 'L',
    term: 'Loteria Federal na Apuração de Sorteios',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Critério oficial de apuração vinculado aos resultados públicos das extrações da Loteria Federal da Caixa Econômica Federal para definir contemplados de promoções comerciais.',
    detailedDefinition:
      'Por ser pública, auditável e imune a interferências internas da promotora, a Loteria Federal é o mecanismo padrão recomendado para sorteios comerciais legalizados no Brasil.',
    relatedArticlePath: '/blog/como-lojistas-lucram-no-natal-premiado/',
    relatedArticleLabel: 'Ver aplicação no Natal Premiado 2026',
    relatedServicePath: '/participe/',
    relatedServiceLabel: 'Ver jornada de sorteio e apuração',
    externalUrl: 'https://loterias.caixa.gov.br/Paginas/Federal.aspx'
  },
  {
    id: 'numero-da-sorte',
    letter: 'N',
    term: 'Número da Sorte (Série + Elemento Sorteável)',
    category: 'Operação & Tecnologia',
    shortDefinition:
      'Código único alocado ao consumidor após o envio válido do documento fiscal elegível, utilizado para identificar o bilhete participante na extração da Loteria Federal.',
    detailedDefinition:
      'Geralmente composto pelo número de série e pelos algarismos do elemento sorteável (ex.: 0 a 99.999), respeitando os tetos de participação por CPF e múltiplos de compra previstos em regulamento.',
    relatedArticlePath: '/blog/como-lojistas-lucram-no-natal-premiado/',
    relatedArticleLabel: 'Ver regra R$ 50 = 1 número da sorte',
    relatedServicePath: '/natal-premiado/',
    relatedServiceLabel: 'Conhecer o Natal Premiado 2026'
  },
  {
    id: 'prestacao-de-contas-spa',
    letter: 'P',
    term: 'Prestação de Contas na SPA/MF (30 dias)',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Etapa legal obrigatória realizada no SCPC em até 30 dias após a entrega dos prêmios, comprovando a quitação efetiva aos ganhadores e eventuais recolhimentos tributários.',
    detailedDefinition:
      'Inclui recibos assinados com documentação dos contemplados, comprovantes de entrega dos prêmios ou Cartões Pré-Pagos e recolhimento de IRRF via DARF quando exigível em lei. A falta de prestação de contas bloqueia futuras autorizações.',
    relatedArticlePath: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
    relatedArticleLabel: 'Ler checklist completo pós-campanha',
    relatedServicePath: '/servicos/',
    relatedServiceLabel: 'Conhecer operação ponta a ponta'
  },
  {
    id: 'psicologia-da-recompensa',
    letter: 'P',
    term: 'Psicologia da Recompensa e Jogos no Varejo',
    category: 'Gamificação & Dados',
    shortDefinition:
      'Conjunto de gatilhos comportamentais éticos — como efeito meta-gradiente, antecipação hedônica e recompensa variável — que tornam a compra promocional mais envolvente que um desconto simples.',
    detailedDefinition:
      'Quando o consumidor visualiza que faltam poucos reais para desbloquear um benefício ou número da sorte, o valor percebido do carrinho cresce e protege a margem unitária da loja sem desencadear guerra de preços.',
    relatedArticlePath: '/blog/psicologia-dos-jogos-e-recompensa-no-varejo/',
    relatedArticleLabel: 'Ler artigo: Psicologia dos Jogos no Varejo',
    relatedServicePath: '/calculadora-roi/',
    relatedServiceLabel: 'Simular impacto de ticket no ROI'
  },
  {
    id: 'scpc-sistema-promocoes',
    letter: 'S',
    term: 'SCPC — Sistema de Controle de Promoções Comerciais',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Sistema eletrônico oficial do Ministério da Fazenda utilizado para protocolar pedidos de autorização, anexar regulamentos, pagar a GRU e enviar a prestação de contas de promoções comerciais.',
    detailedDefinition:
      'Os pedidos devem ser submetidos no SCPC respeitando a antecedência mínima de 40 dias e máxima de 120 dias em relação à data programada para início da campanha.',
    relatedArticlePath: '/blog/o-que-e-secretaria-de-premios-e-apostas-spa-mf/',
    relatedArticleLabel: 'Entender a operação do SCPC',
    relatedServicePath: '/contato/',
    relatedServiceLabel: 'Falar com equipe especialista',
    externalUrl: 'https://scpc.seae.fazenda.gov.br/'
  },
  {
    id: 'spa-mf',
    letter: 'S',
    term: 'SPA/MF — Secretaria de Prêmios e Apostas',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Secretaria do Ministério da Fazenda instituída pelo Decreto nº 11.907/2024 responsável por regulamentar, autorizar, monitorar e fiscalizar apostas de quota fixa, loterias e promoções comerciais no Brasil.',
    detailedDefinition:
      'Absorveu as antigas competências da SECAP/SEAE/SRE na autorização e fiscalização de sorteios, vales-brinde e concursos promocionais regidos pela Lei nº 5.768/71.',
    relatedArticlePath: '/blog/o-que-e-secretaria-de-premios-e-apostas-spa-mf/',
    relatedArticleLabel: 'Ler guia completo: O que é a SPA/MF',
    relatedServicePath: '/servicos/campanhas-coletivas/',
    relatedServiceLabel: 'Ver campanhas homologadas na SPA/MF',
    externalUrl: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas'
  }
];

export const GLOSSARY_FAQS = [
  {
    question: 'Qual a diferença entre a SPA/MF e o antigo SEAE / SECAP na liberação de sorteios?',
    answer:
      'A Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF), estruturada pelo Decreto nº 11.907/2024, assumiu oficialmente as competências anteriormente exercidas por órgãos como SEAE e SECAP na análise, autorização e fiscalização de promoções comerciais via SCPC.'
  },
  {
    question: 'Campanha comunitária ou coletiva também precisa cumprir a Lei nº 5.768/71?',
    answer:
      'Sim. Qualquer ação que associe a distribuição de prêmios à compra de produtos ou contratação de serviços exige Certificado de Autorização da SPA/MF. No modelo coletivo da PromoClicks, esse certificado é único e compartilhado pelas empresas aderentes.'
  },
  {
    question: 'Posso usar adimplência premiada ou gamificação no PDV sem violar a Lei das Bets (14.790/23)?',
    answer:
      'Sim, desde que não exista pagamento avulso pelo direito de apostar e a campanha esteja enquadrada como promoção comercial gratuita vinculada ao adimplemento ou compra legítima, devidamente autorizada no SCPC nos termos da Lei nº 5.768/71.'
  }
];
