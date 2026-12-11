import { CLINICA } from '../config/clinica'
import '../styles/clinica.css'

// Seção nova: fotos do espaço da clínica (geradas no Google Flow — ilustrativas)
const AMBIENTES = [
  { img: '/clinica/recepcao.webp', titulo: 'Recepção', texto: 'Acolhimento desde a chegada', area: 'a' },
  { img: '/clinica/consultorio.webp', titulo: 'Consultórios', texto: 'Privativos, com luz natural', area: 'b' },
  { img: '/clinica/harmonizacao.webp', titulo: 'Sala de harmonização', texto: 'Ambiente de spa', area: 'c' },
  { img: '/clinica/lounge.webp', titulo: 'Lounge', texto: 'Café enquanto você espera', area: 'd' },
  { img: '/clinica/acolhimento.webp', titulo: 'Atendimento', texto: 'Equipe que conhece você pelo nome', area: 'e' },
  { img: '/clinica/entrada.webp', titulo: 'Fachada', texto: 'Fácil acesso e estacionamento', area: 'f' },
]

const COMODIDADES = [
  { titulo: 'Estacionamento', texto: 'Vagas exclusivas para pacientes' },
  { titulo: 'Café & Wi-Fi', texto: 'Lounge com espresso e água saborizada' },
  { titulo: 'Acessibilidade', texto: 'Espaço adaptado em todos os ambientes' },
  { titulo: 'Biossegurança', texto: 'Esterilização com rastreabilidade' },
]

export default function Clinica() {
  return (
    <section className="clinica section-light" id="clinica">
      <div className="container" style={{ position: 'relative', zIndex: '1' }}>
        <div className="services-v2-header fade-in">
          <span className="services-v2-label">A Clínica</span>
          <h2 className="services-v2-title">
            Feito para
            {' '}
            <em>você se sentir em casa</em>
          </h2>
          <p className="services-v2-subtitle">
            Conheça a {CLINICA.nome}: ambientes amplos, silenciosos e acolhedores, com o conforto de um hotel e a precisão de um centro odontológico.
          </p>
        </div>

        <div className="clinica-grid">
          {AMBIENTES.map((a) => (
            <figure className={`clinica-item clinica-item--${a.area} fade-in`} key={a.titulo}>
              <img src={a.img} alt={a.titulo} loading="lazy" />
              <figcaption>
                <strong>{a.titulo}</strong>
                <span>{a.texto}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <ul className="clinica-comodidades fade-in">
          {COMODIDADES.map((c) => (
            <li key={c.titulo}>
              <strong>{c.titulo}</strong>
              <span>{c.texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
