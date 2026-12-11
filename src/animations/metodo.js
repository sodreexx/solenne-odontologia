// Metodologia: a seção fica presa na tela e a rolagem vertical vira uma
// viagem horizontal pelas etapas. Um fio dourado contínuo liga as etapas
// e vai se preenchendo; a etapa do centro fica em destaque.

export function initMetodo(signal) {
  const section = document.querySelector('.metodo')
  const track = document.getElementById('metodoTrack')
  const counter = document.getElementById('metodoAtual')
  if (!section || !track) return

  const cards = Array.from(track.querySelectorAll('.metodo-card'))
  let maxX = 0
  let frame = 0

  function layout() {
    maxX = Math.max(0, track.scrollWidth - window.innerWidth)
    // altura da seção = 1 tela + o percurso horizontal (um pouco mais lento que a rolagem)
    section.style.height = `${window.innerHeight + maxX * 1.15}px`
  }

  function update() {
    frame = 0
    const range = section.offsetHeight - window.innerHeight
    const p = range > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / range)) : 0

    track.style.transform = `translate3d(${(-p * maxX).toFixed(1)}px, 0, 0)`
    section.style.setProperty('--metodo-p', p.toFixed(4))

    const centro = window.innerWidth / 2
    let ativo = 0
    let menor = Infinity
    cards.forEach((card, i) => {
      const r = card.getBoundingClientRect()
      const d = Math.abs(r.left + r.width / 2 - centro)
      if (d < menor) {
        menor = d
        ativo = i
      }
    })
    cards.forEach((card, i) => {
      card.classList.toggle('is-active', i === ativo)
      card.classList.toggle('is-past', i < ativo)
    })
    if (counter) counter.textContent = String(ativo + 1).padStart(2, '0')
  }

  function onScroll() {
    if (!frame) frame = requestAnimationFrame(update)
  }

  window.addEventListener('scroll', onScroll, { passive: true, signal })
  window.addEventListener(
    'resize',
    () => {
      layout()
      update()
    },
    { signal }
  )

  layout()
  update()

  signal.addEventListener('abort', () => {
    if (frame) cancelAnimationFrame(frame)
    section.style.height = ''
  })
}
