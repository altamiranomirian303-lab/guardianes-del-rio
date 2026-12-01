import React, { useState } from 'react'
import { NanayConcientizacionLogo } from './LandingView.jsx'
import { getTranslation } from '../i18n/translations.js'

export function PublishPortalView({
  user,
  articles = [],
  customBulletins = [],
  onSaveBulletin,
  onSaveArticle,
  onBackToPublic,
  onLogout,
  t: propT,
}) {
  const t = propT || getTranslation('es')
  const p = t.publishPortal

  const [activeTab, setActiveTab] = useState('bulletin') // 'bulletin' | 'article'

  // Estado para Boletín en "BOLETÍN MENSUAL DE CONCIENTIZACIÓN"
  const [bulType, setBulType] = useState('boletin')
  const [bulTitle, setBulTitle] = useState('')
  const [bulDesc, setBulDesc] = useState('')
  const [bulImage, setBulImage] = useState('/curso-mineria-ilegal.jpg')
  const [bulSuccess, setBulSuccess] = useState(false)

  // Estado para Artículo de Periodismo en la Web
  const [artTitle, setArtTitle] = useState('')
  const [artCategory, setArtCategory] = useState('Noticia')
  const [artAuthor, setArtAuthor] = useState(user?.name || 'Periodista Ciudadano')
  const [artContent, setArtContent] = useState('')
  const [artImage, setArtImage] = useState('/curso-monitoreo-agua.jpg')
  const [artSuccess, setArtSuccess] = useState(false)

  const handlePublishBulletin = (e) => {
    e.preventDefault()
    if (!bulTitle.trim() || !bulDesc.trim()) return

    const newBulletin = {
      id: `bul-${Date.now()}`,
      type: bulType,
      tag: p.bulletinTypes[bulType] || '📰 Boletín Periodístico',
      date: new Date().toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }),
      title: bulTitle.trim(),
      desc: bulDesc.trim(),
      image: bulImage,
      author: user?.name || 'Redacción Nanay',
    }

    onSaveBulletin(newBulletin)
    setBulSuccess(true)
    setBulTitle('')
    setBulDesc('')
    setTimeout(() => setBulSuccess(false), 5000)
  }

  const handlePublishArticle = (e) => {
    e.preventDefault()
    if (!artTitle.trim() || !artContent.trim()) return

    const newArticle = {
      id: `jour-${Date.now()}`,
      title: artTitle.trim(),
      category: artCategory,
      author: artAuthor.trim() || 'Periodismo Nanay',
      date: new Date().toISOString().slice(0, 10),
      readTime: 4,
      image: artImage,
      excerpt: artContent.trim().slice(0, 160),
      content: artContent.trim(),
      status: 'Publicado',
    }

    onSaveArticle(newArticle)
    setArtSuccess(true)
    setArtTitle('')
    setArtContent('')
    setTimeout(() => setArtSuccess(false), 5000)
  }

  return (
    <div className="publish-portal-screen">
      <div className="publish-portal-card">
        {/* Cabecera */}
        <div className="publish-portal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <NanayConcientizacionLogo size={50} />
            <div>
              <span className="publish-badge-pill">{p.badge}</span>
              <h1 className="publish-main-title">{p.title}</h1>
              <p className="publish-subtitle">{p.subtitle}</p>
            </div>
          </div>

          <div className="publish-header-actions">
            <button type="button" className="btn-publish-back" onClick={onBackToPublic}>
              {p.backToWeb}
            </button>
            <button type="button" className="btn-publish-logout" onClick={onLogout}>
              {p.logout}
            </button>
          </div>
        </div>

        {/* Pestañas exclusivas: Boletines vs Artículos de Periodismo */}
        <div className="publish-tabs-row">
          <button
            type="button"
            className={`publish-tab-btn ${activeTab === 'bulletin' ? 'active' : ''}`}
            onClick={() => setActiveTab('bulletin')}
          >
            {p.tabBulletin}
          </button>
          <button
            type="button"
            className={`publish-tab-btn ${activeTab === 'article' ? 'active' : ''}`}
            onClick={() => setActiveTab('article')}
          >
            {p.tabArticle}
          </button>
        </div>

        {/* Formulario 1: Publicar Boletín en "BOLETÍN MENSUAL DE CONCIENTIZACIÓN" */}
        {activeTab === 'bulletin' ? (
          <form onSubmit={handlePublishBulletin} className="publish-form-box">
            {bulSuccess && <div className="publish-success-banner">{p.successBulletin}</div>}

            <div className="form-field-group">
              <label className="form-field-label">{p.bulletinTypeLabel}</label>
              <select
                className="form-field-input"
                value={bulType}
                onChange={(e) => setBulType(e.target.value)}
              >
                <option value="boletin">{p.bulletinTypes.boletin}</option>
                <option value="satelital">{p.bulletinTypes.satelital}</option>
                <option value="comunidad">{p.bulletinTypes.comunidad}</option>
              </select>
            </div>

            <div className="form-field-group">
              <label className="form-field-label">{p.titleLabel}</label>
              <input
                type="text"
                className="form-field-input"
                placeholder="Ej. Alerta de monitoreo ciudadano en Santa María del Nanay"
                value={bulTitle}
                onChange={(e) => setBulTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-field-group">
              <label className="form-field-label">{p.imageLabel}</label>
              <select
                className="form-field-input"
                value={bulImage}
                onChange={(e) => setBulImage(e.target.value)}
              >
                <option value="/curso-mineria-ilegal.jpg">Dragas de Minería Ilegal</option>
                <option value="/curso-monitoreo-agua.jpg">Monitoreo de Aguas del Río Nanay</option>
                <option value="/curso-voluntarios-rio.jpg">Voluntarios Limpiando el Río</option>
                <option value="/mapa-satelital-nuevo.jpg">Imagen Satelital de la Cuenca</option>
                <option value="/fondo-animales-selva.jpg">Río Nanay Limpio y Fauna</option>
              </select>
            </div>

            <div className="form-field-group">
              <label className="form-field-label">{p.descLabel}</label>
              <textarea
                rows="4"
                className="form-field-textarea"
                placeholder="Redacta la información para la ventana de BOLETÍN MENSUAL DE CONCIENTIZACIÓN..."
                value={bulDesc}
                onChange={(e) => setBulDesc(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-submit-main">
              {p.publishBulletinBtn}
            </button>
          </form>
        ) : (
          /* Formulario 2: Publicar Artículo de Periodismo en la Web */
          <form onSubmit={handlePublishArticle} className="publish-form-box">
            {artSuccess && <div className="publish-success-banner">{p.successArticle}</div>}

            <div className="form-field-group">
              <label className="form-field-label">{p.titleLabel}</label>
              <input
                type="text"
                className="form-field-input"
                placeholder="Ej. Crónica desde el Alto Nanay: el impacto del mercurio en las comunidades"
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
              <div className="form-field-group">
                <label className="form-field-label">{p.categoryLabel}</label>
                <select
                  className="form-field-input"
                  value={artCategory}
                  onChange={(e) => setArtCategory(e.target.value)}
                >
                  <option value="Noticia">Noticia</option>
                  <option value="Investigación">Investigación</option>
                  <option value="Informe">Informe</option>
                  <option value="Comunidad">Comunidad</option>
                  <option value="Medio Ambiente">Medio Ambiente</option>
                </select>
              </div>

              <div className="form-field-group">
                <label className="form-field-label">{p.authorLabel}</label>
                <input
                  type="text"
                  className="form-field-input"
                  value={artAuthor}
                  onChange={(e) => setArtAuthor(e.target.value)}
                  required
                />
              </div>

              <div className="form-field-group">
                <label className="form-field-label">{p.imageLabel}</label>
                <select
                  className="form-field-input"
                  value={artImage}
                  onChange={(e) => setArtImage(e.target.value)}
                >
                  <option value="/curso-monitoreo-agua.jpg">Monitoreo de Aguas</option>
                  <option value="/curso-mineria-ilegal.jpg">Minería Ilegal en el Río</option>
                  <option value="/thumb-draga-sunset.jpg">Atardecer en Zona Minera</option>
                  <option value="/curso-voluntarios-rio.jpg">Voluntarios en el Nanay</option>
                  <option value="/fondo-animales-selva.jpg">Selva y Fauna Amazónica</option>
                </select>
              </div>
            </div>

            <div className="form-field-group">
              <label className="form-field-label">{p.descLabel}</label>
              <textarea
                rows="5"
                className="form-field-textarea"
                placeholder="Escribe aquí el artículo periodístico completo que se publicará en la página web..."
                value={artContent}
                onChange={(e) => setArtContent(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-submit-main">
              {p.publishArticleBtn}
            </button>
          </form>
        )}

        {/* Lista de Publicaciones Recientes */}
        <div className="publish-recent-section">
          <h3 className="publish-recent-heading">{p.recentTitle}</h3>
          <div className="publish-recent-grid">
            {customBulletins.map((b) => (
              <div key={b.id} className="publish-recent-item">
                <span className="recent-tag">{b.tag}</span>
                <strong>{b.title}</strong>
                <small>{b.date}</small>
              </div>
            ))}
            {articles.slice(0, 4).map((a) => (
              <div key={a.id} className="publish-recent-item">
                <span className="recent-tag">📰 {a.category}</span>
                <strong>{a.title}</strong>
                <small>{a.author}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

