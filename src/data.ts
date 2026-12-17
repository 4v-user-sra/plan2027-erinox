export const openingData = {
  titlePrefix: "Retrospectiva 2026 & Planejamento",
  titleHighlight: "1º Semestre 2027",
  client: "Erinox × V4 Company",
  subtitle: "Da fábrica em Itaquera para quem cozinha em escala: transformando busca por inox em venda registrada",
};

export interface ProductLineMetric {
  product: string;
  investment: string;
  conversions: string;
  costPerConversion: string;
  sharePercent: number;
}

export interface PerformanceCardMetric {
  label: string;
  value: string;
  detail: string;
  fillPercent: number;
}

export const performance2026Data = {
  title: "1. Faturamento & Mídia 2026",
  subtitle:
    "Consolidado de 01/01 a 13/12/2026 · Google Ads (único canal com veiculação em 2026), vendas reportadas pelo Robson no grupo e dados do Kommo.",
  featuredRevenue: {
    eyebrow: "VENDAS REPORTADAS · 2026 (AGO–DEZ)",
    numericValue: 417.7,
    decimals: 1,
    prefix: "R$ ",
    suffix: " mil",
    unitNote:
      "17 vendas reportadas no grupo · ticket médio R$ 24,6 mil · ago R$ 137 mil (9) · out R$ 211,3 mil (6) · nov R$ 5 mil (queimador, cliente de carteira) · dez R$ 64,4 mil (General Goods). No Q4: R$ 275,7 mil atribuídos ao tráfego sobre R$ 5,0 mil de mídia (ROAS 55x).",
    kommoNote:
      "No Kommo: 0 vendas registradas em 2026 (última \"Venda ganha\" em out/2024) · 54 oportunidades em Orçamento enviado → Aguardando pagamento, todas sem valor.",
  },
  productBreakdown: {
    title: "INVESTIMENTO POR LINHA DE PRODUTO · GOOGLE ADS (01/08–16/12/2026)",
    subtitle:
      "Total investido: R$ 9,5 mil · 430 conversões (~R$ 22,12/conversão). Meta Ads sem veiculação no período.",
    rows: [
      {
        product: "CALDEIRÃO",
        investment: "R$ 8.358,32 (88%)",
        conversions: "400,5",
        costPerConversion: "R$ 20,87",
        sharePercent: 88,
      },
      {
        product: "CAFETEIRA",
        investment: "R$ 1.153,84 (12%)",
        conversions: "29,5",
        costPerConversion: "R$ 39,11",
        sharePercent: 12,
      },
    ] as ProductLineMetric[],
    footnote:
      "Conversões = contatos no WhatsApp medidos no Google (+ conversões offline do Kommo desde 10/12).",
  },
  cards: [
    {
      label: "INVESTIMENTO AGO–DEZ",
      value: "R$ 9,5 mil",
      detail: "100% Google · Q4: R$ 5,0 mil",
      fillPercent: 100,
    },
    {
      label: "IMPRESSÕES",
      value: "16,8 mil",
      detail: "100% Pesquisa",
      fillPercent: 82,
    },
    {
      label: "VENDAS REPORTADAS",
      value: "17 vendas",
      detail: "R$ 417,7 mil · ROAS Q4 55x",
      fillPercent: 90,
    },
    {
      label: "CLIQUES / CTR",
      value: "2.603",
      detail: "CTR 15,51% · conversão 16,52%",
      fillPercent: 78,
    },
    {
      label: "CONVERSÕES",
      value: "430",
      detail: "R$ 22,12 · melhor mês dez (R$ 16,77) · pior nov (R$ 61,79)",
      fillPercent: 85,
    },
    {
      label: "ENTRADAS NO KOMMO",
      value: "799",
      detail: "100% paradas na Entrada · nenhuma no funil",
      fillPercent: 72,
    },
  ] as PerformanceCardMetric[],
};

export interface CreativeWin {
  id: string;
  badge: string;
  statLabel: string;
  title: string;
  adCopy: string;
  metrics: { label: string; value: string }[];
}

export interface SearchHighlightRow {
  campaign: string;
  clicksImpr: string;
  ctr: string;
  costPerConversion: string;
  conversions: string;
}

export const winsSectionData = {
  title: "2. Criativos Campeões & Estratégias",
  subtitle:
    "Busca por intenção, LP dedicada e WhatsApp direto: 484 conversões a R$ 12,43 nos 3 anúncios campeões.",
  creatives: [
    {
      id: "win-cozinha-industrial",
      badge: "CRIATIVO #01 · GOOGLE · PESQUISA",
      statLabel: "193 conversões",
      title: "Cozinha Industrial Inox — \"Projeto Sob Medida\"",
      adCopy:
        "Projeto sob medida para restaurantes e indústrias, preço de fábrica e entrega rápida, CTA \"Fale com especialista no WhatsApp\".",
      metrics: [
        { label: "Período destaque", value: "fev–jun/2026" },
        { label: "Custo por conversão", value: "R$ 7,36" },
        {
          label: "Conversões",
          value: "193 (CTR 5,72%) · o 2º anúncio da mesma campanha (\"Para operação de Grande Porte\") fez 166 a R$ 6,56",
        },
      ],
    },
    {
      id: "win-caldeirao-304",
      badge: "CRIATIVO #02 · GOOGLE · PESQUISA",
      statLabel: "R$ 16,59 / conversão",
      title: "Caldeirão Industrial Inox 304 (SP)",
      adCopy:
        "\"Caldeirões industriais em inox para alta produção. Solicite orçamento rápido.\" Fabricação própria e atendimento especializado.",
      metrics: [
        { label: "Período destaque", value: "jan–out/2026" },
        { label: "Custo por conversão", value: "R$ 16,59" },
        { label: "Conversões", value: "161,7 (CTR 16,33%)" },
      ],
    },
    {
      id: "win-caldeirao-gas-vapor",
      badge: "CRIATIVO #03 · GOOGLE · PESQUISA",
      statLabel: "R$ 14,79 / conversão",
      title: "Caldeirão a Gás ou Vapor — LP Nova (SP-MG-ES)",
      adCopy:
        "\"Fábrica com mais de 30 anos. Equipamentos em inox sob medida. Chame no WhatsApp e compre.\"",
      metrics: [
        { label: "Período destaque", value: "jul–dez/2026" },
        { label: "Custo por conversão", value: "R$ 14,79" },
        { label: "Conversões", value: "130 (CTR 18,32%)" },
      ],
    },
  ] as CreativeWin[],
  searchHighlight: {
    eyebrow: "DESTAQUE GOOGLE ADS · PESQUISA 2026",
    title: "Performance por Campanha no Google Search",
    rows: [
      {
        campaign: "Cozinha Industrial · Estados BR",
        clicksImpr: "1.733 · 34.857",
        ctr: "4,97%",
        costPerConversion: "R$ 7,24",
        conversions: "362",
      },
      {
        campaign: "Caldeirão · Estados SP",
        clicksImpr: "3.156 · 20.313",
        ctr: "15,54%",
        costPerConversion: "R$ 17,49",
        conversions: "433",
      },
      {
        campaign: "Caldeirão · SP · Teste B (desde 13/10)",
        clicksImpr: "233 · 1.417",
        ctr: "16,44%",
        costPerConversion: "R$ 17,49",
        conversions: "83 (taxa de conversão 35,6%)",
      },
    ] as SearchHighlightRow[],
  },
};

export interface LearningFailureItem {
  tag: string;
  isAvoid?: boolean;
  title: string;
  description: string;
  newRule: string;
}

export const learningsSectionData = {
  title: "3. O Que Funcionou × O Que Evitar · Regras 2027",
  subtitle: "Diretrizes do Google Ads, do Kommo e do grupo em 2026.",
  items: [
    {
      tag: "FUNCIONOU · CAMPANHA / PALAVRA-CHAVE",
      title: "Cozinha completa é o lead mais barato da conta",
      description:
        "A campanha de Cozinha Industrial fez 362 conversões a R$ 7,24, 2,5x mais barata que o caldeirão na Pesquisa (R$ 17,82). Foi pausada em julho e, em dez, os termos de \"montar restaurante\" seguiram com o menor custo (R$ 14,60).",
      newRule: "Cozinha completa sempre no ar, com verba e LP próprias, separada do caldeirão.",
    },
    {
      tag: "FUNCIONOU · LP / ESTRUTURA",
      title: "LP dedicada + horário comercial + teste A/B",
      description:
        "A LP nova dobrou a taxa de conversão (de 7,5% para 15–20%), o Teste B chegou a 35,6% e o custo caiu de R$ 61,79 (nov) para R$ 18,27 (dez).",
      newRule: "Todo produto com LP própria e A/B ativo; nenhuma LP nova sobe sem aprovação prévia do Robson.",
    },
    {
      tag: "EVITAR · ATRIBUIÇÃO / DADOS",
      isAvoid: true,
      title: "Venda fora do Kommo = ROAS invisível",
      description:
        "Nenhuma venda de 2026 está no Kommo, as 54 oportunidades abertas estão sem valor e 286 dos 287 leads do funil não têm tag de origem. Os R$ 417,7 mil só existem no grupo.",
      newRule:
        "Toda venda entra no Kommo com valor e origem em até 48h, alimentando a conversão offline do Google toda semana.",
    },
    {
      tag: "EVITAR · FUNIL / VELOCIDADE",
      isAvoid: true,
      title: "Lead \"frio\" descartado sem follow-up",
      description:
        "Novembro fechou sem venda nova, com propostas abertas (5 caldeirões para o Paraguai, câmara mortuária, hospital, escola), retorno parcial às 7 repescagens e 1.156 conversas paradas na Entrada.",
      newRule:
        "Lead só vira \"frio\" depois de 3 tentativas (D+1/D+3/D+7) e com motivo registrado; revenda e licitação recebem tag própria e saem da conta de qualificados.",
    },
  ] as LearningFailureItem[],
};

export interface TimelinePhaseItem {
  label: string;
  value: string;
  detail: string;
}

export const projectTimeline2026Data = {
  title: "4. Volume de Entregas & Governança 2026",
  subtitle: "Entregas técnicas, rituais e estrutura comercial implementados entre set e dez/2026.",
  phases: [
    {
      label: "REUNIÕES & RITUAIS",
      value: "6 reuniões (1 presencial)",
      detail:
        "Apresentação (09/10), visita à fábrica (15/10), check-ins (22/10 e 19/11) e fecha mês (05/11 e 03/12), além do handover interno (24/09) e overview semanal às sextas.",
    },
    {
      label: "LANDING PAGES & CAMPANHAS",
      value: "3 LPs no ar + 1 em produção",
      detail:
        "Caldeirão Teste B (13/10), Cafeteiras temporária (10/11) e A/B (04/12), copy da Câmara Mortuária aprovada (26/11), horário comercial (28/10) e 3 roteiros Bella Napoli (19/11).",
    },
    {
      label: "CRM & ESTRUTURA",
      value: "7 repescagens + conversão offline",
      detail:
        "79 contatos repescados (27/10 a 11/12), Kommo estabilizado (14/10), disparo Black Friday (27/11) e conversões offline Kommo → Google Ads (10/12).",
    },
  ] as TimelinePhaseItem[],
};

export interface MediaScaleStage {
  stage: string;
  budget: string;
  leadsRange: string;
  targetCost: string;
  focus: string;
  barPercent: number;
}

export interface NewIdeaItem {
  id: string;
  title: string;
  impact: string;
  detail: string;
}

export const goals2027Data = {
  title: "5. Visão 2027, Metas & Novas Alavancas",
  businessGoal: {
    eyebrow: "METAS DE NEGÓCIO · ATÉ JUNHO/2027",
    numericValue: 200,
    prefix: "R$ ",
    suffix: " mil/mês",
    detail: "em vendas de origem digital registradas no Kommo",
  },
  mediaScale: {
    eyebrow: "ESCALA DE MÍDIA & PROJEÇÃO",
    title: "Evolução de Investimento, Conversões & Qualificação",
    subtitle:
      "Critério de qualificação: lead com produto e medida definidos, compra para uso próprio (não revenda nem licitação) e conversa além da 1ª mensagem; pedidos de assistência, troca ou entrega ficam fora do funil.",
    stages: [
      {
        stage: "Histórico · Q4/2026 (out–dez/26)",
        budget: "R$ 2.600–3.000/mês",
        leadsRange: "21–102 conversões",
        targetCost: "R$ 30,50 (out) · R$ 61,79 (nov) · R$ 18,27 (dez)",
        focus: "Foco: Novas LPs, horário comercial, A/B e conversão offline",
        barPercent: 62,
      },
      {
        stage: "Q1 2027 · Consolidação (jan–mar/27)",
        budget: "R$ 3.500–4.000/mês",
        leadsRange: "150–200 conversões",
        targetCost: "≤ R$ 30",
        focus: "Foco: Caldeirão a R$ 750/semana + lançamento da Câmara Mortuária (R$ 1.500–2.000)",
        barPercent: 84,
      },
      {
        stage: "Q2 2027 · Escala Qualificada (abr–jun/27)",
        budget: "R$ 4.000–4.500/mês",
        leadsRange: "220–280 conversões",
        targetCost: "≤ R$ 30",
        focus: "Foco: Cozinha completa nacional + cafeteiras validadas",
        barPercent: 100,
      },
    ] as MediaScaleStage[],
  },
  newIdeasSection: {
    eyebrow: "ALAVANCAS DE CRESCIMENTO 2027",
    title: "Novas Alavancas de Crescimento",
    ideas: [
      {
        id: "camara-mortuaria",
        impact: "R$ 32 MIL POR CORPO · MARGEM ~40%",
        title: "Câmara Mortuária no Google",
        detail:
          "Lançamento em janeiro com copy aprovada e verba própria, para hospitais e funerárias. Só Google, por risco de política no Meta.",
      },
      {
        id: "cozinha-industrial",
        impact: "MENOR CUSTO DA CONTA",
        title: "Cozinha Industrial completa",
        detail:
          "Reativar a campanha de 362 conversões a R$ 7,24 para quem monta o restaurante inteiro, com ticket agregado maior.",
      },
      {
        id: "pronta-entrega",
        impact: "ESTOQUE PARA 400 CALDEIRÕES",
        title: "Pronta entrega no início do ano",
        detail:
          "Jan–fev é o período tranquilo da fábrica e as compras adiadas pela eleição tendem a voltar.",
      },
      {
        id: "pizzarias-parceiras",
        impact: "PROVA SOCIAL REAL",
        title: "Pizzarias parceiras (Bella Napoli e outras)",
        detail:
          "Pizzarias que trocaram panela por caldeirão de 200–300L, no remarketing do Meta e nas LPs.",
      },
      {
        id: "regua-reativacao",
        impact: "DESTRAVAR 54 ORÇAMENTOS ABERTOS",
        title: "Régua de reativação trimestral",
        detail:
          "Formato do disparo de Black Friday (comissão de até 6%) sobre orçamentos abertos e conversas paradas.",
      },
    ] as NewIdeaItem[],
  },
  creativesIdeasSection: {
    eyebrow: "COMUNICAÇÃO & CRIATIVOS · GOOGLE ADS + META (REMARKETING)",
    title: "Novas Ideias de Criativos",
    ideas: [
      {
        id: "troquei-panela",
        impact: "PROVA SOCIAL · VÍDEO DE CLIENTE",
        title: "\"Troquei a panela pelo caldeirão\"",
        detail: "Dono da Bella Napoli mostrando o caldeirão de 300L no preparo dos recheios.",
      },
      {
        id: "itaquera-30-anos",
        impact: "BASTIDORES · AUTORIDADE DE FÁBRICA",
        title: "\"30 anos de inox em Itaquera\"",
        detail:
          "Vídeo curto do chão de fábrica (inox 304, solda, expedição) reforçando o preço direto de fábrica.",
      },
      {
        id: "tampa-comparativo",
        impact: "COMPARATIVO TÉCNICO",
        title: "Tampa americana × autoclave",
        detail:
          "Peça e anúncio de pesquisa que explicam quando usar cada modelo, puxando a tampa americana, que é a mais vendida.",
      },
      {
        id: "estoque-inicio-ano",
        impact: "OFERTA DE INÍCIO DE ANO",
        title: "\"Caldeirão em estoque, pronto para entregar\"",
        detail:
          "Anúncio de pesquisa com CTA direto de compra (\"comprar agora\", \"solicitar orçamento\"), formato que teve maior taxa de cliques no fecha mês de 03/12.",
      },
    ] as NewIdeaItem[],
  },
};

export interface CampaignDetailField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CampaignCardItem {
  title: string;
  period: string;
  fields: CampaignDetailField[];
}

export interface MonthQuadrantPlan {
  index: string;
  month: string;
  quarterLabel: string;
  focusTitle: string;
  campaigns: CampaignCardItem[];
}

export const q1CampaignsSchedule: MonthQuadrantPlan[] = [
  {
    index: "01",
    month: "Janeiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Foco: Retomada pós-recesso",
    campaigns: [
      {
        title: "Câmara Mortuária · lançamento",
        period: "a partir de 06/01",
        fields: [
          { label: "Oferta / Produto", value: "câmara mortuária de 2, 3 e 4 corpos." },
          { label: "Canal", value: "Google Search + LP Câmara Mortuária." },
          { label: "Criativo / Ângulo", value: "técnico, inox 304, direto de fábrica." },
        ],
      },
      {
        title: "Compras Adiadas 2027",
        period: "06–31/01",
        fields: [
          {
            label: "Oferta / Produto",
            value: "caldeirões em estoque + condição de início de ano para os orçamentos abertos.",
          },
          { label: "Canal", value: "Google Search (SP-RJ-MG) + Kommo/WhatsApp." },
          { label: "Criativo / Ângulo", value: "pronta entrega direto da fábrica." },
        ],
      },
    ],
  },
  {
    index: "02",
    month: "Fevereiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Foco: Cozinha completa",
    campaigns: [
      {
        title: "Cozinha Industrial Completa",
        period: "a partir de 02/02",
        fields: [
          { label: "Oferta / Produto", value: "projeto sob medida de cozinha industrial." },
          { label: "Canal", value: "Google Search (termos de montar restaurante/cozinha) + LP Cozinha." },
          { label: "Criativo / Ângulo", value: "\"Monte sua cozinha direto da fábrica\"." },
        ],
      },
    ],
  },
  {
    index: "03",
    month: "Março",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Foco: Prova social",
    campaigns: [
      {
        title: "Remarketing Bella Napoli",
        period: "março",
        fields: [
          { label: "Oferta / Produto", value: "caldeirão 200–300L para pizzarias." },
          { label: "Canal", value: "Meta (remarketing de visitantes das LPs)." },
          { label: "Criativo / Ângulo", value: "vídeo \"Troquei a panela pelo caldeirão\"." },
        ],
      },
      {
        title: "Tampa Americana × Autoclave",
        period: "mar–abr",
        fields: [
          { label: "Oferta / Produto", value: "caldeirões por modelo e capacidade (200/300/500L)." },
          { label: "Canal", value: "Google Search com grupos por modelo." },
          { label: "Criativo / Ângulo", value: "comparativo técnico." },
        ],
      },
    ],
  },
  {
    index: "04",
    month: "Abril",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Foco: Base & escala",
    campaigns: [
      {
        title: "Reativação Q2",
        period: "01–30/04",
        fields: [
          { label: "Oferta / Produto", value: "orçamentos e conversas parados no Kommo." },
          { label: "Canal", value: "WhatsApp/Kommo + remarketing Meta." },
          { label: "Criativo / Ângulo", value: "vídeo da fábrica + condição com prazo." },
        ],
      },
      {
        title: "Expansão de Mídia",
        period: "a partir de abr (Q2)",
        fields: [
          {
            label: "Objetivo / Escala",
            value:
              "subir de R$ 3.500–4.000/mês (Q1) para R$ 4.000–4.500/mês se o Q1 fechar com custo por conversão ≤ R$ 30 e vendas registradas no Kommo com origem.",
            highlight: true,
          },
          {
            label: "Canal",
            value: "Google Search nas frentes de menor custo (prioridade: Cozinha completa e Caldeirão LP Nova).",
          },
          {
            label: "Projeção",
            value:
              "220–280 conversões/mês com custo ≤ R$ 30, calibrada pela taxa de qualificação e pelas vendas registradas no Q1.",
          },
        ],
      },
    ],
  },
  {
    index: "05",
    month: "Maio",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Foco: Novos nichos",
    campaigns: [
      {
        title: "Refeitórios, Hospitais & Cozinhas Centrais",
        period: "mai–jun",
        fields: [
          {
            label: "Oferta / Produto",
            value: "caldeirões 300–500L (gás/vapor) + linha inox 304 para cozinhas de alta produção.",
          },
          {
            label: "Canal",
            value: "Google Search (termos de refeitório/cozinha industrial, negativando licitação) + LP institucional.",
          },
          {
            label: "Criativo / Ângulo",
            value: "\"30 anos em Itaquera equipando hospitais, escolas e grandes refeitórios direto da fábrica\".",
          },
        ],
      },
    ],
  },
  {
    index: "06",
    month: "Junho",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Foco: Prova social & fechamento do semestre",
    campaigns: [
      {
        title: "Pizzarias Parceiras",
        period: "junho",
        fields: [
          { label: "Oferta / Produto", value: "novos depoimentos de pizzarias e restaurantes clientes." },
          { label: "Canal", value: "Meta + YouTube." },
          { label: "Criativo / Ângulo", value: "clientes reais produzindo com Erinox." },
        ],
      },
      {
        title: "Reativação CRM (Últimos 3 Meses)",
        period: "01–30/06",
        fields: [
          { label: "Oferta / Produto", value: "leads e propostas de abr–jun no Kommo." },
          { label: "Canal", value: "Kommo + WhatsApp + remarketing Meta." },
          { label: "Criativo / Ângulo", value: "prova social + condição de fechamento do semestre." },
        ],
      },
    ],
  },
];

export interface RiskItem {
  title: string;
  description: string;
}

export const premisesAndRisksData = {
  title: "7. Compromissos Lado Erinox & Lado V4",
  subtitle: "Alinhamentos para atribuição, velocidade comercial e escala previsível.",
  clientSide: {
    eyebrow: "Operação & Comercial",
    title: "Compromissos da Erinox",
    points: [
      "Robson, Davi e Márcio com follow-up D+1/D+3/D+7 e motivo registrado antes de descartar um lead.",
      "Gravar os vídeos da Bella Napoli e 1 vídeo de fábrica por mês.",
      "Aprovar LPs, copys e ofertas em até 48h.",
      "Manter o PIX semanal da verba em dia e o WhatsApp ativo no recesso.",
    ],
  },
  agencySide: {
    eyebrow: "Performance & Tecnologia",
    title: "Compromissos da V4",
    points: [
      "Varredura do CRM às terças e quintas, com lista de repescagem no grupo.",
      "Overview semanal de métricas (sexta) e fecha mês mensal.",
      "Revisão semanal de termos e negativas (revenda, licitação, peças, usados).",
      "Otimizações e análises constantes das campanhas.",
    ],
  },
  mainRisks: [
    {
      title: "Atendimento concentrado no Robson:",
      description: "descarte rápido como \"lead frio\".",
    },
    {
      title: "Atraso na prova social:",
      description: "vídeos da Bella Napoli pendentes desde 19/11.",
    },
  ] as RiskItem[],
};

export interface DeliveryRowItem {
  when: string;
  what: string;
  who: string;
}

export const deliveriesTableData = {
  title: "8. Cadência de Execução Mês a Mês (Jan–Jun/2027)",
  subtitle: "Responsabilidades e marcos conectados ao plano tático e à governança semanal.",
  rows: [
    {
      when: "Janeiro · 06–15/01",
      what: "Reabertura com verba cheia; Câmara Mortuária no ar (LP + campanha); Compras Adiadas 2027 nos orçamentos abertos.",
      who: "V4 (Andreas, Manu, Giovanna) + Robson (aprovação)",
    },
    {
      when: "Janeiro · terças e quintas",
      what: "Varredura do CRM e repescagem; nenhum lead \"frio\" sem 3 tentativas e motivo.",
      who: "Andreas + Robson/Davi",
    },
    {
      when: "Janeiro · 1ª semana após 06/01",
      what: "Fecha mês de dezembro e abertura de 2027.",
      who: "Andreas + Robson",
    },
    {
      when: "Fevereiro · até 02/02",
      what: "Cozinha Industrial Completa no ar e Cafeteira 100L com a LP vencedora.",
      who: "V4 + Robson",
    },
    {
      when: "Fevereiro · até 28/02",
      what: "Gravação Bella Napoli + 1 vídeo de fábrica.",
      who: "Robson",
    },
    {
      when: "Março · até 31/03",
      what: "Remarketing Bella Napoli e grupos Tampa Americana × Autoclave; fechamento do Q1 por produto.",
      who: "V4 + Robson",
    },
    {
      when: "Abril · 01–30/04",
      what: "Reativação Q2 e revisão de verba pelo critério de escala (custo ≤ R$ 30 + vendas com origem no Kommo).",
      who: "Andreas + Manu + Robson",
    },
    {
      when: "Maio · a partir de 01/05",
      what: "Campanha Refeitórios, Hospitais & Cozinhas Centrais no ar (LP institucional + Google Search para caldeirões 300–500L e linha inox 304, com negativas de licitação).",
      who: "V4 + Robson",
    },
    {
      when: "Junho · até 30/06",
      what: "Pizzarias Parceiras, fechamento do semestre e planejamento do 2º semestre.",
      who: "Todos (Erinox + Squad V4)",
    },
    {
      when: "Contínuo · semanal/mensal",
      what: "Overview semanal · PIX semanal · conversão offline · negativas · anúncios reprovados · % de vendas com origem · fecha mês.",
      who: "Manu, Andreas, Robson",
    },
  ] as DeliveryRowItem[],
};

export const closingData = {
  headline: "Há mais de 30 anos a ERINOX fabrica em inox o que as cozinhas industriais do Brasil usam todo dia.",
  subheadline:
    "Em 2027, cada busca por caldeirão, cozinha industrial e câmara mortuária vai terminar em uma venda registrada.",
};
