/**
 * PromoClicks — Glossário Técnico de Promoções Comerciais, SPA/MF e Estratégia de Varejo
 * Entidades estruturadas (80–150 palavras por termo) para Schema.org (DefinedTermSet / DefinedTerm),
 * citações diretas em motores generativos (GEO) e 4 páginas individuais de alta demanda de busca.
 */

export const GLOSSARY_PUBLISHED_AT = '2026-12-14';
export const GLOSSARY_UPDATED_AT = '2026-12-27';

export const GLOSSARY_TERMS = [
  {
    id: 'adimplencia-premiada',
    letter: 'A',
    term: 'Adimplência Premiada',
    category: 'Varejo & Recorrência',
    dedicatedSlug: 'adimplencia-premiada',
    dedicatedPath: '/glossario/adimplencia-premiada/',
    shortDefinition:
      'Adimplência premiada é a promoção comercial regulamentada pela SPA/MF em que empresas recompensam clientes que mantêm mensalidades, faturas ou parcelas pagas até o vencimento com números da sorte para sorteios oficiais.',
    legalBasis:
      'Lei Federal nº 5.768/1971 (art. 1º), Decreto nº 70.951/1972 (arts. 1º e 15) e Portaria SEAE/ME nº 7.638/2022, mediante autorização prévia no SCPC e apuração vinculada à Loteria Federal.',
    detailedDefinition:
      'Diferentemente de descontos lineares de pontualidade que corroem a margem recorrente mês a mês, a adimplência premiada concentra o orçamento em prêmios de alto valor percebido — como Cartões Pré-Pagos sem função saque ou bens duráveis — sem exigir pagamento adicional para concorrer, mantendo o enquadramento de promoção comercial gratuita, sem qualquer relação com apostas de quota fixa.',
    retailExample:
      'Uma cooperativa de crédito, escola particular ou rede varejista com crediário próprio concede 1 número da sorte a cada fatura liquidada até o dia 10, auditando automaticamente os CPFs adimplentes e sorteando prêmios trimestrais pela Loteria Federal.',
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
      'Aposta de quota fixa é a atividade onerosa na qual o apostador paga em dinheiro para arriscar um prognóstico; era regida pela Lei nº 14.790/2023 e foi proibida pela Medida Provisória nº 1.394/2026. Promoção comercial é a distribuição gratuita de prêmios vinculada à propaganda de produtos ou serviços (Lei nº 5.768/1971) e continua permitida, com autorização prévia.',
    legalBasis:
      'Lei nº 14.790/2023 (apostas de quota fixa), Lei nº 5.768/1971 (promoções comerciais), Decreto nº 11.907/2024 (competências da SPA/MF) e Medida Provisória nº 1.394/2026 (proibição das apostas de quota fixa).',
    detailedDefinition:
      'As duas matérias ficam sob a Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF), mas o enquadramento jurídico, tributário e operacional sempre foi oposto: no regime da Lei nº 14.790/2023, apostas exigiam outorga milionária de operadora e tributação específica de GGR, ao passo que promoções no varejo exigem apenas Certificado de Autorização SCPC por campanha e vedam cobrança pelo direito de participar. Desde 25 de setembro de 2026, a Medida Provisória nº 1.394 proíbe a exploração, a oferta, a intermediação e a publicidade de apostas de quota fixa no país; por ser medida provisória, depende de apreciação do Congresso Nacional. A promoção comercial gratuita não foi alterada por essa medida.',
    retailExample:
      'Um supermercado que entrega números da sorte grátis para quem compra R$ 50 em mercadorias opera uma promoção comercial legal na Lei nº 5.768/71; já cobrar R$ 10 por uma rifa avulsa sem compra de produto configura captação irregular.',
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
      'Modalidade assemelhada a sorteio é o formato legal de promoção comercial em que consumidores recebem números da sorte ao cumprir regras de compra e os ganhadores são definidos pelos resultados públicos da Loteria Federal.',
    legalBasis:
      'Lei Federal nº 5.768/1971 (art. 1º), Decreto nº 70.951/1972 (arts. 1º a 9º) e Portaria SEAE/ME nº 7.638/2022 (regras de séries, aproximação e combinação de prêmios da Loteria Federal).',
    detailedDefinition:
      'É o enquadramento predominante no varejo digital brasileiro porque dispensa a realização de sorteio físico com urnas presenciais, oferecendo transparência auditável por qualquer participante. O regulamento homologado define previamente a quantidade de séries (geralmente de 100.000 elementos sorteáveis por série), a regra de formação do número contemplado e o critério de aproximação caso o número exato não tenha sido distribuído.',
    retailExample:
      'No Natal Premiado 2026 (Certificado SPA/MF nº 04.054723/2026), cada compra elegível a partir de R$ 50 cadastrada no portal gera 1 número da sorte vinculado à extração oficial da Loteria Federal da Caixa.',
    relatedArticlePath: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
    relatedArticleLabel: 'Ler guia completo da SPA/MF',
    relatedServicePath: '/natal-premiado/',
    relatedServiceLabel: 'Ver exemplo ativo (Natal Premiado 2026)',
    externalUrl: 'https://loterias.caixa.gov.br/Paginas/Federal.aspx'
  },
  {
    id: 'campanha-coletiva',
    dedicatedSlug: 'campanha-coletiva',
    dedicatedPath: '/glossario/campanha-coletiva/',
    letter: 'C',
    term: 'Campanha Promocional Coletiva',
    category: 'Estratégia B2B',
    shortDefinition:
      'Campanha promocional coletiva é uma promoção comercial autorizada pela SPA/MF em que múltiplas empresas participantes compartilham um mesmo Certificado de Autorização, regulamento, plataforma tecnológica, taxa GRU e premiação principal.',
    legalBasis:
      'Lei Federal nº 5.768/1971 e Portaria SEAE/ME nº 7.638/2022 (promoção comercial coletiva com empresa mandatária responsável perante o órgão fiscalizador e lista formal de aderentes).',
    detailedDefinition:
      'A estrutura compartilhada elimina a barreira financeira que impedia pequenos e médios lojistas de operar sorteios legalizados com prêmios expressivos. Uma promotora mandatária conduz o protocolo no SCPC, a auditoria fiscal e a prestação de contas final, enquanto cada estabelecimento participante recebe URL própria (/SUALOJA) e QR Code de balcão sem precisar integrar ou alterar seu ERP ou frente de caixa.',
    retailExample:
      'Catorze empresas de segmentos distintos aderem à mesma campanha sazonal legalizada, investindo uma fração do prêmio principal enquanto cada loja ativa seus próprios clientes no balcão com materiais personalizados.',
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
      'Campanha comunitária de comércio local é uma promoção comercial coletiva articulada entre lojas de bairro, galerias, associações comerciais (ACEs/CDLs) ou polos regionais para estimular compras dentro da economia local.',
    legalBasis:
      'Lei Federal nº 5.768/1971 e Portaria SEAE/ME nº 7.638/2022, enquadrada formalmente como promoção coletiva sob um Certificado de Autorização único emitido no SCPC com identificação de todas as aderentes.',
    detailedDefinition:
      'Ao unir comércios complementares de uma mesma região — como farmácia, padaria, pet shop, papelaria e moda — sob uma premiação compartilhada e calendário unificado, a campanha comunitária gera escala de comunicação comparável à de grandes shoppings, reduz o custo de legalização por lojista e aumenta a circulação cruzada de consumidores entre os negócios vizinhos.',
    retailExample:
      'Uma avenida comercial com 25 lojistas lança uma promoção comunitária de Dia das Mães com QR Code único por loja, permitindo que moradores concentrem suas compras no bairro para concorrer a cartões pré-pagos regulamentados.',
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
      'Campanha promocional exclusiva é o projeto promocional regulamentado na SPA/MF desenhado integralmente para uma única marca, indústria, rede de varejo ou shopping, com identidade visual, domínio, regras e prêmios próprios.',
    legalBasis:
      'Lei Federal nº 5.768/1971, Decreto nº 70.951/1972 e Portaria SEAE/ME nº 7.638/2022, com processo dedicado no SCPC em nome da empresa promotora e recolhimento individual de taxa GRU.',
    detailedDefinition:
      'Recomendada quando a organização precisa controlar 100% da mecânica — como bonificação por SKUs estratégicos, roleta digital gamificada, acúmulo de saldo em compras recorrentes ou mapeamento nacional de pontos de venda (sell-out). Além do hotsite proprietário e auditoria antifraude de notas fiscais (NFC-e/NF-e), toda a base de participantes consentidos sob a LGPD pertence exclusivamente à marca contratante.',
    retailExample:
      'Uma indústria de alimentos lança promoção nacional de 90 dias com código ou nota fiscal de sua linha de produtos para acelerar o giro no autosserviço e mapear em quais redes supermercadistas o consumidor final está comprando.',
    relatedArticlePath: '/blog/campanhas-coletivas-vs-exclusivas-qual-escolher/',
    relatedArticleLabel: 'Ler artigo: Quando escolher Exclusiva',
    relatedServicePath: '/servicos/campanhas-exclusivas/',
    relatedServiceLabel: 'Conhecer Campanhas Exclusivas'
  },
  {
    id: 'cartao-pre-pago-sem-saque',
    dedicatedSlug: 'cartao-pre-pago-sem-saque',
    dedicatedPath: '/glossario/cartao-pre-pago-sem-saque/',
    letter: 'C',
    term: 'Cartão Pré-Pago sem Função Saque/Transferência',
    category: 'Legislação & Compliance',
    shortDefinition:
      'Cartão pré-pago sem função saque ou transferência é o instrumento de premiação autorizado pela SPA/MF que entrega poder de compra flexível ao ganhador sem violar a proibição legal de distribuir premiação em espécie (moeda corrente).',
    legalBasis:
      'Decreto nº 70.951/1972 (art. 15, § 5º — proibição da conversão do prêmio em dinheiro) e entendimento consolidado da SPA/MF para premiações em cartão pré-pago bloqueado para saque, Pix e TED.',
    detailedDefinition:
      'Como a legislação brasileira proíbe que promoções comerciais distribuam moeda corrente em espécie ou depósitos livremente sacáveis, o cartão pré-pago bandeirado (físico ou virtual) com bloqueio técnico de saque em caixa eletrônico e transferência bancária oferece a solução mais aderente: garante segurança jurídica total na prestação de contas no SCPC e altíssima atratividade percebida pelo consumidor contemplado.',
    retailExample:
      'Em vez de anunciar "R$ 5.000 em dinheiro" (prática irregular sujeita a multa), o lojista ou campanha coletiva homologa "1 Cartão Pré-Pago carregado com R$ 5.000,00, sem função saque ou transferência", utilizável livremente em compras.',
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
      'Certificado de Autorização SPA/MF é o número oficial emitido pelo Ministério da Fazenda no SCPC que comprova que uma promoção comercial foi analisada, teve taxa GRU quitada e está legalmente liberada para divulgação pública.',
    legalBasis:
      'Lei Federal nº 5.768/1971 (art. 1º), Decreto nº 70.951/1972 (art. 11) e Portaria SEAE/ME nº 7.638/2022 (art. 35: o número da autorização deve constar em todo material de divulgação).',
    detailedDefinition:
      'Nenhuma campanha promocional vinculada a sorteio, vale-brinde ou concurso comercial pode ser anunciada em redes sociais, embalagens, rádios ou displays de loja antes da emissão formal desse certificado (formato padrão XX.XXXXXX/AAAA). A exibição visível do código protege a empresa contra denúncias concorrenciais e autuações fiscais, além de elevar a credibilidade imediata da oferta perante consumidores receosos de golpes digitais.',
    retailExample:
      'Antes de imprimir cartazes ou impulsionar anúncios no Instagram, a loja inclui no rodapé da peça "Certificado de Autorização SPA/MF nº 04.054723/2026 — Consulte o regulamento completo no portal oficial".',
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
      'Concurso comercial condiciona a participação à compra de produtos, envio de nota fiscal ou vinculação à marca e exige autorização da SPA/MF; concurso exclusivamente cultural, artístico ou esportivo sem vínculo comercial é dispensado de autorização.',
    legalBasis:
      'Lei Federal nº 5.768/1971 (art. 3º, inciso II), Decreto nº 70.951/1972 (art. 30) e Portaria SEAE/ME nº 7.638/2022 (arts. 25 e 26: critérios que descaracterizam a isenção de concurso cultural).',
    detailedDefinition:
      'Um erro frequente no varejo é chamar de "concurso cultural" ações que exigem seguir perfis comerciais, marcar amigos, comprar mercadorias ou responder frases citando o nome da empresa. Pelo art. 26 da Portaria SEAE/ME nº 7.638/2022, qualquer exigência de consumo, divulgação da marca, sorteio aleatório ou apuração ligada à Loteria Federal descaracteriza a natureza exclusivamente cultural e torna obrigatória a autorização prévia na SPA/MF.',
    retailExample:
      'Uma loja de roupas que pede "compre uma peça e escreva a frase mais criativa com o nome da marca" realiza um concurso comercial e precisa de Certificado SPA/MF — não pode operar sob dispensa cultural.',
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
      'O Decreto nº 70.951/1972 é a norma federal que regulamenta a Lei nº 5.768/1971, detalhando os requisitos operacionais, prazos de protocolo, regras de premiação, proibições de produtos e obrigações de entrega de prêmios em promoções comerciais.',
    legalBasis:
      'Decreto Federal nº 70.951, de 9 de agosto de 1972 (arts. 10, 15, 31 e seguintes), recepcionado e operacionalizado pelas portarias complementares do Ministério da Fazenda / SPA/MF.',
    detailedDefinition:
      'É no Decreto nº 70.951/72 que estão as travas práticas mais importantes do dia a dia de uma campanha: a lista de itens que não podem ser objeto de promoção comercial (art. 10 — medicamentos, armas, bebidas alcoólicas com teor acima de 13º Gay-Lussac, fumos e derivados), a vedação à conversão da premiação em moeda corrente (art. 15, § 5º) e o prazo legal máximo de 30 dias para entrega do prêmio ao contemplado após a apuração.',
    retailExample:
      'Uma drogaria planeja uma campanha promocional seguindo o art. 10 do Decreto nº 70.951/72: exclui medicamentos da mecânica e concentra o incentivo em itens de higiene pessoal, dermocosméticos e beleza (HPC).',
    relatedArticlePath: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
    relatedArticleLabel: 'Ler guia jurídico da Lei 5.768 e Decreto 70.951',
    relatedServicePath: '/servicos/',
    relatedServiceLabel: 'Ver Serviços PromoClicks',
    externalUrl: 'https://www.planalto.gov.br/ccivil_03/decreto/antigos/d70951.htm'
  },
  {
    id: 'gamificacao-pdv',
    letter: 'G',
    term: 'Gamificação no Ponto de Venda (PDV)',
    category: 'Gamificação & Dados',
    shortDefinition:
      'Gamificação no ponto de venda (PDV) é a aplicação de mecânicas interativas digitais — como roletas virtuais, barras de progresso e números da sorte via QR Code — integradas à validação do cupom fiscal para ampliar engajamento e ticket médio.',
    legalBasis:
      'Lei Federal nº 5.768/1971 (modalidade assemelhada a sorteio ou vale-brinde homologada na SPA/MF) combinada com a LGPD (Lei nº 13.709/2018) na coleta consentida de dados.',
    detailedDefinition:
      'Ao substituir urnas físicas e cupons de papel por uma jornada mobile sem necessidade de instalar aplicativo, a gamificação elimina filas no caixa, acelera a leitura antifraude de NFC-e/SAT e entrega feedback imediato ao comprador. Quando desenhada com transparência e respaldo da SPA/MF, eleva a taxa de conclusão do cadastro e permite que a rede construa base própria de relacionamento para ações de recompra.',
    retailExample:
      'No case Ultrafarma, uma roleta digital interativa integrada ao fluxo promocional de lojas físicas e e-commerce registrou 163 mil acessos e 101 mil clientes cadastrados em uma janela operacional de 3 meses.',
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
    dedicatedSlug: 'taxa-gru',
    dedicatedPath: '/glossario/taxa-gru/',
    shortDefinition:
      'A Taxa de Fiscalização (GRU) é o tributo federal obrigatório pago por meio da Guia de Recolhimento da União para protocolar um pedido de autorização de promoção comercial no SCPC, calculado em faixas progressivas sobre o valor total dos prêmios.',
    legalBasis:
      'Medida Provisória nº 2.158-35/2001 (art. 50 e Anexo I, com valores atualizados pelo Decreto nº 12.307/2024), Lei nº 5.768/1971 e normas operacionais da Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF).',
    detailedDefinition:
      'Sem o pagamento confirmado da GRU, o processo protocolado no SCPC não entra em análise técnica. A tabela vigente desde 1º de janeiro de 2025 (Decreto nº 12.307/2024) divide a taxa em faixas conforme o valor da promoção comercial — começando em R$ 34,00 (para promoções de até R$ 1.000,00) e chegando a R$ 83.334,00 (para promoções de valor igual ou superior a R$ 1.667.000,01) — e o valor não é devolvido caso a campanha seja indeferida por erro documental ou cancelada pela promotora.',
    retailExample:
      'Uma loja que planeje sozinha R$ 15.000 em prêmios arca integralmente com a taxa GRU da faixa correspondente e assessoria; ao aderir a uma campanha coletiva, o custo da taxa e da homologação é compartilhado entre todas as participantes.',
    relatedArticlePath: '/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/',
    relatedArticleLabel: 'Consultar tabela completa da GRU',
    relatedServicePath: '/servicos/campanhas-coletivas/',
    relatedServiceLabel: 'Como compartilhar a taxa em coletivas',
    externalUrl: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas'
  },
  {
    id: 'lei-5768-71',
    letter: 'L',
    term: 'Lei Federal nº 5.768/1971',
    category: 'Legislação & Compliance',
    shortDefinition:
      'A Lei Federal nº 5.768/1971 é o marco legal brasileiro que regula a distribuição gratuita de prêmios a título de propaganda mediante sorteio, vale-brinde, concurso ou operação assemelhada em todo o território nacional.',
    legalBasis:
      'Lei nº 5.768, de 20 de dezembro de 1971 (arts. 1º a 18), regulamentada pelo Decreto nº 70.951/1972 e atualizada pela Lei nº 13.756/2018 e Decreto nº 11.907/2024 (competência da SPA/MF).',
    detailedDefinition:
      'A norma determina que nenhuma pessoa jurídica pode realizar sorteios promocionais vinculados à venda de produtos ou serviços sem prévia autorização federal. Em seu art. 12 e art. 13, prevê penalidades severas para campanhas irregulares — incluindo cassação da autorização, proibição de realizar novas promoções por até dois anos e multa de até 100% do valor total dos prêmios prometidos, além de exposição perante o Procon e o Ministério Público.',
    retailExample:
      'Um depósito de materiais de construção que anuncia o sorteio de uma moto para clientes do mês precisa homologar previamente a ação na Lei nº 5.768/71 para evitar autuação equivalente ao valor integral do veículo.',
    relatedArticlePath: '/blog/o-que-e-secretaria-de-premios-e-apostas-spa-mf/',
    relatedArticleLabel: 'Ler artigo: SPA/MF e Lei nº 5.768/71',
    relatedServicePath: '/servicos/',
    relatedServiceLabel: 'Garantir conformidade legal',
    externalUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l5768.htm'
  },
  {
    id: 'lgpd-promocoes',
    dedicatedSlug: 'lgpd-em-promocoes',
    dedicatedPath: '/glossario/lgpd-em-promocoes/',
    letter: 'L',
    term: 'LGPD em Promoções Comerciais (Lei nº 13.709/2018)',
    category: 'Gamificação & Dados',
    shortDefinition:
      'LGPD em promoções comerciais é a aplicação da Lei Geral de Proteção de Dados no tratamento de dados pessoais e cupons fiscais de participantes, exigindo base legal adequada, transparência, minimização de campos e consentimento auditável.',
    legalBasis:
      'Lei Federal nº 13.709/2018 (arts. 6º, 7º, 8º e 18 — princípios da finalidade, necessidade, segurança e direitos do titular), sob fiscalização da ANPD.',
    detailedDefinition:
      'Em campanhas promocionais, existem duas finalidades jurídicas distintas que não devem ser misturadas: a execução do regulamento e cumprimento de obrigação legal perante a SPA/MF (identificação do participante, validação do cupom fiscal e entrega do prêmio) e o envio futuro de ofertas comerciais (opt-in livre e revogável). Separar essas autorizações no cadastro protege o controlador contra sanções da ANPD e garante uma base CRM limpa e utilizável.',
    retailExample:
      'No formulário de cadastro de cupom da loja, o consumidor aceita o regulamento obrigatório do sorteio e encontra uma caixa separada e opcional para receber ofertas por WhatsApp ou e-mail após o fim da campanha.',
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
      'Loteria Federal na apuração de sorteios é o mecanismo oficial pelo qual os resultados públicos das extrações da Caixa Econômica Federal determinam, por fórmula matemática prévia em regulamento, os números da sorte contemplados na promoção.',
    legalBasis:
      'Decreto nº 70.951/1972 (arts. 1º e 2º) e Portaria SEAE/ME nº 7.638/2022 (vínculo dos números com os resultados das extrações da Loteria Federal e critério de aproximação informado no regulamento).',
    detailedDefinition:
      'Utilizar a Loteria Federal elimina qualquer suspeita de manipulação interna pela empresa promotora ou por ferramentas de sorteio online não auditadas. O regulamento aprovado na SPA/MF fixa exatamente qual data de extração será usada, como os algarismos dos 5 prêmios da Caixa formam a série e o elemento sorteável vencedor, e o prazo oficial de conferência documental dos comprovantes fiscais do ganhador antes da divulgação final.',
    retailExample:
      'Se os cinco prêmios da Loteria Federal terminam nos dígitos 4, 8, 2, 1 e 5, a regra homologada combina esses algarismos para formar o elemento sorteável 48.215, auditado contra a base registrada antes da extração.',
    relatedArticlePath: '/blog/como-lojistas-lucram-no-natal-premiado/',
    relatedArticleLabel: 'Ver aplicação no Natal Premiado 2026',
    relatedServicePath: '/participe/',
    relatedServiceLabel: 'Ver jornada de sorteio e apuração',
    externalUrl: 'https://loterias.caixa.gov.br/Paginas/Federal.aspx'
  },
  {
    id: 'numero-da-sorte',
    dedicatedSlug: 'numero-da-sorte',
    dedicatedPath: '/glossario/numero-da-sorte/',
    letter: 'N',
    term: 'Número da Sorte (Série + Elemento Sorteável)',
    category: 'Operação & Tecnologia',
    shortDefinition:
      'Número da sorte é o identificador alfanumérico único atribuído ao consumidor após a validação de um comprovante fiscal elegível, composto pelo número da série e pelo elemento sorteável utilizado na apuração pela Loteria Federal.',
    legalBasis:
      'Portaria SEAE/ME nº 7.638/2022 e regulamento individual homologado pela SPA/MF no SCPC (definição do total de séries, faixa de elementos sorteáveis e limites de atribuição por CPF).',
    detailedDefinition:
      'Cada série normalmente contém 100.000 números (de 00.000 a 99.999), distribuídos de forma aleatória ou sequencial controlada pela plataforma tecnológica até o encerramento do prazo oficial de participação. O sistema também aplica travas automáticas de antifraude — como bloqueio de chave NFC-e duplicada, verificação do CNPJ participante e limites máximos por CPF — garantindo isonomia matemática entre todos os concorrentes.',
    retailExample:
      'Em uma campanha com regra "a cada R$ 50 = 1 número da sorte", um cliente que cadastra uma NFC-e válida de R$ 160,00 recebe 3 números da sorte distintos (ex.: série 02, elementos 14.890, 52.311 e 87.004) e guarda ou descarta o saldo de R$ 10 conforme o regulamento.',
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
      'Prestação de contas na SPA/MF é o procedimento obrigatório realizado no SCPC em até 30 dias após a entrega dos prêmios para comprovar que todos os ganhadores receberam seus prêmios e que os tributos devidos foram recolhidos.',
    legalBasis:
      'Decreto nº 70.951/1972 (art. 5º e art. 34) e Portaria SEAE/ME nº 7.638/2022 (documentação comprobatória de entrega, ata de apuração e DARF de IRRF de 20% quando aplicável sobre prêmios em bens/serviços).',
    detailedDefinition:
      'O dossiê de encerramento reúne a ata de apuração vinculada à Loteria Federal, notas fiscais de aquisição dos prêmios ou comprovantes de carga dos Cartões Pré-Pagos, recibos assinados com cópia de documento oficial dos contemplados e comprovante de recolhimento de IRRF (código DARF 0916) ou de prêmios prescritos recolhidos ao Tesouro Nacional após 180 dias. Deixar de prestar contas gera pendência cadastral que impede a empresa de obter novas autorizações.',
    retailExample:
      'Após entregar o prêmio ao cliente sorteado em 10 dias úteis, a equipe jurídica sobe o recibo assinado, a nota do prêmio e o DARF quitado no SCPC dentro da janela de 30 dias, encerrando o certificado sem pendências.',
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
      'Psicologia da recompensa no varejo é o uso ético de princípios comportamentais — como efeito meta-gradiente, antecipação hedônica e recompensa probabilística — para aumentar o valor percebido da compra sem recorrer a descontos lineares.',
    legalBasis:
      'Literatura empírica de comportamento do consumidor (Kivetz, Urminsky & Zheng, 2006; Loewenstein, 1987) aplicada dentro dos limites da Lei nº 5.768/1971 e do Código de Defesa do Consumidor (Lei nº 8.078/1990).',
    detailedDefinition:
      'Estudos sobre o efeito meta-gradiente demonstram que consumidores aceleram a frequência ou ampliam o carrinho quando enxergam proximidade concreta de uma meta elegível. Ao contrário de um desconto de 5% no preço — que reduz diretamente a margem de contribuição e condiciona o cliente a esperar liquidações —, uma recompensa promocional regulamentada preserva o preço cheio dos produtos e cria expectativa positiva até a data do sorteio.',
    retailExample:
      'Em um minimercado com ticket médio de R$ 42, estabelecer a faixa elegível em R$ 50 estimula o consumidor no caixa a incluir mais um item de maior margem para alcançar o número da sorte sem que a loja dê desconto na cesta básica.',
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
    dedicatedSlug: 'scpc',
    dedicatedPath: '/glossario/scpc/',
    shortDefinition:
      'O SCPC (Sistema de Controle de Promoções Comerciais) é a plataforma eletrônica oficial do Ministério da Fazenda usada para protocolar pedidos de autorização de promoções comerciais, pagar a taxa GRU, emitir o certificado e enviar a prestação de contas.',
    legalBasis:
      'Lei Federal nº 5.768/1971, Decreto nº 70.951/1972 e Portaria SEAE/ME nº 7.638/2022 (janelas obrigatórias de protocolo eletrônico entre 40 e 120 dias de antecedência do início da campanha).',
    detailedDefinition:
      'Gerido atualmente sob a estrutura da Secretaria de Prêmios e Apostas (SPA/MF), o SCPC centraliza todo o ciclo documental de uma promoção comercial: cadastro da empresa promotora e eventuais aderentes (com certidões negativas federais, estaduais e municipais), plano de operação, regulamento completo, descrição detalhada dos prêmios, atendimento a ofícios de exigência e prestação de contas pós-apuração.',
    retailExample:
      'Para lançar uma promoção exclusiva de Dia dos Pais em 1º de agosto, a equipe protocola regulamento, certidões e GRU paga no SCPC até meados de junho (respeitando o mínimo legal de 40 dias de antecedência).',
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
    dedicatedSlug: 'spa-mf',
    dedicatedPath: '/glossario/spa-mf/',
    shortDefinition:
      'A SPA/MF (Secretaria de Prêmios e Apostas do Ministério da Fazenda) é o órgão federal instituído pelo Decreto nº 11.907/2024 responsável por regulamentar, autorizar, monitorar e fiscalizar loterias e promoções comerciais no Brasil. As apostas de quota fixa, que também estavam sob sua alçada, foram proibidas pela Medida Provisória nº 1.394/2026.',
    legalBasis:
      'Decreto Federal nº 11.907, de 30 de janeiro de 2024 (art. 55 do Anexo I), e Lei nº 5.768/1971 (promoções comerciais). A Lei nº 14.790/2023 (apostas de quota fixa) foi revogada em grande parte pela Medida Provisória nº 1.394/2026.',
    detailedDefinition:
      'No mercado de marketing promocional, a SPA/MF sucedeu órgãos anteriormente conhecidos como SEAE, SECAP e SRE, passando a centralizar a emissão de Certificados de Autorização via SCPC e a fiscalização de sorteios, vales-brinde, concursos comerciais e campanhas coletivas. Empresas que operam ações promocionais sem protocolo junto à SPA/MF ficam sujeitas a sanções administrativas, multas de até 100% do valor dos prêmios e bloqueio de novas ações.',
    retailExample:
      'Ao contratar a PromoClicks para uma campanha coletiva ou exclusiva, todo o regulamento é redigido nos padrões da SPA/MF e protocolado no SCPC para obtenção do Certificado de Autorização antes da divulgação nas lojas.',
    relatedArticlePath: '/blog/o-que-e-secretaria-de-premios-e-apostas-spa-mf/',
    relatedArticleLabel: 'Ler guia completo: O que é a SPA/MF',
    relatedServicePath: '/servicos/campanhas-coletivas/',
    relatedServiceLabel: 'Ver campanhas homologadas na SPA/MF',
    externalUrl: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas'
  }
];

export const GLOSSARY_DEDICATED_TERMS = [
  {
    slug: 'spa-mf',
    termId: 'spa-mf',
    shortLabel: 'SPA/MF',
    path: '/glossario/spa-mf/',
    outputFile: 'glossario/spa-mf/index.html',
    title: 'SPA/MF: o que é e o que regula | Glossário PromoClicks',
    description:
      'Definição da SPA/MF (Decreto nº 11.907/2024): base legal, competências sobre promoções comerciais na Lei 5.768/71, diferença para SEAE/SECAP e como homologar.',
    h1: 'SPA/MF (Secretaria de Prêmios e Apostas do Ministério da Fazenda)',
    lead: 'Entenda o papel legal da SPA/MF na autorização e fiscalização de promoções comerciais, sorteios e campanhas coletivas no varejo brasileiro.',
    primaryKeyword: 'o que e SPA/MF promocoes comerciais',
    secondaryKeywords: ['Secretaria de Premios e Apostas', 'Decreto 11907 2024', 'autorizacao SPA MF sorteio'],
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-23',
    checklist: [
      'A SPA/MF foi criada pelo Decreto nº 11.907/2024 dentro do Ministério da Fazenda, sucedendo SEAE, SECAP e SRE.',
      'Promoções comerciais gratuitas (Lei nº 5.768/71) seguem permitidas, com autorização prévia; as apostas de quota fixa (Lei nº 14.790/23) foram proibidas pela MP nº 1.394/2026.',
      'Toda campanha com sorteio, vale-brinde ou concurso vinculado a compra exige Certificado de Autorização SPA/MF emitido no SCPC.',
      'Campanhas sem certificado sujeitam a empresa a multa de até 100% do valor dos prêmios e proibição de novas promoções por até 2 anos.'
    ],
    sections: [
      {
        heading: 'Base legal e evolução histórica (SEAE → SECAP → SRE → SPA/MF)',
        bodyHtml:
          '<p>As promoções comerciais gratuitas a título de propaganda são regidas no Brasil pela <strong>Lei Federal nº 5.768/1971</strong> e pelo <strong>Decreto nº 70.951/1972</strong>. Ao longo das décadas, a competência de autorização passou pela Caixa Econômica Federal, pela SEAE, pela SECAP e pela SRE até ser consolidada na <strong>Secretaria de Prêmios e Apostas (SPA/MF)</strong> por meio do <strong>Decreto nº 11.907/2024</strong>.</p><p>Para lojistas, redes e indústrias, isso significa que toda menção antiga a "autorização SEAE" ou "Certificado SECAP" corresponde hoje ao <strong>Certificado de Autorização SPA/MF</strong>, solicitado eletronicamente pelo sistema <a href="/glossario/scpc/">SCPC</a>.</p>'
      },
      {
        heading: 'Como uma empresa obtém autorização na SPA/MF na prática',
        bodyHtml:
          '<p>O processo exige protocolo entre <strong>40 e 120 dias antes</strong> do início da ação no SCPC, com certidões negativas fiscais, regulamento detalhado, plano de operação e quitação da <a href="/glossario/taxa-gru/">Taxa de Fiscalização (GRU)</a>. Pequenos e médios estabelecimentos podem evitar a burocracia individual aderindo a uma <a href="/servicos/campanhas-coletivas/">campanha coletiva regulamentada</a>, na qual a estrutura jurídica e a premiação são compartilhadas sob um certificado único.</p>'
      }
    ],
    faqs: [
      {
        question: 'Sorteio pequeno no Instagram ou balcão da loja também precisa de autorização da SPA/MF?',
        answer:
          'Sim. A Lei nº 5.768/71 não estabelece isenção por porte de empresa ou por valor baixo de prêmio: sempre que houver distribuição gratuita de prêmios a título de propaganda vinculada a compra, marca ou sorteio aleatório, a autorização prévia na SPA/MF é obrigatória.'
      },
      {
        question: 'Qual a diferença entre SPA/MF para varejo e licença de casa de apostas (Bets)?',
        answer:
          'A licença de apostas de quota fixa (Lei nº 14.790/23) destinava-se a operadoras de apostas onerosas, atividade proibida pela Medida Provisória nº 1.394/2026. Já o varejo e a indústria solicitam apenas um Certificado de Autorização de Promoção Comercial (Lei nº 5.768/71) por campanha no SCPC, sem cobrança pela participação do cliente.'
      }
    ]
  },
  {
    slug: 'taxa-gru',
    termId: 'gru-taxa-fiscalizacao',
    shortLabel: 'Taxa GRU',
    path: '/glossario/taxa-gru/',
    outputFile: 'glossario/taxa-gru/index.html',
    title: 'Taxa GRU SPA/MF: Valores e Faixas | Glossário PromoClicks',
    description:
      'O que é a Taxa de Fiscalização (GRU) de promoções comerciais na SPA/MF: base legal (MP 2.158-35/01), faixas de valores por premiação e como compartilhar custos.',
    h1: 'Taxa GRU (Taxa de Fiscalização da SPA/MF para Promoções Comerciais)',
    lead: 'Veja como funciona o cálculo progressivo da Guia de Recolhimento da União (GRU) exigida no SCPC para autorizar sorteios e promoções comerciais.',
    primaryKeyword: 'taxa GRU promocao comercial SPA MF',
    secondaryKeywords: ['tabela taxa fiscalizacao SCPC', 'valor GRU sorteio legalizado', 'MP 2158-35 art 50'],
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-27',
    checklist: [
      'Instituída pelo art. 50 da Medida Provisória nº 2.158-35/2001 para custear a análise e fiscalização federal.',
      'O valor da GRU varia conforme o valor da promoção comercial: de R$ 34,00 a R$ 83.334,00, na tabela do Decreto nº 12.307/2024, em vigor desde 1º de janeiro de 2025.',
      'A quitação da GRU é pré-requisito para a análise do processo no SCPC; o tributo não é reembolsável em caso de indeferimento.',
      'Em campanhas coletivas, a GRU do certificado único é compartilhada entre todas as empresas participantes.'
    ],
    sections: [
      {
        heading: 'Faixas de valores da Taxa de Fiscalização (GRU)',
        bodyHtml:
          '<p>A tabela federal do Anexo I da <strong>MP nº 2.158-35/2001</strong>, com os valores atualizados pelo <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/D12307.htm" target="_blank" rel="noopener noreferrer">Decreto nº 12.307/2024</a> e em vigor desde 1º de janeiro de 2025, aplica faixas conforme o valor da promoção comercial: até R$ 1.000,00 (<strong>R$ 34,00</strong>); de R$ 1.000,01 a R$ 5.000,00 (<strong>R$ 166,00</strong>); de R$ 5.000,01 a R$ 10.000,00 (<strong>R$ 334,00</strong>); de R$ 10.000,01 a R$ 50.000,00 (<strong>R$ 1.666,00</strong>); de R$ 50.000,01 a R$ 100.000,00 (<strong>R$ 4.166,00</strong>); de R$ 100.000,01 a R$ 500.000,00 (<strong>R$ 13.334,00</strong>); de R$ 500.000,01 a R$ 1.667.000,00 (<strong>R$ 41.666,00</strong>); e igual ou superior a R$ 1.667.000,01 (<strong>R$ 83.334,00</strong>).</p><p>Antes de protocolar, é recomendável revisar as faixas atualizadas diretamente no portal da <a href="/glossario/spa-mf/">SPA/MF</a> e conferir nosso <a href="/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/">guia completo de autorização SPA/MF</a>.</p>'
      },
      {
        heading: 'Impacto no orçamento e como otimizar o custo no varejo',
        bodyHtml:
          '<p>Para uma loja individual, somar o custo do prêmio, a GRU, a assessoria jurídica e a plataforma tecnológica de validação de cupons pode inviabilizar o ROI. Nas <a href="/servicos/campanhas-coletivas/">campanhas coletivas da PromoClicks</a>, todos esses itens são compartilhados sob um único processo no <a href="/glossario/scpc/">SCPC</a> — você pode estimar o impacto financeiro na nossa <a href="/calculadora-roi/">Calculadora de ROI</a>.</p>'
      }
    ],
    faqs: [
      {
        question: 'Se o pedido de promoção for indeferido pela SPA/MF, a Taxa GRU é devolvida?',
        answer:
          'Não. A Taxa de Fiscalização remunera a análise estatal do pedido no SCPC e não é restituída em caso de indeferimento por erro de regulamento, certidão vencida ou desistência da empresa promotora.'
      },
      {
        question: 'Além da GRU, existe imposto sobre os prêmios entregues?',
        answer:
          'Sim. Na distribuição de prêmios em bens ou serviços (incluindo cartões pré-pagos sem saque), incide Imposto de Renda Retido na Fonte (IRRF) à alíquota de 20% recolhido pela empresa promotora via DARF, comprovado na prestação de contas final.'
      }
    ]
  },
  {
    slug: 'scpc',
    shortLabel: 'SCPC',
    termId: 'scpc-sistema-promocoes',
    path: '/glossario/scpc/',
    outputFile: 'glossario/scpc/index.html',
    title: 'O que é o SCPC? Sistema da SPA/MF | Glossário PromoClicks',
    description:
      'Guia do SCPC (Sistema de Controle de Promoções Comerciais): prazos de 40 a 120 dias, documentos obrigatórios, emissão de certificado e prestação de contas.',
    h1: 'SCPC (Sistema de Controle de Promoções Comerciais do Ministério da Fazenda)',
    lead: 'Conheça o sistema federal onde empresas protocolam regulamentos, quitam a GRU, recebem o Certificado SPA/MF e concluem a prestação de contas.',
    primaryKeyword: 'SCPC sistema controle promocoes comerciais',
    secondaryKeywords: ['protocolo SCPC SPA MF', 'prazo 40 dias SCPC', 'prestacao de contas SCPC'],
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    checklist: [
      'O protocolo no SCPC deve ser feito com antecedência mínima de 40 dias e máxima de 120 dias da data de início da promoção.',
      'Exige CNPJ ativo, certidões negativas federais, estaduais e municipais, regulamento completo e GRU paga.',
      'Toda comunicação de exigência técnica (ofício) emitida pelo analista da SPA/MF é respondida dentro do próprio SCPC.',
      'Após a entrega dos prêmios, a empresa tem até 30 dias para concluir a prestação de contas no sistema.'
    ],
    sections: [
      {
        heading: 'Etapas do processo dentro do SCPC',
        bodyHtml:
          '<p>O fluxo completo no <strong>SCPC</strong> (<code>scpc.seae.fazenda.gov.br</code>) compreende quatro marcos formais: (1) cadastro da mandatária e das aderentes com regularidade fiscal; (2) submissão do plano de operação, mecânica, séries da Loteria Federal e regulamento com quitação da <a href="/glossario/taxa-gru/">GRU</a>; (3) emissão do <strong>Certificado de Autorização SPA/MF</strong> que libera a publicidade; e (4) upload da ata de apuração, recibos dos contemplados e DARF na prestação de contas em até 30 dias.</p>'
      },
      {
        heading: 'Erros mais comuns que atrasam a liberação no SCPC',
        bodyHtml:
          '<p>Os principais motivos de ofício de exigência ou indeferimento são: protocolo fora da janela de 40 a 120 dias, inclusão de produtos vedados pelo art. 10 do Decreto nº 70.951/72 (como medicamentos), descrição ambígua da regra de aproximação da Loteria Federal ou menção a entrega de moeda corrente em espécie em vez de <a href="/glossario/cartao-pre-pago-sem-saque/">Cartão Pré-Pago sem saque</a>. A equipe da PromoClicks gerencia integralmente esse protocolo em <a href="/servicos/campanhas-exclusivas/">campanhas exclusivas</a> e <a href="/servicos/campanhas-coletivas/">coletivas</a>.</p>'
      }
    ],
    faqs: [
      {
        question: 'Posso começar a divulgar a promoção assim que protocolar no SCPC?',
        answer:
          'Não. O protocolo apenas inicia a análise técnica. A divulgação pública e a coleta de participações só podem começar após a emissão formal do número do Certificado de Autorização SPA/MF.'
      },
      {
        question: 'O que acontece se a empresa esquecer a prestação de contas no SCPC?',
        answer:
          'A omissão ou atraso na prestação de contas (prazo de 30 dias após a entrega dos prêmios) gera restrição no SCPC que bloqueia a aprovação de novas promoções comerciais e pode resultar em processo sancionador.'
      }
    ]
  },
  {
    slug: 'adimplencia-premiada',
    shortLabel: 'Adimplência Premiada',
    termId: 'adimplencia-premiada',
    path: '/glossario/adimplencia-premiada/',
    outputFile: 'glossario/adimplencia-premiada/index.html',
    title: 'Adimplência Premiada Legal (SPA/MF) | Glossário PromoClicks',
    description:
      'O que é adimplência premiada, como reduzir atrasos em mensalidades e crediário com sorteios legalizados na SPA/MF e qual a base jurídica na Lei nº 5.768/71.',
    h1: 'Adimplência Premiada: Como Incentivar Pagamentos em Dia com Respaldo SPA/MF',
    lead: 'Entenda a mecânica legal de premiar clientes que quitam faturas e parcelas até o vencimento com sorteios auditados pela Loteria Federal.',
    primaryKeyword: 'adimplencia premiada SPA MF',
    secondaryKeywords: ['campanha adimplencia premiada lei 5768', 'reduzir inadimplencia sorteio legal', 'sorteio pagamento em dia'],
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-23',
    checklist: [
      'Enquadrada como promoção comercial na Lei nº 5.768/71 (modalidade assemelhada a sorteio autorizada pela SPA/MF).',
      'Recompensa clientes que quitam boletos, mensalidades ou carnês até o vencimento, sem cobrar taxa extra de participação.',
      'Substitui descontos lineares de pontualidade por prêmios de alto impacto percebido (ex.: Cartão Pré-Pago sem saque).',
      'Aplicável a cooperativas, provedores de internet, instituições de ensino, consórcios, clínicas e varejo com crediário próprio.'
    ],
    sections: [
      {
        heading: 'Por que a adimplência premiada preserva margem melhor que descontos',
        bodyHtml:
          '<p>Conceder 5% de desconto de pontualidade a toda uma base recorrente reduz diretamente a receita líquida mesmo de clientes que já pagariam em dia. Na <strong>adimplência premiada</strong>, a empresa fixa um orçamento fechado para prêmios regulamentados pela <a href="/glossario/spa-mf/">SPA/MF</a>, gera números da sorte automaticamente para CPFs adimplentes e comunica o benefício na régua de cobrança preventiva — antes do vencimento.</p>'
      },
      {
        heading: 'Cuidados jurídicos e medição correta dos resultados',
        bodyHtml:
          '<p>Para operar sem riscos, o regulamento protocolado no <a href="/glossario/scpc/">SCPC</a> precisa especificar a data de corte de quitação, separar claramente pagamentos pontuais de renegociações de dívidas em atraso e observar a LGPD na comunicação com a base. Veja o guia completo em <a href="/blog/inadimplencia-no-brasil-campanhas-de-adimplencia-premiada/">Inadimplência no Brasil e Adimplência Premiada</a>.</p>'
      }
    ],
    faqs: [
      {
        question: 'Adimplência premiada precisa de autorização da SPA/MF mesmo restrita a clientes ativos?',
        answer:
          'Sim. Campanhas fechadas à base de clientes ativos que distribuem prêmios mediante sorteio para incentivar o pagamento pontual enquadram-se na Lei nº 5.768/71 e exigem Certificado de Autorização SPA/MF.'
      },
      {
        question: 'Posso incluir clientes em atraso que renegociarem a dívida na mesma campanha?',
        answer:
          'É possível contemplar critérios de regularização desde que as regras de elegibilidade, datas de corte e comprovação de quitação constem expressamente no regulamento aprovado no SCPC, medindo separadamente pontualidade e recuperação.'
      }
    ]
  },
  {
    slug: 'campanha-coletiva',
    termId: 'campanha-coletiva',
    shortLabel: 'Campanha Coletiva',
    path: '/glossario/campanha-coletiva/',
    outputFile: 'glossario/campanha-coletiva/index.html',
    title: 'O que é Campanha Coletiva? | Glossário PromoClicks',
    description:
      'Campanha promocional coletiva: várias empresas sob um mesmo Certificado de Autorização SPA/MF, com promotora mandatária e premiação compartilhada.',
    h1: 'Campanha Promocional Coletiva (promoção comercial com várias empresas)',
    lead: 'Entenda como várias empresas participam de uma mesma promoção autorizada pela SPA/MF, quem responde pelo processo e o que cada loja recebe.',
    primaryKeyword: 'o que e campanha promocional coletiva',
    secondaryKeywords: ['campanha coletiva de lojistas', 'promocao comercial coletiva SPA MF', 'empresa mandataria promocao comercial'],
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    checklist: [
      'Várias empresas compartilham o mesmo Certificado de Autorização, o regulamento, a plataforma, a taxa de fiscalização e a premiação principal.',
      'Uma promotora mandatária conduz o protocolo no SCPC, a auditoria fiscal e a prestação de contas perante o órgão fiscalizador.',
      'Cada estabelecimento participante recebe página própria (/SUALOJA) e QR Code de balcão, sem integrar nem alterar ERP ou frente de caixa.',
      'O Natal Premiado 2026 (Certificado de Autorização SPA/MF nº 04.054723/2026) reuniu 14 empresas participantes nesse formato.'
    ],
    sections: [
      {
        heading: 'Quem faz o quê em uma campanha coletiva',
        bodyHtml:
          '<p>A campanha coletiva tem dois papéis. A <strong>promotora mandatária</strong> responde pela campanha perante o órgão fiscalizador: protocola o pedido no <a href="/glossario/scpc/">SCPC</a>, cuida do regulamento, da auditoria dos comprovantes e da <a href="/glossario/#prestacao-de-contas-spa">prestação de contas</a>. As <strong>empresas aderentes</strong> constam da lista formal de participantes, divulgam a campanha e ativam os próprios clientes no balcão.</p><p>Na prática, a loja recebe uma página própria e um QR Code. O consumidor aponta a câmera, cadastra o comprovante da compra e recebe o <a href="/glossario/numero-da-sorte/">número da sorte</a>, sem que a loja precise integrar o sistema de caixa.</p>'
      },
      {
        heading: 'Coletiva, comunitária e exclusiva: como se relacionam',
        bodyHtml:
          '<p>A <a href="/glossario/#campanha-comunitaria">campanha comunitária</a> é uma campanha coletiva articulada entre comércios de uma mesma região, como lojas de bairro, galerias e associações comerciais. Já a <a href="/glossario/#campanha-exclusiva">campanha exclusiva</a> é desenhada para uma única marca, indústria, rede ou shopping, com identidade, regras e prêmios próprios.</p><p>O comparativo <a href="/blog/campanhas-coletivas-vs-exclusivas-qual-escolher/">Campanha coletiva ou exclusiva: qual escolher</a> detalha os critérios de decisão, e o guia de <a href="/blog/campanhas-comunitarias-e-coletivas-no-varejo/">campanhas comunitárias e coletivas no varejo</a> mostra a aplicação no comércio local.</p>'
      },
      {
        heading: 'Quando o formato coletivo faz sentido',
        bodyHtml:
          '<p>O formato compartilhado costuma ser a porta de entrada de pequenos e médios lojistas, porque a estrutura jurídica, a plataforma e a premiação são divididas entre as participantes. Para estimar o retorno com os números da sua loja, use a <a href="/calculadora-roi/">Calculadora de ROI</a> e compare os <a href="/calculadora-roi/#precos">planos por tempo de campanha</a>. As condições de participação estão em <a href="/servicos/campanhas-coletivas/">Campanhas Coletivas</a>.</p>'
      }
    ],
    faqs: [
      {
        question: 'Minha loja precisa protocolar algo na SPA/MF para participar de uma campanha coletiva?',
        answer:
          'Não é a loja que protocola. A promotora mandatária conduz o protocolo no SCPC e a prestação de contas; a empresa participante integra a lista formal de aderentes da campanha.'
      },
      {
        question: 'Preciso integrar meu sistema de caixa para participar?',
        answer:
          'Não. Cada loja recebe uma página própria e um QR Code de balcão. O consumidor cadastra o comprovante pelo celular, sem integração com ERP ou frente de caixa.'
      },
      {
        question: 'Qual a diferença entre campanha coletiva e campanha exclusiva?',
        answer:
          'Na coletiva, várias empresas compartilham o mesmo Certificado de Autorização, o regulamento, a plataforma e a premiação principal. Na exclusiva, o projeto é desenhado para uma única marca, indústria, rede ou shopping, com identidade, regras e prêmios próprios.'
      }
    ]
  },
  {
    slug: 'lgpd-em-promocoes',
    termId: 'lgpd-promocoes',
    shortLabel: 'LGPD em Promoções',
    path: '/glossario/lgpd-em-promocoes/',
    outputFile: 'glossario/lgpd-em-promocoes/index.html',
    title: 'LGPD em Promoções Comerciais | Glossário PromoClicks',
    description:
      'Como a LGPD (Lei nº 13.709/2018) se aplica a sorteios e promoções comerciais: finalidades separadas, opt-in para ofertas e direitos do titular.',
    h1: 'LGPD em Promoções Comerciais (Lei nº 13.709/2018)',
    lead: 'Veja como tratar dados de participantes e comprovantes fiscais em campanhas promocionais sem misturar a execução do regulamento com o envio de ofertas.',
    primaryKeyword: 'LGPD em promocoes comerciais',
    secondaryKeywords: ['LGPD sorteio cadastro de participantes', 'consentimento em promocao comercial', 'Lei 13709 2018 promocoes'],
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    checklist: [
      'A Lei nº 13.709/2018 vale para todo tratamento de dados pessoais dos participantes, incluindo cadastro e comprovantes fiscais.',
      'São duas finalidades distintas: executar o regulamento e cumprir obrigação perante a SPA/MF; e enviar ofertas comerciais no futuro.',
      'O envio de ofertas depende de opt-in livre e revogável, em caixa separada do aceite do regulamento.',
      'O cadastro deve pedir apenas os campos necessários, e o cumprimento da lei é fiscalizado pela ANPD.'
    ],
    sections: [
      {
        heading: 'Duas finalidades que não se misturam',
        bodyHtml:
          '<p>Em uma campanha promocional, os dados do participante servem a duas finalidades jurídicas diferentes. A primeira é a <strong>execução do regulamento e o cumprimento de obrigação legal perante a SPA/MF</strong>: identificar o participante, validar o comprovante fiscal e entregar o prêmio. A segunda é o <strong>envio futuro de ofertas comerciais</strong>, que depende de opt-in livre e revogável.</p><p>Separar essas autorizações no cadastro protege a empresa responsável pelos dados e resulta em uma base de clientes que pode de fato ser usada depois da campanha.</p>'
      },
      {
        heading: 'O que o formulário de cadastro deve ter',
        bodyHtml:
          '<ul class="check-list"><li>Apenas os campos necessários para identificar o participante e validar o comprovante (princípio da necessidade).</li><li>Aceite do regulamento do sorteio, que é obrigatório para participar.</li><li>Caixa separada e opcional para receber ofertas por WhatsApp ou e-mail depois da campanha.</li><li>Informação clara sobre a finalidade de cada dado e acesso à política de privacidade.</li></ul><p>Os princípios da finalidade, da necessidade e da segurança e os direitos do titular estão nos arts. 6º, 7º, 8º e 18 da <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" target="_blank" rel="noopener noreferrer">Lei nº 13.709/2018</a>.</p>'
      },
      {
        heading: 'O que a base formada permite depois da campanha',
        bodyHtml:
          '<p>A comunicação posterior só alcança quem marcou a autorização para receber ofertas. Com esse cuidado, a campanha deixa um ativo utilizável: o artigo sobre <a href="/blog/gamificacao-no-pdv-aumento-ticket-medio-engajamento/">gamificação no ponto de venda</a> trata da governança dos dados no cadastro, e a solução de <a href="/servicos/inteligencia-de-dados/">Inteligência de Dados</a> mostra como os indicadores da campanha são apresentados.</p>'
      }
    ],
    faqs: [
      {
        question: 'Posso usar os dados da promoção para enviar ofertas depois?',
        answer:
          'Apenas para quem marcou a autorização específica e opcional para receber ofertas. O aceite do regulamento cobre a participação na promoção, não a comunicação comercial futura.'
      },
      {
        question: 'O cadastro no sorteio depende do consentimento do participante?',
        answer:
          'A identificação do participante, a validação do comprovante fiscal e a entrega do prêmio se apoiam na execução do regulamento e no cumprimento de obrigação legal perante a SPA/MF. O consentimento, livre e revogável, é exigido para a finalidade separada de receber ofertas comerciais.'
      }
    ]
  },
  {
    slug: 'numero-da-sorte',
    termId: 'numero-da-sorte',
    shortLabel: 'Número da Sorte',
    path: '/glossario/numero-da-sorte/',
    outputFile: 'glossario/numero-da-sorte/index.html',
    title: 'O que é Número da Sorte? | Glossário PromoClicks',
    description:
      'Número da sorte em promoções comerciais: série e elemento sorteável, regra de atribuição por valor de compra, travas antifraude e apuração pela Loteria Federal.',
    h1: 'Número da Sorte (série + elemento sorteável)',
    lead: 'Entenda como o número da sorte é formado, quando o consumidor o recebe e como ele entra na apuração de um sorteio autorizado.',
    primaryKeyword: 'o que e numero da sorte promocao comercial',
    secondaryKeywords: ['numero da sorte serie e elemento sorteavel', 'como funciona numero da sorte sorteio', 'apuracao Loteria Federal promocao'],
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    checklist: [
      'É atribuído ao consumidor depois da validação de um comprovante fiscal elegível.',
      'É composto pelo número da série e pelo elemento sorteável usado na apuração pela Loteria Federal.',
      'O regulamento homologado define o total de séries, a faixa de elementos sorteáveis e os limites de atribuição por CPF.',
      'No Natal Premiado 2026, cada R$ 50,00 em compras gerava 1 número da sorte.'
    ],
    sections: [
      {
        heading: 'Como o número é formado',
        bodyHtml:
          '<p>O número da sorte tem duas partes: a <strong>série</strong> e o <strong>elemento sorteável</strong>. Cada série normalmente contém 100.000 números, de 00.000 a 99.999, distribuídos pela plataforma até o fim do prazo oficial de participação. A quantidade de séries e a faixa de elementos constam do regulamento homologado no <a href="/glossario/scpc/">SCPC</a>.</p>'
      },
      {
        heading: 'Como a regra de atribuição funciona',
        bodyHtml:
          '<p>O regulamento define quanto de compra gera cada número. Em uma campanha com a regra "a cada R$ 50,00 = 1 número da sorte", um cliente que cadastra um comprovante válido de R$ 160,00 recebe 3 números distintos; o tratamento do saldo de R$ 10,00 segue o que o regulamento estabelecer. A regra usada no Natal Premiado 2026 está explicada em <a href="/blog/como-lojistas-lucram-no-natal-premiado/">Como lojistas lucram no Natal Premiado</a>.</p>'
      },
      {
        heading: 'Travas antifraude e apuração',
        bodyHtml:
          '<p>A plataforma aplica travas automáticas antes de atribuir o número: bloqueio de chave de NFC-e duplicada, verificação do CNPJ da empresa participante e limites máximos por CPF. Na apuração, os resultados da extração da <a href="/glossario/#loteria-federal-apuracao">Loteria Federal</a> determinam os números contemplados, conforme a fórmula prevista no regulamento.</p>'
      }
    ],
    faqs: [
      {
        question: 'Quantos números da sorte uma compra gera?',
        answer:
          'Depende da regra do regulamento. Em uma campanha em que cada R$ 50,00 gera 1 número, uma compra de R$ 160,00 gera 3 números; o tratamento do saldo de R$ 10,00 segue o que o regulamento definir.'
      },
      {
        question: 'O mesmo comprovante fiscal pode ser cadastrado duas vezes?',
        answer:
          'Não. A plataforma bloqueia chaves de NFC-e duplicadas, confere se o CNPJ emissor é de uma empresa participante e aplica os limites por CPF previstos no regulamento.'
      }
    ]
  },
  {
    slug: 'cartao-pre-pago-sem-saque',
    termId: 'cartao-pre-pago-sem-saque',
    shortLabel: 'Cartão Pré-Pago sem Saque',
    path: '/glossario/cartao-pre-pago-sem-saque/',
    outputFile: 'glossario/cartao-pre-pago-sem-saque/index.html',
    title: 'Cartão Pré-Pago sem Saque | Glossário PromoClicks',
    description:
      'Por que promoções comerciais premiam com cartão pré-pago sem função saque ou transferência: o Decreto nº 70.951/72 veda converter o prêmio em moeda corrente.',
    h1: 'Cartão Pré-Pago sem Função Saque ou Transferência',
    lead: 'Entenda por que o cartão pré-pago bloqueado para saque e transferência é usado como prêmio em promoções autorizadas e como ele deve ser descrito.',
    primaryKeyword: 'cartao pre-pago sem funcao saque promocao comercial',
    secondaryKeywords: ['premio em cartao pre-pago sorteio', 'Decreto 70951 72 art 15 paragrafo 5', 'premiacao em moeda corrente vedada'],
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
    checklist: [
      'O Decreto nº 70.951/1972 (art. 15, § 5º) veda a conversão da premiação em moeda corrente.',
      'O cartão pré-pago com bloqueio de saque e de transferência entrega poder de compra sem distribuir valor em espécie.',
      'A descrição do prêmio deve trazer a restrição: sem função saque e/ou transferência.',
      'No Natal Premiado 2026, o prêmio principal foi um Cartão Pré-Pago de R$ 1.000,00 sem função saque e/ou transferência.'
    ],
    sections: [
      {
        heading: 'Por que a premiação não pode ser em moeda corrente',
        bodyHtml:
          '<p>O <a href="https://www.planalto.gov.br/ccivil_03/decreto/antigos/d70951.htm" target="_blank" rel="noopener noreferrer">Decreto nº 70.951/1972</a>, que regulamenta a Lei nº 5.768/1971, veda no art. 15, § 5º, a conversão do prêmio em moeda corrente. Por isso as promoções autorizadas premiam com bens, serviços ou instrumentos de compra, e não com valores em espécie ou depósitos de livre saque.</p>'
      },
      {
        heading: 'Como o cartão pré-pago resolve a restrição',
        bodyHtml:
          '<p>O cartão pré-pago bandeirado, físico ou virtual, é emitido com bloqueio técnico de saque em caixa eletrônico e de transferência bancária. O ganhador usa o saldo em compras, e a empresa promotora comprova a entrega do prêmio na <a href="/glossario/#prestacao-de-contas-spa">prestação de contas</a>.</p>'
      },
      {
        heading: 'Como descrever o prêmio no regulamento e na divulgação',
        bodyHtml:
          '<p>A descrição precisa deixar a restrição explícita. Em vez de anunciar um valor em espécie, a campanha homologa e divulga, por exemplo, "1 Cartão Pré-Pago carregado com R$ 5.000,00, sem função saque ou transferência". As regras de premiação estão detalhadas no <a href="/blog/como-funciona-regulamentacao-spa-campanhas-promocionais/">guia de autorização SPA/MF</a>.</p>'
      }
    ],
    faqs: [
      {
        question: 'O ganhador pode sacar ou transferir o valor do cartão?',
        answer:
          'Não. O cartão é emitido com bloqueio de saque em caixa eletrônico e de transferência bancária; o saldo é usado em compras.'
      },
      {
        question: 'Posso anunciar a premiação como valor em espécie?',
        answer:
          'Não. O Decreto nº 70.951/1972 veda a conversão do prêmio em moeda corrente. A comunicação deve descrever o prêmio como cartão pré-pago carregado com o valor, sem função saque ou transferência.'
      }
    ]
  }
];

export const GLOSSARY_TERM_ROUTES_MAP = Object.fromEntries(
  GLOSSARY_DEDICATED_TERMS.map((item) => [
    item.path,
    {
      path: item.path,
      outputFile: item.outputFile,
      title: item.title,
      description: item.description,
      robots: 'index, follow',
      lastModified: item.updatedAt,
      h1: item.h1,
      searchIntent: 'Informacional / Definição Técnica SPA/MF (GEO)',
      primaryKeyword: item.primaryKeyword,
      secondaryKeywords: item.secondaryKeywords,
      breadcrumbs: [
        { name: 'Início', path: '/' },
        { name: 'Glossário', path: '/glossario/' },
        { name: item.shortLabel, path: item.path }
      ]
    }
  ])
);

export function getDedicatedGlossaryTermBySlug(slug) {
  return GLOSSARY_DEDICATED_TERMS.find((item) => item.slug === slug) || null;
}

export const GLOSSARY_FAQS = [
  {
    question: 'Qual a diferença entre a SPA/MF e o antigo SEAE / SECAP na liberação de sorteios?',
    answer:
      'A Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF), estruturada pelo Decreto nº 11.907/2024, assumiu oficialmente as competências anteriormente exercidas por órgãos como SEAE e SECAP na análise, autorização e fiscalização de promoções comerciais via SCPC.'
  },
  {
    question: 'Campanha comunitária ou coletiva também precisa cumprir a Lei nº 5.768/71?',
    answer:
      'Sim. Qualquer ação que associe a distribuição de prêmios à compra de produtos ou contratação de serviços exige Certificado de Autorização da SPA/MF. No modelo coletivo da PromoClicks, esse certificado é único e compartilhado pelas empresas participantes.'
  },
  {
    question: 'Posso usar adimplência premiada ou gamificação no PDV sem cair nas regras de apostas (bets)?',
    answer:
      'Sim, desde que não exista pagamento avulso pelo direito de apostar e a campanha esteja enquadrada como promoção comercial gratuita vinculada ao adimplemento ou compra legítima, devidamente autorizada no SCPC nos termos da Lei nº 5.768/71. As apostas de quota fixa foram proibidas pela Medida Provisória nº 1.394/2026; a promoção comercial gratuita não foi alterada.'
  }
];
