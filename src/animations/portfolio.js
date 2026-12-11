// Portfolio: faixas (lanes) em sentidos opostos + galeria horizontal fixa

export function initPortfolioWall(signal) {
  const section = document.querySelector('.portfolio-wall')
  const lane1 = document.getElementById('portfolioWallLane1')
  const lane2 = document.getElementById('portfolioWallLane2')

  if (!section || !lane1 || !lane2) return

  function isMobile() {
    return window.innerWidth <= 768
  }

  function updateLanes() {
    const rect = section.getBoundingClientRect()
    const sectionHeight = section.offsetHeight
    const viewportHeight = window.innerHeight

    const scrolled = -rect.top
    const scrollRange = sectionHeight - viewportHeight
    const progress = Math.max(0, Math.min(1, scrolled / scrollRange))

    if (isMobile()) {
      // Mobile: rolagem vertical (translateY)
      const lane1Height = lane1.scrollHeight
      const lane2Height = lane2.scrollHeight
      const containerHeight = lane1.parentElement.offsetHeight

      const maxTranslate1 = Math.max(0, lane1Height - containerHeight)
      const maxTranslate2 = Math.max(0, lane2Height - containerHeight)

      const translate1 = progress * maxTranslate1
      const translate2 = progress * maxTranslate2

      lane1.style.transform = `translateY(-${translate1}px)`
      lane2.style.transform = `translateY(${translate2 - maxTranslate2}px)`
    } else {
      // Desktop: rolagem horizontal (translateX)
      const lane1Width = lane1.scrollWidth
      const lane2Width = lane2.scrollWidth
      const containerWidth = lane1.parentElement.offsetWidth

      const maxTranslate1 = Math.max(0, lane1Width - containerWidth + 100)
      const maxTranslate2 = Math.max(0, lane2Width - containerWidth + 100)

      const translate1 = progress * maxTranslate1
      const translate2 = progress * maxTranslate2

      lane1.style.transform = `translateX(-${translate1}px)`
      lane2.style.transform = `translateX(${translate2 - maxTranslate2}px)`
    }
  }

  window.addEventListener('scroll', updateLanes, { passive: true, signal })
  window.addEventListener('resize', updateLanes, { signal })
  updateLanes()
}

export function initPortfolioGallery(signal) {
  const gallery = document.querySelector('.portfolio-gallery')
  const track = document.getElementById('portfolioTrack')

  if (!gallery || !track) return

  function isMobile() {
    return window.innerWidth <= 992
  }

  const spacer = gallery.querySelector('.portfolio-gallery-spacer')

  function setSpacer() {
    if (!spacer) return
    const trackWidth = track.scrollWidth
    const panelWidth = track.parentElement.offsetWidth
    const maxTranslate = Math.max(0, trackWidth - panelWidth)
    if (isMobile()) {
      // Mobile: spacer proporcional mas limitado a 120vh (mais lento)
      const mobileHeight = Math.min(maxTranslate, window.innerHeight * 1.2)
      spacer.style.height = mobileHeight + 'px'
    } else {
      spacer.style.height = maxTranslate + 'px'
    }
  }
  setSpacer()
  window.addEventListener('resize', setSpacer, { signal })

  function updateGallery() {
    const galleryRect = gallery.getBoundingClientRect()
    const galleryHeight = gallery.offsetHeight
    const viewportHeight = window.innerHeight

    const scrolled = -galleryRect.top
    const scrollRange = galleryHeight - viewportHeight
    const progress = Math.max(0, Math.min(1, scrolled / scrollRange))

    const trackWidth = track.scrollWidth
    const panelWidth = track.parentElement.offsetWidth
    const maxTranslate = Math.max(0, trackWidth - panelWidth)
    const translateX = progress * maxTranslate

    track.style.transform = `translateX(-${translateX}px)`
  }

  window.addEventListener('scroll', updateGallery, { passive: true, signal })
  window.addEventListener('resize', updateGallery, { signal })
  updateGallery()
}
