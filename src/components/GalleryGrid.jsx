import React, { useEffect, useRef } from 'react'
import { FALLBACK_IMAGE } from '../services/validator.js'

function CardItem({ item, onSelectCard, index }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return

    // Respetar preferencia de reducción de movimiento
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      el.classList.add('revealed')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('revealed')
            observer.unobserve(el)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleImageError = (e) => {
    e.target.onerror = null
    e.target.src = FALLBACK_IMAGE
  }

  return (
    <article
      ref={cardRef}
      className="gallery-card"
      onClick={() => onSelectCard(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelectCard(item)
        }
      }}
      aria-label={`Ver detalles de ${item.title}`}
    >
      <div className="card-image-box">
        <img
          src={item.image}
          alt={item.title}
          className="card-img"
          loading="lazy"
          onError={handleImageError}
        />
        <span className="card-badge-overlay">{item.category}</span>
      </div>

      <div className="card-content">
        <div className="card-header-meta">
          <span className="card-author">{item.author}</span>
          <span className="card-year">{item.year}</span>
        </div>

        <h3 className="card-title">{item.title}</h3>

        <p className="card-desc">{item.description}</p>

        {item.tags && item.tags.length > 0 && (
          <div className="card-footer-tags">
            {item.tags.slice(0, 3).map((tag, i) => (
              <span key={i} className="tag-pill">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

function EditorialSkeletons() {
  return (
    <>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="skeleton-card" aria-hidden="true">
          <div className="skeleton-img" />
          <div className="skeleton-body">
            <div className="skeleton-line short" />
            <div className="skeleton-line medium" />
            <div className="skeleton-line full" />
          </div>
        </div>
      ))}
    </>
  )
}

export function GalleryGrid({
  items,
  isLoading,
  onSelectCard,
  onResetFilters,
  searchQuery,
  selectedCategory,
}) {
  return (
    <section className="gallery-section" id="obras" aria-label="Catálogo de obras">
      <div className="gallery-grid">
        {isLoading && <EditorialSkeletons />}

        {!isLoading && items.length > 0 && (
          items.map((item, index) => (
            <CardItem
              key={item.id}
              item={item}
              index={index}
              onSelectCard={onSelectCard}
            />
          ))
        )}

        {!isLoading && items.length === 0 && (
          <div className="empty-state-editorial">
            <div className="empty-state-icon">Ø</div>
            <h3 className="empty-state-title">Sin resultados de archivo</h3>
            <p className="empty-state-text">
              No se encontraron piezas que coincidan con la búsqueda{' '}
              {searchQuery ? `"${searchQuery}"` : ''} en la categoría{' '}
              {selectedCategory !== 'Todas' ? `"${selectedCategory}"` : 'seleccionada'}.
            </p>
            <button
              type="button"
              className="btn-editorial btn-editorial-outline"
              onClick={onResetFilters}
            >
              Restablecer Filtros y Búsqueda
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

