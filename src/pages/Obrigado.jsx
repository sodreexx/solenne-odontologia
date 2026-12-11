import { useEffect } from 'react'
import '../styles/obrigado.css'
import { CLINICA } from '../config/clinica'
import Wordmark from '../components/Wordmark'

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400..700&family=Urbanist:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap'

export default function Obrigado() {
  useEffect(() => {
    document.title = `Obrigado! | ${CLINICA.nome}`

    // Partículas flutuantes
    const container = document.getElementById('particles')
    const created = []
    for (let i = 0; i < 15; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.left = Math.random() * 100 + '%'
      p.style.animationDuration = 6 + Math.random() * 8 + 's'
      p.style.animationDelay = Math.random() * 5 + 's'
      p.style.width = p.style.height = 2 + Math.random() * 4 + 'px'
      p.style.background = Math.random() > 0.5 ? '#C9A96E' : '#7FB8B3'
      container.appendChild(p)
      created.push(p)
    }
    return () => created.forEach((p) => p.remove())
  }, [])

  return (
    <>
      <link rel="stylesheet" href={FONT_HREF} precedence="default" />
      {/* Particles */}
      <div className="particles" id="particles" />

      <div className="container">
        <a href="/" className="logo">
          <Wordmark className="wordmark--obrigado" />
        </a>

        <div className="success-icon">
          <svg viewBox="0 0 24 24">
            <polyline className="checkmark-path" points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1>
          Recebemos seu <em>pedido!</em>
        </h1>

        <p className="subtitle">
          Obrigado por dar esse passo. Nossa equipe já recebeu suas informações e vai preparar a sua avaliação
          personalizada.
        </p>

        <div className="next-steps">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-text">
              <strong>Contato da recepção</strong> — Vamos te chamar no WhatsApp para combinar o melhor horário.
            </div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-text">
              <strong>Avaliação</strong> — Na consulta, você conhece a clínica e recebe o seu plano de tratamento.
            </div>
          </div>
        </div>

        <a href={CLINICA.instagram} target="_blank" rel="noopener" className="cta-btn">
          Siga a {CLINICA.nomeCurto} no Instagram{' '}
          <svg viewBox="0 0 24 24">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="5" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
      </div>
    </>
  )
}
