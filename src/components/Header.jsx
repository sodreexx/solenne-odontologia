import Wordmark from './Wordmark'

// Seções do site no menu (ficam à direita, junto do botão de agendamento)
const SECOES = [
  { href: '#servicos', rotulo: 'Tratamentos' },
  { href: '#clinica', rotulo: 'A Clínica' },
  { href: '#antes-depois', rotulo: 'Resultados' },
  { href: '#diferenciais', rotulo: 'Método' },
]

export default function Header() {
  return (
    <div className="header-wrapper">
      <header id="header">
        <nav>
          <a href="#hero" className="logo">
            <Wordmark className="wordmark--nav" />
          </a>
          <ul className="nav-links">
            {SECOES.map(({ href, rotulo }) => (
              <li key={href}>
                <a href={href} className="nav-secao">
                  {rotulo}
                </a>
              </li>
            ))}
            <li className="nav-divisor" aria-hidden="true" />
            <li>
              <a href="#contato" className="nav-cta">
                Agendar avaliação
              </a>
            </li>
          </ul>
          <button className="mobile-menu-btn" aria-label="Abrir menu">
            <span />
            {' '}
            <span />
            {' '}
            <span />
          </button>
        </nav>
      </header>
    </div>
  )
}
