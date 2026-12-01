import React from 'react'

export function Header({
  theme,
  onToggleTheme,
  sourceMode,
  dataSourceLabel,
  isFetching,
  hasError,
  onOpenCms,
  onOpenSourceSettings,
}) {
  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Marca / Logotipo Editorial */}
        <div className="brand-wrapper">
          <a href="#/" className="brand-link" aria-label="Inicio Atelier">
            <span className="brand-title">Atelier</span>
            <span className="brand-subtitle">Archivo Editorial // Vol. IV</span>
          </a>

          {/* Badge interactivo de origen de datos */}
          <button
            type="button"
            className="data-source-pill"
            onClick={onOpenSourceSettings}
            title="Clic para configurar la fuente de datos (API REST / JSON)"
            aria-label="Configuración de fuente de datos"
          >
            <span
              className={`status-indicator-dot ${
                hasError ? 'danger' : sourceMode === 'local' ? 'warning' : ''
              } ${isFetching ? 'pulse' : ''}`}
            />
            <span>{isFetching ? 'Consultando...' : dataSourceLabel}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>

        {/* Navegación y Acciones */}
        <div className="header-actions">
          {/* Enlaces de Hash */}
          <nav className="header-nav" aria-label="Navegación principal">
            <a href="#/gallery" className="nav-link">
              Galería
            </a>
            <a href="#/about" className="nav-link">
              Manifiesto
            </a>
          </nav>

          {/* Botón de Ajustes de Fuente */}
          <button
            type="button"
            className="icon-btn"
            onClick={onOpenSourceSettings}
            title="Ajustes de API / JSON Remoto"
            aria-label="Ajustes de fuente de datos"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6" />
            </svg>
          </button>

          {/* Selector de Modo Claro / Oscuro */}
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            aria-label="Alternar tema visual"
          >
            {theme === 'dark' ? (
              // Icono de Sol
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              // Icono de Luna
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Botón Gestor CMS */}
          <button
            type="button"
            className="btn-editorial btn-editorial-primary"
            onClick={onOpenCms}
            aria-label="Abrir panel CMS de gestión de imágenes"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            <span>CMS Gestor</span>
          </button>
        </div>
      </div>
    </header>
  )
}

