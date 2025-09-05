import * as React from "react"

const MOBILE_BREAKPOINT = 768

/**
 * Un hook personalizado para detectar si el dispositivo es móvil basándose en el ancho de la ventana.
 * @returns {boolean} `true` si el ancho de la ventana es menor que el punto de ruptura móvil, `false` en caso contrario.
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
