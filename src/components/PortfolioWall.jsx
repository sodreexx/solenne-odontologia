import '../styles/galeria.css'

// Galeria de sorrisos (fotos geradas no Google Flow — ilustrativas)
const LANE_1 = [
  ['g01', 'Sorriso radiante'],
  ['g02', 'Retrato natural'],
  ['g03', 'Detalhe do sorriso'],
  ['g04', 'Sorriso a dois'],
  ['g05', 'Comemoração'],
  ['g06', 'Nosso time'],
  ['g07', 'Alinhadores invisíveis'],
  ['g08', 'Dr. responsável técnico'],
  ['g09', 'Escala de cor'],
]
const LANE_2 = [
  ['g10', 'Sorriso maduro'],
  ['g11', 'Primeiro sorriso'],
  ['g12', 'Leveza'],
  ['g13', 'Bastidores'],
  ['g14', 'Sorriso confiante'],
  ['g15', 'Planejamento 3D'],
  ['g16', 'Harmonização'],
  ['g17', 'Recepção'],
  ['g18', 'Momento de alegria'],
]

// A faixa é renderizada duas vezes seguidas: a animação desloca exatamente
// uma cópia (-50%), então o loop não tem emenda visível.
function Faixa({ itens, sentido }) {
  return (
    <div className={`galeria-faixa galeria-faixa--${sentido}`}>
      <div className="galeria-trilho">
        {[0, 1].map((copia) =>
          itens.map(([img, titulo]) => (
            <figure className="galeria-item" key={`${copia}-${img}`} aria-hidden={copia === 1 || undefined}>
              <img src={`/galeria/${img}.webp`} alt={copia === 0 ? titulo : ''} loading="lazy" />
            </figure>
          ))
        )}
      </div>
    </div>
  )
}

export default function PortfolioWall() {
  return (
    <section className="galeria" id="portfolio-wall" aria-label="Galeria de sorrisos">
      <Faixa itens={LANE_1} sentido="esquerda" />
      <Faixa itens={LANE_2} sentido="direita" />
    </section>
  )
}
