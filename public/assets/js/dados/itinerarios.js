/* =========================================================
   DADOS — itinerários espirituais (um por mês)
   Edite aqui para atualizar o conteúdo. Itens ⚠ confirmar precisam de confirmação antes de ir ao ar.
   ========================================================= */

/* ---------- Itinerários espirituais (um por mês) ----------
   tema    : o tema do mês
   capa    : imagem da capa  → coloque em assets/itinerarios/ (ex.: '2026-01.jxl')
   pdf     : arquivo em assets/itinerarios/ (ex.: '2026-01.pdf') OU um link completo
   simbolo : 'pai' | 'filho' | 'espirito'
   estilo  : como a página se transforma ao chegar neste mês
             cores  → [fundo escuro, cor principal, cor clara/destaque]
             motivo → 'flor' 'folha' 'estrela' 'chama' 'coracao' 'gota'
                      'sol' 'luz' 'cruz' 'espiga' 'pomba' 'onda'
   Se a capa existir e "cores" ficar vazio, as cores são tiradas da capa.
   ⚠ Estilos abaixo são PROVISÓRIOS — serão refeitos a partir das capas. */
const ITINERARIOS = [
  /* Janeiro não teve itinerário. Cada mês: capa (JPG) + PDF em assets/itinerarios/ */
  {
    ano: 2026,
    mes: 2,
    tema: 'Identidade',
    verso: '',
    capa: '2026-02.jxl',
    pdf: '2026-02.pdf',
    simbolo: 'filho',
    estilo: {
      cores: ['#fbf6f2', '#e3283e', '#ff9aa3'],
      motivos: ['faixas:principal', 'faixas:claro']
    }
  },
  {
    ano: 2026,
    mes: 3,
    tema: 'Governo',
    capa: '2026-03.jxl',
    pdf: '2026-03.pdf',
    simbolo: 'filho',
    estilo: {
      cores: ['#2a1405', '#c98a1d', '#f6d98f'],
      motivo: 'sol',
      padrao: 'raios'
    }
  },
  {
    ano: 2026,
    mes: 4,
    tema: 'Koinonia',
    capa: '2026-04.jxl',
    pdf: '2026-04.pdf',
    simbolo: 'espirito',
    estilo: {
      cores: ['#f3eee6', '#b8764a', '#d9a574'],
      motivos: ['coluna:principal', 'espiga:claro']
    }
  },
  {
    ano: 2026,
    mes: 5,
    tema: 'Te quero Santa',
    capa: '2026-05.jxl',
    pdf: '2026-05.pdf',
    simbolo: 'espirito',
    estilo: { cores: ['#2c1a20', '#d9a0ab', '#f7dcdf'], motivo: 'flor' }
  },
  {
    ano: 2026,
    mes: 6,
    tema: 'Ou Santos ou nada',
    capa: '2026-06.jxl',
    pdf: '2026-06.pdf',
    simbolo: 'espirito',
    estilo: { cores: ['#d4413f', '#ff9a86', '#ffffff'], motivo: 'bloco' }
  },
  {
    ano: 2026,
    mes: 7,
    tema: 'Entre nós não deverá ser assim',
    capa: '2026-07.jxl',
    pdf: '2026-07.pdf',
    simbolo: 'pai',
    estilo: { cores: ['#0d0a08', '#8a6b4a', '#ecd9b6'], motivo: 'terco' }
  },
  {
    ano: 2026,
    mes: 8,
    tema: 'Vem e segue-me',
    capa: '2026-08.jxl',
    pdf: '2026-08.pdf',
    simbolo: 'filho',
    estilo: { cores: ['#2b1410', '#b2563f', '#f3e2cb'], motivo: 'pegada' }
  },
  {
    ano: 2026,
    mes: 9,
    tema: 'Quem Como Deus?',
    capa: '2026-09.jxl',
    pdf: '2026-09.pdf',
    simbolo: 'espirito',
    estilo: {
      cores: ['#f3e5c1', '#9c1f2e', '#d6a31f'],
      motivos: ['asa:principal', 'espada:claro'],
      padrao: 'moldura'
    }
  },
  {
    ano: 2026,
    mes: 10,
    tema: 'Meu céu na terra',
    capa: '2026-10.jxl',
    pdf: '2026-10.pdf',
    simbolo: 'pai',
    estilo: {
      cores: ['#17233b', '#5a78a6', '#e2bf6b'],
      motivo: 'triquetra:claro'
    }
  },
  {
    ano: 2026,
    mes: 11,
    tema: 'O que é plantado precisa ser cultivado',
    capa: '2026-11.jxl',
    pdf: '2026-11.pdf',
    simbolo: 'filho',
    estilo: {
      cores: ['#2b0f0c', '#d6382c', '#9fc254'],
      motivos: ['folha:claro', 'morango:principal'],
      padrao: 'listras'
    }
  },
  {
    ano: 2026,
    mes: 12,
    tema: 'Confia no Senhor de todo o teu coração',
    capa: '2026-12.jxl',
    pdf: '2026-12.pdf',
    simbolo: 'filho',
    estilo: { cores: ['#14223f', '#e0895a', '#f3e8d2'] }
  }
]
