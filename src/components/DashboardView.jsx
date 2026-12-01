import React, { useState } from 'react'
import { NanayConcientizacionLogo } from './LandingView.jsx'

export function DashboardView({
  articles,
  onOpenCreatePost,
  onOpenEditPost,
  onDeletePost,
  onBackToPublic,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState('articles') // 'articles' | 'settings'
  const [filterStatus, setFilterStatus] = useState('all') // 'all' | 'Publicado' | 'Borrador'
  const [searchTerm, setSearchTerm] = useState('')

  const totalCount = articles.length
  const publishedCount = articles.filter(a => a.status === 'Publicado').length
  const draftCount = articles.filter(a => a.status === 'Borrador').length

  const filtered = articles.filter(a => {
    const matchesStatus = filterStatus === 'all' || a.status === filterStatus
    const q = searchTerm.toLowerCase().trim()
    const matchesSearch = !q || a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
    return matchesStatus && matchesSearch
  })

  return (
    <div className="dashboard-layout-wrapper">
      {/* Barra lateral verde amazónica */}
      <aside className="cms-sidebar-dark">
        <div className="cms-sidebar-brand">
          <NanayConcientizacionLogo size={36} />
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 900, color: '#fff', lineHeight: 1.15 }}>
              CONTAMINACIÓN QUÍMICA
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--c-cyan-light)' }}>
              PANEL CMS // RÍO NANAY
            </div>
          </div>
        </div>

        <div style={{ padding: '20px 12px 10px' }}>
          <button
            type="button"
            className="btn-new-post-sidebar"
            style={{ width: '100%', margin: 0 }}
            onClick={onOpenCreatePost}
          >
            <span>+ Crear nuevo post</span>
          </button>
        </div>

        <nav className="cms-sidebar-nav">
          <button
            type="button"
            className={`cms-nav-button ${activeTab === 'articles' ? 'active' : ''}`}
            onClick={() => setActiveTab('articles')}
          >
            <span>📊</span>
            <span>Dashboard & Artículos</span>
          </button>

          <button
            type="button"
            className={`cms-nav-button ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <span>⚙️</span>
            <span>Configuración</span>
          </button>

          <button
            type="button"
            className="cms-nav-button"
            onClick={onBackToPublic}
            style={{ marginTop: 'auto' }}
          >
            <span>🌐</span>
            <span>Ver sitio público</span>
          </button>

          <button
            type="button"
            className="cms-nav-button"
            onClick={onLogout}
            style={{ color: '#F87171' }}
          >
            <span>🚪</span>
            <span>Cerrar sesión</span>
          </button>
        </nav>
      </aside>

      {/* Área principal del CMS */}
      <main className="cms-main-content-area">
        {activeTab === 'articles' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 14 }}>
              <div>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--c-green-dark)' }}>
                  Gestión de Contenidos del Observatorio
                </h2>
                <p style={{ color: 'var(--c-text-muted)', fontSize: '0.9rem' }}>
                  Publica y edita las investigaciones sobre la contaminación química por minería ilegal en el río Nanay.
                </p>
              </div>

              <button
                type="button"
                className="btn-subscribe-cyan"
                onClick={onOpenCreatePost}
              >
                + Crear nuevo post
              </button>
            </div>

            {/* 3 Métricas del CMS */}
            <div className="cms-top-metrics-grid">
              <div className="cms-metric-box">
                <div className="cms-metric-num">{totalCount}</div>
                <div className="cms-metric-label">Total de Artículos Registrados</div>
              </div>

              <div className="cms-metric-box">
                <div className="cms-metric-num green">{publishedCount}</div>
                <div className="cms-metric-label">Informes Publicados en la Web</div>
              </div>

              <div className="cms-metric-box">
                <div className="cms-metric-num cyan">{draftCount}</div>
                <div className="cms-metric-label">Borradores en Preparación</div>
              </div>
            </div>

            {/* Tabla de gestión */}
            <div className="cms-table-panel">
              <div className="cms-table-header-controls">
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className={`filter-pill-btn ${filterStatus === 'all' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('all')}
                  >
                    Todos ({totalCount})
                  </button>
                  <button
                    type="button"
                    className={`filter-pill-btn ${filterStatus === 'Publicado' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('Publicado')}
                  >
                    Publicados ({publishedCount})
                  </button>
                  <button
                    type="button"
                    className={`filter-pill-btn ${filterStatus === 'Borrador' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('Borrador')}
                  >
                    Borradores ({draftCount})
                  </button>
                </div>

                <div style={{ minWidth: 260 }}>
                  <input
                    type="text"
                    className="form-field-input"
                    placeholder="Buscar por título o categoría..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ padding: '8px 14px', fontSize: '0.86rem' }}
                  />
                </div>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table className="editorial-datatable">
                  <thead>
                    <tr>
                      <th style={{ width: 68 }}>Miniatura</th>
                      <th>Título del Informe</th>
                      <th>Categoría</th>
                      <th>Fecha</th>
                      <th>Estado</th>
                      <th style={{ textAlign: 'right' }}>Acciones Operativas</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <img
                            src={item.image}
                            alt=""
                            style={{ width: 48, height: 40, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                          />
                        </td>
                        <td style={{ fontWeight: 700, color: 'var(--c-green-dark)', maxWidth: 360 }}>
                          {item.title}
                        </td>
                        <td>
                          <span className="card-cat-badge" style={{ position: 'static', display: 'inline-block' }}>
                            {item.category}
                          </span>
                        </td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--c-text-muted)' }}>
                          {item.date}
                        </td>
                        <td>
                          <span className={`badge-status ${item.status === 'Publicado' ? 'publicado' : 'borrador'}`}>
                            {item.status === 'Publicado' ? '✓ Publicado' : '✎ Borrador'}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            type="button"
                            className="filter-pill-btn"
                            style={{ padding: '6px 12px', marginRight: 6, fontSize: '0.8rem' }}
                            onClick={() => onOpenEditPost(item.id)}
                            title="Editar artículo"
                          >
                            ✏ Editar
                          </button>
                          <button
                            type="button"
                            className="filter-pill-btn"
                            style={{ padding: '6px 12px', fontSize: '0.8rem', color: '#DC2626', borderColor: '#FCA5A5' }}
                            onClick={() => onDeletePost(item.id)}
                            title="Borrar artículo"
                          >
                            🗑 Borrar
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan="6" style={{ textAlign: 'center', padding: '48px', color: 'var(--c-text-muted)' }}>
                          No se encontraron artículos con los filtros aplicados.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div style={{ maxWidth: 640, background: '#fff', padding: 36, borderRadius: 'var(--radius-2xl)', border: '1px solid var(--c-border-subtle)' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--c-green-dark)', marginBottom: 20 }}>
              Configuración del Observatorio
            </h3>
            <div className="form-field-group">
              <label className="form-field-label">Nombre del Observatorio</label>
              <input type="text" className="form-field-input" defaultValue="CONTAMINACIÓN QUÍMICA DEL RÍO NANAY // OBSERVATORIO" readOnly />
            </div>
            <div className="form-field-group">
              <label className="form-field-label">Correo Administrador</label>
              <input type="email" className="form-field-input" defaultValue="admin@nanayvivo.pe" readOnly />
            </div>
            <div className="form-field-group">
              <label className="form-field-label">Zona Geográfica Monitoreada</label>
              <input type="text" className="form-field-input" defaultValue="Cuenca del Río Nanay, Maynas, Loreto — Perú" readOnly />
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--c-text-muted)', marginTop: 24 }}>
              Sesión activa para el usuario creador de contenido. Los datos se persisten de forma segura en localStorage.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
