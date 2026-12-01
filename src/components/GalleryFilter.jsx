import React from 'react'

export function GalleryFilter({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  categoryCounts = {},
  totalResults = 0,
}) {
  return (
    <section className="filter-section" id="catalogo">
      <div className="filter-bar-wrapper">
        {/* Fila de Buscador y Ordenación */}
        <div className="search-row">
          <div className="search-input-wrapper">
            <svg
              className="search-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="search-field"
              placeholder="Buscar por título, autor, etiqueta o técnica..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Buscar en la galería"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => onSearchChange('')}
                title="Limpiar búsqueda"
                aria-label="Limpiar campo de búsqueda"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>

          <div className="sort-select-wrapper">
            <span>ORDENAR POR:</span>
            <select
              className="editorial-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Ordenar galería por"
            >
              <option value="default">Relevancia editorial</option>
              <option value="year-desc">Año (Más reciente)</option>
              <option value="year-asc">Año (Histórico)</option>
              <option value="title-asc">Título (A — Z)</option>
            </select>
          </div>
        </div>

        {/* Fila de Píldoras de Categoría Dinámica */}
        <div className="category-pills-row" role="tablist" aria-label="Filtro por disciplinas">
          {categories.map((cat) => {
            const count = categoryCounts[cat] ?? 0
            const isActive = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`category-pill ${isActive ? 'active' : ''}`}
                onClick={() => onSelectCategory(cat)}
              >
                <span>{cat}</span>
                <span className="category-pill-count">({count})</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

