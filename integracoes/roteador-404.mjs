/* =========================================================
   ROTEADOR-404 — imita o GitHub Pages no servidor de desenvolvimento (astro dev).
   (O astro preview já serve dist/404.html com status 404 sozinho.)
   Inspirado no router.js de D:\templates\vite.

   - /index, /index.html            → /
   - /comunidade.html               → /comunidade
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

  /* '/eventos' → true se existe src/pages/eventos.astro (ou eventos/index.astro) ou arquivo em public/.
     Como no padrão do Astro, a barra final é ignorada: /eventos e /eventos/ são a mesma página. */
  const existe = (caminho) => {
    const rel = decodeURIComponent(caminho).replace(/^\/+|\/+$/g, '')
    if (!rel) return true
    const candidatos = [`src/pages/${rel}.astro`, `src/pages/${rel}/index.astro`, `public/${rel}`, `public/${rel}.html`]
    return candidatos.some((c) => { const f = path.resolve(raiz, c); return dentro(f) && arquivo(f) })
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
        if (p.endsWith('.html') && existe(p.slice(0, -5))) {
          res.statusCode = 302; res.setHeader('Location', base.replace(/\/$/, '') + p.slice(0, -5) + search); return res.end()
        }
        const ehNavegacao = req.headers.accept?.includes('text/html')
        if (ehNavegacao && !existe(p)) {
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
