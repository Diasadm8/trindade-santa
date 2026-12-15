/* =========================================================
   ROLAGEM
   Revelar ao rolar, sub-navegação com seção ativa e indicador de rolagem lateral.
   ========================================================= */

/* ---------- Revelar elementos ao rolar ---------- */
function ativarRevelar(raiz = document) {
  const itens = raiz.querySelectorAll('.revelar:not(.is-visivel)')
  if (!('IntersectionObserver' in window)) {
    itens.forEach((i) => i.classList.add('is-visivel'))
    return
  }
  const obs = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visivel')
          obs.unobserve(e.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  )
  itens.forEach((i) => obs.observe(i))
}

/* ---------- Sub-navegação com destaque da seção ativa ---------- */
function ativarSubnav() {
  const subnav = document.querySelector('.subnav')
  if (!subnav) return
  const links = [...subnav.querySelectorAll('a[href^="#"]')]
  const secoes = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean)
  const obs = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) =>
            a.classList.toggle(
              'is-ativo',
              a.getAttribute('href') === '#' + e.target.id
            )
          )
        }
      })
    },
    { rootMargin: '-45% 0px -50% 0px' }
  )
  secoes.forEach((s) => obs.observe(s))
}

/* ---------- Indicador de rolagem: barra lateral sempre visível ---------- */
function ativarRolagem() {
  if (document.querySelector('.rolagem')) return
  const barra = document.createElement('div')
  barra.className = 'rolagem'
  barra.setAttribute('aria-hidden', 'true')
  barra.innerHTML = '<span class="rolagem__fio"></span>'
  document.body.append(barra)
  const fio = barra.firstChild
  let pendente = false
  const atualizar = () => {
    pendente = false
    const doc = document.documentElement
    const total = doc.scrollHeight,
      vis = innerHeight,
      y = scrollY
    const rola = total > vis * 1.15
    barra.classList.toggle('rolagem--on', rola)
    if (!rola) return
    const alt = barra.clientHeight
    const h = Math.max(44, (alt * vis) / total)
    const topo = (alt - h) * (y / (total - vis || 1))
    fio.style.height = h + 'px'
    fio.style.transform = `translateY(${Math.max(0, Math.min(alt - h, topo))}px)`
  }
  const agenda = () => {
    if (!pendente) {
      pendente = true
      requestAnimationFrame(atualizar)
    }
  }
  addEventListener('scroll', agenda, { passive: true })
  addEventListener('resize', agenda)
  setTimeout(atualizar, 1200) // depois das imagens/animações de entrada
  addEventListener('load', () => setTimeout(atualizar, 300))
}
