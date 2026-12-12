/* =========================================================
   GRUPOS — mapa ilustrado do Sudeste (sem imagem de satélite)
   • Abre mostrando o Sudeste e voa até RJ e MG
   • Arrasta (mouse ou dedo), zoom por roda, pinça e botões
   • Ao aproximar, os municípios e os pontos dos grupos surgem
   • Passar o mouse numa cidade mostra os grupos dela
   Contornos: malhas oficiais do IBGE (assets/data).
   ========================================================= */
(async function () {
  if (typeof L === "undefined") return;

  const ESTADOS_ATIVOS = ["RJ", "MG"];
  const ZOOM_MUNICIPIOS = 7;
  const ZOOM_PINOS = 5.5; // a partir daqui os pinos com a logo de cada grupo aparecem
  const ZOOM_NOMES = 6.5; // e, mais perto, o nome de cada cidade
  const normalizar = (s) =>
    s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  const css = (v) =>
    getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const COR = {
    profundo: css("--azul-profundo"),
    celeste: css("--azul-celeste"),
    bruma: css("--bruma"),
    mar: css("--azul-mar"),
  };

  const [estados, municipios] = await Promise.all([
    fetch("assets/data/sudeste-estados.json").then((r) => r.json()),
    fetch("assets/data/municipios-rj-mg.json").then((r) => r.json()),
  ]);

  /* ---------- Agrupa os grupos por município ---------- */
  const porChave = new Map(
    municipios.features.map((f) => [
      `${normalizar(f.properties.nome)}|${f.properties.uf}`,
      f,
    ]),
  );
  const cidades = new Map(); // cod → { feature, grupos[], nucleo }  (o núcleo não conta como grupo: vira a tag "Núcleo")
  const naoEncontrados = [];
  CIDADES.forEach((d) => {
    const f = porChave.get(`${normalizar(d.cidade)}|${d.uf.toUpperCase()}`);
    if (!f) {
      naoEncontrados.push(d);
      return;
    }
    cidades.set(f.properties.cod, {
      feature: f,
      grupos: d.grupos,
      nucleo: d.nucleo || null,
    });
  });
  if (naoEncontrados.length)
    console.warn(
      "Cidades não encontradas no mapa:",
      naoEncontrados.map((d) => `${d.cidade}/${d.uf}`),
    );

  /* ---------- Fichas dos grupos ---------- */
  const escapar = (s) =>
    String(s ?? "").replace(
      /[&<>"]/g,
      (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch],
    );
  /* logo do grupo; sem logo, usa o símbolo da Trindade */
  const logoHtml = (g, tam = 44) =>
    g.logo
      ? `<img class="grupo-logo" src="assets/img/grupos/${escapar(g.logo)}" alt="Logo de ${escapar(g.nome)}" width="${tam}" height="${tam}" loading="lazy" style="--l:${tam}px">`
      : `<span class="grupo-logo grupo-logo--selo" style="--l:${tam}px" aria-hidden="true">${simbolo("filho")}</span>`;
  const fichaGrupo = (g) => `
    <article class="ficha-grupo">
      ${logoHtml(g, 52)}
      <div>
        <span class="ficha-grupo__tipo">${escapar(g.tipo)}</span>
        <strong>${escapar(g.nome)}</strong>
        ${g.frase ? `<p class="ficha-grupo__frase">“${escapar(g.frase)}”</p>` : ""}
        ${g.encontro ? `<span class="ficha-grupo__linha">${icone("relogio")} ${escapar(g.encontro)}</span>` : ""}
        ${g.local ? `<span class="ficha-grupo__linha">${icone("pino")} ${escapar(g.local)}</span>` : ""}
        ${g.ig ? `<a class="ficha-grupo__ig" href="https://www.instagram.com/${escapar(g.ig)}/" target="_blank" rel="noopener">${icone("instagram")} @${escapar(g.ig)}</a>` : ""}
      </div>
    </article>`;

  /* Tag "Núcleo" na frente do nome da cidade. Onde dá para clicar, abre o Instagram do núcleo. */
  const tagNucleo = (c, comLink = false) =>
    !c.nucleo
      ? ""
      : comLink && c.nucleo.ig
        ? `<a class="tag-nucleo" href="https://www.instagram.com/${escapar(c.nucleo.ig)}/" target="_blank" rel="noopener" title="${escapar(c.nucleo.nome)} no Instagram">${escapar(c.nucleo.rotulo || "Núcleo")}</a>`
        : `<span class="tag-nucleo" title="${escapar(c.nucleo.nome)}">${escapar(c.nucleo.rotulo || "Núcleo")}</span>`;
  /* quantos grupos a cidade tem; cidade só com núcleo fica sem contagem e sem lista (só a tag) */
  const rotuloQtd = (c) =>
    c.grupos.length
      ? `${c.grupos.length} ${c.grupos.length === 1 ? "grupo" : "grupos"}`
      : "";
  /* logo da cidade (pino e lista lateral): a de um grupo; sem grupo, a do núcleo */
  const logoDaCidade = (c) => {
    const itens = [...c.grupos, c.nucleo].filter(Boolean);
    return (
      itens.find((x) => x.logo && /sede/i.test(x.tipo)) ||
      itens.find((x) => x.logo) ||
      null
    );
  };

  const fichaCidade = (p, c) => `
    <div class="ficha-cidade">
      <span class="dica-cidade__uf">${p.uf}</span>
      <h3>${p.nome}${tagNucleo(c, true)}</h3>
      ${c.grupos.length ? `<span class="dica-cidade__qtd">${rotuloQtd(c)}</span>` : ""}
      ${c.grupos.map(fichaGrupo).join("")}
    </div>`;

  /* ---------- Mapa ---------- */
  const limitesSudeste = L.geoJSON(estados).getBounds();
  /* Celular/tablet: um dedo rola a página, dois dedos movem e aproximam o mapa */
  const toque = matchMedia("(pointer: coarse)").matches;
  const mapa = L.map("mapa", {
    zoomControl: false,
    attributionControl: false,
    dragging: !toque, // computador: arrasta com o mouse; celular: dois dedos
    inertia: true,
    keyboard: true,
    boxZoom: false,
    zoomSnap: 0.25,
    zoomDelta: 0.75,
    wheelPxPerZoomLevel: 90,
    maxBounds: limitesSudeste.pad(0.05),
    maxBoundsViscosity: 0.85,
    maxZoom: 11,
  });
  mapa.fitBounds(limitesSudeste, { padding: [20, 20], animate: false });
  mapa.setMinZoom(mapa.getZoom());

  if (toque) {
    const palcoMapa = document.querySelector(".mapa-palco");
    const el = mapa.getContainer();
    const aviso = document.createElement("div");
    aviso.className = "mapa-aviso-toque";
    aviso.setAttribute("aria-hidden", "true");
    aviso.textContent = "Use dois dedos para mover o mapa";
    el.appendChild(aviso); // dentro do mapa, para não cobrir a lista de cidades
    let tempo;
    el.addEventListener(
      "touchstart",
      (e) => {
        clearTimeout(tempo);
        if (e.touches.length === 1) {
          palcoMapa.classList.add("mostra-aviso");
          tempo = setTimeout(
            () => palcoMapa.classList.remove("mostra-aviso"),
            1400,
          );
        } else palcoMapa.classList.remove("mostra-aviso");
      },
      { passive: true },
    );
  }

  /* Celular: a ficha da cidade abre numa gaveta na base do mapa (o balão do Leaflet ficava cortado) */
  const estreito = () => matchMedia("(max-width: 860px)").matches;
  const folha = document.createElement("div");
  folha.className = "mapa-folha";
  folha.hidden = true;
  folha.setAttribute("role", "dialog");
  folha.setAttribute("aria-label", "Grupos da cidade");
  mapa.getContainer().appendChild(folha);
  L.DomEvent.disableClickPropagation(folha);
  L.DomEvent.disableScrollPropagation(folha);
  const fecharFolha = () => {
    folha.hidden = true;
  };
  folha.addEventListener("click", (e) => {
    if (e.target.closest(".mapa-folha__x")) fecharFolha();
  });
  mapa.on("click", fecharFolha);
  let interagiu = false; // se a pessoa já escolheu uma cidade, a animação de abertura não a desfaz
  function abrirFicha(c) {
    interagiu = true;
    folha.innerHTML = `<button type="button" class="mapa-folha__x" aria-label="Fechar"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg></button>${fichaCidade(c.feature.properties, c)}`;
    folha.hidden = false;
    folha.scrollTop = 0;
    // centraliza a cidade na metade de cima do mapa, acima da gaveta
    const alvo = mapa.unproject(
      mapa
        .project(c.feature.properties.centro, 9)
        .add([0, mapa.getSize().y * 0.22]),
      9,
    );
    mapa.flyTo(alvo, 9, { duration: 0.9 });
  }

  /* Estados */
  const estiloEstado = (f) =>
    ESTADOS_ATIVOS.includes(f.properties.sigla)
      ? {
          fillColor: COR.celeste,
          fillOpacity: 0.9,
          color: "#fff",
          weight: 2,
          className: "estado estado--ativo",
        }
      : {
          fillColor: "#ffffff",
          fillOpacity: 0.85,
          color: "#cfe2eb",
          weight: 1,
          className: "estado",
        };

  const camadaEstados = L.geoJSON(estados, {
    style: estiloEstado,
    onEachFeature: (f, layer) => {
      if (!ESTADOS_ATIVOS.includes(f.properties.sigla)) {
        layer.options.interactive = false;
        return;
      }
      layer.on("click", () =>
        mapa.flyToBounds(layer.getBounds(), {
          padding: [30, 30],
          duration: 1.4,
        }),
      );
      layer.on(
        "mouseover",
        () =>
          mapa.getZoom() < ZOOM_MUNICIPIOS &&
          layer.setStyle({ fillColor: COR.profundo }),
      );
      layer.on("mouseout", () => layer.setStyle({ fillColor: COR.celeste }));
    },
  }).addTo(mapa);

  /* Municípios de RJ e MG (aparecem ao aproximar) */
  mapa.createPane("municipios").style.zIndex = 410;
  const camadaMunicipios = L.geoJSON(municipios, {
    pane: "municipios",
    style: (f) =>
      cidades.has(f.properties.cod)
        ? {
            fillColor: COR.profundo,
            fillOpacity: 1,
            color: "#fff",
            weight: 1.2,
            className: "municipio municipio--grupo",
          }
        : {
            fillColor: "#eaf5f9",
            fillOpacity: 1,
            color: "#ffffff",
            weight: 0.8,
            className: "municipio",
          },
    onEachFeature: (f, layer) => {
      const c = cidades.get(f.properties.cod);
      const qtd = c ? rotuloQtd(c) : "";
      /* Ao passar o mouse: lista curta (logo, nome e tipo) */
      const conteudo = c
        ? `<div class="dica-cidade">
             <span class="dica-cidade__uf">${f.properties.uf}</span>
             <strong>${f.properties.nome}${tagNucleo(c)}</strong>
             ${
               c.grupos.length
                 ? `<span class="dica-cidade__qtd">${qtd} | clique para ver</span>
             <ul class="dica-mini">${c.grupos.map((g) => `<li>${logoHtml(g, 30)}<span><b>${g.nome}</b><small>${g.tipo}</small></span></li>`).join("")}</ul>`
                 : ""
             }
           </div>`
        : `<div class="dica-cidade dica-cidade--simples"><strong>${f.properties.nome}</strong><small>Ainda sem grupo</small></div>`;
      layer.bindTooltip(conteudo, {
        sticky: !c,
        direction: "top",
        className: "dica",
        offset: c ? [0, -52] : [0, -6],
        opacity: 1,
      });
      /* Ao clicar: fichas completas (frase, encontro, local e Instagram) */
      if (c)
        layer.bindPopup(() => fichaCidade(f.properties, c), {
          className: "ficha-popup",
          maxWidth: 360,
          minWidth: 280,
          offset: [0, -40],
          autoPanPadding: [30, 30],
        });
      layer.on("mouseover", () => {
        layer.setStyle(
          c ? { fillColor: COR.celeste } : { fillColor: COR.bruma },
        );
        layer.bringToFront();
      });
      layer.on("mouseout", () =>
        layer.setStyle(
          c ? { fillColor: COR.profundo } : { fillColor: "#eaf5f9" },
        ),
      );
      if (c) {
        layer.on("click", () => {
          layer.closeTooltip();
          if (estreito()) {
            abrirFicha(c);
            return;
          }
          layer.openPopup(c.feature.properties.centro);
          if (mapa.getZoom() < 8.5)
            mapa.flyTo(c.feature.properties.centro, 9, { duration: 1.2 });
        });
        layer.on("popupopen", () => layer.closeTooltip());
      }
    },
  });

  /* Pontos dos grupos (surgem ao aproximar) */
  /* pino redondo com a logo do grupo (da sede, se houver) e o nome da cidade embaixo */
  const iconePino = (c) => {
    const qtd = c.grupos.length;
    const itens = [...c.grupos, c.nucleo].filter(Boolean);
    const g =
      itens.find((x) => x.logo && /sede/i.test(x.tipo)) ||
      itens.find((x) => x.logo) ||
      itens[0];
    return L.divIcon({
      className: "ponto-grupo",
      html: `<span class="ponto-grupo__pulso"></span><span class="ponto-grupo__pino">${logoHtml(g, 40)}</span>${qtd > 1 ? `<span class="ponto-grupo__qtd">${qtd}</span>` : ""}<span class="ponto-grupo__nome">${escapar(c.feature.properties.nome)}${tagNucleo(c)}</span>`,
      iconSize: [130, 80],
      iconAnchor: [65, 56],
    });
  };
  const marcadores = [...cidades.values()].map((c) => ({
    c,
    m: L.marker(c.feature.properties.centro, {
      icon: iconePino(c),
      interactive: false,
      pane: "markerPane",
    }),
  }));
  const camadaPontos = L.layerGroup(marcadores.map((x) => x.m));

  /* Nomes das cidades sem encavalar: cada nome tenta ficar embaixo, à direita, à esquerda
     ou em cima do pino; se não couber em lugar nenhum, some até a pessoa aproximar o mapa.
     A conta usa a posição geográfica (não o desenho), então não depende da animação dos pinos. */
  const prioridade = (c) =>
    (c.grupos.some((g) => /sede/i.test(g.tipo)) ? 100 : 0) +
    c.grupos.length +
    (c.nucleo ? 0.5 : 0);
  const ordemNomes = [...marcadores].sort(
    (a, b) => prioridade(b.c) - prioridade(a.c),
  );
  const posto = new Map(ordemNomes.map(({ m }, i) => [m, i]));
  const POSICOES = ["", "d", "e", "c"];
  const bate = (r, s) =>
    r.x1 < s.x2 && r.x2 > s.x1 && r.y1 < s.y2 && r.y2 > s.y1;
  function arrumarNomes() {
    if (!mapa.hasLayer(camadaPontos)) return;
    const pinos = marcadores.map(({ m }) => {
      const p = mapa.latLngToContainerPoint(m.getLatLng());
      return { m, x1: p.x - 25, x2: p.x + 25, y1: p.y - 58, y2: p.y - 4 };
    });
    /* painel, botões e legenda que ficam por cima do mapa também contam como ocupados */
    const caixaMapa = mapa.getContainer().getBoundingClientRect(),
      tam = mapa.getSize();
    const ocupados = [
      ...document.querySelectorAll(
        ".mapa-painel, .mapa-controles, .mapa-legenda",
      ),
    ]
      .map((e) => e.getBoundingClientRect())
      .filter((r) => r.width && r.height)
      .map((r) => ({
        x1: r.left - caixaMapa.left - 4,
        x2: r.right - caixaMapa.left + 4,
        y1: r.top - caixaMapa.top - 4,
        y2: r.bottom - caixaMapa.top + 4,
      }));
    const dentro = (r) =>
      r.x1 >= 4 && r.y1 >= 4 && r.x2 <= tam.x - 4 && r.y2 <= tam.y - 4;
    ordemNomes.forEach(({ m }, rank) => {
      const el = m.getElement();
      if (!el) return;
      const nome = el.querySelector(".ponto-grupo__nome");
      if (!nome) return;
      const p = mapa.latLngToContainerPoint(m.getLatLng());
      const w = nome.offsetWidth + 4,
        h = nome.offsetHeight + 4;
      const caixas = {
        "": { x1: p.x - w / 2, x2: p.x + w / 2, y1: p.y + 2, y2: p.y + 2 + h },
        d: { x1: p.x + 26, x2: p.x + 26 + w, y1: p.y - 44, y2: p.y - 44 + h },
        e: { x1: p.x - 26 - w, x2: p.x - 26, y1: p.y - 44, y2: p.y - 44 + h },
        c: { x1: p.x - w / 2, x2: p.x + w / 2, y1: p.y - 62 - h, y2: p.y - 62 },
      };
      const fora = p.x < 0 || p.y < 0 || p.x > tam.x || p.y > tam.y;
      const cabe = (k, semPinos) =>
        dentro(caixas[k]) &&
        !ocupados.some((o) => bate(caixas[k], o)) &&
        !pinos.some(
          (q) =>
            q.m !== m &&
            bate(caixas[k], q) &&
            (semPinos || posto.get(q.m) < rank),
        ); // só cobre pinos de cidades menos importantes
      /* 1º tenta um lugar livre de tudo; senão aceita passar por cima de um pino vizinho (e traz este pino para a frente) */
      let livre = fora ? undefined : POSICOES.find((k) => cabe(k, true));
      const naFrente =
        !fora &&
        livre === undefined &&
        (livre = POSICOES.find((k) => cabe(k, false))) !== undefined;
      m.setZIndexOffset(naFrente ? (ordemNomes.length - rank) * 2000 : 0); // o mais importante fica por cima
      el.classList.remove(
        "ponto-grupo--d",
        "ponto-grupo--e",
        "ponto-grupo--c",
        "ponto-grupo--oculto",
      );
      if (livre === undefined) {
        el.classList.add("ponto-grupo--oculto");
        return;
      }
      if (livre) el.classList.add("ponto-grupo--" + livre);
      ocupados.push(caixas[livre]);
    });
  }

  /* Bolhas com contagem por estado (visão afastada) */
  const contagemUF = ESTADOS_ATIVOS.map((uf) => {
    const total = CIDADES.filter((d) => d.uf.toUpperCase() === uf).length;
    const layer = camadaEstados
      .getLayers()
      .find((l) => l.feature.properties.sigla === uf);
    return L.marker(layer.getBounds().getCenter(), {
      icon: L.divIcon({
        className: "bolha-uf",
        html: `<strong>${uf}</strong><span>${total ? `${total} ${total === 1 ? "cidade" : "cidades"}` : "em breve"}</span>`,
        iconSize: [84, 52],
        iconAnchor: [42, 26],
      }),
    }).on("click", () =>
      mapa.flyToBounds(layer.getBounds(), { padding: [30, 30], duration: 1.4 }),
    );
  });
  const camadaBolhas = L.layerGroup(contagemUF).addTo(mapa);

  /* Troca de camadas conforme o zoom, com transição */
  const palco = document.querySelector(".mapa-palco");
  function atualizarCamadas() {
    const z = mapa.getZoom();
    const perto = z >= ZOOM_MUNICIPIOS;
    const comPinos = z >= ZOOM_PINOS;
    palco.classList.toggle("is-perto", perto);
    palco.classList.toggle("is-nomes", z >= ZOOM_NOMES);
    if (perto) {
      if (!mapa.hasLayer(camadaMunicipios)) camadaMunicipios.addTo(mapa);
    } else {
      // municípios saem depois do fade
      setTimeout(
        () =>
          mapa.getZoom() < ZOOM_MUNICIPIOS &&
          mapa.removeLayer(camadaMunicipios),
        500,
      );
    }
    if (comPinos) {
      if (!mapa.hasLayer(camadaPontos)) camadaPontos.addTo(mapa);
      mapa.removeLayer(camadaBolhas);
    } else {
      mapa.removeLayer(camadaPontos);
      if (!mapa.hasLayer(camadaBolhas)) camadaBolhas.addTo(mapa);
    }
  }
  mapa.on("zoomend", atualizarCamadas);
  mapa.on("zoomend moveend", () => requestAnimationFrame(arrumarNomes));
  camadaPontos.on("add", () => requestAnimationFrame(arrumarNomes));
  addEventListener("resize", () => requestAnimationFrame(arrumarNomes));

  /* Controles */
  const regiao = camadaEstados
    .getLayers()
    .filter((l) => ESTADOS_ATIVOS.includes(l.feature.properties.sigla))
    .reduce((b, l) => b.extend(l.getBounds()), L.latLngBounds([]));
  document.querySelector(".mapa-controles").addEventListener("click", (e) => {
    const b = e.target.closest("[data-zoom]");
    if (!b) return;
    if (b.dataset.zoom === "in") mapa.zoomIn();
    if (b.dataset.zoom === "out") mapa.zoomOut();
    if (b.dataset.zoom === "reset")
      mapa.flyToBounds(limitesSudeste, {
        paddingTopLeft: [margemPainel(), 20],
        paddingBottomRight: [20, 20],
        duration: 1.4,
      }); // deixa o painel lateral de fora
  });

  /* Painel lateral */
  const totalCidades = cidades.size;
  document.querySelector("[data-resumo]").innerHTML = `
    <div><strong>${GRUPOS.length}</strong><span>${GRUPOS.length === 1 ? "grupo" : "grupos"}</span></div>
    <div><strong>${totalCidades}</strong><span>${totalCidades === 1 ? "cidade" : "cidades"}</span></div>
    <div><strong>${ESTADOS_ATIVOS.length}</strong><span>estados</span></div>`;
  const lista = document.querySelector("[data-cidades]");
  [...cidades.values()]
    .sort((a, b) =>
      a.feature.properties.nome.localeCompare(b.feature.properties.nome),
    )
    .forEach((c) => {
      const li = document.createElement("li");
      li.innerHTML = `<button type="button">${logoDaCidade(c) ? logoHtml(logoDaCidade(c), 38) : selo("filho")}<span><strong>${c.feature.properties.nome}${tagNucleo(c)}</strong><small>${[c.feature.properties.uf, rotuloQtd(c)].filter(Boolean).join(" | ")}</small></span></button>`;
      li.querySelector("button").addEventListener("click", () => {
        if (estreito()) {
          mapa
            .getContainer()
            .scrollIntoView({ block: "start", behavior: "smooth" });
          abrirFicha(c);
          return;
        }
        mapa.flyTo(c.feature.properties.centro, 9, { duration: 1.6 });
        mapa.once("moveend", () => {
          const layer = camadaMunicipios
            .getLayers()
            .find((l) => l.feature.properties.cod === c.feature.properties.cod);
          layer && layer.openPopup(c.feature.properties.centro);
        });
      });
      lista.appendChild(li);
    });

  /* Abertura: mostra o Sudeste e voa até RJ + MG */
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const margemPainel = () => (innerWidth > 860 ? 330 : 20); // espaço do painel flutuante
  /* no celular a tela é estreita: abre em RJ (onde estão quase todos os grupos), para os pinos aparecerem */
  const centrosRJ = L.latLngBounds(
    [...cidades.values()]
      .filter((c) => c.feature.properties.uf === "RJ")
      .map((c) => c.feature.properties.centro),
  );
  const voar = () => {
    if (interagiu) return;
    if (estreito() && centrosRJ.isValid()) {
      // celular: enquadra as cidades com grupo no RJ, para os pinos ficarem legíveis
      mapa.flyToBounds(centrosRJ, {
        paddingTopLeft: [50, 110],
        paddingBottomRight: [50, 80],
        maxZoom: 9,
        duration: reduzido ? 0 : 2.4,
      });
    } else {
      mapa.flyToBounds(regiao, {
        paddingTopLeft: [margemPainel(), 40],
        paddingBottomRight: [80, 40],
        duration: reduzido ? 0 : 2.4,
      });
    }
  };
  /* Link direto para uma cidade: grupos?cidade=Itaperuna */
  const pedida = new URLSearchParams(location.search).get("cidade");
  const cidadePedida =
    pedida &&
    [...cidades.values()].find(
      (c) => normalizar(c.feature.properties.nome) === normalizar(pedida),
    );
  if (cidadePedida) {
    setTimeout(
      () =>
        lista
          .querySelectorAll("button")
          [
            [...cidades.values()]
              .sort((a, b) =>
                a.feature.properties.nome.localeCompare(
                  b.feature.properties.nome,
                ),
              )
              .indexOf(cidadePedida)
          ].click(),
      600,
    );
  } else if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(voar, 700);
          obs.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(palco);
  } else voar();
  palco.classList.add("is-carregado");
})();
