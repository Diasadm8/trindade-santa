/* =========================================================
   MARCADORES
   Preenche placeholders declarativos (data-selo, data-simbolo…) no HTML.
   ========================================================= */

/* ---------- Preenche placeholders declarativos ---------- */
function preencherMarcadores(raiz = document) {
  /* <span data-selo="pai" class="..."></span> → selo completo */
  raiz.querySelectorAll('[data-selo]').forEach(el => {
    const nome = el.dataset.selo;
    el.classList.add('selo');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', NOMES_PESSOAS[nome] || '');
    el.innerHTML = simbolo(nome);
    el.removeAttribute('data-selo');
  });
  /* <span data-trio></span> */
  raiz.querySelectorAll('[data-trio]').forEach(el => {
    el.outerHTML = trio(el.className);
  });
  /* <div class="ph-lines" data-ph="4"></div> → linhas de texto provisório */
  raiz.querySelectorAll('[data-ph]').forEach(el => {
    el.innerHTML = '<i></i>'.repeat(+el.dataset.ph || 3);
    el.setAttribute('aria-hidden', 'true');
    el.removeAttribute('data-ph');
  });
  /* <div class="ph-img" data-img="pai"></div> → moldura de foto */
  raiz.querySelectorAll('[data-img]').forEach(el => {
    const s = el.dataset.img || 'filho';
    el.innerHTML = `${selo(s)}<span class="ph-img__rotulo">${icone('imagem')} Foto</span>`;
    el.setAttribute('aria-hidden', 'true');
    el.removeAttribute('data-img');
  });
  /* <span data-icone="seta"></span> */
  raiz.querySelectorAll('[data-icone]').forEach(el => {
    el.outerHTML = icone(el.dataset.icone);
  });
  /* Divisor */
  raiz.querySelectorAll('.divisor:empty').forEach(el => {
    el.innerHTML = '<svg viewBox="0 0 64 22" aria-hidden="true"><use href="#s-divisor"/></svg>';
  });
}
