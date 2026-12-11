import useAnimation from '../lib/useAnimation'
import { initPortfolioGallery } from '../animations/portfolio'

const ITENS = [
  {
    img: '/estrutura/equipe.webp',
    titulo: 'Equipe Especializada',
    texto: 'Dentistas especialistas em estética, ortodontia, harmonização orofacial e implantes, em constante atualização.',
    tags: ['Multidisciplinar', 'Especialistas'],
  },
  {
    img: '/estrutura/planejamento.webp',
    titulo: 'Planejamento Digital',
    texto: 'Você vê o novo sorriso antes de começar: fotos, vídeos e escaneamento 3D viram um projeto feito só para você.',
    tags: ['Digital Smile Design', 'Sob medida'],
  },
  {
    img: '/estrutura/consultorio.webp',
    titulo: 'Consultórios Privativos',
    texto: 'Ambientes reservados, silenciosos e pensados para o seu conforto do primeiro ao último minuto da consulta.',
    tags: ['Conforto', 'Privacidade'],
  },
  {
    img: '/estrutura/tecnologia.webp',
    titulo: 'Tecnologia 3D',
    texto: 'Scanner intraoral, tomografia e fluxo digital: mais precisão, menos moldagens e tratamentos mais rápidos.',
    tags: ['Scanner 3D', 'Tomografia'],
  },
  {
    img: '/estrutura/harmonizacao.webp',
    titulo: 'Harmonização Orofacial',
    texto: 'Avaliação facial completa para realçar lábios, contorno e proporções, respeitando a sua expressão natural.',
    tags: ['Naturalidade', 'Equilíbrio'],
  },
  {
    img: '/estrutura/acompanhamento.webp',
    titulo: 'Acompanhamento Próximo',
    texto: 'Revisões programadas e atendimento direto pelo WhatsApp. O cuidado continua depois que o sorriso fica pronto.',
    tags: ['Pós-tratamento', 'Concierge'],
  },
]

export default function PortfolioGallery() {
  useAnimation(initPortfolioGallery)

  return (
    <section className="portfolio-gallery" id="portfolio">
      <div className="portfolio-gallery-inner" id="portfolioInner">
        {/* Left Panel - Fixed Header */}
        <div className="portfolio-header-panel">
          <div className="portfolio-header-content">
            <span className="services-v2-label services-v2-label--sm">Estrutura</span>
            <h2 className="services-v2-title" style={{ textAlign: 'left' }}>
              Nossa
              {' '}
              <em>Estrutura</em>
            </h2>
            <p className="services-v2-subtitle" style={{ textAlign: 'left', margin: '0' }}>
              Especialistas, tecnologia digital e um ambiente acolhedor para você viver cada etapa do tratamento com tranquilidade.
            </p>
          </div>
          <div className="portfolio-scroll-indicator">
            <div className="scroll-line" />
            <span>Role para explorar</span>
          </div>
        </div>
        {/* Right Panel - Scrolling Images */}
        <div className="portfolio-images-panel">
          <div className="portfolio-track" id="portfolioTrack">
            {ITENS.map((item, i) => (
              <div className="portfolio-item" key={item.titulo}>
                <img className="portfolio-item-img" src={item.img} alt={item.titulo} />
                <div className="portfolio-item-info">
                  <div className="portfolio-item-number">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="portfolio-item-title">{item.titulo}</h3>
                  <p className="portfolio-item-desc">{item.texto}</p>
                  <div className="portfolio-item-meta">
                    <span>{item.tags[0]}</span>
                    {' '}
                    <span>{item.tags[1]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="portfolio-gallery-spacer" />
    </section>
  )
}
