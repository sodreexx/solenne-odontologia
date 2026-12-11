import useAnimation from '../lib/useAnimation'
import { initCounters } from '../animations/counters'

// Duas faixas de tratamentos/técnicas (no lugar dos logos de clientes)
const FILA_1 = [
  ['porcelana', 'Lentes em porcelana'],
  ['harmonizacao', 'Harmonização orofacial'],
  ['toxina', 'Toxina botulínica'],
  ['preenchimento', 'Preenchimento labial'],
  ['bioestimulador', 'Bioestimuladores'],
  ['alinhadores', 'Alinhadores invisíveis'],
  ['autoligado', 'Aparelho autoligado'],
  ['ceramica', 'Braquetes de cerâmica'],
  ['clareamento', 'Clareamento LED'],
  ['gengivoplastia', 'Gengivoplastia'],
  ['mockup', 'Mock-up em boca'],
  ['dsd', 'Digital Smile Design'],
]
const FILA_2 = [
  ['implantes', 'Implantes guiados'],
  ['protese', 'Prótese sobre implante'],
  ['tomografia', 'Tomografia 3D'],
  ['scanner-3d', 'Scanner intraoral 3D'],
  ['periodontia', 'Periodontia'],
  ['endodontia', 'Endodontia microscópica'],
  ['pediatria', 'Odontopediatria'],
  ['bruxismo', 'Placa de bruxismo'],
  ['laser', 'Laser terapêutico'],
  ['sedacao', 'Sedação consciente'],
  ['fotografia', 'Fotografia odontológica'],
  ['biosseguranca', 'Biossegurança total'],
]

function Fila({ itens, reversa = false }) {
  return (
    <div className={reversa ? 'parceiros-marquee parceiros-marquee--reverse' : 'parceiros-marquee'}>
      {/* lista duplicada para loop contínuo */}
      {[...itens, ...itens].map(([id, nome], i) => (
        <div className="parceiro-item" key={i}>
          <img src={`/selos/${id}.svg`} alt={nome} loading="lazy" />
        </div>
      ))}
    </div>
  )
}

export default function Parceiros() {
  useAnimation(initCounters)

  return (
    <section className="parceiros section-gradient-dark" id="parceiros">
      {/* Wireframe decorations */}
      <div className="wire-sphere" style={{ top: '-80px', right: '-100px' }} />
      <div className="wire-arc wire-arc--2" style={{ bottom: '-200px', left: '-150px' }} />
      <div className="container" style={{ position: 'relative', zIndex: '1' }}>
        <div className="services-v2-header fade-in">
          <span className="services-v2-label">Tratamentos</span>
          <h2 className="services-v2-title">
            Tudo para o seu sorriso
            {' '}
            <em>em um só lugar</em>
          </h2>
          <p className="services-v2-subtitle">
            Da estética à reabilitação completa: uma equipe multidisciplinar e tecnologia de ponta reunidas para cuidar de você com conforto e precisão.
          </p>
        </div>
      </div>
      <div className="parceiros-marquee-wrap" style={{ position: 'relative', zIndex: '1' }}>
        <Fila itens={FILA_1} />
        <Fila itens={FILA_2} reversa />
      </div>
      <div className="container" style={{ position: 'relative', zIndex: '1' }}>
        <div className="parceiros-counter fade-in">
          <div className="parceiros-counter-item">
            <span className="parceiros-counter-number" data-target="12" data-suffix="+">
              0+
            </span>
            {' '}
            <span className="parceiros-counter-label">Anos de clínica</span>
          </div>
          <div className="parceiros-counter-divider" />
          <div className="parceiros-counter-item">
            <span className="parceiros-counter-number" data-target="4800" data-suffix="+">
              0+
            </span>
            {' '}
            <span className="parceiros-counter-label">Sorrisos transformados</span>
          </div>
          <div className="parceiros-counter-divider" />
          <div className="parceiros-counter-item">
            <span className="parceiros-counter-number" data-target="98" data-suffix="%">
              0%
            </span>
            {' '}
            <span className="parceiros-counter-label">Pacientes que indicam</span>
          </div>
        </div>
      </div>
    </section>
  )
}
