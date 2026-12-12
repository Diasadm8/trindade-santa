/* =========================================================
   NAVEGAÇÃO
   Lista de páginas (PAGINAS), cabeçalho e rodapé compartilhados.
   ========================================================= */

/* ---------- Navegação ---------- */
const PAGINAS = [
  { href: "./", rotulo: "Início" },
  {
    href: "comunidade",
    rotulo: "A Comunidade",
    sub: [
      ["comunidade", "Quem somos"],
      ["espiritualidade", "Espiritualidade"],
      ["musica", "Música"],
      ["grupos", "Onde estamos"],
    ],
  },
  { href: "itinerarios", rotulo: "Itinerários" },
  {
    href: "eventos",
    rotulo: "Eventos",
    sub: [
      ["eventos", "Agenda"],
      ["noite-oracional", "Noite Oracional Como Deus"],
      ["congresso-seta", "Congresso SETA"],
    ],
  },
  { href: "social", rotulo: "Social e Doe" },
  {
    href: "contato",
    rotulo: "Contato",
    sub: [
      ["contato", "Fale conosco"],
      ["links", "Nossos links"],
    ],
  },
];

function paginaAtual() {
  /* Links sem ".html": /comunidade e /comunidade.html são a mesma página; a raiz é "./" */
  const nome = location.pathname
    .split("/")
    .pop()
    .replace(/\.html$/, "");
  return !nome || nome === "index" ? "./" : nome;
}

function montarCabecalho() {
  const alvo = document.querySelector("[data-cabecalho]");
  if (!alvo) return;
  const transparente = alvo.dataset.cabecalho === "transparente";
  const atual = paginaAtual();
  const links = PAGINAS.map((p) => {
    if (!p.sub)
      return `<a href="${p.href}"${p.href === atual ? ' aria-current="page"' : ""}>${p.rotulo}</a>`;
    const dentro = p.sub.some((s) => s[0] === atual);
    return `
      <div class="nav__grupo">
        <a href="${p.href}" class="nav__pai"${dentro ? ' aria-current="page"' : ""} aria-haspopup="true">${p.rotulo}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></a>
        <div class="nav__sub">${p.sub.map((s) => `<a href="${s[0]}"${s[0] === atual ? ' aria-current="page"' : ""}>${s[1]}</a>`).join("")}</div>
      </div>`;
  }).join("");

  alvo.outerHTML = `
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="header ${transparente ? "header--transparente" : "header--solido"}" id="header">
    <div class="container">
      <a href="./" class="logo" aria-label="Comunidade de Aliança Trindade Santa — início">
        <img class="logo__img logo__img--branco" src="assets/img/marca/logo-reduzido-branco.svg" alt="Comunidade de Aliança Trindade Santa" width="99" height="46">
        <img class="logo__img logo__img--cor" src="assets/img/marca/logo-reduzido-cores.svg" alt="" aria-hidden="true" width="99" height="46">
      </a>
      <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="nav"><span></span></button>
      <div class="nav-fundo" aria-hidden="true"></div>
      <nav class="nav" id="nav" aria-label="Principal">
        ${links}
        <a href="faca-parte" class="btn btn--primario"${atual === "faca-parte" ? ' aria-current="page"' : ""}>Faça parte</a>
        <div class="nav__redes">
          <a href="${LINKS.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icone("instagram")}</a>
          <a href="${LINKS.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${icone("youtube")}</a>
          <button type="button" class="redes__plataformas" data-plataformas aria-label="Escute em todas as plataformas" aria-haspopup="dialog">${icone("nota")}</button>
          <a href="${LINKS.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icone("facebook")}</a>
          <a href="${LINKS.canalWhatsapp}" target="_blank" rel="noopener" aria-label="Canal do WhatsApp">${icone("whatsapp")}</a>
        </div>
      </nav>
    </div>
  </header>`;

  const header = document.getElementById("header");
  if (window.montarAcessibilidade) window.montarAcessibilidade(header);

  const aoRolar = () =>
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  if (transparente) {
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
  }

  const botao = header.querySelector(".menu-toggle");
  const definir = (aberto) => {
    document.documentElement.classList.toggle("menu-aberto", aberto);
    botao.setAttribute("aria-expanded", aberto);
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  };
  botao.addEventListener("click", () =>
    definir(!document.documentElement.classList.contains("menu-aberto")),
  );
  header
    .querySelector(".nav-fundo")
    .addEventListener("click", () => definir(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") definir(false);
  });
  window.matchMedia("(min-width: 1181px)").addEventListener("change", (e) => {
    if (e.matches) definir(false);
  });
  header
    .querySelectorAll(".nav a")
    .forEach((a) => a.addEventListener("click", () => definir(false)));
}

function montarRodape() {
  const alvo = document.querySelector("[data-rodape]");
  if (!alvo) return;
  const ano = new Date().getFullYear();
  alvo.outerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer__topo">
        <div>
          <a href="./" class="footer__logo" aria-label="Comunidade de Aliança Trindade Santa — início">
            <img src="assets/img/marca/logo-completo-branco.svg" alt="Comunidade de Aliança Trindade Santa" width="280" height="98" loading="lazy">
          </a>
          <p class="footer__lema">À Trindade Santa,<br><em>nosso louvor e adoração</em></p>
          <p class="footer__dados">${COMUNIDADE.cidade} | ${COMUNIDADE.diocese}</p>
          <div class="redes">
            <a href="${LINKS.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icone("instagram")}</a>
            <a href="${LINKS.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${icone("youtube")}</a>
            <button type="button" class="redes__plataformas" data-plataformas aria-label="Escute em todas as plataformas" aria-haspopup="dialog">${icone("nota")}</button>
            <a href="${LINKS.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icone("facebook")}</a>
            <a href="${LINKS.canalWhatsapp}" target="_blank" rel="noopener" aria-label="Canal do WhatsApp">${icone("whatsapp")}</a>
          </div>
        </div>
        <div>
          <h4>A Comunidade</h4>
          <ul>
            <li><a href="comunidade#quem-somos">Quem somos</a></li>
            <li><a href="comunidade#historia">História</a></li>
            <li><a href="espiritualidade">Espiritualidade</a></li>
            <li><a href="musica">Música</a></li>
          </ul>
        </div>
        <div>
          <h4>Caminhe conosco</h4>
          <ul>
            <li><a href="itinerarios">Itinerários espirituais</a></li>
            <li><a href="perguntas">Pergunte e Responderemos</a></li>
            <li><a href="eventos">Eventos</a></li>
            <li><a href="grupos">Encontre um grupo</a></li>
            <li><a href="faca-parte">Faça parte</a></li>
            <li><a href="social">Ação social e doações</a></li>
            <li><a href="${LINKS.loja}" target="_blank" rel="noopener">Loja Trindade Santa</a></li>
          </ul>
        </div>
        <div>
          <h4>Contato</h4>
          <ul>
            <li><a href="contato">Fale conosco</a></li>
            <li><a href="links">Nossos links</a></li>
            <li><a href="${LINKS.instagram}" target="_blank" rel="noopener">Instagram</a></li>
            <li><a href="${LINKS.youtube}" target="_blank" rel="noopener">YouTube</a></li>
            <li><a href="${LINKS.facebook}" target="_blank" rel="noopener">Facebook</a></li>
            <li><a href="${LINKS.spotifyArtista}" target="_blank" rel="noopener">Spotify</a></li>
            <li><a href="${LINKS.canalWhatsapp}" target="_blank" rel="noopener">Canal do WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__base">
        <span>© ${ano} ${COMUNIDADE.associacao.nome} | CNPJ ${COMUNIDADE.associacao.cnpj} | ${COMUNIDADE.cidade}</span>
        <nav class="footer__legal" aria-label="Informações legais"><a href="privacidade">Privacidade e cookies</a><a href="termos">Termos de uso</a></nav>
        <span>Ad maiorem Dei gloriam</span>
      </div>
      <p class="footer__credito">Site desenvolvido por <a href="https://github.com/diasadm8" target="_blank" rel="noopener">Gabriel de Almeida Dias</a> e <a href="https://github.com/davi-furtado" target="_blank" rel="noopener">Davi Reis Furtado</a></p>
    </div>
  </footer>`;
}

/* ---------- Modal "Escute em todas as plataformas" (botão da nota musical) ---------- */
(function () {
  const PLATAFORMAS = [
    ["YouTube", "youtube", "youtube"],
    ["Spotify", "spotifyArtista", "spotify"],
    ["Apple Music", "appleMusic", "appleMusic"],
    ["Amazon Music", "amazonMusic", "amazonMusic"],
    ["Deezer", "deezer", "deezer"],
  ];
  let dialogo = null,
    retorno = null;

  function montar() {
    dialogo = document.createElement("dialog");
    dialogo.className = "plat";
    dialogo.tabIndex = -1;
    dialogo.setAttribute("aria-labelledby", "plat-titulo");
    const itens = PLATAFORMAS.filter(([, k]) => LINKS[k])
      .map(
        ([nome, k, ic]) =>
          `<li><a href="${LINKS[k]}" target="_blank" rel="noopener">${icone(ic)}<span>${nome}</span></a></li>`,
      )
      .join("");
    dialogo.innerHTML = `
      <div class="plat__topo"><h2 id="plat-titulo">Escute em todas as plataformas</h2>
        <button type="button" class="plat__fechar" aria-label="Fechar">&times;</button></div>
      <ul class="plat__lista">${itens}</ul>
      <a class="plat__mais" href="musica#plataformas">Ver a página de Música</a>`;
    document.body.appendChild(dialogo);
    dialogo.querySelector(".plat__fechar").addEventListener("click", fechar);
    dialogo.addEventListener("click", (e) => {
      if (e.target === dialogo) fechar();
    });
    dialogo.addEventListener("cancel", (e) => {
      e.preventDefault();
      fechar();
    });
    dialogo
      .querySelectorAll("a")
      .forEach((a) =>
        a.addEventListener("click", () => setTimeout(fechar, 50)),
      );
  }
  function abrir(origem) {
    if (!dialogo) montar();
    retorno = origem;
    dialogo.showModal();
    dialogo.focus(); // o foco vai para o próprio modal, não para o botão de fechar (que ganhava um aro)
    document.documentElement.classList.add("plat-aberto"); // trava a rolagem da página por trás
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
    const b = e.target.closest("[data-plataformas]");
    if (b) abrir(b);
  });
})();
