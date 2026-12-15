/* =========================================================
   DADOS — cidades, núcleos e grupos (mapa e lista de grupos)
   Edite aqui para atualizar o conteúdo. Itens ⚠ confirmar precisam de confirmação antes de ir ao ar.
   ========================================================= */

/* ---------- Cidades, núcleos e grupos (mapa e lista de grupos) ----------
   Uma linha por cidade, no mesmo formato da lista da comunidade:
     cidade + uf (RJ ou MG)  →  o ponto no mapa é colocado sozinho no município
     nucleo  (opcional)      →  a cidade tem Núcleo: aparece a tag "Núcleo" na frente do nome da cidade
                                e, ao clicar na tag, abre o Instagram do núcleo (campo ig).
                                O núcleo NÃO entra na lista de grupos nem na contagem; só a tag.
                                Cidade só com núcleo fica sem itens (grupos: []), só com a tag.
                                rotulo (opcional) troca o texto da tag: em Itaperuna é "Sede".
     grupos  (lista)         →  os grupos de oração e projetos da cidade
   Campos do núcleo e do grupo: nome, tipo, ig (@ do Instagram, sem @), frase, encontro, local,
   logo (arquivo em assets/img/grupos/). Sem logo, aparece o símbolo da Trindade.
   Deixe em branco ('') o que não souber. */
const CIDADES = [
  {
    cidade: 'Itaperuna',
    uf: 'RJ',
    /* em Itaperuna o "núcleo" é a Sede: a tag diz "Sede" (campo rotulo) em vez de "Núcleo" */
    nucleo: {
      rotulo: 'Sede',
      nome: 'Comunidade Trindade Santa',
      tipo: 'Sede',
      ig: 'ctrindadesanta',
      frase: 'À Trindade Santa, o nosso louvor e adoração!',
      encontro: '',
      local: 'Matriz São José do Avahy',
      logo: 'sede.jxl'
    },
    grupos: [
      {
        nome: 'Nascer Jovem',
        tipo: 'Grupo de oração (jovens)',
        ig: 'nascerjovem',
        frase: 'Lugar de todos',
        encontro: 'Segundas, 20h',
        local: 'Matriz São José do Avahy',
        logo: 'nascer-jovem.jxl'
      },
      {
        nome: 'Projeto Bartimeu',
        tipo: 'Grupo de oração (adultos)',
        ig: 'projetobartimeuts',
        frase: 'Coragem, levanta-te! Cristo te chama!',
        encontro: 'Terças, 20h',
        local: 'Matriz São José do Avahy',
        logo: 'bartimeu-itaperuna.jxl'
      },
      {
        nome: 'Rede de Intercessão Santa Mônica',
        tipo: 'Grupo de oração (mães)',
        ig: 'redesantamonica',
        frase: 'Adoração, oração e ação pelos filhos',
        encontro: 'Divulgação nas redes',
        local: 'Capela da Mãe do Infinito Amor',
        logo: 'santa-monica.jxl'
      },
      {
        nome: 'Confia',
        tipo: 'Grupo de oração (jovens adultos, 18 a 35 anos)',
        ig: 'confia.mov',
        frase: 'Movimento para jovens adultos de 18 a 35 anos',
        encontro: 'Sextas, 20h',
        local: 'Matriz São José do Avahy',
        logo: 'confia.jxl'
      }
    ]
  },
  {
    cidade: 'Porciúncula',
    uf: 'RJ',
    grupos: [
      {
        nome: 'Bartimeu Porciúncula',
        tipo: 'Grupo de oração (adultos)',
        ig: 'bartimeuporciuncula',
        frase: 'Coragem, levanta-te! Cristo te chama!',
        encontro: 'Quartas, 20h',
        local: 'Igreja Sagrada Família',
        logo: 'bartimeu-itaperuna.jxl'
      }
    ]
  },
  {
    cidade: 'Bom Jesus do Itabapoana',
    uf: 'RJ',
    nucleo: {
      nome: 'Núcleo Trindade Santa Bom Jesus',
      tipo: 'Núcleo',
      ig: 'ctrindadesantabji',
      frase: '',
      encontro: '',
      local: '',
      logo: ''
    },
    grupos: [
      {
        nome: 'Tempo de Liberdade',
        tipo: 'Grupo de oração (jovens)',
        ig: 'tempodeliberdade',
        frase: '',
        encontro: 'Sábados, 17h',
        local: '',
        logo: 'tempo-de-liberdade.jxl'
      },
      /* o Instagram desta rede é o do núcleo de Bom Jesus */
      {
        nome: 'Rede de Intercessão Santa Mônica',
        tipo: 'Grupo de oração (mães)',
        ig: 'ctrindadesantabji',
        frase: 'Adoração, oração e ação pelos filhos',
        encontro: 'Divulgação nas redes',
        local: '',
        logo: 'santa-monica.jxl'
      }
    ]
  },
  {
    cidade: 'Miracema',
    uf: 'RJ',
    /* o Instagram do núcleo de Miracema é o do Bartimeu de lá */
    nucleo: {
      nome: 'Núcleo Trindade Santa Miracema',
      tipo: 'Núcleo',
      ig: 'bartimeumiracema',
      frase: '',
      encontro: '',
      local: '',
      logo: ''
    },
    grupos: [
      {
        nome: 'Bartimeu Miracema',
        tipo: 'Grupo de oração (adultos)',
        ig: 'bartimeumiracema',
        frase: 'Coragem, levanta-te! Cristo te chama!',
        encontro: 'Quartas, 20h',
        local: 'Paróquia N. S. Aparecida',
        logo: 'bartimeu-miracema.jxl'
      }
    ]
  },
  {
    cidade: 'Muriaé',
    uf: 'MG',
    nucleo: {
      nome: 'Núcleo Trindade Santa Muriaé',
      tipo: 'Núcleo',
      ig: 'ctrindadesantamuriae',
      frase: 'À Trindade Santa nosso louvor',
      encontro: 'Quartas, 20h (datas no Instagram)',
      local: 'Igreja do Cristo',
      logo: 'nucleo-muriae.jxl'
    },
    grupos: [
      /* logo do Bartimeu Muriaé mantido (foto do Instagram) */
      {
        nome: 'Bartimeu Muriaé',
        tipo: 'Grupo de oração (adultos)',
        ig: 'bartimeumuriae',
        frase: 'Bartimeu, lugar de possibilidades',
        encontro: 'Quintas, 20h',
        local: '',
        logo: 'bartimeu-muriae.jxl'
      }
    ]
  },
  {
    cidade: 'Macaé',
    uf: 'RJ',
    grupos: [],
    nucleo: {
      nome: 'Núcleo Trindade Santa Macaé',
      tipo: 'Núcleo',
      ig: 'ctrindadesantamacae',
      frase: 'À Trindade Santa, o nosso louvor e adoração!',
      encontro: '',
      local: 'Paróquia N. S. da Glória',
      logo: 'nucleo-macae.jxl'
    }
  },
  {
    cidade: 'Rio das Ostras',
    uf: 'RJ',
    grupos: [],
    nucleo: {
      nome: 'Núcleo Trindade Santa Rio das Ostras',
      tipo: 'Núcleo',
      ig: 'ctrindadesantaro',
      frase: 'À Trindade Santa, o nosso louvor e adoração',
      encontro: '',
      local: '',
      logo: 'nucleo-rio-das-ostras.jxl'
    }
  },
  {
    cidade: 'Casimiro de Abreu',
    uf: 'RJ',
    grupos: [],
    nucleo: {
      nome: 'Núcleo Casimiro de Abreu',
      tipo: 'Núcleo',
      ig: 'ctrindadesantacasimiro',
      frase: 'À Trindade Santa, nosso louvor e adoração!',
      encontro: '',
      local: '',
      logo: 'nucleo-casimiro-de-abreu.jxl'
    }
  },
  {
    cidade: 'Miradouro',
    uf: 'MG',
    grupos: [
      {
        nome: 'Novas Vestes',
        tipo: 'Grupo de oração',
        ig: 'gruponovasvestes',
        frase: 'Lucas 15,22',
        encontro: 'Segundas, 20h',
        local: 'Paróquia Santa Rita de Cássia',
        logo: 'novas-vestes.jxl'
      }
    ]
  },
  {
    cidade: 'Santa Maria Madalena',
    uf: 'RJ',
    grupos: [
      {
        nome: 'Águas Profundas',
        tipo: 'Grupo de oração (jovens)',
        ig: 'aguasprofundas.smm',
        frase: 'Temos sede do amor de Deus',
        encontro: 'Sextas, 19h30',
        local: 'Paróquia de Santa Maria Madalena',
        logo: 'aguas-profundas.jxl'
      }
    ]
  },
  {
    cidade: 'Macuco',
    uf: 'RJ',
    grupos: [
      /* Logo do Aviva Jovem pendente (macuco.jxl é o logo "Macuco, te quero Santa") */
      {
        nome: 'Aviva Jovem',
        tipo: 'Grupo de oração (jovens)',
        ig: 'avivajovemmacuco',
        frase: '',
        encontro: 'Sábados, 19h30',
        local: '',
        logo: ''
      }
    ]
  },
  {
    cidade: 'Leopoldina',
    uf: 'MG',
    grupos: [
      {
        nome: 'Grupo Trindade Santa',
        tipo: 'Grupo jovem',
        ig: 'grupotrindadesanta',
        frase: '',
        encontro: 'Quintas, 19h30',
        local: '',
        logo: ''
      }
    ]
  },
  {
    cidade: 'Espera Feliz',
    uf: 'MG',
    grupos: [
      {
        nome: 'Reconstrução',
        tipo: 'Grupo de oração',
        ig: 'goreconstrucao',
        frase: 'Vem, a casa é nossa!',
        encontro: 'Quartas, 19h30',
        local: 'Salão da Matriz São Sebastião',
        logo: 'reconstrucao.jxl'
      }
    ]
  }
]

/* Lista plana dos grupos (sem os núcleos), derivada de CIDADES: não edite aqui */
const GRUPOS = CIDADES.flatMap((c) =>
  c.grupos.map((g) => ({ cidade: c.cidade, uf: c.uf, ...g }))
)
