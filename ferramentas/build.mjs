/* Gera o site em dist/ para o GitHub Pages (padrão) ou para trindadesanta.com.br.
     npm run build              pergunta o destino (sem terminal, como no CI, gera para o GitHub)
     npm run build -- github
     npm run build -- dominio */
import { spawnSync } from 'node:child_process'
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { DESTINOS } from './destinos.mjs'

/* O código-fonte aponta para o GitHub. No build do domínio, o endereço é trocado no dist/. */
const ENDERECO_GITHUB = DESTINOS.github.site + DESTINOS.github.base
const ENDERECO_DOMINIO = DESTINOS.dominio.site
const TEXTO = new Set([
  '.html',
  '.js',
  '.css',
  '.json',
  '.xml',
  '.txt',
  '.webmanifest'
])

async function escolherDestino() {
  const pedido = process.argv[2]
  if (pedido === 'github' || pedido === 'dominio') return pedido
  if (pedido) {
    console.error(
      `Destino desconhecido: "${pedido}". Use "github" ou "dominio".`
    )
    process.exit(1)
  }
  if (!process.stdin.isTTY || process.env.CI) return 'github'

  const terminal = createInterface({
    input: process.stdin,
    output: process.stdout
  })
  terminal.on('SIGINT', () => process.exit(130))
  console.log(
    'Gerar o site para:\n  1) GitHub Pages (padrão)\n  2) trindadesanta.com.br'
  )
  let resposta
  do {
    resposta = (await terminal.question('Escolha [1]: ')).trim()
  } while (!['', '1', '2'].includes(resposta))
  terminal.close()
  return resposta === '2' ? 'dominio' : 'github'
}

function ajustarParaDominio(pasta) {
  const itens = readdirSync(pasta, { recursive: true, withFileTypes: true })
  for (const item of itens) {
    if (!item.isFile() || !TEXTO.has(extname(item.name))) continue
    const arquivo = join(item.parentPath, item.name)
    const antes = readFileSync(arquivo, 'utf8')
    const depois = antes.replaceAll(ENDERECO_GITHUB, ENDERECO_DOMINIO)
    if (depois.includes(new URL(ENDERECO_GITHUB).host)) {
      throw new Error(`Sobrou um endereço do GitHub em ${arquivo}`)
    }
    if (depois !== antes) writeFileSync(arquivo, depois)
  }
  writeFileSync(join(pasta, 'CNAME'), `${new URL(ENDERECO_DOMINIO).host}\n`)
  /* A verificação do Search Console é só do endereço do GitHub. */
  rmSync(join(pasta, 'google8971b883790d4f62.html'), { force: true })
}

const destino = await escolherDestino()
const endereco =
  destino === 'dominio' ? `${ENDERECO_DOMINIO}/` : `${ENDERECO_GITHUB}/`
console.log(`\nGerando para ${endereco}\n`)

const { status } = spawnSync('astro build', {
  shell: true,
  stdio: 'inherit',
  env: { ...process.env, DESTINO: destino }
})
if (status !== 0) process.exit(status ?? 1)
if (destino === 'dominio') ajustarParaDominio('dist')
console.log(`\nPronto: dist/ gerado para ${endereco}`)
