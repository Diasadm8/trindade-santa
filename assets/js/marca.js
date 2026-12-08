/* =========================================================
   MARCA — inicialização
   Monta o que se repete em todas as páginas. Cada peça vive em assets/js/nucleo/.
   ========================================================= */

/* ---------- Inicialização ---------- */
montarCabecalho();
montarRodape();
preencherMarcadores();
linksComHtmlLocal();
document.addEventListener('DOMContentLoaded', () => {
  preencherMarcadores();
  ativarRevelar();
  ativarSubnav();
  ativarRolagem();
});
