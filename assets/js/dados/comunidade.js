/* =========================================================
   DADOS — a comunidade, o fundador, os projetos e as fotos de arquivo
   Edite aqui para atualizar o conteúdo. Itens ⚠ confirmar precisam de confirmação antes de ir ao ar.
   ========================================================= */

/* ---------- A comunidade ---------- */
const COMUNIDADE = {
  nome: 'Comunidade de Aliança Trindade Santa',
  fundacao: 2007,                       // confirmado pelo usuário (Comunidade nasce em nov/2007; o grupo começou em 2002)
  inicioGrupo: 2002,
  /* Fatos do site antigo (lojatrindadesanta.com.br/nossa-historia) */
  reconhecimento: { diocese: 2013, decreto: 2018 },   // reconhecida pela Diocese de Campos em 2013; decreto definitivo em 2018
  estados: ['Rio de Janeiro', 'Minas Gerais'],
  identidade: ['trinitários', 'católicos', 'carismáticos', 'adoradores', 'marianos'],
  sinais: ['Louvor', 'Adoração', 'Comunhão'],
  lema: 'Ou Santos ou Nada',
  aclamacao: 'À Trindade Santa, o nosso louvor e adoração!',
  fundador: 'Reginaldo Braz',           // confirmado: cartaz do SETA 2026 o apresenta como "Fundador da Comunidade Trindade Santa"
  cidade: 'Itaperuna – RJ',
  diocese: 'Diocese de Campos',         // aprovação formal (sem documento em mãos)
  associacao: {
    nome: 'Associação Trindade Santa',
    cnpj: '12.664.235/0001-67'          // ⚠ confirmar (dado público do CNPJ)
  },
  /* Baluartes: padroeira e santos que sustentam a comunidade */
  /* Textos dos baluartes: reescritos em 3ª pessoa a partir do documento interno da comunidade (nada da Regra de Vida) */
  baluartesIntro: 'Baluarte é um lugar seguro, uma fortaleza. A comunidade se apoia no testemunho de três santos como alicerce para caminhar na consagração ao Deus Trino. Ter baluartes é entender que um carisma, ao crescer, precisa se firmar na vida e na história de referências que sustentem a decisão de quem se entregou ao chamado de Deus.',
  baluartes: [
    { id: 'sao-jose', nome: 'São José', tipo: 'Baluarte', simbolo: 'pai', foto: 'assets/img/baluartes/sao-jose.jpg',
      citacao: 'Pai da providência', resumo: 'A comunidade nasceu numa paróquia dedicada a ele.',
      texto: 'A comunidade nasceu dentro de uma paróquia dedicada a São José e vê nisso um primeiro sinal de que ele quis adotá-la, guardá-la e educá-la. Homem de fortaleza, fé e responsabilidade, de vida interior profunda, José soube acolher com amor até as situações difíceis: sem compreender todos os desígnios de Deus, jamais julgou Maria nem lhe tirou a dignidade. Pai da providência e carpinteiro escolhido para sustentar a Sagrada Família, ele ensina a confiar nas promessas de Deus e a nunca abandonar os seus.' },
    { id: 'santa-elizabeth', nome: 'Santa Elisabete da Trindade', tipo: 'Baluarte', simbolo: 'filho', foto: 'assets/img/baluartes/santa-elisabete.jpg',
      citacao: 'A Trindade habita em mim!', resumo: 'Ser um louvor de glória à Santíssima Trindade.',
      texto: 'Jovem de uma teologia trinitária vivida, e não apenas teórica, Santa Elisabete convida ao encontro com o Deus Trino, que habita o centro do ser de cada pessoa de forma real e concreta: “A Trindade habita em mim!”. Inspirada nela, a comunidade deseja ser um louvor de glória à Santíssima Trindade e mergulhar cada vez mais fundo em seu carisma. Para os consagrados, missionários do Amor Trinitário, a história da santa é um sinal que alimenta e impulsiona o testemunho de santidade em todo lugar.' },
    { id: 'sao-joao-paulo', nome: 'São João Paulo II', tipo: 'Baluarte', simbolo: 'pai', foto: 'assets/img/baluartes/joao-paulo-ii.jpg',
      citacao: 'Os jovens são a esperança da Igreja', resumo: 'Onde estiverem os jovens, a comunidade quer estar.',
      texto: 'Olhando para a vida de São João Paulo II, a comunidade aprende a ir ao encontro dos jovens e a se gastar por eles com amor. Onde houver jovens, ela quer estar, porque, como o santo papa, acredita que eles são a esperança da Igreja. Por sua intercessão, pede firmeza e fidelidade na missão de evangelizar e de crer que “a esperança de um mundo melhor está numa juventude sadia, com valores, responsável e, acima de tudo, voltada para Deus e para o próximo” (São João Paulo II, JMJ 2008, Austrália).' }
  ],
  /* Ministérios e frentes */
  ministerios: [
    { nome: 'Aviva Jovem', simbolo: 'espirito' },
    { nome: 'Nascer Jovem', simbolo: 'filho' },
    { nome: 'Louvor e música', simbolo: 'pai' },
    { nome: 'Missões', simbolo: 'espirito' }
  ]
};

/* ---------- Fundador ---------- */
const FUNDADOR = {
  nome: 'Reginaldo Braz',
  papel: 'Fundador',
  foto: 'reginaldo.jpg',   // assets/img/fundador/
  frase: 'Ver a missão que nasceu de um punhado de jovens rezando agora vestida por tanta gente é a alegria de uma vida. Cada camisa que sai daqui carrega a mesma chama do começo.',
  sim: 'Eu quero a Comunidade. Eu sou Comunidade.',
  /* Texto fornecido pelo usuário (revisado apenas na ortografia) */
  texto: [
    'Aquele que recebeu das mãos de Deus o nosso carisma trinitário, que desde muito jovem deu o seu sim e até hoje entrega sua vida diariamente à salvação das almas por meio do carisma Trindade Santa. É o homem que nos guia e nos ensina, com muita humildade e submissão a Deus. Difícil é descrever em poucas palavras o que esse homem significa para nós e o que o seu sim gerou.'
  ]
};

/* ---------- Projetos e frentes (site antigo: "12 projetos. 10 núcleos. Uma só missão.") ----------
   desc: só o que está no site antigo ou foi informado pelo usuário; logo: arquivo em assets/img/grupos/ */
const PROJETOS_COMUNIDADE = {
  resumo: { projetos: 12, nucleos: 10 },
  lista: [
    { nome: 'Nascer Jovem', desc: 'A obra fundante da Comunidade. Toda segunda-feira, às 20h, no salão da Matriz São José do Avahy.', logo: 'nascer-jovem.png' },
    { nome: 'Bartimeu', desc: 'Acolhe quem sai das drogas.', logo: 'bartimeu-itaperuna.jpg' },
    { nome: 'Rede Santa Mônica', desc: 'Mães que intercedem pelos filhos.', logo: 'santa-monica.png' },
    { nome: 'Aviva Jovem', desc: 'Leva o Evangelho a cidades do interior.', logo: '' },
    { nome: 'Águas Profundas', desc: 'Leva o Evangelho a cidades do interior.', logo: 'aguas-profundas.jpg' },
    { nome: 'Terço em Família', desc: 'Entra nos lares.', logo: '' },
    { nome: 'Ação com Casais', desc: '', logo: '' },
    { nome: 'Tempo de Liberdade', desc: 'Grupo jovem em Bom Jesus do Itabapoana.', logo: 'tempo-de-liberdade.png' },
    { nome: 'Casa de Deus', desc: '', logo: '' },
    { nome: 'Novas Vestes', desc: 'Grupo de oração em Miradouro (MG).', logo: 'novas-vestes.jpg' },
    { nome: 'Filhos de Maria', desc: '', logo: '' },
    { nome: 'Reconstrução', desc: 'Grupo de oração em Espera Feliz (MG).', logo: 'reconstrucao.png' }
  ]
};

/* Fotos de arquivo (data tirada do próprio arquivo da câmera) — assets/img/arquivo/ */
const ARQUIVO = [
  { img: 'seta-2006-louvor.jpg' },
  { img: 'seta-2006-estandarte.jpg' },
  { img: 'seta-2007-vocacao.jpg' },
  { img: 'seta-2007-assembleia.jpg' },
  { img: 'seta-2007-palco.jpg' },
  { img: 'seta-2007-pregacao.jpg' },
  { img: 'seta-2007-palavra.jpg' },
  { img: 'missa-2008-altar.jpg' },
  { img: 'missa-2008-pregacao.jpg' },
  { img: 'missa-2008-assembleia.jpg' },
  { img: 'missa-2008-oferendas.jpg' },
  { img: 'missa-2008-calice.jpg' },
  { img: 'missa-2008-eucaristia.jpg' },
  { img: 'missa-2008-povo.jpg' },
  { img: 'missa-2008-louvor.jpg' }
];
