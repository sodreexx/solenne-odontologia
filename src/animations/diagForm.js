// Formulário de avaliação em 5 etapas (validação, Enter avança, envio -> /obrigado)
import { LEAD_ENDPOINT } from '../config/site'

export function initDiagForm(signal) {
  const form = document.getElementById('diagFormEl')
  const progress = document.getElementById('diagProgress')
  if (!form) return

  const steps = form.querySelectorAll('.diag-form__step')
  const dots = progress.querySelectorAll('.diag-form__dot')
  const totalSteps = steps.length
  let current = 0
  let animating = false
  const timers = []

  function later(fn, ms) {
    timers.push(setTimeout(fn, ms))
  }

  function updateDots() {
    dots.forEach(function (dot, i) {
      dot.classList.remove('active', 'done')
      if (i === current) dot.classList.add('active')
      else if (i < current) dot.classList.add('done')
    })
  }

  function validateStep(stepEl) {
    const inputs = stepEl.querySelectorAll('input[required]')
    for (let i = 0; i < inputs.length; i++) {
      if (!inputs[i].value.trim()) {
        const input = inputs[i]
        input.focus()
        input.style.borderColor = '#ff4444'
        later(function () {
          input.style.borderColor = ''
        }, 1500)
        return false
      }
    }
    // Confere o grupo de radios
    const radios = stepEl.querySelectorAll('input[type="radio"]')
    if (radios.length > 0) {
      const checked = stepEl.querySelector('input[type="radio"]:checked')
      if (!checked) {
        const group = stepEl.querySelector('.diag-form__radio-group')
        group.style.outline = '2px solid rgba(255, 68, 68, 0.5)'
        group.style.borderRadius = '12px'
        later(function () {
          group.style.outline = ''
        }, 1500)
        return false
      }
    }
    return true
  }

  function goTo(target, direction) {
    if (animating || target === current || target < 0 || target >= totalSteps) return
    animating = true

    const currentStep = steps[current]
    const nextStep = steps[target]

    currentStep.classList.add('slide-out')

    later(function () {
      currentStep.classList.remove('active', 'slide-out')
      current = target
      updateDots()

      nextStep.classList.remove('slide-in-back')
      if (direction === 'prev') {
        nextStep.classList.add('slide-in-back')
      }
      nextStep.classList.add('active')

      // Foco no primeiro campo
      const firstInput = nextStep.querySelector('input:not([type="radio"])')
      if (firstInput) later(function () { firstInput.focus() }, 100)

      animating = false
    }, 300)
  }

  // Botões de navegação
  form.addEventListener(
    'click',
    function (e) {
      const btn = e.target.closest('[data-dir]')
      if (!btn) return

      if (btn.dataset.dir === 'next') {
        if (validateStep(steps[current])) {
          goTo(current + 1, 'next')
        }
      } else if (btn.dataset.dir === 'prev') {
        goTo(current - 1, 'prev')
      }
    },
    { signal }
  )

  // Enter avança
  form.addEventListener(
    'keydown',
    function (e) {
      if (e.key === 'Enter' && e.target.hasAttribute('data-next-on-enter')) {
        e.preventDefault()
        // Se a etapa tem vários campos, vai primeiro ao próximo vazio
        const stepInputs = steps[current].querySelectorAll('input:not([type="radio"])')
        for (let i = 0; i < stepInputs.length; i++) {
          if (!stepInputs[i].value.trim()) {
            stepInputs[i].focus()
            return
          }
        }
        if (validateStep(steps[current])) {
          goTo(current + 1, 'next')
        }
      }
    },
    { signal }
  )

  // Marca o radio selecionado
  form.querySelectorAll('.diag-form__radio').forEach(function (label) {
    label.addEventListener(
      'click',
      function () {
        const group = label.closest('.diag-form__radio-group')
        group.querySelectorAll('.diag-form__radio').forEach(function (r) {
          r.classList.remove('selected')
        })
        label.classList.add('selected')
      },
      { signal }
    )
  })

  // Envio
  form.addEventListener(
    'submit',
    function (e) {
      e.preventDefault()

      if (!validateStep(steps[current])) return

      const btn = form.querySelector('.diag-form__submit')
      btn.disabled = true
      btn.innerHTML = 'Enviando...'

      const radioChecked = form.querySelector('[name="prazo"]:checked')
      const lead = {
        nome: form.querySelector('[name="nome"]').value || '',
        whatsapp: form.querySelector('[name="whatsapp"]').value || '',
        email: form.querySelector('[name="email"]').value || '',
        procedimento: form.querySelector('[name="procedimento"]').value || '',
        cidade: form.querySelector('[name="cidade"]').value || '',
        horario: form.querySelector('[name="horario"]').value || '',
        prazo: radioChecked ? radioChecked.value : '',
      }

      if (LEAD_ENDPOINT) {
        fetch(LEAD_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(lead).toString(),
        }).catch(function (err) {
          console.error('Erro ao enviar lead:', err)
        })
      } else {
        // Ambiente de testes: nada é enviado
        console.info('[teste] Lead NÃO enviado (LEAD_ENDPOINT vazio):', lead)
      }

      // Redireciona para a página de obrigado
      later(function () {
        window.location.href = '/obrigado'
      }, 600)
    },
    { signal }
  )

  updateDots()

  signal.addEventListener('abort', () => timers.forEach(clearTimeout))
}
