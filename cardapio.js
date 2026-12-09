// ============================================================
// CONFIGURAÇÃO E CARDÁPIO
// Para mudar preços ou itens, edite somente este arquivo.
// ============================================================

const CONFIG = {
  nomeLoja: "Cheiro de Pão",
  // WhatsApp que recebe os pedidos (formato: 55 + DDD + número, só dígitos)
  whatsapp: "5575982419173",

  // Regras do cardápio enviado pela loja
  minimoPadrao: 10,          // salgados tradicionais: mínimo de 10 por tipo
  minimoEspecial: 25,        // camarão, carne seca e bacalhau: mínimo de 25 por tipo
  antecedenciaEspecial: 2,   // especiais: 2 dias de antecedência
  antecedenciaPadrao: 1,     // PRESSUPOSTO — confirmar com a loja
  passo: 5,                  // quanto o botão "+" soma depois de atingir o mínimo

  // Doces: sem mínimo por sabor, sem antecedência, forminha inclusa
  minimoDoce: 1,
  inicialDoce: 10,           // o primeiro toque em "Adicionar" já coloca 10 (dá para digitar menos)
  antecedenciaDoce: 0,

  // Grupos do cardápio (chave no topo da lista). A temporada ativa pode trocar esta lista.
  grupos: [
    { id: "salgados", nome: "Salgados", singular: "salgado", plural: "salgados" },
    { id: "doces", nome: "Doces", singular: "doce", plural: "doces" },
  ],
  entradaPercentual: 50,

  pagamentos: ["Pix", "Dinheiro", "Cartão de crédito"],

  condicoes: [
    "Para confirmar o pedido é necessária entrada de 50%.",
    "Desistência ou reagendamento com reembolso integral somente com 3 dias de antecedência da data e horário de retirada.",
    "Não nos responsabilizamos pela não retirada do produto no dia e horário combinados.",
  ],
};

// especial: true  -> mínimo de 25 un. e 2 dias de antecedência
// minimo: N       -> mínimo próprio do item (sem exigir antecedência extra)
// forma           -> qual peça 3D representa o item na bandeja
const CARDAPIO_COMPLETO = [
  {
    id: "fritos",
    grupo: "salgados",
    nome: "Fritos",
    itens: [
      { nome: "Banana real", forma: "bananaReal", preco: 1.4 },
      { nome: "Bolinha de queijo", forma: "bola", preco: 1.4 },
      { nome: "Bolinha de carne seca com banana", forma: "bola", preco: 1.8, especial: true },
      { nome: "Boliviano de frango", forma: "oval", preco: 1.4 },
      { nome: "Boliviano de carne", forma: "oval", preco: 1.4 },
      { nome: "Camarão encapado", forma: "camarao", preco: 3.0, especial: true },
      { nome: "Coxinha", forma: "coxinha", preco: 1.4 },
      { nome: "Croquete de bacalhau", forma: "croquete", preco: 2.0, especial: true },
      { nome: "Risole de camarão", forma: "risole", preco: 2.0, especial: true },
      { nome: "Pastel frito de carne", forma: "pastel", preco: 1.4 },
      { nome: "Pastel frito de frango", forma: "pastel", preco: 1.4 },
      { nome: "Quibe", forma: "quibe", preco: 1.4 },
      { nome: "Turco (queijo e presunto)", forma: "travesseiro", preco: 1.4 },
      { nome: "Travesseiro de calabresa", forma: "travesseiro", preco: 1.4 },
    ],
  },
  {
    id: "assados",
    grupo: "salgados",
    nome: "Assados",
    itens: [
      { nome: "Esfirra de frango", forma: "esfirra", preco: 1.4 },
      { nome: "Esfirra de carne", forma: "esfirra", preco: 1.4 },
      { nome: "Enroladinho de queijo e presunto", forma: "enroladinhoQP", preco: 1.4 },
      { nome: "Enroladinho de salsicha", forma: "enroladinhoSalsicha", preco: 1.4 },
      { nome: "Empada doce", forma: "empada", preco: 1.5 },
      { nome: "Empada de frango", forma: "empada", preco: 1.4 },
      { nome: "Empada de bacalhau", forma: "empada", preco: 2.0, especial: true },
      { nome: "Empada de camarão", forma: "empada", preco: 2.0, especial: true },
      { nome: "Barquete de queijo e presunto", forma: "barquete", preco: 1.4 },
      { nome: "Barquete de camarão", forma: "barquete", preco: 2.0, especial: true },
      { nome: "Barquete de bacalhau", forma: "barquete", preco: 2.0, especial: true },
      { nome: "Pastel de forno", forma: "pastelForno", preco: 1.4 },
      { nome: "Saltenha de carne", forma: "saltenha", preco: 1.5 },
      { nome: "Sonho de goiabada", forma: "sonhoGoiabada", preco: 1.5 },
      { nome: "Sonho de doce de leite", forma: "sonhoDoceLeite", preco: 2.0 },
      { nome: "Sonho de chocolate", forma: "sonhoChocolate", preco: 2.0 },
      { nome: "Tropical", forma: "enroladinho", preco: 1.8 },
    ],
  },
  {
    id: "paezinhos",
    grupo: "salgados",
    nome: "Pãezinhos",
    itens: [
      { nome: "Pãozinho tradicional com recheio", forma: "pao", preco: 1.4 },
      { nome: "Pãozinho queijo cuia", forma: "paoCuia", preco: 1.8 },
      { nome: "Pãozinho peito de peru", forma: "pao", preco: 1.8 },
      { nome: "Pãozinho de atum", forma: "pao", preco: 1.6, minimo: 25 },
      { nome: "Pãozinho de frango", forma: "pao", preco: 1.4 },
      { nome: "Pãozinho queijo parmesão", forma: "paoParmesao", preco: 1.8 },
      { nome: "Pãozinho tradicional sem recheio", forma: "pao", preco: 1.2 },
      { nome: "Pãozinho parmesão sem recheio", forma: "paoParmesao", preco: 1.6 },
      { nome: "Pãozinho queijo cuia sem recheio", forma: "paoCuia", preco: 1.6 },
      { nome: "Mini pão de hot dog", forma: "paoHotdog", preco: 0.5 },
      { nome: "Mini pão de hambúrguer", forma: "paoHamburguer", preco: 0.5 },
      { nome: "Mini hambúrguer", forma: "burger", preco: 2.5 },
    ],
  },
  {
    id: "gourmet",
    grupo: "doces",
    nome: "Gourmet",
    itens: [
      { nome: "Beijinho", forma: "beijinho", preco: 1.5 },
      { nome: "Brigadeiro tradicional", forma: "brigadeiro", preco: 1.5 },
      { nome: "Brigadeiro branco", forma: "brigadeiroBranco", preco: 1.6 },
      { nome: "Brigadeiro gourmet", forma: "brigadeiroGourmet", preco: 1.8 },
      { nome: "Bicho de pé", forma: "bichoDePe", preco: 1.5 },
      { nome: "Bicho de pé com Nutella", forma: "bichoDePeNutella", preco: 1.8 },
      { nome: "Casadinho", forma: "casadinho", preco: 1.5 },
      { nome: "Cajuzinho", forma: "cajuzinho", preco: 1.7 },
      { nome: "Churros", forma: "churros", preco: 1.8 },
      { nome: "Ferrero Rocher", forma: "ferrero", preco: 1.8 },
      { nome: "Ninho", forma: "ninho", preco: 1.5 },
      { nome: "Ninho com Nutella", forma: "ninhoNutella", preco: 1.8 },
      { nome: "Romeu e Julieta", forma: "romeuJulieta", preco: 1.8 },
      { nome: "Ouriço de coco queimado", forma: "ourico", preco: 1.5 },
      { nome: "Brigadeiro de amendoim", forma: "brigadeiroAmendoim", preco: 1.5 },
    ],
  },
  {
    id: "finos",
    grupo: "doces",
    nome: "Finos",
    itens: [
      { nome: "Bombom de amendoim", forma: "bombom", preco: 2.0 },
      { nome: "Caixinha de cereja", forma: "caixinhaCereja", preco: 2.5 },
      { nome: "Caixinha de morango", forma: "caixinhaMorango", preco: 3.5 },
      { nome: "Camafeu de nozes", forma: "camafeu", preco: 2.5 },
      { nome: "Coxinha de morango", forma: "coxinhaMorango", preco: 6.5 },
      { nome: "Loló", forma: "lolo", preco: 2.0 },
      { nome: "Morango coberto", forma: "morangoCoberto", preco: 7.0 },
      { nome: "Trufa de ameixa", forma: "trufaAmeixa", preco: 2.5 },
      { nome: "Trufa de chocolate", forma: "trufaChocolate", preco: 2.0 },
      { nome: "Trufa de limão", forma: "trufaLimao", preco: 2.0 },
      { nome: "Trufa de maracujá", forma: "trufaMaracuja", preco: 2.0 },
      { nome: "Prestígio", forma: "prestigio", preco: 2.0 },
      { nome: "Surpresa de uva", forma: "surpresaUva", preco: 2.0 },
      { nome: "Uva coberta", forma: "uvaCoberta", preco: 3.0 },
    ],
  },
];

// ============================================================
// CARDÁPIO DE NATAL (versão enxuta enviada pela loja)
// ============================================================
// Tortas, quiches e pão de metro são vendidos a quilo, em tamanhos fixos.
// O site mostra um valor APROXIMADO (peso médio do tamanho × preço do quilo);
// o valor final sai na pesagem.
//
// montar.passos: escolhas do cliente. Em cada opção:
//   kg      -> peso médio daquele tamanho
//   precoKg -> preço do quilo daquele sabor/recheio
//   txt     -> como a opção aparece no nome do pedido (padrão: nome em minúsculas)
//   forma   -> qual peça 3D representa a escolha
const CARDAPIO_NATAL = [
  {
    id: "fritos",
    grupo: "salgados",
    nome: "Fritos",
    itens: [
      { nome: "Coxinha", forma: "coxinha", preco: 1.4 },
      { nome: "Boliviano de frango", forma: "oval", preco: 1.4 },
      { nome: "Boliviano de carne", forma: "oval", preco: 1.4 },
      { nome: "Bolinha de queijo", forma: "bola", preco: 1.4 },
      { nome: "Banana real", forma: "bananaReal", preco: 1.4 },
      { nome: "Quibe", forma: "quibe", preco: 1.4 },
      { nome: "Turco (queijo e presunto)", forma: "travesseiro", preco: 1.4 },
      { nome: "Pastel frito de frango", forma: "pastel", preco: 1.4 },
      { nome: "Pastel frito de carne", forma: "pastel", preco: 1.4 },
      { nome: "Croquete de bacalhau", forma: "croquete", preco: 2.0, especial: true },
      { nome: "Camarão encapado", forma: "camarao", preco: 3.0, especial: true },
    ],
  },
  {
    id: "assados",
    grupo: "salgados",
    nome: "Assados",
    itens: [
      { nome: "Empada de frango", forma: "empada", preco: 1.4 },
      { nome: "Empada de camarão", forma: "empada", preco: 2.0, especial: true },
      { nome: "Enroladinho de queijo e presunto", forma: "enroladinhoQP", preco: 1.4 },
      { nome: "Esfirra de frango", forma: "esfirra", preco: 1.4 },
      { nome: "Esfirra de carne", forma: "esfirra", preco: 1.4 },
      { nome: "Saltenha de carne", forma: "saltenha", preco: 1.5 },
      { nome: "Tropical", forma: "enroladinho", preco: 1.8 },
    ],
  },
  {
    id: "paezinhos",
    grupo: "salgados",
    nome: "Pãezinhos",
    itens: [
      { nome: "Pãozinho tradicional sem recheio", forma: "pao", preco: 1.3 },
      { nome: "Pãozinho tradicional com recheio", forma: "pao", preco: 1.4 },
      { nome: "Pãozinho queijo cuia", forma: "paoCuia", preco: 1.8 },
      { nome: "Pãozinho peito de peru", forma: "pao", preco: 1.8 },
      { nome: "Pãozinho queijo parmesão", forma: "paoParmesao", preco: 1.8 },
    ],
  },
  {
    id: "tortas",
    grupo: "ceia",
    nome: "Tortas",
    montar: {
      titulo: "Torta {tamanho} · massa {massa} · recheio de {recheio} · decoração {decoracao}",
      forma: "tortaVermelha",
      nota: "Cobertura de chantininho. Papelaria personalizada é cobrada à parte.",
      passos: [
        {
          id: "tamanho", nome: "Tamanho",
          // PRESSUPOSTO — a loja ainda não informou o peso médio de cada tamanho
          opcoes: [
            { nome: "15 cm", kg: 1.0 },
            { nome: "18 cm", kg: 1.5 },
            { nome: "20 cm", kg: 2.0 },
            { nome: "25 cm", kg: 3.0 },
          ],
        },
        {
          id: "massa", nome: "Massa",
          opcoes: [{ nome: "Branca" }, { nome: "Chocolate" }, { nome: "Mesclada" }],
        },
        {
          id: "recheio", nome: "Recheio",
          opcoes: [
            { nome: "Chocolate", precoKg: 49.99, tipo: "Tradicional" },
            { nome: "Ninho", precoKg: 49.99, tipo: "Tradicional" },
            { nome: "Beijinho", precoKg: 49.99, tipo: "Tradicional" },
            { nome: "Coco com ameixa", precoKg: 54.99, tipo: "Especial" },
            { nome: "Ameixa", precoKg: 54.99, tipo: "Especial" },
            { nome: "Nozes", precoKg: 54.99, tipo: "Especial" },
          ],
        },
        {
          id: "decoracao", nome: "Decoração",
          opcoes: [
            { nome: "Vermelha", forma: "tortaVermelha" },
            { nome: "Verde", forma: "tortaVerde" },
            { nome: "Branca com frutas", forma: "tortaBranca" },
          ],
        },
      ],
    },
  },
  {
    id: "quiches",
    grupo: "ceia",
    nome: "Quiches",
    montar: {
      titulo: "Quiche {tamanho} de {sabor}",
      forma: "quiche",
      passos: [
        {
          id: "tamanho", nome: "Tamanho",
          opcoes: [
            { nome: "Pequena", kg: 1.0 },
            { nome: "Média", kg: 1.8 },
            { nome: "Grande", kg: 2.5 },
          ],
        },
        {
          id: "sabor", nome: "Sabor",
          opcoes: [
            { nome: "Frango", precoKg: 42.99, tipo: "Tradicional" },
            { nome: "Queijo e presunto", precoKg: 42.99, tipo: "Tradicional" },
            { nome: "Camarão", precoKg: 64.99, tipo: "Especial", forma: "quicheCamarao" },
            { nome: "Bacalhau", precoKg: 64.99, tipo: "Especial" },
            { nome: "Carne seca com banana", precoKg: 64.99, tipo: "Especial" },
          ],
        },
      ],
    },
  },
  {
    id: "paoMetro",
    grupo: "ceia",
    nome: "Pão de metro",
    montar: {
      titulo: "Pão de metro {tamanho} {recheio}",
      forma: "paoMetroMedio",
      passos: [
        {
          id: "tamanho", nome: "Tamanho",
          opcoes: [
            { nome: "Médio · 30 cm", txt: "médio (30 cm)", kg: 1.5, forma: "paoMetroMedio" },
            { nome: "Grande · 60 cm", txt: "grande (60 cm)", kg: 2.5, forma: "paoMetroGrande" },
          ],
        },
        {
          id: "recheio", nome: "Recheio",
          opcoes: [
            { nome: "Frango", txt: "de frango", precoKg: 41.99 },
            { nome: "Atum", txt: "de atum", precoKg: 54.99 },
            { nome: "Sem recheio", txt: "sem recheio", precoKg: 20.0 },
          ],
        },
      ],
    },
  },
];

// ============================================================
// TEMPORADA ATIVA
// Para voltar ao cardápio completo depois do Natal: temporada "normal".
// ============================================================
const TEMPORADAS = {
  normal: {
    cardapio: CARDAPIO_COMPLETO,
    grupos: CONFIG.grupos,
  },
  natal: {
    cardapio: CARDAPIO_NATAL,
    grupos: [
      { id: "salgados", nome: "Salgados", singular: "salgado", plural: "salgados" },
      { id: "ceia", nome: "Tortas e ceia", singular: "item da ceia", plural: "itens da ceia", porPeca: true },
    ],
    titulo: "Nova encomenda de Natal",
    selo: "Encomendas de Natal até 20/12",
    // Depois deste dia o site para de aceitar pedidos (inclusive)
    encomendasAte: "2026-12-20",
    antecedenciaCeia: 2, // PRESSUPOSTO — confirmar com a loja
  },
};

CONFIG.temporada = "natal";
// Para fechar as encomendas antes da data (ex.: produção lotada), troque para false
CONFIG.encomendasAbertas = true;

const TEMPORADA = TEMPORADAS[CONFIG.temporada];
CONFIG.grupos = TEMPORADA.grupos;
const CARDAPIO = TEMPORADA.cardapio;
