// @ts-check
import { existsSync } from 'node:fs'
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import { DESTINOS } from './ferramentas/destinos.mjs'
import roteador404 from './integracoes/roteador-404.mjs'

/* O GitHub Pages serve o site em /trindade-santa/ e o domínio próprio, na raiz. O destino vem de
   ferramentas/build.mjs (padrão: GitHub). O preview reconhece um dist/ do domínio pelo CNAME.
   Localmente (astro dev) o site roda na raiz. */
const emBuild = !process.argv.includes('dev')
const paraDominio = process.env.DESTINO
  ? process.env.DESTINO === 'dominio'
  : process.argv.includes('preview') && existsSync('dist/CNAME')
const { site, base } = paraDominio ? DESTINOS.dominio : DESTINOS.github

export default defineConfig({
  site,
  base: emBuild ? base : '/',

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
