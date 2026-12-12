/* =========================================================
   ROTEADOR-404 — imita o GitHub Pages no servidor de desenvolvimento (astro dev).
   (O astro preview já serve dist/404.html com status 404 sozinho.)
   Inspirado no router.js de D:\templates\vite.

   - /index, /index.html            → /
   - /comunidade.html               → /comunidade   (endereço único; o Pages serve os dois)
   - /comunidade e /comunidade/ são endereços diferentes: o primeiro é o arquivo comunidade.html, o segundo
     a pasta comunidade/index.html; os dois podem existir juntos (veja situacao() abaixo)
   - qualquer endereço sem página   → responde a página 404 com status 404
   Só mexe em navegações (GET/HEAD que aceitam HTML); arquivos, scripts e imagens seguem direto.
   ========================================================= */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export default function roteador404() {
  let raiz
  let base = '/'

  const arquivo = (f) => {
    try { return fs.statSync(f).isFile() } catch { return false }
  }
  const dentro = (f) => {
    const rel = path.relative(raiz, f)
    return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel)
  }

  const tem = (...caminhos) => caminhos.some((c) => { const f = path.resolve(raiz, c); return dentro(f) && arquivo(f) })

  /* Mesma regra do GitHub Pages, com /x e /x/ como endereços DIFERENTES:
       /x   → arquivo x.html        (src/pages/x.astro, src/pages/x.html.astro ou public/x.html)
       /x/  → pasta x/index.html    (src/pages/x/index.astro ou public/x/index.html)
     Se só existir a pasta, /x redireciona para /x/ (o Pages faz isso). Se só existir o arquivo, /x/ dá 404.

     O Astro junta `x.astro` e `x/index.astro` na mesma rota. Para ter as duas páginas ao mesmo tempo,
     chame a do arquivo de `x.html.astro` (rota /x.html, gera x.html): o plugin entrega /x a partir dela.

     devolve { estado: 'ok' | 'redirecionar' | 'nao-existe', reescrever?: '/x.html' } */
  const situacao = (caminho) => {
    if (caminho === '/') return { estado: 'ok' }
    const comBarra = caminho.endsWith('/')
    const rel = decodeURIComponent(caminho).replace(/^\/+|\/+$/g, '')
    const ehPasta = tem(`src/pages/${rel}/index.astro`, `public/${rel}/index.html`)
    if (comBarra) return { estado: ehPasta ? 'ok' : 'nao-existe' }
    if (tem(`src/pages/${rel}.astro`, `public/${rel}`)) return { estado: 'ok' }
    if (tem(`src/pages/${rel}.html.astro`, `public/${rel}.html`)) return { estado: 'ok', reescrever: `/${rel}.html` }
    return { estado: ehPasta ? 'redirecionar' : 'nao-existe' }
  }

  /* devolve o pathname sem o prefixo do base (que só existe no build; local o base é '/') */
  const semBase = (p) => {
    const b = base.replace(/\/$/, '')
    return b && p.startsWith(b) ? p.slice(b.length) || '/' : p
  }

  function middleware(servidor, buscar404) {
    return async (req, res, next) => {
      try {
        if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next()
        const { pathname, search } = new URL(req.url, 'http://localhost')
        const p = semBase(pathname)
        if (p.startsWith('/@') || p.startsWith('/_') || p.startsWith('/node_modules/') || p.startsWith('/src/')) return next()

        const indice = p.match(/^(.*\/)index(\.html)?$/)
        if (indice) {
          res.statusCode = 302; res.setHeader('Location', base.replace(/\/$/, '') + indice[1] + search); return res.end()
        }
        if (p.endsWith('.html') && situacao(p.slice(0, -5)).estado === 'ok') {
          res.statusCode = 302; res.setHeader('Location', base.replace(/\/$/, '') + p.slice(0, -5) + search); return res.end()
        }
        const sit = situacao(p)
        if (sit.estado === 'redirecionar') {
          res.statusCode = 302; res.setHeader('Location', base.replace(/\/$/, '') + p + '/' + search); return res.end()
        }
        if (sit.reescrever) req.url = base.replace(/\/$/, '') + sit.reescrever + search

        const ehNavegacao = req.headers.accept?.includes('text/html')
        if (ehNavegacao && sit.estado === 'nao-existe') {
          const html = await buscar404(servidor)
          if (html) {
            res.statusCode = 404
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            return res.end(html)
          }
        }
        next()
      } catch (erro) { next(erro) }
    }
  }

  return {
    name: 'roteador-404',
    hooks: {
      'astro:config:done': ({ config }) => {
        raiz = fileURLToPath(config.root)
        base = config.base || '/'
      },

      /* astro dev: pede a página 404 ao próprio servidor (já com o CSS e os scripts do Vite) */
      /* Páginas chamadas x.html.astro saem como x.html.html: tira o .html a mais, para existirem
         x.html (endereço /x) e x/index.html (endereço /x/) ao mesmo tempo, como o Pages entrega. */
      'astro:build:done': ({ dir }) => {
        const pasta = fileURLToPath(dir)
        const varrer = (d) => {
          for (const e of fs.readdirSync(d, { withFileTypes: true })) {
            const f = path.join(d, e.name)
            if (e.isDirectory()) varrer(f)
            else if (e.name.endsWith('.html.html')) fs.renameSync(f, f.slice(0, -'.html'.length))
          }
        }
        varrer(pasta)
      },

      'astro:server:setup': ({ server }) => {
        const buscar404 = async (srv) => {
          const porta = srv.httpServer?.address()?.port
          if (!porta) return null
          const r = await fetch(`http://localhost:${porta}${base.replace(/\/$/, '')}/404`, { headers: { accept: 'text/html' } })
          return r.text()
        }
        server.middlewares.use(middleware(server, buscar404))
      },
    }
  }
}
