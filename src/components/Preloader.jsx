import { useEffect, useState } from 'react'
import '../styles/preloader.css'

const TEMPO_MINIMO = 1300 // ms com a marca na tela (o anel termina de se desenhar)
const TEMPO_MAXIMO = 3500 // nunca segura o visitante mais que isso
const DURACAO_SAIDA = 1650 // marca some + painel sobe por inteiro

// Preloader: tela escura com o monograma dentro de um anel dourado que se
// desenha; quando a página carrega, a marca se recolhe e o painel inteiro
// sobe como uma cortina, com a base reta.
export default function Preloader() {
  const [fase, setFase] = useState('ativo') // ativo -> saindo -> fim

  useEffect(() => {
    const raiz = document.documentElement
    raiz.classList.add('is-loading')
    const inicio = performance.now()
    const timers = []
    let saiu = false

    const sair = () => {
      if (saiu) return
      saiu = true
      const espera = Math.max(0, TEMPO_MINIMO - (performance.now() - inicio))
      timers.push(
        setTimeout(() => {
          setFase('saindo')
          // o Hero começa a entrar quando o painel já está no meio do caminho
          timers.push(setTimeout(() => raiz.classList.remove('is-loading'), 650))
          timers.push(setTimeout(() => setFase('fim'), DURACAO_SAIDA))
        }, espera)
      )
    }

    if (document.readyState === 'complete') sair()
    else window.addEventListener('load', sair, { once: true })
    timers.push(setTimeout(sair, TEMPO_MAXIMO))

    return () => {
      window.removeEventListener('load', sair)
      timers.forEach(clearTimeout)
      raiz.classList.remove('is-loading')
    }
  }, [])

  if (fase === 'fim') return null

  return (
    <div className={`preloader preloader--${fase}`} aria-hidden="true">
      <div className="preloader-painel" />
      <div className="preloader-marca">
        <svg className="preloader-anel" viewBox="0 0 100 100">
          <circle className="preloader-anel-base" cx="50" cy="50" r="48" />
          <circle className="preloader-anel-traco" cx="50" cy="50" r="48" pathLength="1" />
        </svg>
        <span className="preloader-monograma">S</span>
      </div>
    </div>
  )
}
