
export default function AvisoActualizacion({
  hayVersionNueva,
  actualizar,
  despues,
}) {
  if (!hayVersionNueva) return null

  return (
    <div
      className="toast show position-fixed end-0 m-3 aviso-actualizacion"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div className="toast-header">
        <strong className="me-auto text-primary">
          Nueva versión de ListSmart
        </strong>
      </div>

      <div className="toast-body">
        <p className="mb-2">
          ¡Hay una nueva actualización disponible!
        </p>

        <p className="small text-muted mb-3">
          Guarda tus cambios antes de actualizar.
          Puedes hacerlo ahora o continuar trabajando.
        </p>

        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={despues}
          >
            Después
          </button>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={actualizar}
          >
            <i className="bi bi-arrow-clockwise me-1" aria-hidden="true"></i>
            Actualizar
          </button>
        </div>
      </div>
    </div>
  )
}
