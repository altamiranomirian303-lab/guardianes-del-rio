import React from 'react'

export function DataStatusBar({
  error,
  isFallback,
  fallbackOrigin,
  onRetry,
  onSwitchToLocalCms,
  onOpenSourceSettings,
}) {
  if (!error && !isFallback) return null

  return (
    <div className="error-fallback-banner">
      {error && (
        <div className="error-banner-card">
          <div className="error-banner-content">
            <svg
              className="error-icon"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <div>
              <div className="error-title">Problema de conexión con la fuente remota</div>
              <div className="error-desc">{error.message}</div>
            </div>
          </div>

          <div className="error-actions">
            <button
              type="button"
              className="btn-editorial btn-editorial-outline"
              onClick={onRetry}
              title="Volver a intentar la petición"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              <span>Reintentar</span>
            </button>
            <button
              type="button"
              className="btn-editorial btn-editorial-primary"
              onClick={onOpenSourceSettings}
            >
              Cambiar Fuente
            </button>
          </div>
        </div>
      )}

      {!error && isFallback && (
        <div
          className="error-banner-card"
          style={{
            backgroundColor: 'var(--accent-gold-bg)',
            borderColor: 'rgba(179, 134, 54, 0.3)',
          }}
        >
          <div className="error-banner-content">
            <svg
              className="error-icon"
              style={{ color: 'var(--accent-gold)' }}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <div>
              <div className="error-title">Modo de Respaldo Activo ({fallbackOrigin})</div>
              <div className="error-desc">
                Visualizando datos guardados localmente para garantizar la continuidad del catálogo.
              </div>
            </div>
          </div>

          <div className="error-actions">
            <button
              type="button"
              className="btn-editorial btn-editorial-outline"
              onClick={onRetry}
            >
              Actualizar Remoto
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

