/* =========================================================
   DADOS — formulário "Pergunte e Responderemos"
   Edite aqui para atualizar o conteúdo.
   ========================================================= */

/* "Pergunte e Responderemos" (página dos itinerários): o formulário do site envia para este Google Forms.
   url: o link do formulário, com /formResponse no fim (em vez de /viewform).
   campos: o código "entry.NÚMERO" de cada pergunta no Forms. Se uma pergunta for apagada e recriada
   no Forms, o número muda: pegue o novo em "Obter link pré-preenchido" e troque aqui.
   privado: o código da pergunta "Quero ser respondido no privado?" (deixe null enquanto ela não existir no Forms);
   valorPrivado é o texto da opção marcada. */
const FORM_PERGUNTAS = {
  url: 'https://docs.google.com/forms/d/e/1FAIpQLSdcHDV8vifuX5URCgXrQj8_jsIpijrIbuuaEc-40y9UNCEqUg/formResponse',
  link: 'https://docs.google.com/forms/d/e/1FAIpQLSdcHDV8vifuX5URCgXrQj8_jsIpijrIbuuaEc-40y9UNCEqUg/viewform',
  campos: {
    nome: 'entry.326955045',
    duvida: 'entry.1696159737',
    sugestao: 'entry.485428648',
    telefone: 'entry.879531967',
    privado: null
  },
  valorPrivado: 'Sim',
  duvidaObrigatoria: true     // igual ao Forms: se a pergunta deixar de ser obrigatória lá, troque para false (e o site passa a exigir ao menos uma dúvida ou sugestão)
};
