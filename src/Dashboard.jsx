import { useState, useRef } from 'react'
import { getArticles, saveArticle, deleteArticle, logout, generateId } from './data.js'

/* ---- ICONS ---- */
const icons = {
  dashboard: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  articles: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  settings: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
  logout: 'M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1',
  plus: 'M12 4v16m8-8H4',
  edit: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
  trash: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
  back: 'M10 19l-7-7m0 0l7-7m-7 7h18',
}

const SvgIcon = ({ name, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {name === 'settings'
      ? icons[name].split(' M').map((p, i) => <path key={i} d={i === 0 ? p : 'M' + p} />)
      : <path d={icons[name]} />
    }
  </svg>
)

/* ---- SIDEBAR ---- */
function Sidebar({ view, setView, onLogout }) {
  const items = [
    { key: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { key: 'articles', label: 'Artículos', icon: 'articles' },
    { key: 'settings', label: 'Configuración', icon: 'settings' },
  ]
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        🌿 Nanay Vivo
        <span>Panel de administración</span>
      </div>
      <nav className="sidebar-nav">
        {items.map(item => (
          <div
            key={item.key}
            className={`sidebar-item ${view === item.key ? 'active' : ''}`}
            onClick={() => setView(item.key)}
          >
            <SvgIcon name={item.icon} size={18} />
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
      <div>
        <div className="sidebar-item danger" onClick={onLogout}>
          <SvgIcon name="logout" size={18} />
          <span>Cerrar sesión</span>
        </div>
        <div className="sidebar-footer">admin@nanayvivo.pe</div>
      </div>
    </aside>
  )
}

/* ---- DASHBOARD HOME ---- */
function DashboardHome({ articles, setView, onEdit }) {
  const published = articles.filter(a => a.status === 'publicado').length
  const drafts = articles.filter(a => a.status === 'borrador').length
  const total = articles.length

  return (
    <div className="dash-content">
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-num">{total}</div>
          <div className="metric-label">Total artículos</div>
        </div>
        <div className="metric-card">
          <div className="metric-num" style={{ color: 'var(--green)' }}>{published}</div>
          <div className="metric-label">Publicados</div>
        </div>
        <div className="metric-card">
          <div className="metric-num" style={{ color: 'var(--gold)' }}>{drafts}</div>
          <div className="metric-label">Borradores</div>
        </div>
        <div className="metric-card">
          <div className="metric-num" style={{ color: '#2563eb' }}>6</div>
          <div className="metric-label">Categorías</div>
        </div>
      </div>

      <ArticlesTable articles={articles} setView={setView} onEdit={onEdit} />
    </div>
  )
}

/* ---- ARTICLES TABLE ---- */
function ArticlesTable({ articles, setView, onEdit }) {
  const [localArticles, setLocal] = useState(articles)

  const handleDelete = (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este artículo?')) return
    deleteArticle(id)
    setLocal(getArticles())
    // force re-render parent
    window.dispatchEvent(new Event('articlesUpdated'))
  }

  // Listen for updates
  useState(() => {
    const handler = () => setLocal(getArticles())
    window.addEventListener('articlesUpdated', handler)
    return () => window.removeEventListener('articlesUpdated', handler)
  })

  const catColor = { 'Medio Ambiente': 'badge-green', 'Comunidad': 'badge-gold', 'Investigación': 'badge-blue', 'Proyectos': 'badge-green', 'Noticias': 'badge-gold' }

  return (
    <div className="table-wrap">
      <div className="table-header">
        <h2>📋 Todos los artículos</h2>
        <button className="btn btn-primary btn-sm" onClick={() => setView('new')}>
          <SvgIcon name="plus" size={14} /> Nuevo artículo
        </button>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Categoría</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {localArticles.map(a => (
              <tr key={a.id}>
                <td className="td-title">{a.title}</td>
                <td><span className={`badge ${catColor[a.category] || 'badge-green'}`}>{a.category}</span></td>
                <td>{new Date(a.date).toLocaleDateString('es-PE')}</td>
                <td>
                  <span className={`badge ${a.status === 'publicado' ? 'badge-green' : 'badge-gold'}`}>
                    {a.status === 'publicado' ? '✅ Publicado' : '📝 Borrador'}
                  </span>
                </td>
                <td>
                  <div className="td-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => onEdit(a.id)}>
                      <SvgIcon name="edit" size={13} /> Editar
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a.id)}>
                      <SvgIcon name="trash" size={13} /> Borrar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {localArticles.length === 0 && (
          <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-soft)' }}>
            No hay artículos. Crea el primero.
          </div>
        )}
      </div>
    </div>
  )
}

/* ---- EDITOR ---- */
function Editor({ articleId, onBack }) {
  const existing = articleId ? getArticles().find(a => a.id === articleId) : null
  const [form, setForm] = useState({
    title: existing?.title || '',
    category: existing?.category || 'Medio Ambiente',
    body: existing?.body || '',
    image: existing?.image || '',
    excerpt: existing?.excerpt || '',
    author: existing?.author || 'Equipo Editorial',
    readTime: existing?.readTime || 5,
  })
  const [preview, setPreview] = useState(existing?.image || '')
  const [saved, setSaved] = useState(false)
  const fileRef = useRef()

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleImageFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => { setPreview(ev.target.result); set('image', ev.target.result) }
    reader.readAsDataURL(file)
  }

  const handleSave = (status) => {
    const article = {
      ...existing,
      id: existing?.id || generateId(),
      ...form,
      status,
      date: existing?.date || new Date().toISOString().split('T')[0],
    }
    saveArticle(article)
    window.dispatchEvent(new Event('articlesUpdated'))
    setSaved(status)
    setTimeout(() => setSaved(false), 2000)
  }

  const insertFormat = (tag) => {
    const textarea = document.getElementById('editor-body')
    if (!textarea) return
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const sel = form.body.slice(start, end)
    const tags = { B: ['<strong>', '</strong>'], I: ['<em>', '</em>'], U: ['<u>', '</u>'], H2: ['<h2>', '</h2>'], UL: [`<ul>\n  <li>`, `</li>\n</ul>`], BQ: ['<blockquote>', '</blockquote>'] }
    const [open, close] = tags[tag] || ['', '']
    const next = form.body.slice(0, start) + open + sel + close + form.body.slice(end)
    set('body', next)
  }

  return (
    <div className="dash-content">
      <div className="editor-wrap">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
          <button className="btn btn-outline btn-sm" onClick={onBack}>
            <SvgIcon name="back" size={14} /> Volver al listado
          </button>
          <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--green-dark)' }}>
            {existing ? 'Editar artículo' : 'Nuevo artículo'}
          </h2>
        </div>

        {saved && (
          <div style={{ background: '#e6f4ec', color: 'var(--green)', padding: '12px 16px', borderRadius: 'var(--radius)', marginBottom: 20, fontWeight: 600 }}>
            ✅ {saved === 'publicado' ? 'Artículo publicado correctamente.' : 'Guardado como borrador.'}
          </div>
        )}

        <div className="form-group">
          <label>Título del artículo *</label>
          <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Escribe el título del artículo..." required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          <div className="form-group">
            <label>Categoría</label>
            <select value={form.category} onChange={e => set('category', e.target.value)}>
              {['Medio Ambiente', 'Comunidad', 'Investigación', 'Proyectos', 'Noticias'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Autor</label>
            <input value={form.author} onChange={e => set('author', e.target.value)} />
          </div>
          <div className="form-group">
            <label>Tiempo de lectura (min)</label>
            <input type="number" min={1} max={60} value={form.readTime} onChange={e => set('readTime', parseInt(e.target.value) || 5)} />
          </div>
        </div>

        <div className="form-group">
          <label>Extracto / Resumen</label>
          <textarea rows={2} value={form.excerpt} onChange={e => set('excerpt', e.target.value)} placeholder="Breve descripción que aparecerá en la lista de artículos..." />
        </div>

        <div className="form-group">
          <label>Imagen principal</label>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <input value={form.image} onChange={e => { set('image', e.target.value); setPreview(e.target.value) }} placeholder="URL de la imagen (https://...)" style={{ flex: 1 }} />
            <span style={{ color: 'var(--text-soft)', fontSize: 13 }}>o</span>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => fileRef.current?.click()}>📁 Subir archivo</button>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageFile} />
          </div>
          {preview && <img className="img-preview" src={preview} alt="Vista previa" onError={() => setPreview('')} />}
        </div>

        <div className="form-group">
          <label>Cuerpo del artículo (HTML permitido)</label>
          <div className="editor-toolbar">
            {[['B','<b>Negrita</b>'],['I','<i>Cursiva</i>'],['U','<u>Sub.</u>'],['H2','H2'],['UL','Lista'],['BQ','Cita']].map(([t,l]) => (
              <button key={t} type="button" className="toolbar-btn" onClick={() => insertFormat(t)} title={l}>{l.replace(/<[^>]+>/g,'')}</button>
            ))}
          </div>
          <textarea
            id="editor-body"
            className="editor-textarea"
            value={form.body}
            onChange={e => set('body', e.target.value)}
            placeholder="<p>Escribe el contenido del artículo en HTML...</p>&#10;<h2>Subtítulo</h2>&#10;<p>Párrafo...</p>&#10;<blockquote>Cita destacada</blockquote>"
          />
        </div>

        <div className="editor-actions">
          <button className="btn btn-outline" onClick={onBack}>← Volver al listado</button>
          <button className="btn btn-gold" onClick={() => handleSave('borrador')}>💾 Guardar borrador</button>
          <button className="btn btn-primary" onClick={() => handleSave('publicado')}>🚀 Publicar</button>
        </div>
      </div>
    </div>
  )
}

/* ---- SETTINGS ---- */
function Settings() {
  return (
    <div className="dash-content">
      <div style={{ background: '#fff', borderRadius: 'var(--radius)', padding: 32, boxShadow: 'var(--shadow)', maxWidth: 600 }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--green-dark)', marginBottom: 20 }}>⚙️ Configuración del sitio</h2>
        {[
          { label: 'Nombre del sitio', val: 'Nanay Vivo' },
          { label: 'Descripción', val: 'Plataforma de periodismo de investigación' },
          { label: 'Email de contacto', val: 'contacto@nanayvivo.pe' },
          { label: 'Admin email', val: 'admin@nanayvivo.pe' },
        ].map(f => (
          <div className="form-group" key={f.label}>
            <label>{f.label}</label>
            <input defaultValue={f.val} />
          </div>
        ))}
        <button className="btn btn-primary">Guardar cambios</button>
      </div>
    </div>
  )
}

/* ---- DASHBOARD MAIN ---- */
export default function Dashboard({ onLogout, onGoPublic }) {
  const [view, setView] = useState('dashboard')
  const [editId, setEditId] = useState(null)
  const [articles, setArticles] = useState(() => getArticles())

  // Refresh articles when updated
  const refreshArticles = () => setArticles(getArticles())

  const handleLogout = () => { logout(); onLogout() }

  const handleEdit = (id) => { setEditId(id); setView('editor') }
  const handleNew = () => { setEditId(null); setView('new') }
  const handleBack = () => { setView('articles'); refreshArticles(); setEditId(null) }

  const getTitle = () => {
    if (view === 'dashboard') return 'Dashboard'
    if (view === 'articles') return 'Artículos'
    if (view === 'editor') return 'Editar artículo'
    if (view === 'new') return 'Nuevo artículo'
    if (view === 'settings') return 'Configuración'
    return ''
  }

  return (
    <div className="dashboard-wrap">
      <Sidebar
        view={view.startsWith('editor') || view === 'new' ? 'articles' : view}
        setView={(v) => { setView(v); refreshArticles() }}
        onLogout={handleLogout}
      />
      <div className="dash-main">
        <div className="dash-header">
          <h1>{getTitle()}</h1>
          <div style={{ display: 'flex', gap: 10 }}>
            {(view === 'articles' || view === 'dashboard') && (
              <button className="btn btn-primary btn-sm" onClick={handleNew}>
                <SvgIcon name="plus" size={14} /> Crear nuevo post
              </button>
            )}
            <button className="btn btn-outline btn-sm" onClick={onGoPublic}>🌐 Ver sitio público</button>
          </div>
        </div>

        {view === 'dashboard' && <DashboardHome articles={articles} setView={(v) => { setView(v); refreshArticles() }} onEdit={handleEdit} />}
        {view === 'articles' && (
          <div className="dash-content">
            <ArticlesTable articles={articles} setView={(v) => { setView(v); refreshArticles() }} onEdit={handleEdit} />
          </div>
        )}
        {(view === 'editor' || view === 'new') && (
          <Editor articleId={editId} onBack={handleBack} />
        )}
        {view === 'settings' && <Settings />}
      </div>
    </div>
  )
}

