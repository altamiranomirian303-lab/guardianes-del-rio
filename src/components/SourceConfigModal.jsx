import React, { useState } from 'react'
import { fetchGalleryResource } from '../services/api.js'

export function SourceConfigModal({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  onRefreshRemote,
}) {
  const [mode, setMode] = useState(config.mode || 'remote')
  const [url, setUrl] = useState(config.url || '/data/gallery.json')
  const [timeoutMs, setTimeoutMs] = useState(config.timeoutMs || 7000)
  const [testResult, setTestResult] = useState(null)
  const [isTesting, setIsTesting] = useState(false)

  if (!isOpen) return null

  const handleTestConnection = async () => {
    setIsTesting(true)
    setTestResult(null)
    try {
      const res = await fetchGalleryResource(url, { timeoutMs })
      setTestResult({
        success: true,
        durationMs: res.durationMs,
        itemsCount: res.data.length,
        version: res.meta.version,
        name: res.meta.name,
      })
    } catch (err) {
      setTestResult({
        success: false,
        error: err.message,
        code: err.code || 'ERROR',
        durationMs: err.durationMs || 0,
      })
    } finally {
      setIsTesting(false)
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    onSaveConfig({
      mode,
      url: url.trim(),
      timeoutMs: Number(timeoutMs) || 7000,
      autoFallback: true,
    })
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="cms-modal-dialog"
        style={{ maxWidth: '640px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <div className="modal-header-title">Fuente de Datos Asíncrona</div>
            <div className="modal-header-subtitle">// API REST & Archivo JSON Externo</div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSave}>
          <div className="cms-modal-body">
            {/* Selector de Modo */}
            <div className="form-group">
              <label className="form-label">Modo Operativo de Datos</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <button
                  type="button"
                  className={`btn-editorial ${
                    mode === 'remote' ? 'btn-editorial-primary' : 'btn-editorial-outline'
                  }`}
                  style={{ justifyContent: 'center' }}
                  onClick={() => setMode('remote')}
                >
                  🌐 Remoto (API / JSON)
                </button>
                <button
                  type="button"
                  className={`btn-editorial ${
                    mode === 'local' ? 'btn-editorial-primary' : 'btn-editorial-outline'
                  }`}
                  style={{ justifyContent: 'center' }}
                  onClick={() => setMode('local')}
                >
                  💾 Local (CMS / Drafts)
                </button>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                {mode === 'remote'
                  ? 'Obtiene dinámicamente los datos mediante peticiones fetch con soporte de timeout y respaldo.'
                  : 'Carga y persiste los cambios directamente en el navegador (localStorage / CMS).'}
              </p>
            </div>

            {/* URL de Endpoint o Archivo JSON */}
            <div className="form-group">
              <label className="form-label">URL del Endpoint o Archivo JSON</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="Ej. /data/gallery.json o https://api.ejemplo.com/v1/gallery"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                <button
                  type="button"
                  className="btn-editorial btn-editorial-outline"
                  style={{ fontSize: '0.72rem', padding: '4px 8px' }}
                  onClick={() => setUrl('/data/gallery.json')}
                >
                  Predefinido: /data/gallery.json
                </button>
              </div>
            </div>

            {/* Timeout */}
            <div className="form-group">
              <label className="form-label">Tiempo de Espera Máximo (Timeout en ms)</label>
              <input
                type="number"
                min="1000"
                max="30000"
                step="500"
                className="form-input"
                value={timeoutMs}
                onChange={(e) => setTimeoutMs(e.target.value)}
              />
            </div>

            {/* Prueba de Conexión en Vivo */}
            <div style={{ marginTop: '20px', padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-xs)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Diagnóstico de Conectividad</span>
                <button
                  type="button"
                  className="btn-editorial btn-editorial-outline"
                  style={{ fontSize: '0.78rem' }}
                  onClick={handleTestConnection}
                  disabled={isTesting}
                >
                  {isTesting ? 'Probando...' : 'Probar Conexión'}
                </button>
              </div>

              {testResult && (
                <div style={{ marginTop: '12px', fontSize: '0.82rem' }}>
                  {testResult.success ? (
                    <div style={{ color: 'var(--accent-success)' }}>
                      ✓ Conexión exitosa ({testResult.durationMs}ms) — Se recibieron{' '}
                      <strong>{testResult.itemsCount} obras</strong> del archivo "{testResult.name}".
                    </div>
                  ) : (
                    <div style={{ color: 'var(--accent-danger)' }}>
                      ✕ Error ({testResult.code}): {testResult.error}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn-editorial btn-editorial-outline"
              onClick={() => {
                onRefreshRemote()
                onClose()
              }}
            >
              🔄 Sincronizar Ahora
            </button>

            <button type="submit" className="btn-editorial btn-editorial-primary">
              Guardar Configuración
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

