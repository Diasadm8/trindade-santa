/* =========================================================
   CARTÃO DE EVENTO
   Usado no Início e em Eventos.
   ========================================================= */

function cartaoEvento(e, k = 0) {
  const [, m, d] = e.data.split('-');
  return `
    <article class="evento revelar" data-atraso="${k % 3 + 1}">
      <div class="data"><span class="data__dia">${d}</span><span class="data__mes">${MESES_CURTOS[+m - 1]}</span></div>
      <div class="evento__info">
        <span class="etiqueta">${e.categoria}</span>
        <h3 style="margin-top:10px">${e.titulo}</h3>
        <div class="evento__dados">
          ${e.hora ? `<span>${icone('relogio')} ${e.hora}</span>` : ''}
          <span>${icone('pino')} ${e.local}</span>
        </div>
        ${e.organizacao ? `<p class="evento__org">${e.organizacao}</p>` : '<div class="ph-lines" data-ph="2"></div>'}
        ${e.link ? `<a class="link-seta" href="${e.link}" target="_blank" rel="noopener">${e.linkRotulo || 'Mais informações'} ${icone('seta')}</a>` : ''}
      </div>
    </article>`;
}
