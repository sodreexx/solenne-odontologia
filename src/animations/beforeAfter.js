// Slider antes/depois arrastável (mouse e toque)

export function initBeforeAfter(signal) {
  document.querySelectorAll('[data-ba]').forEach(function (item) {
    const beforeImg = item.querySelector('.ba-before')
    const handle = item.querySelector('.ba-handle')
    let dragging = false

    function setPosition(x) {
      const rect = item.getBoundingClientRect()
      const pct = Math.max(0, Math.min(1, (x - rect.left) / rect.width))
      const percent = pct * 100
      beforeImg.style.clipPath = 'inset(0 ' + (100 - percent) + '% 0 0)'
      handle.style.left = percent + '%'
    }

    item.addEventListener(
      'mousedown',
      function (e) {
        e.preventDefault()
        dragging = true
        setPosition(e.clientX)
      },
      { signal }
    )

    window.addEventListener(
      'mousemove',
      function (e) {
        if (!dragging) return
        setPosition(e.clientX)
      },
      { signal }
    )

    window.addEventListener(
      'mouseup',
      function () {
        dragging = false
      },
      { signal }
    )

    item.addEventListener(
      'touchstart',
      function (e) {
        dragging = true
        setPosition(e.touches[0].clientX)
      },
      { passive: true, signal }
    )

    item.addEventListener(
      'touchmove',
      function (e) {
        if (!dragging) return
        e.preventDefault()
        setPosition(e.touches[0].clientX)
      },
      { passive: false, signal }
    )

    item.addEventListener(
      'touchend',
      function () {
        dragging = false
      },
      { passive: true, signal }
    )
  })
}
