import useAnimation from '../lib/useAnimation'
import { initDiagForm } from '../animations/diagForm'

export default function Contact() {
  useAnimation(initDiagForm)

  return (
    <section className="cta section-gradient-dark" id="contato">
      <div className="container" style={{ position: 'relative', zIndex: '1' }}>
        <div className="cta-content fade-in">
          <span className="services-v2-label">
            Avaliação personalizada
          </span>
          <h2 className="services-v2-title">
            Seu sorriso pode
            {' '}
            <em>
              mais.
            </em>
          </h2>
          <p className="services-v2-subtitle">
            Conte o que você deseja mudar no seu sorriso. Nossa equipe entra em contato para agendar a sua avaliação e explicar, sem compromisso, o melhor caminho para você.
          </p>
          {/* Diagnóstico Form - Multi-step */}
          <div className="diag-form" id="diagForm">
            <div className="diag-form__progress" id="diagProgress">
              <div className="diag-form__dot active" />
              <div className="diag-form__dot" />
              <div className="diag-form__dot" />
              <div className="diag-form__dot" />
              <div className="diag-form__dot" />
            </div>
            <form id="diagFormEl" noValidate>
              {/* Step 1: Nome + WhatsApp */}
              <div className="diag-form__step active" data-step="0">
                <div className="diag-form__step-number">
                  Passo 1 de 5
                </div>
                <div className="diag-form__question">
                  Como podemos te chamar?
                </div>
                <input type="text" className="diag-form__input" name="nome" placeholder="Seu nome completo" required data-next-on-enter />
                <div className="diag-form__nav">
                  <div />
                  <button type="button" className="diag-form__next" data-dir="next">
                    Continuar
                    {' '}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
                <div className="diag-form__key-hint">
                  Pressione
                  {' '}
                  <kbd>
                    Enter ↵
                  </kbd>
                </div>
              </div>
              {/* Step 2: WhatsApp + Email */}
              <div className="diag-form__step" data-step="1">
                <div className="diag-form__step-number">
                  Passo 2 de 5
                </div>
                <div className="diag-form__question">
                  Qual seu WhatsApp e e-mail?
                </div>
                <input type="tel" className="diag-form__input" name="whatsapp" placeholder="(00) 00000-0000" required style={{ marginBottom: '20px' }} data-next-on-enter />
                {' '}
                <input type="email" className="diag-form__input" name="email" placeholder="seu@email.com" required data-next-on-enter />
                <div className="diag-form__nav">
                  <button type="button" className="diag-form__back" data-dir="prev">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                    {' '}
                    Voltar
                  </button>
                  {' '}
                  <button type="button" className="diag-form__next" data-dir="next">
                    Continuar
                    {' '}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
                <div className="diag-form__key-hint">
                  Pressione
                  {' '}
                  <kbd>
                    Enter ↵
                  </kbd>
                </div>
              </div>
              {/* Step 3: Tratamento */}
              <div className="diag-form__step" data-step="2">
                <div className="diag-form__step-number">
                  Passo 3 de 5
                </div>
                <div className="diag-form__question">
                  Qual tratamento te interessa?
                </div>
                <input type="text" className="diag-form__input" name="procedimento" placeholder="Ex: lentes, aparelho, harmonização, clareamento..." required data-next-on-enter />
                <div className="diag-form__nav">
                  <button type="button" className="diag-form__back" data-dir="prev">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                    {' '}
                    Voltar
                  </button>
                  {' '}
                  <button type="button" className="diag-form__next" data-dir="next">
                    Continuar
                    {' '}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
                <div className="diag-form__key-hint">
                  Pressione
                  {' '}
                  <kbd>
                    Enter ↵
                  </kbd>
                </div>
              </div>
              {/* Step 4: Cidade + horário */}
              <div className="diag-form__step" data-step="3">
                <div className="diag-form__step-number">
                  Passo 4 de 5
                </div>
                <div className="diag-form__question">
                  Para agendarmos melhor
                </div>
                <input type="text" className="diag-form__input" name="cidade" placeholder="Sua cidade" required style={{ marginBottom: '20px' }} data-next-on-enter />
                {' '}
                <input type="text" className="diag-form__input" name="horario" placeholder="Melhor horário para contato (ex: manhã)" required data-next-on-enter />
                <div className="diag-form__nav">
                  <button type="button" className="diag-form__back" data-dir="prev">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                    {' '}
                    Voltar
                  </button>
                  {' '}
                  <button type="button" className="diag-form__next" data-dir="next">
                    Continuar
                    {' '}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
                <div className="diag-form__key-hint">
                  Pressione
                  {' '}
                  <kbd>
                    Enter ↵
                  </kbd>
                </div>
              </div>
              {/* Step 5: Quando começar */}
              <div className="diag-form__step" data-step="4">
                <div className="diag-form__step-number">
                  Passo 5 de 5
                </div>
                <div className="diag-form__question">
                  Quando você gostaria de começar?
                </div>
                <div className="diag-form__radio-group">
                  <label className="diag-form__radio">
                    <input type="radio" name="prazo" value="O quanto antes" required />
                    {' '}
                    <span>
                      O quanto antes
                    </span>
                  </label>
                  {' '}
                  <label className="diag-form__radio">
                    <input type="radio" name="prazo" value="Nos próximos 30 dias" />
                    {' '}
                    <span>
                      Nos próximos 30 dias
                    </span>
                  </label>
                  {' '}
                  <label className="diag-form__radio">
                    <input type="radio" name="prazo" value="Em até 3 meses" />
                    {' '}
                    <span>
                      Em até 3 meses
                    </span>
                  </label>
                  {' '}
                  <label className="diag-form__radio">
                    <input type="radio" name="prazo" value="Só quero informações" />
                    {' '}
                    <span>
                      Só quero informações
                    </span>
                  </label>
                </div>
                <div className="diag-form__nav">
                  <button type="button" className="diag-form__back" data-dir="prev">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                    {' '}
                    Voltar
                  </button>
                  {' '}
                  <button type="submit" className="diag-form__submit">
                    Solicitar avaliação
                    {' '}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </form>
            <div className="diag-form__success" id="diagSuccess">
              <div className="success-icon">
                <svg viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3>
                Enviado com sucesso!
              </h3>
              <p>
                Obrigado pelo preenchimento. Logo nossa equipe entrará em contato com você!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
