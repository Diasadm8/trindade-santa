#!/usr/bin/env node
/* =========================================================
   FORMS-INFO — lista as perguntas de um Google Forms no terminal
   Para cada pergunta mostra: título, tipo de dado aceito, se é obrigatória,
   o código "entry.NÚMERO" (o que o site precisa para enviar), as opções e a
   validação, quando houver.

   Só LÊ e IMPRIME: não compara com o site nem altera arquivo nenhum.

   Uso:
     node ferramentas/forms-info.cjs <link do formulário>        (…/viewform ou …/formResponse)
     node ferramentas/forms-info.cjs --arquivo pagina-salva.html  (HTML do formulário salvo no disco)
     tipo pagina-salva.html | node ferramentas/forms-info.cjs -   (HTML pela entrada padrão)
     node ferramentas/forms-info.cjs <link> --json                (saída em JSON, para outros scripts)

   Se o formulário não for público (pede login), baixe a página no navegador
   e use --arquivo.
   Obs.: o Google não documenta esse formato; se o script parar de achar as
   perguntas, o formato mudou.
   ========================================================= */

const fs = require('fs')

const TIPOS = {
  0: 'Texto curto',
  1: 'Parágrafo (texto longo)',
  2: 'Múltipla escolha (uma opção)',
  3: 'Lista suspensa (uma opção)',
  4: 'Caixas de seleção (várias opções)',
  5: 'Escala linear (números)',
  7: 'Grade (várias linhas)',
  9: 'Data',
  10: 'Hora',
  13: 'Envio de arquivo'
}

/* itens que não recebem resposta */
const SEM_RESPOSTA = {
  6: 'Título',
  8: 'Seção',
  11: 'Imagem',
  12: 'Vídeo'
}

/* validação de texto/número: [tipo, subtipo, parâmetros, mensagem] */
const VALIDACAO = {
  1: {
    // número
    1: 'número maior que',
    2: 'número maior ou igual a',
    3: 'número menor que',
    4: 'número menor ou igual a',
    5: 'número igual a',
    6: 'número diferente de',
    7: 'número entre',
    8: 'número fora do intervalo',
    9: 'é um número',
    10: 'é um número inteiro'
  },
  2: {
    // texto
    100: 'contém',
    101: 'não contém',
    102: 'é um e-mail',
    103: 'é uma URL'
  },
  3: {
    // tamanho do texto
    202: 'tem no máximo {caracteres}',
    203: 'tem no mínimo {caracteres}'
  },
  4: {
    // expressão regular
    299: 'contém o padrão',
    300: 'não contém o padrão',
    301: 'corresponde ao padrão',
    302: 'não corresponde ao padrão'
  }
}

function ajuda(codigo = 1) {
  console.error(
    'Uso: node ferramentas/forms-info.cjs <link do formulário> [--json]'
  )

  console.error(
    '     node ferramentas/forms-info.cjs --arquivo pagina-salva.html [--json]'
  )
  console.error('     … | node ferramentas/forms-info.cjs - [--json]')
  process.exit(codigo)
}

async function lerHtml(args) {
  const i = args.indexOf('--arquivo')

  if (i >= 0) {
    if (!args[i + 1]) ajuda()
    return fs.readFileSync(args[i + 1], 'utf8')
  }

  const alvo = args.find((a) => !a.startsWith('--'))
  if (!alvo) ajuda()
  if (alvo === '-') return fs.readFileSync(0, 'utf8')
  if (!/^https?:\/\//.test(alvo)) {
    console.error('O parâmetro precisa ser um link http(s) do formulário.\n')
    ajuda()
  }

  const url = alvo
    .replace(/\/formResponse(\?.*)?$/, '/viewform')
    .replace(/#.*$/, '')
  const r = await fetch(url, {
    redirect: 'follow',
    headers: { 'accept-language': 'pt-BR,pt;q=0.9' }
  })

  if (!r.ok) throw new Error(`O Google respondeu ${r.status} para ${url}`)
  return r.text()
}

function extrair(html) {
  const m = html.match(/FB_PUBLIC_LOAD_DATA_\s*=\s*/)
  if (!m) {
    throw new Error(
      'Não achei as perguntas na página. O link pode não ser de um formulário público (login exigido) ou o formato do Google mudou.'
    )
  }

  const ini = m.index + m[0].length
  const fim = html.indexOf(';</script>', ini)
  return JSON.parse(html.slice(ini, fim))
}

function descreverValidacao(v) {
  if (!Array.isArray(v) || !v.length) return null
  const [tipo, sub, params, msg] = v[0]
  const nome =
    (VALIDACAO[tipo] && VALIDACAO[tipo][sub]) || `tipo ${tipo}/${sub}`
  const valor =
    Array.isArray(params) && params.length ? ' ' + params.join(' e ') : ''
  return nome + valor + (msg ? `  (mensagem: "${msg}")` : '')
}

function montar(dados) {
  const corpo = dados[1]
  const itens = corpo[1] || []
  const perguntas = []
  const outros = []

  for (const it of itens) {
    const tipo = it[3]
    const campos = Array.isArray(it[4]) ? it[4] : []

    if (!campos.length) {
      outros.push({
        tipo: SEM_RESPOSTA[tipo] || `tipo ${tipo}`,
        titulo: it[1] || '',
        descricao: it[2] || ''
      })
      continue
    }

    for (const c of campos) {
      const opcoes = Array.isArray(c[1])
        ? c[1].map((o) => o[0]).filter((o) => o !== '' && o != null)
        : []
      const aceitaOutro = Array.isArray(c[1]) && c[1].some((o) => o[4] === 1)
      const p = {
        entry: `entry.${c[0]}`,
        titulo: it[1] || '',
        descricao: it[2] || '',
        tipo: TIPOS[tipo] || `tipo ${tipo} (desconhecido)`,
        obrigatoria: c[2] === 1,
        opcoes,
        aceitaOutro,
        validacao: descreverValidacao(c[4])
      }

      if (tipo === 7 && Array.isArray(c[3])) p.linha = c[3].join(', ') // grade: a linha deste campo
      if (tipo === 5 && Array.isArray(c[1])) {
        // escala: rótulos das pontas
        p.escala = {
          de: c[1][0] && c[1][0][0],
          ate: c[1][c[1].length - 1] && c[1][c[1].length - 1][0],
          rotulos: c[3] || []
        }
      }
      perguntas.push(p)
    }
  }

  return {
    titulo: corpo[8] || dados[3] || '',
    descricao: corpo[0] || '',
    perguntas,
    outros
  }
}

function imprimir(f) {
  console.log(`\nFormulário: ${f.titulo}`)
  if (f.descricao) console.log(f.descricao)
  console.log(`${f.perguntas.length} campo(s) de resposta\n`)
  f.perguntas.forEach((p, i) => {
    console.log(
      `${i + 1}. ${p.titulo}${p.obrigatoria ? '  [obrigatória]' : '  [opcional]'}`
    )
    console.log(`   código : ${p.entry}`)
    console.log(`   tipo   : ${p.tipo}`)
    if (p.linha) console.log(`   linha  : ${p.linha}`)
    if (p.descricao)
      console.log(`   ajuda  : ${p.descricao.replace(/\s+/g, ' ')}`)
    if (p.validacao) console.log(`   valida : ${p.validacao}`)
    if (p.escala)
      console.log(
        `   escala : ${p.escala.rotulos.length ? p.escala.rotulos.join(' … ') : `${p.escala.de} … ${p.escala.ate}`}`
      )
    if (p.opcoes.length && !p.escala) {
      console.log(
        `   opções : ${p.opcoes.map((o) => `"${o}"`).join(', ')}${p.aceitaOutro ? ' + "Outro"' : ''}`
      )
    }
    console.log()
  })
  if (f.outros.length) {
    console.log('Itens sem resposta (títulos, seções, imagens):')
    f.outros.forEach((o) =>
      console.log(`   - ${o.tipo}${o.titulo ? ': ' + o.titulo : ''}`)
    )
    console.log()
  }
}

;(async () => {
  const args = process.argv.slice(2)
  if (!args.length || args.includes('-h') || args.includes('--help'))
    ajuda(args.length ? 0 : 1)
  try {
    const f = montar(extrair(await lerHtml(args)))
    if (args.includes('--json')) console.log(JSON.stringify(f, null, 2))
    else imprimir(f)
  } catch (e) {
    console.error('Erro: ' + e.message)
    process.exit(1)
  }
})()
