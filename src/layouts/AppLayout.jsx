
import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { onIdTokenChanged } from 'firebase/auth'
import { useRegisterSW } from 'virtual:pwa-register/react'

import { auth } from '../config/firebase'

import AppHeader from '../components/shell/AppHeader.jsx'
import OfflineBanner from '../components/shell/OfflineBanner.jsx'
import BottomNav from '../components/shell/BottomNav.jsx'
import ViewErrorBoundary from '../components/shell/ViewErrorBoundary.jsx'
import ViewSkeleton from '../components/ui/ViewSkeleton.jsx'
import AvisoActualizacion from '../components/shell/AvisoActualizacion.jsx'

export default function AppLayout() {
  const { pathname } = useLocation()

  const [accesoVerificado, setAccesoVerificado] =
    useState(undefined)

  const [buscando, setBuscando] = useState(false)
  const [mensajeActualizacion, setMensajeActualizacion] =
    useState('')

  // Detectar la sesión de Firebase
  useEffect(() => {
    const cancelar = onIdTokenChanged(auth, (usuario) => {
      setAccesoVerificado(usuario?.emailVerified === true)
    })

    return () => cancelar()
  }, [])

  // Registrar el Service Worker una sola vez
  const {
    needRefresh: [hayVersionNueva, setHayVersionNueva],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisterError(error) {
      console.error('Error del Service Worker:', error)
    },
  })

  // Revisar nuevas versiones cada 5 minutos
  useEffect(() => {
    const intervalo = window.setInterval(async () => {
      if (!navigator.onLine) return
      if (!('serviceWorker' in navigator)) return

      try {
        const registro =
          await navigator.serviceWorker.getRegistration()

        await registro?.update()
      } catch (error) {
        console.warn('No se pudo comprobar la actualización:', error)
      }
    }, 5 * 60 * 1000)

    return () => window.clearInterval(intervalo)
  }, [])

  // Comprobación manual desde el menú Perfil
  async function buscarActualizaciones() {
    if (!navigator.onLine) {
      setMensajeActualizacion(
        'Conéctate a Internet para buscar actualizaciones.'
      )
      return
    }

    if (!('serviceWorker' in navigator)) {
      setMensajeActualizacion(
        'Este navegador no admite Service Workers.'
      )
      return
    }

    setBuscando(true)
    setMensajeActualizacion('')

    try {
      const registro =
        await navigator.serviceWorker.getRegistration()

      if (!registro) {
        setMensajeActualizacion(
          'Todavía no hay un Service Worker registrado.'
        )
        return
      }

      await registro.update()

      if (registro.waiting) {
        setHayVersionNueva(true)
      } else {
        setMensajeActualizacion(
          'Búsqueda realizada. Si hay una versión nueva, aparecerá el aviso.'
        )
      }
    } catch (error) {
      console.error(error)
      setMensajeActualizacion(
        'No se pudo buscar la actualización.'
      )
    } finally {
      setBuscando(false)
    }
  }

  function actualizarAhora() {
    updateServiceWorker(true)
  }

  function actualizarDespues() {
    setHayVersionNueva(false)
  }

  return (
    <div
      className={
        accesoVerificado === true
          ? 'app-shell'
          : 'app-shell app-shell--sin-acceso'
      }
    >
      {/* Encabezado en TODAS las pantallas */}
      <AppHeader
        verificado={accesoVerificado === true}
        hayVersionNueva={hayVersionNueva}
        buscando={buscando}
        mensajeActualizacion={mensajeActualizacion}
        buscarActualizaciones={buscarActualizaciones}
        actualizar={actualizarAhora}
      />

      <OfflineBanner />

      <main className="app-main container py-3">
        <ViewErrorBoundary key={pathname}>
          <Suspense fallback={<ViewSkeleton />}>
            <Outlet />
          </Suspense>
        </ViewErrorBoundary>
      </main>

      {/* Navegación solo para cuentas verificadas */}
      {accesoVerificado === true && <BottomNav />}

      {/* Aviso visible incluso en el login */}
      <AvisoActualizacion
        hayVersionNueva={hayVersionNueva}
        actualizar={actualizarAhora}
        despues={actualizarDespues}
      />
    </div>
  )
}
