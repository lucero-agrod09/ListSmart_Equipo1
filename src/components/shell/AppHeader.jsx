
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { auth } from '../../config/firebase'
import InstallButton from './InstallButton.jsx'
import NetworkBadge from './NetworkBadge.jsx'

export default function AppHeader({
  verificado,
  hayVersionNueva,
  buscando,
  mensajeActualizacion,
  buscarActualizaciones,
  actualizar,
}) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const menuRef = useRef(null)

  // Cerrar el menú al pulsar fuera o presionar Escape
  useEffect(() => {
    if (!menuAbierto) return

    function cerrarFuera(evento) {
      if (!menuRef.current?.contains(evento.target)) {
        setMenuAbierto(false)
      }
    }

    function cerrarEscape(evento) {
      if (evento.key === 'Escape') {
        setMenuAbierto(false)
      }
    }

    document.addEventListener('pointerdown', cerrarFuera)
    document.addEventListener('keydown', cerrarEscape)

    return () => {
      document.removeEventListener('pointerdown', cerrarFuera)
      document.removeEventListener('keydown', cerrarEscape)
    }
  }, [menuAbierto])

  const correo = auth.currentUser?.email

  return (
    <header className="app-header navbar navbar-dark bg-listasmart sticky-top">
      <div className="container-fluid app-header__inner app-header__grid">

        {/* ==================================
            IZQUIERDA: LOGO LISTSMART
        ================================== */}
        <Link
          to="/"
          className="navbar-brand fw-bold mb-0"
        >
          <i
            className="bi bi-check2-square me-2"
            aria-hidden="true"
          ></i>
          ListSmart
        </Link>

        {/* ==================================
            CENTRO: INSTALAR APLICACIÓN
        ================================== */}
        <div className="app-header__tools">
          <InstallButton />
        </div>

        {/* ==================================
            DERECHA: EN LÍNEA Y PERFIL
        ================================== */}
        <div className="app-header__right">

          {/* Estado de conexión */}
          <NetworkBadge />

          {/* Menú desplegable de Perfil */}
          <div
            className="perfil-menu position-relative app-header__profile"
            ref={menuRef}
          >
            <button
              type="button"
              className="btn btn-light btn-sm d-flex align-items-center gap-2"
              onClick={() => setMenuAbierto(!menuAbierto)}
              aria-expanded={menuAbierto}
              aria-label="Abrir menú de cuenta"
              aria-controls="menu-cuenta-listsmart"
            >
              <i
                className="bi bi-person-circle"
                aria-hidden="true"
              ></i>

              <span>Perfil</span>

              <i
                className="bi bi-chevron-down"
                aria-hidden="true"
              ></i>
            </button>

            {menuAbierto && (
              <div
                id="menu-cuenta-listsmart"
                className="perfil-menu__panel position-absolute end-0 mt-2 bg-white text-dark border rounded-3 shadow p-2"
              >

                {/* Información de la cuenta */}
                <div className="px-3 py-2 border-bottom mb-2">
                  <strong className="d-block">
                    {verificado
                      ? 'Mi cuenta'
                      : 'Bienvenido a ListSmart'}
                  </strong>

                  <small className="text-muted d-block text-break">
                    {correo ||
                      'Inicia sesión para guardar tus listas'}
                  </small>
                </div>

                {/* Ir a Perfil */}
                <Link
                  to="/perfil"
                  className="perfil-menu__opcion"
                  onClick={() => setMenuAbierto(false)}
                >
                  <i
                    className="bi bi-person-circle"
                    aria-hidden="true"
                  ></i>

                  {verificado
                    ? 'Mi perfil'
                    : 'Iniciar sesión / Registrarse'}
                </Link>

                {/* Buscar nueva versión */}
                <button
                  type="button"
                  className="perfil-menu__opcion"
                  onClick={buscarActualizaciones}
                  disabled={buscando}
                >
                  <i
                    className="bi bi-arrow-clockwise"
                    aria-hidden="true"
                  ></i>

                  {buscando
                    ? 'Buscando actualización...'
                    : 'Buscar actualizaciones'}
                </button>

                {/* Actualizar cuando exista una versión nueva */}
                {hayVersionNueva && (
                  <button
                    type="button"
                    className="perfil-menu__opcion text-primary fw-bold"
                    onClick={() => {
                      setMenuAbierto(false)
                      actualizar()
                    }}
                  >
                    <i
                      className="bi bi-cloud-arrow-down"
                      aria-hidden="true"
                    ></i>

                    Actualizar ahora
                  </button>
                )}

                {/* Mensajes de actualización */}
                {mensajeActualizacion && (
                  <p
                    className="perfil-menu__mensaje small text-muted px-3 pt-2 mb-1"
                    role="status"
                  >
                    {mensajeActualizacion}
                  </p>
                )}

              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  )
}
