/* =========================================================
   PERGUNTE E RESPONDEREMOS — formulário dos itinerários
   O site valida os campos e envia direto para o Google Forms (FORM_PERGUNTAS, em dados.js),
   sem servidor. O navegador não deixa o site ler a resposta do Google (envio "no-cors"):
   "enviado" quer dizer que o envio saiu sem erro de rede. Se a conexão falhar, o site avisa e
   mantém o que foi digitado.
   ========================================================= */
;(function () {
  const form = document.querySelector('[data-perguntas]')
  if (!form || typeof FORM_PERGUNTAS === 'undefined') return

  /* Fundo da página: as capas dos itinerários, bem escuras, passando devagar */
  const fundo = document.querySelector('[data-parede]')
  if (fundo && typeof ITINERARIOS !== 'undefined') {
    const capas = [...ITINERARIOS]
      .sort((a, b) => b.ano - a.ano || b.mes - a.mes)
      .filter((i) => i.capa)
    const fileira = (lista, volta, tempo) =>
      `<div class="corre${volta ? ' corre--volta' : ''}" style="--tempo:${tempo}s"><div class="corre__trilho">${lista.map((i) => `<img src="assets/itinerarios/${i.capa}" alt="" loading="lazy" decoding="async">`).join('')}</div></div>`
    fundo.innerHTML = capas.length
      ? fileira(capas, false, 110) + fileira([...capas].reverse(), true, 95)
      : ''
  }

  const ok = document.querySelector('[data-perguntas-ok]')
  const okTexto = ok.querySelector('[data-perg-ok-texto]')
  const geral = form.querySelector('[data-perg-geral]')
  const botao = form.querySelector('.perg-enviar')
  const C = FORM_PERGUNTAS.campos
  const abriu = Date.now() // anti-robô: ninguém preenche em menos de 3 segundos
  let ultimoEnvio = 0
  let enviando = false

  const el = {
    nome: form.elements.nome,
    duvida: form.elements.duvida,
    sugestao: form.elements.sugestao,
    privado: form.elements.privado,
    telefone: form.elements.telefone,
    site: form.elements.site
  }
  const caixaTel = document.getElementById('perg-tel-caixa')
  const erroDe = (campo) => document.getElementById(`perg-${campo}-erro`)

  /* ---------- telefone: máscara (22) 99999-9999 ---------- */
  const soDigitos = (v) => v.replace(/\D/g, '')
  function formatarTelefone(v) {
    let d = soDigitos(v)
    if (d.length > 11 && d.startsWith('55')) d = d.slice(2) // aceita +55
    d = d.slice(0, 11)
    if (d.length <= 2) return d ? `(${d}` : ''
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
    if (d.length <= 10)
      return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
  }
  el.telefone.addEventListener('input', () => {
    el.telefone.value = formatarTelefone(el.telefone.value)
  })

  /* ---------- contadores de caracteres ---------- */
  ;['duvida', 'sugestao'].forEach((campo) => {
    const cont = document.getElementById(`perg-${campo}-cont`)
    const max = el[campo].maxLength
    const atualiza = () => {
      cont.textContent = `${el[campo].value.length}/${max}`
    }
    el[campo].addEventListener('input', atualiza)
    atualiza()
  })

  /* ---------- telefone só aparece se marcar "quero ser respondido no privado" ---------- */
  el.privado.addEventListener('change', () => {
    const marcado = el.privado.checked
    caixaTel.hidden = !marcado
    el.privado.setAttribute('aria-expanded', marcado)
    if (marcado) el.telefone.focus()
    else {
      el.telefone.value = ''
      limparErro('telefone')
    }
  })

  /* ---------- validação ---------- */
  function mostrarErro(campo, msg) {
    const e = erroDe(campo),
      input = el[campo]
    e.textContent = msg
    e.hidden = false
    input.setAttribute('aria-invalid', 'true')
  }
  function limparErro(campo) {
    const e = erroDe(campo)
    if (!e) return
    e.hidden = true
    e.textContent = ''
    el[campo].removeAttribute('aria-invalid')
  }
  const telefoneValido = (v) => {
    let d = soDigitos(v)
    if (d.length > 11 && d.startsWith('55')) d = d.slice(2)
    if (d.length !== 10 && d.length !== 11) return false
    if (+d.slice(0, 2) < 11) return false // DDD
    return d.length === 10 || d[2] === '9' // celular começa com 9
  }

  /* devolve a mensagem de erro do campo, ou '' se estiver certo */
  function conferir(campo) {
    const v = el[campo].value.trim()
    switch (campo) {
      case 'nome':
        return v.length > 80 ? 'O nome pode ter até 80 letras.' : ''
      case 'duvida':
        if (!v)
          return FORM_PERGUNTAS.duvidaObrigatoria ? 'Escreva a sua dúvida.' : ''
        if (v.length < 5) return 'Conte um pouco mais: use pelo menos 5 letras.'
        return v.length > 2000 ? 'A dúvida pode ter até 2000 letras.' : ''
      case 'sugestao':
        return v.length > 500 ? 'A sugestão pode ter até 500 letras.' : ''
      case 'telefone':
        if (!el.privado.checked) return ''
        if (!v) return 'Informe o telefone para a resposta no privado.'
        return telefoneValido(v)
          ? ''
          : 'Telefone inválido. Use DDD e número, por exemplo (22) 99999-9999.'
    }
    return ''
  }
  function validar(campo) {
    const msg = conferir(campo)
    if (msg) mostrarErro(campo, msg)
    else limparErro(campo)
    return !msg
  }
  ;['nome', 'duvida', 'sugestao', 'telefone'].forEach((campo) => {
    el[campo].addEventListener('blur', () => validar(campo))
    el[campo].addEventListener('input', () => {
      if (el[campo].hasAttribute('aria-invalid')) validar(campo)
    })
  })

  /* ---------- envio ---------- */
  function mostrarGeral(msg) {
    geral.textContent = msg
    geral.hidden = !msg
  }
  function montarCorpo() {
    const corpo = new URLSearchParams()
    corpo.set(C.nome, el.nome.value.trim())
    corpo.set(C.duvida, el.duvida.value.trim())
    corpo.set(C.sugestao, el.sugestao.value.trim())
    if (el.privado.checked) {
      corpo.set(C.telefone, formatarTelefone(el.telefone.value))
      if (C.privado) corpo.set(C.privado, FORM_PERGUNTAS.valorPrivado)
    }
    return corpo
  }
  function concluir() {
    const privado = el.privado.checked
    okTexto.textContent = privado
      ? 'Recebemos a sua mensagem e vamos responder pelo telefone que você informou. O seu nome não será revelado.'
      : 'Recebemos a sua mensagem e vamos responder nos próximos itinerários. O seu nome não será revelado.'
    form.hidden = true
    ok.hidden = false
    ok.focus()
    form.reset()
    caixaTel.hidden = true
    el.privado.setAttribute('aria-expanded', 'false')
    form.querySelectorAll('.perg-cont').forEach((c, i) => {
      c.textContent = `0/${i ? 500 : 2000}`
    })
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (enviando) return
    mostrarGeral('')
    const campos = ['nome', 'duvida', 'sugestao', 'telefone']
    const invalidos = campos.filter((c) => !validar(c))
    if (
      !FORM_PERGUNTAS.duvidaObrigatoria &&
      !el.duvida.value.trim() &&
      !el.sugestao.value.trim()
    ) {
      mostrarErro('duvida', 'Escreva uma dúvida ou uma sugestão.')
      invalidos.push('duvida')
    }
    if (invalidos.length) {
      mostrarGeral(
        invalidos.length === 1
          ? 'Há um campo para corrigir.'
          : `Há ${invalidos.length} campos para corrigir.`
      )
      el[invalidos[0]].focus()
      return
    }
    // robôs: campo escondido preenchido ou formulário feito rápido demais. Finge que enviou, sem enviar.
    if (el.site.value || Date.now() - abriu < 3000) {
      concluir()
      return
    }
    if (!EM_LOCAL && Date.now() - ultimoEnvio < 30000) {
      mostrarGeral(
        'Você acabou de enviar uma mensagem. Espere alguns segundos para enviar outra.'
      )
      return
    }

    enviando = true
    botao.disabled = true
    botao.textContent = 'Enviando…'
    form.setAttribute('aria-busy', 'true')
    const ctl = new AbortController()
    const t = setTimeout(() => ctl.abort(), 15000)
    try {
      if (EM_LOCAL) {
        /* teste local: guarda no navegador em vez de enviar ao Google */
        const resposta = Object.fromEntries(montarCorpo())
        const lista = JSON.parse(
          localStorage.getItem('perguntas-teste') || '[]'
        )
        lista.push({ quando: new Date().toISOString(), ...resposta })
        localStorage.setItem('perguntas-teste', JSON.stringify(lista))
        console.info(
          '[teste local] resposta guardada, nada foi enviado ao Google Forms:',
          resposta
        )
      } else {
        await fetch(FORM_PERGUNTAS.url, {
          method: 'POST',
          mode: 'no-cors',
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          body: montarCorpo(),
          signal: ctl.signal
        })
      }
      ultimoEnvio = Date.now()
      concluir()
    } catch (erro) {
      mostrarGeral(
        'Não foi possível enviar agora. Confira a sua conexão e tente de novo; o que você escreveu continua aqui. Se preferir, use o formulário do Google: ' +
          FORM_PERGUNTAS.link
      )
      geral.innerHTML =
        'Não foi possível enviar agora. Confira a sua conexão e tente de novo; o que você escreveu continua aqui. Se preferir, <a href="' +
        FORM_PERGUNTAS.link +
        '" target="_blank" rel="noopener">responda pelo formulário do Google</a>.'
    } finally {
      clearTimeout(t)
      enviando = false
      botao.disabled = false
      botao.textContent = 'Enviar'
      form.removeAttribute('aria-busy')
    }
  })

  document.querySelector('[data-perg-outra]').addEventListener('click', () => {
    ok.hidden = true
    form.hidden = false
    mostrarGeral('')
    el.duvida.focus()
  })
})()
