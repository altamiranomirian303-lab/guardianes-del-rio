import React, { useState } from 'react'
import { NatureIcon } from './NatureIcons.jsx'

export function ArticleDetailView({
  article,
  allArticles,
  onBack,
  onSelectArticle,
}) {
  const [copied, setCopied] = useState(false)

  if (!article) {
    return (
      <div className="article-detail-page" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2>Artículo no encontrado</h2>
        <button type="button" className="btn-back-flow" onClick={onBack} style={{ marginTop: 20 }}>
          ← Volver a Informes
        </button>
      </div>
    )
  }

  const currentUrl = typeof window !== 'undefined' ? window.location.href : ''
  const shareText = encodeURIComponent(`${article.title} — Observatorio Nanay Vivo`)

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    })
  }

  // Artículos relacionados (excluyendo el actual)
  const relatedArticles = allArticles
    .filter((a) => String(a.id) !== String(article.id) && a.status === 'Publicado')
    .slice(0, 3)

  const heroBgByArticleId = {
    '1': '/fondo-investigaciones-clean.jpg',
    '2': '/thumb-draga-sunset.jpg',
    '3': '/hero-fondo-nanay.jpg',
  }
  const headerBgImage = heroBgByArticleId[String(article.id)] || article.image || '/hero-fondo-nanay.jpg'

  return (
    <article className="article-detail-page">
      {/* Cabecera Editorial y Retorno */}
      <div
        className="article-header-hero"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(6, 26, 18, 0.36) 0%, rgba(4, 18, 12, 0.56) 100%), url(${headerBgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container">
          <button type="button" className="btn-back-flow" onClick={onBack}>
            <span>← Volver a todos los informes</span>
          </button>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
            <span className="card-cat-badge" style={{ position: 'static' }}>
              {article.category}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--c-amber-gold)' }}>
              Lectura de {article.readTime} min
            </span>
          </div>

          <h1 className="article-hero-title">{article.title}</h1>

          <div className="article-hero-meta-bar">
            <span>{article.author} {article.authorRole ? `(${article.authorRole})` : ''}</span>
            <span>•</span>
            <span>{new Date(article.date).toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Contenido Enriquecido */}
      <div className="article-content-container">
        {/* Imagen principal de evidencia */}
        <div className="article-main-feature-img">
          <img src={article.image} alt={article.title} />
        </div>
        {article.imageCaption && (
          <div className="article-img-caption">
            {article.imageCaption}
          </div>
        )}

        {/* Recuadro de coordenadas y zona afectada */}
        <div className="article-coordinates-card">
          <div className="coord-info-block">
            <div className="coord-icon-box"><NatureIcon type="leaf" size={22} /></div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--c-amber-alert)', fontWeight: 700, textTransform: 'uppercase' }}>
                ZONA DE IMPACTO GEORREFERENCIADA
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--c-amazon-dark)', marginTop: 2 }}>
                {article.affectedZone || 'Cuenca del Río Nanay'}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--c-text-muted)', marginTop: 4 }}>
                {article.coordinates || 'Coordenadas en proceso de verificación'}
              </div>
            </div>
          </div>

          {article.threatLevel && (
            <div style={{ padding: '6px 14px', borderRadius: 'var(--radius-full)', background: 'var(--c-amber-light)', color: 'var(--c-amber-alert)', fontWeight: 800, fontSize: '0.82rem' }}>
              Nivel: {article.threatLevel}
            </div>
          )}
        </div>

        {/* Cuerpo de texto enriquecido en tipografía serif */}
        <div
          className="article-editorial-body"
          dangerouslySetInnerHTML={{ __html: article.body || `<p>${article.excerpt}</p>` }}
        />

        {/* Tira de Compartir */}
        <div className="article-share-strip">
          <div className="share-strip-title">
            Comparte esta investigación en defensa del agua:
          </div>
          <div className="share-buttons-group">
            <a
              href={`https://wa.me/?text=${shareText}%20${encodeURIComponent(currentUrl)}`}
              target="_blank"
              rel="noreferrer"
              className="share-pill-btn share-wa"
            >
              WhatsApp
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
              target="_blank"
              rel="noreferrer"
              className="share-pill-btn share-fb"
            >
              Facebook
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(currentUrl)}`}
              target="_blank"
              rel="noreferrer"
              className="share-pill-btn share-x"
            >
              X / Twitter
            </a>
            <button
              type="button"
              className="share-pill-btn share-copy"
              onClick={handleCopyLink}
            >
              {copied ? '✓ Enlace Copiado' : '🔗 Copiar Enlace'}
            </button>
          </div>
        </div>

        {/* Artículos relacionados */}
        {relatedArticles.length > 0 && (
          <div style={{ marginTop: 48 }}>
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--c-amazon-dark)', marginBottom: 24 }}>
              Otras Investigaciones Relevantes
            </h3>
            <div className="articles-grid">
              {relatedArticles.map((rel) => (
                <div
                  key={rel.id}
                  className="article-card-editorial"
                  onClick={() => onSelectArticle(rel.id)}
                >
                  <div className="article-card-img-wrap">
                    <img src={rel.image} alt={rel.title} className="article-card-img" />
                    <span className="card-cat-badge">{rel.category}</span>
                  </div>
                  <div className="article-card-body">
                    <h4 className="article-card-title" style={{ fontSize: '1.05rem' }}>{rel.title}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--c-amber-alert)', fontWeight: 700, marginTop: 'auto' }}>
                      Leer artículo →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginTop: 48, textAlign: 'center' }}>
          <button type="button" className="btn-back-flow" onClick={onBack} style={{ background: 'var(--c-jungle-dark)' }}>
            ← Volver a la página principal
          </button>
        </div>
      </div>
    </article>
  )
}

