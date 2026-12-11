export default function MobileNav() {
  return (
    <div className="mobile-nav-overlay" id="mobileNav">
      <div className="mobile-nav-content">
        <a href="#servicos" className="mobile-nav-link">
          Tratamentos
        </a>
        {' '}
        <a href="#clinica" className="mobile-nav-link">
          A Clínica
        </a>
        {' '}
        <a href="#antes-depois" className="mobile-nav-link">
          Resultados
        </a>
        {' '}
        <a href="#contato" className="mobile-nav-link">
          Contato
        </a>
        {' '}
        <a href="#contato" className="mobile-nav-cta">
          Agendar avaliação
        </a>
      </div>
      <div className="mobile-nav-footer">
        <a href="#">
          Instagram
        </a>
        {' '}
        <a href="#">
          Facebook
        </a>
        {' '}
        <a href="#">
          WhatsApp
        </a>
      </div>
    </div>
  )
}
