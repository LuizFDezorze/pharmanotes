import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// Leva ao topo ao abrir outra página. No "voltar" (POP), mantém a posição.
export default function ScrollToTop() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  return null
}
