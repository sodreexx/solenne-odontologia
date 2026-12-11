// Serviços: vídeo que acompanha a rolagem + ícones que caem e empilham

export function initScrollVideo(signal) {
  const video = document.getElementById('scroll-video')
  if (!video) return

  let ready = false
  let duration = 0
  let targetTime = 0
  let currentSmooth = 0
  let animating = false

  function init() {
    duration = video.duration
    ready = true
    video.currentTime = 0
    currentSmooth = 0
    updateTarget()
  }

  // Navegadores mobile precisam de uma tentativa de play() para permitir seek
  function forceLoad() {
    video.load()
    const playAttempt = video.play()
    if (playAttempt !== undefined) {
      playAttempt
        .then(function () {
          video.pause()
          video.currentTime = 0
        })
        .catch(function () {
          // Autoplay bloqueado: tenta no primeiro toque do usuário
          document.addEventListener(
            'touchstart',
            function onTouch() {
              video.load()
              video
                .play()
                .then(function () {
                  video.pause()
                  video.currentTime = 0
                })
                .catch(function () {})
            },
            { once: true, signal }
          )
        })
    }
  }

  function getCard() {
    return video.closest('.services-v2-card--media')
  }

  function updateTarget() {
    if (!ready) return
    const card = getCard()
    if (!card) return

    const rect = card.getBoundingClientRect()
    const winH = window.innerHeight

    const start = winH
    const end = -rect.height
    const progress = (start - rect.top) / (start - end)
    const clamped = Math.max(0, Math.min(1, progress))

    targetTime = clamped * duration

    if (!animating) {
      animating = true
      smoothSeek()
    }
  }

  function smoothSeek() {
    if (!ready || signal.aborted) {
      animating = false
      return
    }

    // Lerp em direção ao alvo (interpolação suave)
    const diff = targetTime - currentSmooth
    const lerp = 0.08

    if (Math.abs(diff) < 0.01) {
      currentSmooth = targetTime
      video.currentTime = currentSmooth
      animating = false
      return
    }

    currentSmooth += diff * lerp
    video.currentTime = Math.max(0, Math.min(duration, currentSmooth))

    requestAnimationFrame(smoothSeek)
  }

  // Caso os metadados já estejam carregados (cache)
  if (video.readyState >= 1) {
    init()
  } else {
    video.addEventListener('loadedmetadata', init, { signal })
    forceLoad()
  }

  window.addEventListener('scroll', updateTarget, { passive: true, signal })
  window.addEventListener('resize', updateTarget, { passive: true, signal })
}

export function initFallingIcons(signal) {
  const container = document.getElementById('falling-icons')
  const card = document.getElementById('media-card-falling')
  if (!container || !card) return

  const iconSrcs = [
    '/icons/icone-01.svg',
    '/icons/icone-02.svg',
    '/icons/icone-03.svg',
    '/icons/icone-04.svg',
    '/icons/icone-05.svg',
    '/icons/icone-06.svg',
  ]

  const TOTAL = 22
  const icons = []

  // Cria os ícones com posições e rotações aleatórias
  for (let i = 0; i < TOTAL; i++) {
    const div = document.createElement('div')
    div.className = 'falling-icon'
    const img = document.createElement('img')
    img.src = iconSrcs[i % iconSrcs.length]
    img.alt = ''
    div.appendChild(img)
    container.appendChild(div)

    const xPercent = 5 + Math.random() * 80 // 5%-85% horizontal
    const startRotation = Math.random() * 360
    const spinSpeed = (Math.random() - 0.5) * 720 // -360 a 360 graus
    const delay = i * (1 / TOTAL) // escalonado 0..1
    const size = 52 + Math.random() * 40 // 52-92px

    div.style.left = xPercent + '%'
    div.style.width = size + 'px'
    div.style.height = size + 'px'

    icons.push({
      el: div,
      xPercent,
      startRotation,
      spinSpeed,
      delay,
      stackRow: Math.floor(i / 6), // linha em que vão empilhar (0, 1, 2)
      landed: false,
      finalY: 0,
      size,
    })
  }

  // Calcula as posições finais empilhadas (de baixo para cima)
  function calcStackPositions() {
    const h = container.offsetHeight
    const w = container.offsetWidth
    if (!h || !w) return

    // Ordena pela posição horizontal para empilhar melhor
    const sorted = [...icons].sort((a, b) => a.xPercent - b.xPercent)

    // Empilhamento simples: linhas a partir de baixo
    const perRow = 7
    sorted.forEach((icon, idx) => {
      const row = Math.floor(idx / perRow)
      const col = idx % perRow
      const iconSize = icon.size
      const bottomPad = 10
      const yFromBottom = bottomPad + row * (iconSize * 0.65)
      icon.finalY = h - yFromBottom - iconSize
      const spacing = (w - 20) / perRow
      icon.el.style.left = 10 + col * spacing + Math.random() * 12 + 'px'
    })
  }

  calcStackPositions()

  let lastProgress = -1

  function onScroll() {
    const rect = card.getBoundingClientRect()
    const winH = window.innerHeight
    const cardH = rect.height

    // Progresso: 0 quando o card entra na viewport, 1 quando o topo chega ao alvo
    const isMobile = window.innerWidth <= 768
    const start = winH
    const end = isMobile ? -cardH * 0.4 : winH * 0.15
    const rawProgress = (start - rect.top) / (start - end)
    const progress = Math.max(0, Math.min(1, rawProgress))

    if (progress === lastProgress) return
    lastProgress = progress

    icons.forEach((icon) => {
      // Cada ícone começa com atraso proporcional ao índice
      const iconProgress = Math.max(0, Math.min(1, (progress - icon.delay * 0.3) / 0.7))

      if (iconProgress <= 0) {
        icon.el.style.opacity = '0'
        icon.el.style.transform = 'translateY(-80px) rotate(0deg)'
        return
      }

      // Easing com sensação de quique
      const t = iconProgress
      let eased
      if (t < 0.6) {
        // Queda rápida
        eased = t / 0.6
        eased = eased * eased // ease-in quadrático
        eased *= 0.6
      } else if (t < 0.8) {
        // Primeiro quique
        const bt = (t - 0.6) / 0.2
        eased = 0.6 + 0.4 * bt
      } else {
        // Assenta
        const bt = (t - 0.8) / 0.2
        eased = 1.0 - (1 - bt) * 0.05
      }

      eased = Math.min(1, eased)

      // Y: de -80px (acima) até finalY
      const startY = -80
      const endY = icon.finalY
      const y = startY + (endY - startY) * eased

      // Rotação
      const rotation = icon.startRotation + icon.spinSpeed * iconProgress

      // Opacidade
      const opacity = Math.min(1, iconProgress * 3)

      // Escala: leve achatamento ao pousar
      let scaleX = 1
      let scaleY = 1
      if (t > 0.55 && t < 0.7) {
        const squash = 1 - Math.sin(((t - 0.55) / 0.15) * Math.PI) * 0.15
        scaleY = squash
        scaleX = 1 + (1 - squash) * 0.5
      }

      icon.el.style.opacity = opacity
      icon.el.style.top = '0px'
      icon.el.style.transform = `translateY(${y}px) rotate(${rotation}deg) scale(${scaleX}, ${scaleY})`
    })
  }

  window.addEventListener('scroll', onScroll, { passive: true, signal })
  window.addEventListener(
    'resize',
    () => {
      calcStackPositions()
      onScroll()
    },
    { signal }
  )
  onScroll()

  signal.addEventListener('abort', () => {
    icons.forEach((icon) => icon.el.remove())
  })
}
