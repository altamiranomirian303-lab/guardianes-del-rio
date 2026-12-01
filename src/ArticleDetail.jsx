import { useState } from 'react'
import { getArticleById } from './data.js'

function CategoryBadge({ cat }) {
  const map = { 'Medio Ambiente': 'badge-green', 'Comunidad': 'badge-gold', 'Investigación': 'badge-blue', 'Proyectos': 'badge-green', 'Noticias': 'badge-gold' }
  return <span className={`badge ${map[cat] || 'badge-green'}`}>{cat}</span>
}

function ShareRow({ article }) {
  const [copied, setCopied] = useState(false)
  const url = window.location.href
  const text = encodeURIComponent(`${article.title} – Nanay Vivo`)

  const copyLink = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  return (
    <div className="article-share">
      <h3>Comparte este informe</h3>
      <div className="share-row">
        <a href={`https://wa.me/?text=${text}%20${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" className="share-btn share-wa">
          📱 WhatsApp
        </a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" className="share-btn share-fb">
          📘 Facebook
        </a>
        <a href={`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" className="share-btn share-x">
          𝕏 Twitter/X
        </a>
        <button className="share-btn share-copy" onClick={copyLink}>
          🔗 Copiar enlace
        </button>
      </div>
      {copied && <div className="copy-toast">✅ Enlace copiado al portapapeles</div>}
    </div>
  )
}

export default function ArticleDetail({ id, onBack }) {
  const article = getArticleById(id)

  if (!article) {
    return (
      <div style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>😕</div>
        <h2 style={{ color: 'var(--green-dark)', marginBottom: 12 }}>Artículo no encontrado</h2>
        <button className="btn btn-primary" onClick={onBack}>← Volver al inicio</button>
      </div>
    )
  }

  return (
    <>
      {/* Hero cabecera */}
      <section className="article-hero">
        <div className="container">
          <div
            className="article-breadcrumb"
            onClick={onBack}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onBack()}
          >
            ← Volver a todas las publicaciones
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
            <CategoryBadge cat={article.category} />
            <span style={{ opacity: .6, fontSize: 13 }}>
              {new Date(article.date).toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric' })}
            </span>
            <span style={{ opacity: .6, fontSize: 13 }}>⏱ {article.readTime} min de lectura</span>
          </div>
          <h1 className="article-hero-title" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.5rem, 4vw, 2.4rem)', fontWeight: 900, lineHeight: 1.25, marginBottom: 20 }}>
            {article.title}
          </h1>
          <div className="article-meta-row">
            <span>✍️ {article.author}</span>
            <span>📅 {new Date(article.date).toLocaleDateString('es-PE', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}</span>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="article-body-wrap">
        {/* Imagen principal */}
        {article.image && (
          <img
            className="article-main-img"
            src={article.image}
            alt={article.title}
          />
        )}

        {/* Extracto destacado */}
        {article.excerpt && (
          <blockquote style={{ borderLeft: '4px solid var(--gold)', background: '#fffbf2', padding: '16px 20px', marginBottom: 32, borderRadius: '0 var(--radius) var(--radius) 0', fontStyle: 'italic', color: 'var(--text-soft)', fontFamily: 'var(--font-serif)' }}>
            {article.excerpt}
          </blockquote>
        )}

        {/* Cuerpo del artículo */}
        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: article.body || '<p>Contenido no disponible.</p>' }}
        />

        {/* Compartir */}
        <ShareRow article={article} />

        {/* Volver */}
        <div style={{ marginTop: 32 }}>
          <button className="btn btn-outline" onClick={onBack}>← Volver al inicio</button>
        </div>
      </div>
    </>
  )
}

