/* =========================================================
   MODO LOCAL
   Só vale na máquina de quem desenvolve; em produção não faz nada.
   Em modo local os formulários não enviam nada ao Google (veja perguntas.js).
   ========================================================= */

/* Rodando em localhost, *.localhost, endereço IPv4/IPv6 ou no servidor de desenvolvimento (astro dev, que marca o <html> com data-dev)? */
const EM_LOCAL =
  document.documentElement.dataset.dev === 'true' ||
  /^(localhost|.+\.localhost|(\d{1,3}\.){3}\d{1,3}|\[[0-9a-f:.]+\])$/i.test(
    location.hostname
  )
