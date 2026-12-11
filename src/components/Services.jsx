import useAnimation from '../lib/useAnimation'
import { initScrollVideo, initFallingIcons } from '../animations/services'

const SERVICOS = [
  {
    img: '/servicos/lentes.webp',
    titulo: 'Lentes e Facetas em Porcelana',
    texto:
      'Lentes de contato dental ultrafinas, feitas sob medida para o formato do seu rosto. Cor, brilho e translucidez naturais, com o mínimo de desgaste.',
    tag: 'Estética + Naturalidade',
    icone: 'M12 2C8.5 2 6 4.2 6 7.5c0 2.4.9 4 1.4 6.2.4 1.9.6 4.3 1.6 6.6.3.8 1.4.9 1.8.1.6-1.3.8-3.4 1.2-4.4.4 1 .6 3.1 1.2 4.4.4.8 1.5.7 1.8-.1 1-2.3 1.2-4.7 1.6-6.6.5-2.2 1.4-3.8 1.4-6.2C18 4.2 15.5 2 12 2z',
  },
  {
    img: '/servicos/harmonizacao.webp',
    titulo: 'Harmonização Orofacial',
    texto:
      'Preenchimento labial, contorno de mandíbula, bioestimuladores e toxina botulínica. Realçamos a sua beleza com equilíbrio — sem exageros, sem perder a sua expressão.',
    tag: 'Equilíbrio + Autoestima',
    icone: 'M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z',
  },
  {
    img: '/servicos/ortodontia.webp',
    titulo: 'Ortodontia Estética',
    texto:
      'Aparelhos autoligados, braquetes de cerâmica e alinhadores invisíveis. Planejamento digital do início ao fim para alinhar o sorriso com conforto e discrição.',
    tag: 'Aparelho + Alinhadores',
    icone: 'M4 7c0 6 3.5 11 8 11s8-5 8-11h-2c0 5-2.7 9-6 9S6 12 6 7H4zm3 0c0 4 2.2 7 5 7s5-3 5-7h-2c0 3-1.3 5-3 5s-3-2-3-5H7z',
  },
  {
    img: '/servicos/clareamento.webp',
    titulo: 'Clareamento Dental',
    texto:
      'Clareamento em consultório com tecnologia LED e protocolo caseiro supervisionado. Dentes até 4 tons mais claros, com controle de sensibilidade.',
    tag: 'Brilho + Segurança',
    icone: 'M12 3a9 9 0 100 18 9 9 0 000-18zm0 2v14a7 7 0 010-14z',
  },
  {
    img: '/servicos/implantes.webp',
    titulo: 'Implantes e Reabilitação',
    texto:
      'Implantes guiados por tomografia 3D e próteses sobre implante. Devolvemos função, segurança para mastigar e um sorriso completo.',
    tag: 'Função + Confiança',
    icone: 'M9 2h6v4h-1v3h2v2h-2v2h2v2h-2v2h2v2h-2l-2 4-2-4H8v-2h2v-2H8v-2h2v-2H8V9h2V6H9z',
  },
]

export default function Services() {
  useAnimation(initScrollVideo)
  useAnimation(initFallingIcons)

  return (
    <section className="services-v2 section-light" id="servicos">
      <div className="wire-grid" style={{ bottom: '-40px', right: '-60px' }} />
      <div className="container" style={{ position: 'relative', zIndex: '1' }}>
        <div className="services-v2-header fade-in">
          <span className="services-v2-label">Nossas especialidades</span>
          <h2 className="services-v2-title">
            Mais de 10 anos desenhando
            {' '}
            <br />
            <em>sorrisos únicos</em>
          </h2>
          <p className="services-v2-subtitle">
            <span className="highlight-word">Estética</span>
            ,
            {' '}
            <span className="highlight-word">função</span>
            {' '}
            e
            {' '}
            <span className="highlight-word">harmonia</span>
            : um planejamento integrado para transformar o seu sorriso com naturalidade e segurança.
          </p>
        </div>
        <div className="services-v2-grid">
          {SERVICOS.map((s, i) => (
            <div className="services-v2-card fade-in" key={s.titulo}>
              <div className="services-v2-card-img">
                <img src={s.img} alt={s.titulo} loading="lazy" />
              </div>
              <div className="services-v2-card-body">
                <span className="services-v2-card-number">{String(i + 1).padStart(2, '0')}</span>
                <div className="services-v2-card-icon">
                  <svg viewBox="0 0 24 24">
                    <path d={s.icone} />
                  </svg>
                </div>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
                <span className="services-v2-card-tag">{s.tag}</span>
              </div>
            </div>
          ))}
          {/* Card visual - vídeo que acompanha a rolagem + ícones caindo */}
          <div className="services-v2-card services-v2-card--media fade-in" id="media-card-falling">
            <div className="services-v2-card-img">
              <video id="scroll-video" muted playsInline webkit-playsinline="" preload="metadata">
                <source src="/scroll-video.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="falling-icons-container" id="falling-icons" />
          </div>
        </div>
      </div>
    </section>
  )
}
