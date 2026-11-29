
import { useState } from 'react'
import { useInstalacion } from '../../hooks/useInstalacion.js'

function estaInstalada() {
  if (typeof window === 'undefined') return false

  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  )
}

function esIOS() {
  if (typeof navigator === 'undefined') return false

  return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' &&
      navigator.maxTouchPoints > 1)
}

export default function InstallButton() {
  const { puedeInstalar, instalar } = useInstalacion()
  const [mostrarAyuda, setMostrarAyuda] = useState(false)

  if (estaInstalada()) return null

  function manejarInstalacion() {
    if (puedeInstalar) {
      instalar()
      return
    }

    setMostrarAyuda(!mostrarAyuda)
  }

  return (
    <div className="position-relative">
      <button
        type="button"
        className="btn btn-light btn-sm text-nowrap"
        onClick={manejarInstalacion}
        aria-expanded={mostrarAyuda}
      >
        <i className="bi bi-download me-1" aria-hidden="true"></i>
        Instalar
      </button>

      {mostrarAyuda && !puedeInstalar && (
        <div
          className="ayuda-instalacion-listasmart alert alert-light shadow small mb-0"
          role="status"
        >
          <strong>Instalar ListSmart</strong>

          {esIOS() ? (
            <p className="mb-0 mt-2">
              Abre la aplicación en Safari, toca
              {' '}Compartir y selecciona{' '}
              <strong>Agregar a pantalla de inicio</strong>.
            </p>
          ) : (
            <p className="mb-0 mt-2">
              Busca la opción de instalación en el menú
              de Chrome o Edge. Si no aparece, puede que
              el navegador aún no permita instalar esta app.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
