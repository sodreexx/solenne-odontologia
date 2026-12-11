import { CLINICA } from '../config/clinica'
export default function Branding() {
  return (
    <section className="branding" id="branding">
      <div className="container" style={{ position: 'relative', zIndex: '1' }}>
        <div className="branding-grid">
          {/* Lado esquerdo: texto */}
          <div className="branding-content slide-left">
            <span className="branding-label">
              Planejamento Digital do Sorriso
            </span>
            <h2 className="services-v2-title">
              Veja o seu novo sorriso
              {' '}
              <em>
                antes de começar
              </em>
            </h2>
            <p className="branding-text">
              Nada de sorriso padrão. Com fotos, vídeos e escaneamento 3D, desenhamos um
              {' '}
              <strong>
                sorriso sob medida
              </strong>
              {' '}
              para o seu rosto — e você aprova cada detalhe antes do tratamento começar.
            </p>
            <ul className="branding-list">
              <li>
                Fotos e vídeos faciais
              </li>
              <li>
                Escaneamento intraoral 3D
              </li>
              <li>
                Desenho digital do sorriso (DSD)
              </li>
              <li>
                Mock-up: o teste do sorriso em boca
              </li>
              <li>
                Escolha da cor e do formato
              </li>
              <li>
                Aprovação antes de iniciar
              </li>
            </ul>
            <div className="branding-case">
              <span className="branding-case-label">
                Planejamento x resultado
              </span>
              <div className="branding-case-logos">
                <div>
                  <div className="branding-case-logo branding-case-logo--antes">
                    <img src="/antes-depois/lentes-antes.webp" alt="Sorriso antes do planejamento" />
                  </div>
                  <div className="branding-case-tag">
                    Antes
                  </div>
                </div>
                <div className="branding-case-arrow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
                <div>
                  <div className="branding-case-logo">
                    <img src="/antes-depois/lentes-depois.webp" alt="Sorriso depois do tratamento" />
                  </div>
                  <div className="branding-case-tag">
                    Depois
                  </div>
                </div>
              </div>
            </div>
            <div className="branding-cta">
              <a href="#contato">
                Quero ver meu novo sorriso
                {' '}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
          {/* Lado direito: carrossel vertical */}
          <div className="branding-visual slide-right">
            <div className="branding-carousel">
              {/* Coluna 1 — sobe */}
              <div className="branding-col">
                <div className="branding-col-track">
                  {/* Logo */}
                  <div className="bc-card bc-logo">
                    <span className="bc-card-label">
                      Desenho do sorriso
                    </span>
                    <div className="bc-logo-icon">
                      <div className="bc-logo-orbit" />
                      <img src="/icons/icone-01.svg" alt="Desenho do sorriso" style={{ width: '56px', height: 'auto' }} />
                    </div>
                    <span className="bc-logo-name">
                      {CLINICA.nomeCurto}
                    </span>
                    {' '}
                    <span className="bc-logo-sub">
                      Seu novo sorriso
                    </span>
                  </div>
                  {/* Paleta */}
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Escala de cor
                    </span>
                    <div className="bc-palette-row">
                      <div className="bc-swatch" style={{ background: '#F4F1EA' }}>
                        <span className="bc-swatch-tip">
                          BL1
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#EEE8DC' }}>
                        <span className="bc-swatch-tip">
                          BL2
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#E9DEC8' }}>
                        <span className="bc-swatch-tip">
                          A1
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#E0D0B0' }}>
                        <span className="bc-swatch-tip">
                          A2
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#ffffff' }}>
                        <span className="bc-swatch-tip">
                          Ultra
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Ícones */}
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Etapas
                    </span>
                    <div className="bc-icons-grid">
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2L2 7l10 5 10-5-10-5z" />
                          <path d="M2 17l10 5 10-5" />
                          <path d="M2 12l10 5 10-5" />
                        </svg>
                      </div>
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 6v6l4 2" />
                        </svg>
                      </div>
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                      </div>
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                      </div>
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="3" width="18" height="18" rx="2" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <path d="m21 15-5-5L5 21" />
                        </svg>
                      </div>
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  {/* Social */}
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Nas redes
                    </span>
                    <div className="bc-social-grid">
                      <div className="bc-social-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                      </div>
                      <div className="bc-social-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                      </div>
                      <div className="bc-social-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect x="2" y="9" width="4" height="12" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                      </div>
                      <div className="bc-social-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="23 7 16 12 23 17 23 7" />
                          <rect x="1" y="5" width="15" height="14" rx="2" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  {/* DUPLICADOS para loop infinito */}
                  <div className="bc-card bc-logo">
                    <span className="bc-card-label">
                      Desenho do sorriso
                    </span>
                    <div className="bc-logo-icon">
                      <div className="bc-logo-orbit" />
                      <img src="/icons/icone-01.svg" alt="Desenho do sorriso" style={{ width: '56px', height: 'auto' }} />
                    </div>
                    <span className="bc-logo-name">
                      {CLINICA.nomeCurto}
                    </span>
                    {' '}
                    <span className="bc-logo-sub">
                      Seu novo sorriso
                    </span>
                  </div>
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Escala de cor
                    </span>
                    <div className="bc-palette-row">
                      <div className="bc-swatch" style={{ background: '#F4F1EA' }}>
                        <span className="bc-swatch-tip">
                          BL1
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#EEE8DC' }}>
                        <span className="bc-swatch-tip">
                          BL2
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#E9DEC8' }}>
                        <span className="bc-swatch-tip">
                          A1
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#E0D0B0' }}>
                        <span className="bc-swatch-tip">
                          A2
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#ffffff' }}>
                        <span className="bc-swatch-tip">
                          Ultra
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Etapas
                    </span>
                    <div className="bc-icons-grid">
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2L2 7l10 5 10-5-10-5z" />
                          <path d="M2 17l10 5 10-5" />
                          <path d="M2 12l10 5 10-5" />
                        </svg>
                      </div>
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 6v6l4 2" />
                        </svg>
                      </div>
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                      </div>
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                      </div>
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="3" width="18" height="18" rx="2" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <path d="m21 15-5-5L5 21" />
                        </svg>
                      </div>
                      <div className="bc-icon-item">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Nas redes
                    </span>
                    <div className="bc-social-grid">
                      <div className="bc-social-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                      </div>
                      <div className="bc-social-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                      </div>
                      <div className="bc-social-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect x="2" y="9" width="4" height="12" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                      </div>
                      <div className="bc-social-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="23 7 16 12 23 17 23 7" />
                          <rect x="1" y="5" width="15" height="14" rx="2" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Coluna 2 — desce */}
              <div className="branding-col branding-col--reverse">
                <div className="branding-col-track">
                  {/* Tipografia */}
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Formato dos dentes
                    </span>
                    <div className="bc-typo-samples">
                      <div className="bc-typo-row">
                        <span className="bc-typo-char">
                          Aa
                        </span>
                        {' '}
                        <span className="bc-typo-meta">
                          Oval
                          <br />
                          Suave
                        </span>
                      </div>
                      <div className="bc-typo-row">
                        <span className="bc-typo-char">
                          Aa
                        </span>
                        {' '}
                        <span className="bc-typo-meta">
                          Quadrado
                          <br />
                          Marcante
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Manual */}
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Seu plano
                    </span>
                    <div className="bc-manual-preview">
                      <div className="bc-manual-book">
                        <div className="bc-manual-thumb">
                          <img src="/branding/plano.webp" alt="Plano de tratamento" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px 12px 12px 4px', position: 'relative', zIndex: '1' }} />
                        </div>
                      </div>
                      <div className="bc-manual-info">
                        <strong>
                          Plano de Tratamento
                        </strong>
                        {' '}
                        <small>
                          Etapas, prazos e investimento
                        </small>
                      </div>
                      <span className="bc-manual-badge">
                        PDF
                      </span>
                    </div>
                  </div>
                  {/* Papelaria */}
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Cuidados
                    </span>
                    <div className="bc-stationery-stack">
                      <div className="bc-stationery-piece bc-stationery-piece--card" />
                      <div className="bc-stationery-piece bc-stationery-piece--envelope" />
                    </div>
                    <span className="bc-stationery-label">
                      Kit pós-tratamento
                    </span>
                  </div>
                  {/* Paleta secundária */}
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Tons naturais
                    </span>
                    <div className="bc-palette-row">
                      <div className="bc-swatch" style={{ background: '#D8C49E' }}>
                        <span className="bc-swatch-tip">
                          A3
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#E4D6B8' }}>
                        <span className="bc-swatch-tip">
                          B2
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#DCD2BF' }}>
                        <span className="bc-swatch-tip">
                          C1
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#D9CDB8' }}>
                        <span className="bc-swatch-tip">
                          D2
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* DUPLICADOS para loop infinito */}
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Formato dos dentes
                    </span>
                    <div className="bc-typo-samples">
                      <div className="bc-typo-row">
                        <span className="bc-typo-char">
                          Aa
                        </span>
                        {' '}
                        <span className="bc-typo-meta">
                          Oval
                          <br />
                          Suave
                        </span>
                      </div>
                      <div className="bc-typo-row">
                        <span className="bc-typo-char">
                          Aa
                        </span>
                        {' '}
                        <span className="bc-typo-meta">
                          Quadrado
                          <br />
                          Marcante
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Seu plano
                    </span>
                    <div className="bc-manual-preview">
                      <div className="bc-manual-book">
                        <div className="bc-manual-thumb">
                          <img src="/branding/plano.webp" alt="Plano de tratamento" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px 12px 12px 4px', position: 'relative', zIndex: '1' }} />
                        </div>
                      </div>
                      <div className="bc-manual-info">
                        <strong>
                          Plano de Tratamento
                        </strong>
                        {' '}
                        <small>
                          Etapas, prazos e investimento
                        </small>
                      </div>
                      <span className="bc-manual-badge">
                        PDF
                      </span>
                    </div>
                  </div>
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Cuidados
                    </span>
                    <div className="bc-stationery-stack">
                      <div className="bc-stationery-piece bc-stationery-piece--card" />
                      <div className="bc-stationery-piece bc-stationery-piece--envelope" />
                    </div>
                    <span className="bc-stationery-label">
                      Kit pós-tratamento
                    </span>
                  </div>
                  <div className="bc-card">
                    <span className="bc-card-label">
                      Tons naturais
                    </span>
                    <div className="bc-palette-row">
                      <div className="bc-swatch" style={{ background: '#D8C49E' }}>
                        <span className="bc-swatch-tip">
                          A3
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#E4D6B8' }}>
                        <span className="bc-swatch-tip">
                          B2
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#DCD2BF' }}>
                        <span className="bc-swatch-tip">
                          C1
                        </span>
                      </div>
                      <div className="bc-swatch" style={{ background: '#D9CDB8' }}>
                        <span className="bc-swatch-tip">
                          D2
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
