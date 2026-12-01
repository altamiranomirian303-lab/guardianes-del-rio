import React from 'react'

export function EditorialHero({ totalItems = 0, categoriesCount = 0 }) {
  return (
    <section className="editorial-hero" id="manifiesto">
      <div className="hero-meta-row">
        <span>EDICIÓN NOVIEMBRE 2026 // N.° 09</span>
        <span>ARCHIVO DE INVESTIGACIÓN VISUAL</span>
      </div>

      <h1 className="hero-headline">
        La materia del <em>silencio</em>, forma y espacio.
      </h1>

      <div className="hero-footer-grid">
        <p className="hero-lead-text">
          Una plataforma de curaduría independiente dedicada a documentar las intersecciones entre
          la arquitectura brutalista, la botánica endémica y las artes esculturales contemporáneas.
          Diseñado bajo una rigurosa cuadrícula editorial y tipografía de precisión.
        </p>

        <div className="hero-stats-panel">
          <div className="stat-item">
            <span className="stat-number">{totalItems.toString().padStart(2, '0')}</span>
            <span className="stat-label">Piezas en Catálogo</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{categoriesCount.toString().padStart(2, '0')}</span>
            <span className="stat-label">Disciplinas</span>
          </div>
        </div>
      </div>
    </section>
  )
}

