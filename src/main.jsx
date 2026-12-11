import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

const isObrigado = window.location.pathname.replace(/\/+$/, '') === '/obrigado'

// Cada página carrega só o seu CSS (os dois definem body/h1/.container e conflitariam)
const Page = isObrigado
  ? (await import('./pages/Obrigado.jsx')).default
  : (await import('./App.jsx')).default

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>
)
