/* =========================================================
   DADOS — eventos com página própria
   Edite aqui para atualizar o conteúdo. Itens ⚠ confirmar precisam de confirmação antes de ir ao ar.
   ========================================================= */

/* ---------- Eventos com página própria ----------
   cores    : [fundo escuro, cor principal, destaque]  (⚠ provisórias até
              recebermos a identidade visual de cada evento)
   logo     : arquivo em assets/eventos/ (ex.: 'noite-oracional.svg')
   destaques: números/frases em destaque no topo da página
   bloco    : seção especial da página ('arcanjos')           */
const EVENTOS_ESPECIAIS = {
  "noite-oracional": {
    nome: "Noite Oracional Como Deus",
    pagina: "noite-oracional",
    cores: ["#0d1033", "#3b3f9e", "#f3c969"],
    subtitulo: "Uma noite de oração com os três arcanjos",
    destaques: [
      { n: "Todo ano", t: "acontece anualmente" },
      { n: "3", t: "arcanjos: Miguel, Gabriel e Rafael" },
      { n: "Missionários", t: "católicos conhecidos" },
    ],
    bloco: "arcanjos",
    sobreTitulo: "Uma noite de <em>oração</em>",
    sobre: [
      "A Noite Oracional Como Deus acontece todo ano: uma noite inteira de oração com os três arcanjos, Miguel, Gabriel e Rafael, e com missionários católicos conhecidos.",
      "O nome ecoa o de São Miguel, que quer dizer “Quem como Deus?”, a mesma pergunta que está no selo do evento.",
    ],
    cenas: [
      "noite2025/04",
      "noite2025/13",
      "noite2025/01",
      "noite2025/10",
      "noite2025/07",
      "noite2025/16",
      "noite2025/11",
      "noite2025/05",
      "noite2025/17",
      "noite2025/18",
      "noite2025/12",
      "noite2025/09",
      "noite2025/02",
      "noite2025/15",
    ],
    foto: "assets/eventos/noite-oracional-banner.jxl",
    fotoLegenda: "Arte de divulgação da Noite Oracional",
    logo: "noite-oracional.jxl",
    banner: "noite-oracional-banner.jxl",
    data: "",
    local: "",
    inscricao: "",
  },
  "congresso-seta": {
    nome: "Congresso SETA",
    pagina: "congresso-seta",
    cores: ["#061f2e", "#0f8b8d", "#ffb238"],
    subtitulo: "Seguir a Trilha do Amor",
    edicao: "20ª", // ⚠ confirmar (edição de 2027)
    destaques: [
      { n: "20ª", t: "edição em 2027" },
      { n: "Maior", t: "congresso católico da região" },
    ],
    logo: "seta-branco.jxl",
    logoCores: "seta-cores.jxl",
    sobreTitulo: "Seguir a <em>Trilha do Amor</em>",
    sobre: [
      "O Congresso SETA, “Seguir a Trilha do Amor”, é o maior congresso católico da região. Acontece em Itaperuna, no Centro de Formação São João Paulo II, com pregações, louvor e adoração.",
      "Os cartazes das primeiras edições já traziam a marca do Nascer Jovem, o grupo de oração de onde nasceu a Comunidade. A 3ª edição foi em 2005; a mais recente, em junho de 2026.",
    ],
    foto: "assets/img/arquivo/seta-2007-pregacao.jxl",
    fotoLegenda: "5º SETA, 2 de setembro de 2007",
    data: "",
    local: "Centro de Formação João Paulo II – Itaperuna",
    inscricao: "",
    /* Edição mais recente (cartaz enviado pela comunidade) */
    ultima: {
      titulo: "SETA 2026",
      quando: "19, 20 e 21 de junho de 2026",
      local: "C.F. São João Paulo II | Itaperuna – RJ",
      cartaz: "cartaz-seta-2026.jxl",
      realizacao:
        "Realização: Itanet, UniRedentor (Afya) e Comunidade Trindade Santa",
      ingressos:
        "Sexta grátis | 1 dia R$ 35 | 2 dias R$ 60 (1º lote; almoço não incluso)",
      presencas: [
        { nome: "Padre Edmilson Cunha", sub: "Canção Nova" },
        { nome: "Padre Roger Luis", sub: "Canção Nova" },
        { nome: "Emanuel Duarte", sub: "Cristo Alegria" },
        { nome: "Jota Dantas", sub: "Canção Nova" },
        {
          nome: "Reginaldo Braz",
          sub: "Fundador da Comunidade Trindade Santa",
        },
        { nome: "Hudson Pontes", sub: "Trindade Santa" },
        { nome: "DJ Rapha", sub: "Trindade Santa" },
      ],
    },
    cenas: [
      "louvor/03",
      "louvor/06",
      "louvor/10",
      "louvor/09",
      "louvor/04",
      "louvor/11",
      "louvor/07",
      "louvor/01",
      "louvor/02",
      "louvor/05",
    ],
    fotos: "seta-", // fotos de arquivo (ARQUIVO) cujo arquivo começa com "seta-"
    /* Edições anteriores (cartazes). Ano deduzido do dia da semana de cada data ⚠ confirmar */
    galeria: [
      { img: "seta-12.jxl", rotulo: "12º SETA | 28 de setembro de 2014" },
      { img: "seta-10.jxl", rotulo: "10º SETA | 2 e 3 de junho de 2012" },
      {
        img: "seta-09.jxl",
        rotulo: "9º SETA | 5 de junho de 2011 | Santidade",
      },
      {
        img: "seta-07.jxl",
        rotulo: "7º SETA | 28 de junho de 2009 | Sou mais que um vencedor",
      },
      { img: "seta-06.jxl", rotulo: "6º SETA | 8 de junho de 2008" },
      /* 4º SETA: 11 de junho de 2006 (data das fotos de arquivo) — sem cartaz */
      { img: "seta-05.jxl", rotulo: "5º SETA | 2 de setembro de 2007" },
      { img: "seta-03.jxl", rotulo: "3º SETA | 5 de junho de 2005" },
    ],
  },
};
