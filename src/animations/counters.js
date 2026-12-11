// Contadores: contagem com easeOutExpo, 2s, formato pt-BR

export function initCounters(signal) {
  const counters = document.querySelectorAll('.parceiros-counter-number[data-target]')
  if (!counters.length) return

  const animated = new Set()

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10)
    const suffix = el.getAttribute('data-suffix') || ''
    const duration = 2000
    const start = 0
    let startTime = null

    function easeOutExpo(t) {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
    }

    function step(timestamp) {
      if (signal.aborted) return
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easedProgress = easeOutExpo(progress)
      const current = Math.round(start + (target - start) * easedProgress)
      el.textContent = current.toLocaleString('pt-BR') + suffix
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }

  const counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !animated.has(entry.target)) {
          animated.add(entry.target)
          animateCounter(entry.target)
        }
      })
    },
    { threshold: 0.5 }
  )

  counters.forEach(function (c) {
    counterObserver.observe(c)
  })

  signal.addEventListener('abort', () => counterObserver.disconnect())
}
