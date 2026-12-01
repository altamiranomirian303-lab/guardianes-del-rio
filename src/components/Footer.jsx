import React from 'react'

export function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="footer-inner">
        <div>
          <div className="brand-title" style={{ fontSize: '1.4rem', marginBottom: '8px' }}>
            Atelier
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '420px', lineHeight: 1.6 }}>
            Archivo editorial independiente de fotografía, diseño contemporáneo, artes aplicadas y
            arquitectura del paisaje. Desarrollado con tecnología web moderna sin dependencias pesadas.
          </p>
        </div>

        <div>
          <div className="spec-name" style={{ marginBottom: '12px', fontWeight: 600 }}>
            Secciones
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
            <li>
              <a href="#/gallery" style={{ color: 'var(--text-secondary)' }}>
                Catálogo de Obras
              </a>
            </li>
            <li>
              <a href="#/about" style={{ color: 'var(--text-secondary)' }}>
                Manifiesto Editorial
              </a>
            </li>
            <li>
              <a href="#/cms" style={{ color: 'var(--text-secondary)' }}>
                Gestor CMS
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="spec-name" style={{ marginBottom: '12px', fontWeight: 600 }}>
            Especificaciones Técnicas
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span>• React 19 + Vite</span>
            <span>• Interfaz Editorial Minimalista</span>
            <span>• Fetch Asíncrono + AbortController</span>
            <span>• Respaldo LocalStorage & JSON</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 ATELIER ARCHIVE. TODOS LOS DERECHOS RESERVADOS.</span>
        <span>EDICIÓN LOCAL — HTTP://LOCALHOST:5173/#</span>
      </div>
    </footer>
  )
}

