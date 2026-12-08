/* =========================================================
   MODO LOCAL
   Só vale na máquina de quem desenvolve; em produção não faz nada.
   ========================================================= */

/* Rodando em localhost, *.localhost ou endereço IPv4/IPv6? */
const EM_LOCAL = /^(localhost|.+\.localhost|(\d{1,3}\.){3}\d{1,3}|\[[0-9a-f:.]+\])$/i.test(location.hostname);

/* ---------- Rodando localmente: links terminam em ".html" ----------
   No GitHub Pages "comunidade" abre comunidade.html, mas servidores simples
   (python -m http.server, Live Server etc.) não fazem isso. Em localhost,
   *.localhost ou qualquer endereço IPv4/IPv6 o site acrescenta ".html" nos
   links internos; em produção nada muda. */
function linksComHtmlLocal() {
  if (!EM_LOCAL) return;
  const ajustar = a => {
    const href = a.getAttribute('href');
    /* só caminhos relativos sem extensão ("comunidade", "comunidade#historia");
       ignora "./", "#x", "https:", "mailto:", "//x" e arquivos com extensão */
    const m = href && /^([\w-]+)([?#].*)?$/.exec(href);
    if (m) a.setAttribute('href', m[1] + '.html' + (m[2] || ''));
  };
  const varrer = raiz => raiz.querySelectorAll('a[href]').forEach(ajustar);
  varrer(document);
  /* cabeçalho, rodapé e listas que os outros scripts montam depois */
  new MutationObserver(muts => muts.forEach(mu => mu.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.matches('a[href]')) ajustar(n);
    varrer(n);
  }))).observe(document.documentElement, { childList: true, subtree: true });
}
