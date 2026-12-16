// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import roteador404 from './integracoes/roteador-404.mjs'

export default defineConfig({
  /* Domínio próprio (public/CNAME): o site fica na raiz, sem o prefixo /trindade-santa. */
  site: 'https://trindadesanta.com.br',
  base: '/',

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
