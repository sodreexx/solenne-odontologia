import { CLINICA } from '../config/clinica'
import Wordmark from './Wordmark'

export default function Footer() {
  return (
    <footer>
      <div className="container">
        {/* Footer Main - Links */}
        <div className="footer-main">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#hero" className="logo">
                <Wordmark className="wordmark--footer" />
              </a>
              <p>
                Odontologia estética de alto padrão. Lentes, harmonização facial, ortodontia e implantes com planejamento digital e cuidado de verdade.
              </p>
            </div>
            <div className="footer-column">
              <h4>
                Tratamentos
              </h4>
              <ul>
                <li>
                  <a href="#servicos">
                    Lentes em Porcelana
                  </a>
                </li>
                <li>
                  <a href="#servicos">
                    Harmonização Facial
                  </a>
                </li>
                <li>
                  <a href="#servicos">
                    Ortodontia
                  </a>
                </li>
                <li>
                  <a href="#servicos">
                    Implantes
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>
                Navegação
              </h4>
              <ul>
                <li>
                  <a href="#clinica">
                    A Clínica
                  </a>
                </li>
                <li>
                  <a href="#antes-depois">
                    Resultados
                  </a>
                </li>
                <li>
                  <a href="#contato">
                    Contato
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>
                Contato
              </h4>
              <ul>
                <li>
                  <a href={`mailto:${CLINICA.email}`}>
                    {CLINICA.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${CLINICA.telefoneLink}`}>
                    {CLINICA.telefoneExibicao}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Footer Math Marquee */}
        <div className="footer-math-marquee">
          <div className="footer-math-track">
            <div className="footer-math-item">
              <div className="footer-math-sym">
                <img src="/icons/icone-01.svg" alt="Dente" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-02.svg" alt="Brilho" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-03.svg" alt="Sorriso" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-04.svg" alt="Alinhador" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-05.svg" alt="Gota" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-06.svg" alt="Diamante" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-01.svg" alt="Dente" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-02.svg" alt="Brilho" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-03.svg" alt="Sorriso" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-04.svg" alt="Alinhador" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-05.svg" alt="Gota" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-06.svg" alt="Diamante" />
              </div>
            </div>
            <div className="footer-math-item">
              <div className="footer-math-sym">
                <img src="/icons/icone-01.svg" alt="Dente" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-02.svg" alt="Brilho" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-03.svg" alt="Sorriso" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-04.svg" alt="Alinhador" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-05.svg" alt="Gota" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-06.svg" alt="Diamante" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-01.svg" alt="Dente" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-02.svg" alt="Brilho" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-03.svg" alt="Sorriso" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-04.svg" alt="Alinhador" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-05.svg" alt="Gota" />
              </div>
              <div className="footer-math-dot" />
              <div className="footer-math-sym">
                <img src="/icons/icone-06.svg" alt="Diamante" />
              </div>
            </div>
          </div>
        </div>
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {CLINICA.nome}. Todos os direitos reservados.
          </p>
          <div className="footer-credits">
            <span>
              Feito com
            </span>
            {' '}
            <svg viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            {' '}
            <span>
              pela equipe {CLINICA.nomeCurto}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
