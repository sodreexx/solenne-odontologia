import { CLINICA } from '../config/clinica'
import Wordmark from './Wordmark'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-overlay" />
      <div className="hero-gradient-bottom" />
      <div className="hero-container">
        <div className="wrapper-hero">
          <div className="white-space">
            <div className="wrapper-image-mobile">
              <div className="hidden-image-mobile one-mobile">
                <img alt="Ícone" src="/icons/icone-01.svg" loading="lazy" className="inner-hidden-image" />
              </div>
              <div className="hidden-image-mobile two-mobile">
                <img alt="Ícone" src="/icons/icone-02.svg" loading="lazy" className="inner-hidden-image" />
              </div>
              <div className="hidden-image-mobile three-mobile">
                <img alt="Ícone" src="/icons/icone-03.svg" loading="lazy" className="inner-hidden-image" />
              </div>
            </div>
            <div className="inner-white-space">
              <Wordmark className="hero-logo wordmark--hero" label={`${CLINICA.nome} - Odontologia estética em ${CLINICA.cidade}`} />
            </div>
            <div className="wrapper-paragraph-hero">
              <h1 className="hero-heading">
                <span className="hero-heading-lead">Seu sorriso se transforma.</span>
                {' '}
                <span className="hero-heading-main">Sua confiança acompanha.</span>
              </h1>
            </div>
          </div>
          <div className="image-trail-wrapper">
            {[1, 2, 3, 4, 5].map((n) => (
              <div className="trail-img" key={n}>
                <img alt="" src={`/icons/icone-0${n}.svg`} loading="lazy" className="image-list-trial" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
