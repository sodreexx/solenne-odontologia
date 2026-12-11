// Timeline dos diferenciais: caminho SVG curvo ligando #tlCard0..4

export function initTimeline(signal) {
  const section = document.querySelector('.diferenciais')
  const canvas = document.getElementById('tlCanvas')
  const svg = document.getElementById('tlSvg')
  if (!section || !canvas || !svg) return

  const SVG_NS = 'http://www.w3.org/2000/svg'

  const cards = [
    document.getElementById('tlCard0'),
    document.getElementById('tlCard1'),
    document.getElementById('tlCard2'),
    document.getElementById('tlCard3'),
    document.getElementById('tlCard4'),
  ]
  const phases = [
    document.getElementById('tlPhase0'),
    document.getElementById('tlPhase1'),
    document.getElementById('tlPhase2'),
  ]

  // Elementos SVG
  const bgPath = document.createElementNS(SVG_NS, 'path')
  bgPath.setAttribute('fill', 'none')
  bgPath.setAttribute('stroke', 'rgba(201, 169, 110, 0.08)')
  bgPath.setAttribute('stroke-width', '2.5')
  bgPath.setAttribute('stroke-linecap', 'round')
  svg.appendChild(bgPath)

  const activePath = document.createElementNS(SVG_NS, 'path')
  activePath.setAttribute('fill', 'none')
  activePath.setAttribute('stroke', '#C9A96E')
  activePath.setAttribute('stroke-width', '2.5')
  activePath.setAttribute('stroke-linecap', 'round')
  svg.appendChild(activePath)

  // Pontos numerados
  const dotsGroup = document.createElementNS(SVG_NS, 'g')
  svg.appendChild(dotsGroup)
  const dotEls = []
  const dotCircles = []
  for (let i = 0; i < 5; i++) {
    const g = document.createElementNS(SVG_NS, 'g')
    g.style.cursor = 'default'
    const circle = document.createElementNS(SVG_NS, 'circle')
    circle.setAttribute('r', '14')
    circle.setAttribute('fill', 'rgba(201, 169, 110, 0.15)')
    circle.setAttribute('stroke', '#C9A96E')
    circle.setAttribute('stroke-width', '2')
    g.appendChild(circle)
    const txt = document.createElementNS(SVG_NS, 'text')
    txt.setAttribute('text-anchor', 'middle')
    txt.setAttribute('dominant-baseline', 'central')
    txt.setAttribute('fill', '#C9A96E')
    txt.setAttribute('font-size', '13')
    txt.setAttribute('font-weight', '700')
    txt.setAttribute('font-family', 'inherit')
    txt.textContent = i === 4 ? '★' : i + 1
    g.appendChild(txt)
    dotsGroup.appendChild(g)
    dotEls.push(g)
    dotCircles.push(circle)
  }

  // Linhas conectoras (ponto -> card)
  const connGroup = document.createElementNS(SVG_NS, 'g')
  svg.appendChild(connGroup)
  const connectors = []
  for (let i = 0; i < 5; i++) {
    const line = document.createElementNS(SVG_NS, 'line')
    line.setAttribute('stroke', 'rgba(201, 169, 110, 0.15)')
    line.setAttribute('stroke-width', '1')
    line.setAttribute('stroke-dasharray', '4,4')
    connGroup.appendChild(line)
    connectors.push(line)
  }

  let cachedPoints = null

  function layout() {
    const canvasRect = canvas.getBoundingClientRect()
    const w = canvasRect.width
    const h = canvasRect.height
    if (w === 0 || h === 0) return

    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h)

    // Posição dos pontos a partir dos cards
    const points = []
    const cardEdges = []

    cards.forEach(function (card, i) {
      if (!card) return
      const rect = card.getBoundingClientRect()
      const relTop = rect.top - canvasRect.top
      const relLeft = rect.left - canvasRect.left
      const relRight = rect.right - canvasRect.left
      const dotY = relTop + rect.height * 0.35

      if (i === 4) {
        // Card 5 centralizado -> ponto acima do centro do card
        const centerX = relLeft + rect.width / 2
        const topY = relTop - 30
        points.push({ x: centerX, y: topY })
        cardEdges.push({ x: centerX, y: relTop - 5 })
      } else if (i % 2 === 0) {
        // Card à esquerda -> ponto à direita do card
        points.push({ x: relRight + 50, y: dotY })
        cardEdges.push({ x: relRight + 5, y: dotY })
      } else {
        // Card à direita -> ponto à esquerda do card
        points.push({ x: relLeft - 50, y: dotY })
        cardEdges.push({ x: relLeft - 5, y: dotY })
      }
    })

    if (points.length < 2) return
    cachedPoints = points

    // Curva em S suave passando pelos pontos
    let d = 'M ' + points[0].x + ' ' + Math.max(0, points[0].y - 80)
    d += ' L ' + points[0].x + ' ' + points[0].y
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1]
      const curr = points[i]
      const midY = (prev.y + curr.y) / 2
      d += ' C ' + prev.x + ' ' + midY + ', ' + curr.x + ' ' + midY + ', ' + curr.x + ' ' + curr.y
    }
    const last = points[points.length - 1]
    // Estende a linha até o fim do último card para ela passar por trás
    const lastCard = cards[cards.length - 1]
    const lastCardBottom = lastCard ? lastCard.getBoundingClientRect().bottom - canvasRect.top + 40 : last.y + 80
    d += ' L ' + last.x + ' ' + Math.min(h, lastCardBottom)

    bgPath.setAttribute('d', d)
    activePath.setAttribute('d', d)

    // Posiciona os pontos
    points.forEach(function (p, i) {
      dotEls[i].setAttribute('transform', 'translate(' + p.x + ',' + p.y + ')')
    })

    // Posiciona os conectores (ponto -> borda do card)
    points.forEach(function (p, i) {
      connectors[i].setAttribute('x1', p.x)
      connectors[i].setAttribute('y1', p.y)
      connectors[i].setAttribute('x2', cardEdges[i].x)
      connectors[i].setAttribute('y2', cardEdges[i].y)
    })
  }

  function update() {
    if (!cachedPoints) layout()
    if (!cachedPoints) return

    const canvasRect = canvas.getBoundingClientRect()
    const vh = window.innerHeight
    const scrolled = vh - canvasRect.top
    const total = canvasRect.height + vh
    const progress = Math.max(0, Math.min(1, scrolled / total))

    // Desenha o caminho progressivamente
    try {
      const len = activePath.getTotalLength()
      activePath.style.strokeDasharray = len
      activePath.style.strokeDashoffset = len * (1 - progress)
      bgPath.style.strokeDasharray = len
      bgPath.style.strokeDashoffset = '0'
    } catch (e) {
      /* getTotalLength pode falhar com o elemento fora do layout */
    }

    // Passo ativo conforme a posição dos cards
    let activeIdx = 0
    const triggerLine = vh * 0.6
    for (let ci = 0; ci < cards.length; ci++) {
      if (!cards[ci]) continue
      const cr = cards[ci].getBoundingClientRect()
      if (cr.top < triggerLine) activeIdx = ci
    }

    // Anima os pontos
    dotEls.forEach(function (g, i) {
      const c = dotCircles[i]
      const t = g.querySelector('text')
      if (i === activeIdx) {
        c.setAttribute('fill', '#C9A96E')
        c.setAttribute('r', '16')
        t.setAttribute('fill', '#fff')
        g.style.filter = 'drop-shadow(0 0 8px rgba(201, 169, 110, 0.5))'
        g.style.animation = 'tl-pulse 1.8s ease-in-out infinite'
      } else if (i < activeIdx) {
        c.setAttribute('fill', '#C9A96E')
        c.setAttribute('r', '14')
        t.setAttribute('fill', '#fff')
        g.style.filter = 'drop-shadow(0 0 4px rgba(201, 169, 110, 0.3))'
        g.style.animation = 'none'
      } else {
        c.setAttribute('fill', 'rgba(201, 169, 110, 0.15)')
        c.setAttribute('r', '14')
        t.setAttribute('fill', '#C9A96E')
        g.style.filter = 'none'
        g.style.animation = 'none'
      }
    })

    // Anima os cards
    const lastCard = cards[cards.length - 1]
    const allDone = lastCard && lastCard.getBoundingClientRect().top < vh * 0.35
    cards.forEach(function (card, i) {
      if (!card) return
      card.classList.remove('tl-visible', 'tl-active', 'tl-past', 'tl-done')
      const isLast = i === cards.length - 1
      if (allDone) {
        card.classList.add('tl-done')
      } else if (i < activeIdx) {
        card.classList.add(isLast ? 'tl-done' : 'tl-past')
      } else if (i === activeIdx) {
        card.classList.add('tl-visible', 'tl-active')
      }
    })

    // Anima os rótulos das fases
    phases.forEach(function (phase, i) {
      if (!phase) return
      const phaseAt = (i + 1) * 0.25
      phase.classList.toggle('tl-visible', progress >= phaseAt - 0.12 && progress <= phaseAt + 0.12)
    })

    // Anima os conectores
    connectors.forEach(function (line, i) {
      line.style.opacity = i === activeIdx ? '1' : '0.15'
      line.style.transition = 'opacity 0.4s ease'
    })
  }

  window.addEventListener('scroll', update, { passive: true, signal })
  window.addEventListener(
    'resize',
    function () {
      layout()
      update()
    },
    { signal }
  )
  requestAnimationFrame(function () {
    if (signal.aborted) return
    layout()
    update()
  })

  signal.addEventListener('abort', () => {
    ;[bgPath, activePath, dotsGroup, connGroup].forEach((el) => el.remove())
  })
}
