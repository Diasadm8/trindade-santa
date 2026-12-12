/* Página "Nossos links": modal do Pix (chave, botão de copiar e QR Code). Os dados vêm de DOACAO (dados/social.js). */
(function () {
  let dialogo = null,
    retorno = null;

  function montar() {
    dialogo = document.createElement("dialog");
    dialogo.className = "plat plat--pix";
    dialogo.tabIndex = -1;
    dialogo.setAttribute("aria-labelledby", "pix-titulo");
    dialogo.innerHTML = `
      <div class="plat__topo"><h2 id="pix-titulo">Seja um doador</h2>
        <button type="button" class="plat__fechar" aria-label="Fechar">&times;</button></div>
      <div class="plat__qr"><img src="assets/img/${DOACAO.qrCode}" alt="QR Code do Pix da ${DOACAO.favorecido}" width="220" height="220"></div>
      <p class="plat__texto">No app do seu banco, escolha <strong>Pix</strong> e leia o QR Code ou copie a chave. Qualquer valor é bem-vindo.</p>
      <div class="plat__chave"><code translate="no">${DOACAO.chavePix}</code>
        <button type="button" class="plat__copiar">Copiar chave</button></div>
      <p class="plat__ok" aria-live="polite"></p>
      <p class="plat__fav">${DOACAO.favorecido} | CNPJ ${COMUNIDADE.associacao.cnpj}</p>`;
    document.body.appendChild(dialogo);
    dialogo.querySelector(".plat__fechar").addEventListener("click", fechar);
    dialogo.addEventListener("click", (e) => {
      if (e.target === dialogo) fechar();
    });
    dialogo.addEventListener("cancel", (e) => {
      e.preventDefault();
      fechar();
    });
    const ok = dialogo.querySelector(".plat__ok");
    dialogo
      .querySelector(".plat__copiar")
      .addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(DOACAO.chavePix);
          ok.textContent = "Chave copiada! Deus lhe pague.";
        } catch {
          /* sem permissão da área de transferência: tenta o método antigo */
          const campo = document.createElement("textarea");
          campo.value = DOACAO.chavePix;
          campo.setAttribute("readonly", "");
          campo.style.cssText = "position:fixed;opacity:0";
          document.body.appendChild(campo);
          campo.select();
          const copiou = document.execCommand("copy");
          campo.remove();
          ok.textContent = copiou
            ? "Chave copiada! Deus lhe pague."
            : "Selecione e copie a chave manualmente.";
        }
      });
  }
  function abrir(origem) {
    if (!dialogo) montar();
    retorno = origem;
    dialogo.showModal();
    dialogo.focus(); // o foco vai para o próprio modal, não para o botão de fechar
    document.documentElement.classList.add("plat-aberto");
    requestAnimationFrame(() => dialogo.classList.add("is-aberto"));
  }
  function fechar() {
    if (!dialogo || !dialogo.open) return;
    dialogo.classList.remove("is-aberto");
    setTimeout(() => {
      dialogo.close();
      document.documentElement.classList.remove("plat-aberto");
      if (retorno) retorno.focus();
    }, 180);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pix]");
    if (b) abrir(b);
  });
})();
