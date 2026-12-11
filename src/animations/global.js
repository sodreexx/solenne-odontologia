// Animações globais da página (rodam no App, depois que todos os filhos montaram)

export function initGlobal(signal) {
  const header = document.getElementById('header')
  const lightSections = document.querySelectorAll('.section-light')

  // ----- Header: .scrolled (>50px) e .on-light sobre seções claras -----
  function updateHeaderState() {
    header.classList.toggle('scrolled', window.scrollY > 50)

    const headerRect = header.getBoundingClientRect()
    const headerMid = headerRect.top + headerRect.height / 2
    let onLight = false

    lightSections.forEach(function (section) {
      const rect = section.getBoundingClientRect()
      if (headerMid >= rect.top && headerMid <= rect.bottom) {
        onLight = true
      }
    })

    header.classList.toggle('on-light', onLight)
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true, signal })
  updateHeaderState()

  // ----- Revelar elementos ao entrar na tela -----
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  )

  document.querySelectorAll('.fade-in, .slide-left, .slide-right, .highlight-word').forEach((el) => {
    observer.observe(el)
  })

  // ----- Rolagem suave nos links de âncora -----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener(
      'click',
      function (e) {
        e.preventDefault()
        const href = this.getAttribute('href')
        if (href.length < 2) return
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      },
      { signal }
    )
  })

  // ----- Menu mobile -----
  const mobileBtn = document.querySelector('.mobile-menu-btn')
  const mobileNav = document.getElementById('mobileNav')
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta')
  let scrollPos = 0

  function openMobileMenu() {
    scrollPos = window.scrollY
    mobileBtn.classList.add('active')
    mobileNav.classList.add('active')
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollPos}px`
    document.body.style.width = '100%'
  }

  function closeMobileMenu() {
    mobileBtn.classList.remove('active')
    mobileNav.classList.remove('active')
    document.body.style.overflow = ''
    document.body.style.position = ''
    document.body.style.top = ''
    document.body.style.width = ''
    window.scrollTo(0, scrollPos)
  }

  mobileBtn.addEventListener(
    'click',
    () => {
      if (mobileNav.classList.contains('active')) {
        closeMobileMenu()
      } else {
        openMobileMenu()
      }
    },
    { signal }
  )

  mobileLinks.forEach((link) => {
    link.addEventListener(
      'click',
      (e) => {
        const href = link.getAttribute('href')
        closeMobileMenu()
        if (href && href.startsWith('#')) {
          e.preventDefault()
          const target = document.querySelector(href)
          if (target) {
            setTimeout(function () {
              target.scrollIntoView({ behavior: 'smooth' })
            }, 50)
          }
        }
      },
      { signal }
    )
  })

  // Fechar ao clicar no fundo do overlay (não nos links)
  mobileNav.addEventListener(
    'click',
    (e) => {
      if (e.target === mobileNav) {
        closeMobileMenu()
      }
    },
    { signal }
  )

  // ----- Símbolos matemáticos decorativos -----
  const S = [
    /* 0: + */ { v: '110 184 303 302', d: 'M232.5,476.4v-111.86h-111.86v-58.75h111.86v-111.86h58.76v111.86h111.86v58.75h-111.86v111.86h-58.76Z' },
    /* 1: - */ { v: '530 298 198 74', d: 'M538.7,305.78h180.79v58.75h-180.79v-58.75Z' },
    /* 2: = */ { v: '845 238 302 196', d: 'M855.06,304.93v-58.47h282.48v58.47h-282.48ZM855.06,423.86v-58.47h282.48v58.47h-282.48Z' },
    /* 3: × */ { v: '2370 205 262 261', d: 'M2422.23,455.78l-41.52-41.52,78.81-79.09-78.81-79.09,41.52-41.52,78.81,79.09,79.09-79.09,41.81,41.52-79.38,79.09,79.38,79.09-41.81,41.52-79.09-79.09-78.81,79.09Z' },
    /* 4: ÷ */ { v: '2740 188 298 294', d: 'M2746.22,364.54v-58.75h282.48v58.75h-282.48ZM2887.46,198.16c9.42,0,17.51,3.53,24.29,10.59s10.17,15.21,10.17,24.43-3.39,17.56-10.17,24.43c-6.78,6.88-14.88,10.31-24.29,10.31-9.98,0-18.27-3.43-24.86-10.31-6.59-6.87-9.89-15.02-9.89-24.43s3.29-17.37,9.89-24.43c6.59-7.06,14.87-10.59,24.86-10.59ZM2887.46,402.39c9.42,0,17.61,3.49,24.58,10.45,6.96,6.97,10.45,15.16,10.45,24.58s-3.49,17.8-10.45,24.58c-6.97,6.78-15.16,10.17-24.58,10.17-9.98,0-18.27-3.39-24.86-10.17-6.59-6.78-9.89-14.97-9.89-24.58s3.29-17.61,9.89-24.58c6.59-6.96,14.87-10.45,24.86-10.45Z' },
    /* 5: # */ { v: '3143 161 302 349', d: 'M3372.75,170.76l-22.03,75.7h84.74v58.47h-101.97l-17.8,60.45h119.77v58.47h-136.72l-22.6,75.7h-61.01l22.32-75.7h-84.46v-58.47h101.41l17.8-60.45h-119.21v-58.47h136.72l22.03-75.7h61.01Z' },
    /* 6: < */ { v: '111 874 302 278', d: 'M403.12,1142.48l-282.48-80.22v-97.74l282.48-80.79v61.3l-239.54,68.08,239.54,68.36v61.01Z' },
    /* 7: [ */ { v: '1883 101 127 443', d: 'M2000.21,477.53v58.75h-109.04V109.18h109.04v58.75h-50.28v309.59h50.28Z' },
    /* 8: ] */ { v: '2128 101 125 443', d: 'M2135.8,536.28v-58.75h50.56V167.93h-50.56v-58.75h109.32v427.1h-109.32Z' },
    /* 9: ± */ { v: '3279 790 299 401', d: 'M3399.01,1080.61v-111.86h-111.86v-58.76h111.86v-111.86h58.75v111.86h111.86v58.76h-111.86v111.86h-58.75ZM3287.15,1182.59v-58.75h282.48v58.75h-282.48Z' },
    /* 10: ∞ */ { v: '2680 1470 450 200', d: 'M3100.11,1604.34c-13.42,31.08-48.76,50.21-82.18,44.88-44.14-7.37-79.87-39.06-109.71-70.59,1.08-.71,2.32-5.15,2.74-6.31.23,1.48-.89,4.2-1.59,4.87,30.85-34.81,68.61-72.04,116.44-78.93,55.91-5.71,98.04,55.53,74.3,106.09ZM2896.76,1566.69c-.14.17-.42.52-.54.7l.02-.05c-30.13,35.75-68.41,73.52-116.84,79.15-41.57,3.8-80.63-31.7-80.6-73.54-2.16-45.85,42.45-85.39,87.76-77.54,44.23,7.92,80.02,39.67,110.66,70.73-.04.05-.4.49-.45.55ZM3111.78,1534.86c-14.74-33.66-51.81-55.68-88.49-51.87-51.83,6.82-92.39,45.37-125.75,82.75-30.82-36.02-69.69-73.72-118.93-79.48-64.54-6.29-113.06,66.29-84.54,124.14,18.8,42.52,71.65,62.52,114.48,45.62,39.98-14.68,72.35-44.71,99.28-76.9,30.06,36.59,68.85,73.92,118.07,79.29,64.96,6.09,113.81-64.74,85.88-123.55' },
    /* 11: Δ */ { v: '2748 2387 336 419', d: 'M3075.79,2394.91v18.53l-152.74,384.94h-43.23l-123.51-384.94v-18.53h319.48ZM3024.33,2441.43h-203.38l92.22,292.31,111.16-292.31Z' },
  ]

  // Layout por seção: [símbolo, top%, left%, tamanhoPx, rotaçãoDeg, transitionDelay]
  const L = {
    eventos: [[10, 10, 90, 50, -5, 0], [11, 75, 5, 32, 10, 0.2], [9, 40, 3, 28, -15, 0.35]],
    'portfolio-wall': [[0, 8, 92, 30, 20, 0], [3, 85, 8, 34, -12, 0.15], [8, 45, 4, 26, 5, 0.3]],
    depoimentos: [[2, 12, 5, 32, -8, 0], [5, 80, 92, 28, 15, 0.2], [10, 55, 3, 45, 0, 0.35]],
    contato: [[11, 20, 6, 30, 15, 0], [9, 70, 91, 34, -10, 0.15], [0, 40, 93, 26, 5, 0.3]],
  }

  const created = []
  Object.keys(L).forEach(function (id) {
    const sec = document.getElementById(id)
    if (!sec) return
    L[id].forEach(function (c) {
      const s = S[c[0]]
      const el = document.createElement('div')
      el.className = 'math-sym' + (c[0] % 2 ? ' math-sym--alt' : '')
      const o = (0.1 + (c[0] % 3) * 0.03).toFixed(2)
      const dur = (14 + c[0] * 1.3).toFixed(1)
      el.style.cssText =
        'top:' + c[1] + '%;left:' + c[2] + '%;width:' + c[3] + 'px;height:' + c[3] + 'px;--d:' + c[5] + 's;--dur:' + dur + 's;--o:' + o + ';--rot:' + c[4] + 'deg'
      el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + s.v + '"><path d="' + s.d + '"/></svg>'
      sec.appendChild(el)
      observer.observe(el)
      created.push(el)
    })
  })

  // ----- Preenchimento (--fill) dos títulos conforme a rolagem -----
  const titles = document.querySelectorAll(
    '.services-v2-title:not(.portfolio-header-content .services-v2-title):not(.portfolio-wall__content .services-v2-title)'
  )

  function updateFill() {
    const vh = window.innerHeight
    titles.forEach(function (el) {
      const rect = el.getBoundingClientRect()
      // Começa a preencher quando entra nos 85% de baixo; completo aos 30% do topo
      const start = vh * 0.85
      const end = vh * 0.3
      let pct = (start - rect.top) / (start - end)
      pct = Math.max(0, Math.min(1, pct))
      el.style.setProperty('--fill', pct * 100 + '%')
    })
  }

  if (titles.length) {
    window.addEventListener('scroll', updateFill, { passive: true, signal })
    window.addEventListener('resize', updateFill, { signal })
    updateFill()
  }

  // ----- Limpeza (StrictMode / desmontagem) -----
  signal.addEventListener('abort', () => {
    observer.disconnect()
    created.forEach((el) => el.remove())
    document.body.style.overflow = ''
    document.body.style.position = ''
    document.body.style.top = ''
    document.body.style.width = ''
  })
}
