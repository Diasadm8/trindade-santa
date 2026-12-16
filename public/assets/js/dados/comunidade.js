/* =========================================================
   DADOS — a comunidade, o fundador, os projetos e as fotos de arquivo
   Edite aqui para atualizar o conteúdo. Itens ⚠ confirmar precisam de confirmação antes de ir ao ar.
   ========================================================= */

/* ---------- A comunidade ---------- */
const COMUNIDADE = {
  nome: 'Comunidade de Aliança Trindade Santa',
  fundacao: 2007, // confirmado pelo usuário (Comunidade nasce em nov/2007; o grupo começou em 2002)
  inicioGrupo: 2002,
  reconhecimento: {
    diocese: 2013,
    decreto: 2018
  }, // reconhecida pela Diocese de Campos em 2013; decreto definitivo em 2018
  estados: ['Rio de Janeiro', 'Minas Gerais'],
  identidade: [
    'católicos',
    'carismáticos',
    'trinitários',
    'adoradores',
    'marianos'
  ],
  sinais: ['Louvor', 'Adoração', 'Comunhão'],
  aclamacao: 'À Trindade Santa, o nosso louvor e adoração!',
  fundador: 'Reginaldo Braz', // confirmado: cartaz do SETA 2026 o apresenta como "Fundador da Comunidade Trindade Santa"
  cidade: 'Itaperuna - RJ',
  diocese: 'Diocese de Campos', // aprovação formal (sem documento em mãos)
  associacao: {
    nome: 'Associação Trindade Santa',
    cnpj: '12.664.235/0001-67' // ⚠ confirmar (dado público do CNPJ)
  },

  /* Baluartes: padroeira e santos que sustentam a comunidade */
  /* Textos dos baluartes: reescritos em 3ª pessoa a partir de material interno da comunidade (nada dele é copiado) */
  baluartesIntro:
    'Baluarte é um lugar seguro, uma fortaleza. A comunidade se apoia no testemunho de três santos como alicerce para caminhar na consagração ao Deus Trino. Ter baluartes é entender que um carisma, ao crescer, precisa se firmar na vida e na história de referências que sustentem a decisão de quem se entregou ao chamado de Deus.',
  baluartes: [
    {
      id: 'sao-jose',
      nome: 'São José',
      tipo: 'Baluarte',
      simbolo: 'pai',
      foto: 'assets/img/baluartes/sao-jose.jxl',
      citacao: 'Pai da providência',
      resumo: 'A comunidade nasceu numa paróquia dedicada a ele.',
      texto:
        'A comunidade nasceu dentro de uma paróquia dedicada a São José e vê nisso um primeiro sinal de que ele quis adotá-la, guardá-la e educá-la. Homem de fortaleza, fé e responsabilidade, de vida interior profunda, José soube acolher com amor até as situações difíceis: sem compreender todos os desígnios de Deus, jamais julgou Maria nem lhe tirou a dignidade. Pai da providência e carpinteiro escolhido para sustentar a Sagrada Família, ele ensina a confiar nas promessas de Deus e a nunca abandonar os seus.'
    },
    {
      id: 'santa-elizabeth',
      nome: 'Santa Elisabete da Trindade',
      tipo: 'Baluarte',
      simbolo: 'filho',
      foto: 'assets/img/baluartes/santa-elisabete.jxl',
      citacao: 'A Trindade habita em mim!',
      resumo: 'Ser um louvor de glória à Santíssima Trindade.',
      texto:
        'Jovem de uma teologia trinitária vivida, e não apenas teórica, Santa Elisabete convida ao encontro com o Deus Trino, que habita o centro do ser de cada pessoa de forma real e concreta: “A Trindade habita em mim!”. Inspirada nela, a comunidade deseja ser um louvor de glória à Santíssima Trindade e mergulhar cada vez mais fundo em seu carisma. Para os consagrados, missionários do Amor Trinitário, a história da santa é um sinal que alimenta e impulsiona o testemunho de santidade em todo lugar.'
    },
    {
      id: 'sao-joao-paulo',
      nome: 'São João Paulo II',
      tipo: 'Baluarte',
      simbolo: 'pai',
      foto: 'assets/img/baluartes/sao-joao-paulo-ii.jxl',
      citacao: 'Os jovens são a esperança da Igreja',
      resumo: 'Onde estiverem os jovens, a comunidade quer estar.',
      texto:
        'Olhando para a vida de São João Paulo II, a comunidade aprende a ir ao encontro dos jovens e a se gastar por eles com amor. Onde houver jovens, ela quer estar, porque, como o santo papa, acredita que eles são a esperança da Igreja. Por sua intercessão, pede firmeza e fidelidade na missão de evangelizar e de crer que “a esperança de um mundo melhor está numa juventude sadia, com valores, responsável e, acima de tudo, voltada para Deus e para o próximo” (São João Paulo II, JMJ 2008, Austrália).'
    }
  ]
}

/* ---------- Fundador ---------- */
const FUNDADOR = {
  nome: 'Reginaldo Braz',
  papel: 'Fundador',
  foto: 'reginaldo.jxl', // assets/img/fundador/
  frase:
    'Ver a missão que nasceu de um punhado de jovens rezando agora vestida por tanta gente é a alegria de uma vida. Cada camisa que sai daqui carrega a mesma chama do começo.',
  sim: 'Eu quero a Comunidade. Eu sou Comunidade.',

  texto: [
    'Aquele que recebeu das mãos de Deus o nosso carisma trinitário, que desde muito jovem deu o seu sim e até hoje entrega sua vida diariamente à salvação das almas por meio do carisma Trindade Santa. É o homem que nos guia e nos ensina, com muita humildade e submissão a Deus. Difícil é descrever em poucas palavras o que esse homem significa para nós e o que o seu sim gerou.'
  ]
}

/* ---------- Grupos da Comunidade ----------
   Os mesmos grupos da página Encontre um grupo (grupos.js), sem os núcleos.
   desc: NOME: grupo IDADE de CIDADE. Comentário.   logo: arquivo em assets/img/logos/ ('' = sem logo) */
const PROJETOS_COMUNIDADE = {
  resumo: { projetos: 14, nucleos: 6 },
  lista: [
    {
      nome: 'Nascer Jovem',
      desc: 'Nascer Jovem: grupo jovem de Itaperuna (RJ). Lugar de todos, toda segunda-feira às 20h; é a obra fundante da Comunidade.',
      logo: 'nascer-jovem.jxl'
    },
    {
      nome: 'Projeto Bartimeu',
      desc: 'Projeto Bartimeu: grupo adulto de Itaperuna (RJ). Coragem, levanta-te! Cristo te chama! Terças, às 20h.',
      logo: 'bartimeu-itaperuna.jxl'
    },
    {
      nome: 'Rede de Intercessão Santa Mônica',
      desc: 'Rede de Intercessão Santa Mônica: grupo de mães de Itaperuna (RJ). Adoração, oração e ação pelos filhos.',
      logo: 'santa-monica.jxl'
    },
    {
      nome: 'Confia',
      desc: 'Confia: grupo de jovens adultos de Itaperuna (RJ), de 18 a 35 anos. Sextas, às 20h.',
      logo: 'confia.jxl'
    },
    {
      nome: 'Bartimeu Porciúncula',
      desc: 'Bartimeu Porciúncula: grupo adulto de Porciúncula (RJ). Quartas, às 20h, na Igreja Sagrada Família.',
      logo: 'bartimeu-itaperuna.jxl'
    },
    {
      nome: 'Tempo de Liberdade',
      desc: 'Tempo de Liberdade: grupo jovem de Bom Jesus do Itabapoana (RJ). Sábados, às 17h.',
      logo: 'tempo-de-liberdade.jxl'
    },
    {
      nome: 'Rede de Intercessão Santa Mônica (Bom Jesus)',
      desc: 'Rede de Intercessão Santa Mônica: grupo de mães de Bom Jesus do Itabapoana (RJ). Adoração, oração e ação pelos filhos.',
      logo: 'santa-monica.jxl'
    },
    {
      nome: 'Bartimeu Miracema',
      desc: 'Bartimeu Miracema: grupo adulto de Miracema (RJ). Quartas, às 20h, na Paróquia N. S. Aparecida.',
      logo: 'bartimeu-miracema.jxl'
    },
    {
      nome: 'Bartimeu Muriaé',
      desc: 'Bartimeu Muriaé: grupo adulto de Muriaé (MG). Bartimeu, lugar de possibilidades.',
      logo: 'bartimeu-muriae.jxl'
    },
    {
      nome: 'Novas Vestes',
      desc: 'Novas Vestes: grupo de oração de Miradouro (MG). Segundas, às 20h, na Paróquia Santa Rita de Cássia.',
      logo: 'novas-vestes.jxl'
    },
    {
      nome: 'Águas Profundas',
      desc: 'Águas Profundas: grupo jovem de Santa Maria Madalena (RJ). Temos sede do amor de Deus. Sextas, às 19h30.',
      logo: 'aguas-profundas.jxl'
    },
    {
      nome: 'Aviva Jovem',
      desc: 'Aviva Jovem: grupo jovem de Macuco (RJ). Sábados, às 19h30.',
      logo: 'aviva-jovem.jxl'
    },
    {
      nome: 'Grupo Trindade Santa',
      desc: 'Grupo Trindade Santa: grupo jovem de Leopoldina (MG). Quintas, às 19h30.',
      logo: ''
    },
    {
      nome: 'Reconstrução',
      desc: 'Reconstrução: grupo de oração de Espera Feliz (MG). Vem, a casa é nossa! Quartas, às 19h30.',
      logo: 'reconstrucao.jxl'
    }
  ]
}

/* Fotos de arquivo (data tirada do próprio arquivo da câmera) — assets/img/arquivo/ */
const ARQUIVO = [
  { img: 'seta-2006-louvor.jxl' },
  { img: 'seta-2006-estandarte.jxl' },
  { img: 'seta-2007-vocacao.jxl' },
  { img: 'seta-2007-assembleia.jxl' },
  { img: 'seta-2007-palco.jxl' },
  { img: 'seta-2007-pregacao.jxl' },
  { img: 'seta-2007-palavra.jxl' },
  { img: 'missa-2008-altar.jxl' },
  { img: 'missa-2008-pregacao.jxl' },
  { img: 'missa-2008-assembleia.jxl' },
  { img: 'missa-2008-oferendas.jxl' },
  { img: 'missa-2008-calice.jxl' },
  { img: 'missa-2008-eucaristia.jxl' },
  { img: 'missa-2008-povo.jxl' },
  { img: 'missa-2008-louvor.jxl' }
]
