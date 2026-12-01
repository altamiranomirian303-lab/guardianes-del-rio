import React, { useEffect, useRef, useState } from 'react'
import { FALLBACK_IMAGE } from '../services/validator.js'

export function LightboxModal({
  item,
  items,
  onClose,
  onNavigate,
}) {
  const [copied, setCopied] = useState(false)
  const touchStartX = useRef(null)
  const touchEndX = useRef(null)

  const currentIndex = items.findIndex((it) => it.id === item.id)
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex < items.length - 1

  const handlePrev = () => {
    if (hasPrev) onNavigate(items[currentIndex - 1])
  }

  const handleNext = () => {
    if (hasNext) onNavigate(items[currentIndex + 1])
  }

  // Atajos de Teclado
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft') {
        handlePrev()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [currentIndex, items])

  // Gestos Táctiles (Swipe)
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return
    const deltaX = touchStartX.current - touchEndX.current
    const threshold = 50 // mínimo de pixeles para swipe

    if (deltaX > threshold) {
      // Swipe hacia la izquierda -> siguiente
      handleNext()
    } else if (deltaX < -threshold) {
      // Swipe hacia la derecha -> anterior
      handlePrev()
    }

    touchStartX.current = null
    touchEndX.current = null
  }

  const handleCopyHashUrl = () => {
    const hashUrl = `${window.location.origin}${window.location.pathname}#/item/${item.id}`
    navigator.clipboard.writeText(hashUrl).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    })
  }

  const handleImageError = (e) => {
    e.target.onerror = null
    e.target.src = FALLBACK_IMAGE
  }

  return (
    <div
      className="lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de ${item.title}`}
    >
      <div
        className="lightbox-dialog"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Botón de cierre */}
        <button
          type="button"
          className="lightbox-close-btn"
          onClick={onClose}
          aria-label="Cerrar modal"
          title="Cerrar (Escape)"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Etapa Visual / Imagen */}
        <div className="lightbox-image-stage">
          <img
            src={item.image}
            alt={item.title}
            className="lightbox-img-full"
            onError={handleImageError}
          />

          {hasPrev && (
            <button
              type="button"
              className="lightbox-nav-btn prev"
              onClick={handlePrev}
              title="Obra anterior (Flecha Izquierda)"
              aria-label="Obra anterior"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          {hasNext && (
            <button
              type="button"
              className="lightbox-nav-btn next"
              onClick={handleNext}
              title="Obra siguiente (Flecha Derecha)"
              aria-label="Obra siguiente"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}
        </div>

        {/* Panel Editorial de Metadatos */}
        <div className="lightbox-content-panel">
          <div className="lightbox-top-meta">
            <span className="category-pill active" style={{ fontSize: '0.72rem', padding: '4px 12px' }}>
              {item.category}
            </span>
            <span className="lightbox-counter">
              {(currentIndex + 1).toString().padStart(2, '0')} / {items.length.toString().padStart(2, '0')}
            </span>
          </div>

          <h2 className="lightbox-title">{item.title}</h2>

          <div className="lightbox-author-row">
            <span>{item.author}</span>
            <span>•</span>
            <span>{item.year}</span>
          </div>

          <p className="lightbox-desc">{item.description}</p>

          <div className="lightbox-specs-grid">
            <div className="spec-item">
              <span className="spec-name">Técnica / Medio</span>
              <span className="spec-val">{item.medium || 'Fotografía de archivo'}</span>
            </div>
            <div className="spec-item">
              <span className="spec-name">Dimensiones / Formato</span>
              <span className="spec-val">{item.dimensions || 'Variable'}</span>
            </div>
          </div>

          {item.tags && item.tags.length > 0 && (
            <div>
              <div className="spec-name" style={{ marginBottom: '8px' }}>
                Etiquetas Curadas
              </div>
              <div className="lightbox-tags-row">
                {item.tags.map((t, idx) => (
                  <span key={idx} className="tag-pill" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'flex', gap: '10px' }}>
            <button
              type="button"
              className="btn-editorial btn-editorial-outline"
              onClick={handleCopyHashUrl}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
              <span>{copied ? '¡Enlace Copiado!' : 'Copiar Enlace'}</span>
            </button>
            <a
              href={item.image}
              target="_blank"
              rel="noreferrer"
              className="btn-editorial btn-editorial-primary"
              style={{ justifyContent: 'center' }}
            >
              <span>Ver Original ↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

