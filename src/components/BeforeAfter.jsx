import useAnimation from '../lib/useAnimation'
import { initBeforeAfter } from '../animations/beforeAfter'

// ATENÇÃO: as fotos abaixo são ILUSTRATIVAS (geradas por IA no Google Flow).
// Antes de publicar de verdade, troque por casos reais com autorização por escrito
// dos pacientes e siga as regras de publicidade do CFO.
const CASOS = [
  { id: 'harmonizacao', titulo: 'Harmonização facial' },
  { id: 'ortodontia', titulo: 'Ortodontia estética' },
  { id: 'lentes', titulo: 'Lentes em porcelana' },
]

export default function BeforeAfter() {
  useAnimation(initBeforeAfter)

  return (
    <section className="before-after" id="antes-depois">
      <div className="container" style={{ position: 'relative', zIndex: '1' }}>
        <div className="services-v2-header fade-in">
          <span className="services-v2-label">Antes & Depois</span>
          <h2 className="services-v2-title">
            Veja a
            {' '}
            <em>transformação</em>
          </h2>
          <p className="services-v2-subtitle">
            Harmonização facial, ortodontia e lentes em porcelana. Arraste para comparar. (Imagens ilustrativas.)
          </p>
        </div>
      </div>
      <div className="ba-grid">
        {CASOS.map((c) => (
          <div className="ba-item" data-ba key={c.id}>
            <span className="ba-caption">{c.titulo}</span>
            {' '}
            <img className="ba-after" src={`/antes-depois/${c.id}-depois.webp`} alt={`${c.titulo} - Depois`} loading="lazy" />
            {' '}
            <img className="ba-before" src={`/antes-depois/${c.id}-antes.webp`} alt={`${c.titulo} - Antes`} loading="lazy" />
            <div className="ba-handle" />
            <span className="ba-label ba-label--antes">Antes</span>
            {' '}
            <span className="ba-label ba-label--depois">Depois</span>
          </div>
        ))}
      </div>
    </section>
  )
}
