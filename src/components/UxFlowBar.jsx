import React from 'react'

/**
 * Barra superior de flujo UX interactiva con flechas de flujo obligatorias
 * Conecta:
 * 1. Landing → 2. Detalle (Flujo Lector)
 * 1. Landing → 3. Login → 4. Dashboard → 5. Editor (Flujo Administrador)
 */
export function UxFlowBar({ activeFrame, onNavigateFrame, currentArticleId }) {
  return (
    <div className="ux-flow-header" role="navigation" aria-label="Flujo de Navegación UX del Observatorio">
      <div className="ux-flow-container">
        <div className="ux-flow-title">
          <span>💧 FLUJO UX // CONTAMINACIÓN QUÍMICA RÍO NANAY</span>
        </div>

        <div className="ux-flow-streams">
          {/* Flujo Lector */}
          <div className="ux-stream-group">
            <span className="ux-stream-tag">Lector:</span>
            <button
              type="button"
              className={`ux-flow-step ${activeFrame === 'landing' ? 'active' : ''}`}
              onClick={() => onNavigateFrame('landing')}
              title="Frame 1: Landing Page Pública"
            >
              1. Landing
            </button>
            <span className="ux-flow-arrow">→</span>
            <button
              type="button"
              className={`ux-flow-step ${activeFrame === 'detail' ? 'active' : ''}`}
              onClick={() => onNavigateFrame('detail', currentArticleId || '1')}
              title="Frame 2: Vista de Detalle de Artículo"
            >
              2. Detalle
            </button>
          </div>

          {/* Flujo Administrador */}
          <div className="ux-stream-group">
            <span className="ux-stream-tag">Admin:</span>
            <button
              type="button"
              className={`ux-flow-step ${activeFrame === 'landing' ? 'active' : ''}`}
              onClick={() => onNavigateFrame('landing')}
            >
              1. Landing
            </button>
            <span className="ux-flow-arrow">→</span>
            <button
              type="button"
              className={`ux-flow-step ${activeFrame === 'login' ? 'active' : ''}`}
              onClick={() => onNavigateFrame('login')}
              title="Frame 3: Login de Administrador"
            >
              3. Login
            </button>
            <span className="ux-flow-arrow">→</span>
            <button
              type="button"
              className={`ux-flow-step ${activeFrame === 'dashboard' ? 'active' : ''}`}
              onClick={() => onNavigateFrame('dashboard')}
              title="Frame 4: Dashboard CMS"
            >
              4. Dashboard
            </button>
            <span className="ux-flow-arrow">→</span>
            <button
              type="button"
              className={`ux-flow-step ${activeFrame === 'editor' ? 'active' : ''}`}
              onClick={() => onNavigateFrame('editor')}
              title="Frame 5: Editor de Contenido CMS"
            >
              5. Editor
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
