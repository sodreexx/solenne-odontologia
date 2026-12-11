import { CLINICA } from '../config/clinica'
import '../styles/wordmark.css'

// Marca editorial em texto (Bodoni Moda + Urbanist), sem ícone.
// `className` define o tamanho/uso: wordmark--nav, wordmark--hero, wordmark--footer.
export default function Wordmark({ className = '', label = CLINICA.nome }) {
  return (
    <span className={`wordmark ${className}`.trim()} role="img" aria-label={label}>
      <span className="wordmark-name" aria-hidden="true">
        {CLINICA.nomeCurto}
      </span>
      <span className="wordmark-sub" aria-hidden="true">
        Odontologia
      </span>
    </span>
  )
}
