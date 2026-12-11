import useAnimation from '../lib/useAnimation'
import { initMetodo } from '../animations/metodo'
import '../styles/metodo.css'

const ETAPAS = [
  {
    fase: 'Avaliação',
    titulo: 'Primeira consulta',
    texto: 'Escutamos o que você deseja, avaliamos sorriso, rosto e saúde bucal e tiramos todas as suas dúvidas.',
    tag: 'Dia 1',
    icone: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
  },
  {
    fase: 'Planejamento',
    titulo: 'Planejamento Digital',
    texto: 'Fotos, escaneamento 3D e desenho digital do sorriso. Você vê e aprova o resultado antes de começar.',
    tag: 'Semana 1',
    icone: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z',
  },
  {
    fase: 'Tratamento',
    titulo: 'Execução com Precisão',
    texto: 'Lentes, aparelho, harmonização ou implantes, feitos com conforto, técnica e materiais de alto padrão.',
    tag: 'Sob medida',
    icone: 'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z',
  },
  {
    fase: 'Acompanhamento',
    titulo: 'Cuidado Contínuo',
    texto: 'Revisões programadas, manutenção e suporte direto pelo WhatsApp para o resultado durar por muitos anos.',
    tag: 'Para sempre',
    icone: 'M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z',
  },
  {
    fase: 'Resultado',
    titulo: 'Seu Novo Sorriso',
    texto: 'Um sorriso natural, saudável e que combina com você. Autoestima para sorrir sem pensar duas vezes.',
    tag: 'Objetivo final',
    icone: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    final: true,
  },
]

export default function Diferenciais() {
  useAnimation(initMetodo)

  return (
    <section className="metodo section-light" id="diferenciais">
      <div className="metodo-sticky">
        <div className="metodo-header">
          <span className="services-v2-label">Metodologia</span>
          <h2 className="services-v2-title">
            Como cuidamos do
            {' '}
            <em>seu sorriso</em>
          </h2>
          <p className="metodo-contador" aria-hidden="true">
            <span id="metodoAtual">01</span>
            <span className="metodo-contador-total">/ {String(ETAPAS.length).padStart(2, '0')}</span>
          </p>
        </div>

        <div className="metodo-track" id="metodoTrack">
          {/* fio contínuo que liga todas as etapas */}
          <div className="metodo-fio" aria-hidden="true">
            <div className="metodo-fio-preenchido" />
            <div className="metodo-fio-ponta" />
          </div>

          {ETAPAS.map((etapa, i) => (
            <article className={etapa.final ? 'metodo-card metodo-card--final' : 'metodo-card'} key={etapa.fase}>
              <span className="metodo-no" aria-hidden="true">{etapa.final ? '★' : i + 1}</span>
              <span className="metodo-numero" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className="metodo-card-topo">
                <span className="metodo-icone">
                  <svg viewBox="0 0 24 24"><path d={etapa.icone} /></svg>
                </span>
                <span className="metodo-fase">{etapa.fase}</span>
              </div>
              <h3>{etapa.titulo}</h3>
              <p>{etapa.texto}</p>
              <span className="metodo-tag">{etapa.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
