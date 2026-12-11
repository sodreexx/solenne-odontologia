// Caso ILUSTRATIVO (exemplo de jornada). Substitua por um caso real autorizado antes de publicar.
const ICONE_CALENDARIO =
  'M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z'
const ICONE_DENTE =
  'M12 2C8.5 2 6 4.2 6 7.5c0 2.4.9 4 1.4 6.2.4 1.9.6 4.3 1.6 6.6.3.8 1.4.9 1.8.1.6-1.3.8-3.4 1.2-4.4.4 1 .6 3.1 1.2 4.4.4.8 1.5.7 1.8-.1 1-2.3 1.2-4.7 1.6-6.6.5-2.2 1.4-3.8 1.4-6.2C18 4.2 15.5 2 12 2z'

const PACIENTES = [
  {
    nome: ['Paciente A.', 'Ortodontia'],
    stats: [
      { icone: ICONE_CALENDARIO, valor: '14', label: 'meses de tratamento' },
      { icone: ICONE_DENTE, valor: '28', label: 'dentes alinhados' },
    ],
  },
  {
    nome: ['Paciente M.', 'Lentes + Harmonização'],
    stats: [
      { icone: ICONE_DENTE, valor: '20', label: 'lentes em porcelana' },
      { icone: ICONE_CALENDARIO, valor: '3', label: 'semanas até o sorriso novo' },
    ],
  },
]

export default function CaseStudy() {
  return (
    <section className="case-study">
      <div className="container" style={{ position: 'relative', zIndex: '1' }}>
        <div className="case-study-header fade-in">
          <span className="services-v2-label">Jornada do paciente</span>
          <h2 className="services-v2-title">
            Do primeiro sorriso tímido
            {' '}
            <em>ao sorriso livre</em>
          </h2>
          <p className="services-v2-subtitle">
            Como é, na prática, transformar o sorriso com a gente. (Caso ilustrativo.)
          </p>
        </div>
        <div className="case-study-grid fade-in">
          {/* Clients row */}
          <div className="case-study-clients">
            {PACIENTES.map((p) => (
              <div className="case-study-client" key={p.nome[0]}>
                <h3 className="case-study-client-name">
                  {p.nome[0]}
                  <br />
                  {p.nome[1]}
                </h3>
                <div className="case-study-stats">
                  {p.stats.map((s) => (
                    <div className="case-study-stat" key={s.label}>
                      <span className="arrow-up">↑</span>
                      {' '}
                      <svg viewBox="0 0 24 24">
                        <path d={s.icone} />
                      </svg>
                      {' '}
                      <span className="stat-value">{s.valor}</span>
                      {' '}
                      <span className="stat-label">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {/* Timeline: Before / After side by side */}
          <div className="case-study-timeline">
            <div className="case-study-block case-study-block--before">
              <span className="case-study-block-label">Primeira consulta</span>
              <ul className="case-study-list">
                <li>Vergonha de sorrir em fotos;</li>
                <li>Dentes desalinhados e com manchas;</li>
                <li>Desgaste nas bordas dos dentes da frente;</li>
                <li>Lábios finos e perda de contorno facial;</li>
                <li>Medo de um resultado artificial;</li>
                <li>Tratamentos anteriores sem planejamento.</li>
              </ul>
            </div>
            <div className="case-study-block case-study-block--after">
              <span className="case-study-block-label">Hoje</span>
              <ul className="case-study-list">
                <li>Sorriso alinhado e com cor natural;</li>
                <li>Lentes em porcelana feitas sob medida;</li>
                <li>Harmonização sutil, com expressão preservada;</li>
                <li>Mordida equilibrada e sem desgastes;</li>
                <li>Revisões programadas a cada 6 meses;</li>
                <li className="highlight-item">Autoestima de volta.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
