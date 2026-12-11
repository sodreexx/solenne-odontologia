import { useEffect } from 'react'

/**
 * Roda uma animação (módulo `init(signal)`) quando o componente monta e
 * limpa tudo (listeners, observers, loops, elementos criados) quando desmonta.
 * O AbortController garante que o StrictMode do React (que monta duas vezes
 * em desenvolvimento) não deixe listeners ou elementos duplicados.
 */
export default function useAnimation(init) {
  useEffect(() => {
    const controller = new AbortController()
    init(controller.signal)
    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
