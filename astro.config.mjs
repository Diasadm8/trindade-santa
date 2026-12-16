// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import roteador404 from './integracoes/roteador-404.mjs'

/* O GitHub Pages serve o site em /trindade-santa/. Localmente (astro dev) ele roda na raiz; build e preview usam o mesmo prefixo. */
const emBuild = !process.argv.includes('dev')

export default defineConfig({
  site: 'https://diasadm8.github.io',
  base: emBuild ? '/trindade-santa' : '/',

  /* host: true = 0.0.0.0, para abrir o site no celular pelo IP do PC (dev e preview) */
  server: {
    port: 80,
    host: true
  },

  /* eventos.html em vez de eventos/index.html: os links do site são relativos (eventos, assets/...) e o
     GitHub Pages entrega /eventos a partir de eventos.html, igual ao que já era. */
  build: {
    format: 'preserve'
  },
  integrations: [roteador404()],

  vite: {
    plugins: [tailwindcss()]
  }
})
