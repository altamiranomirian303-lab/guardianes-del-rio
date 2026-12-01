import React, { useState, useRef } from 'react'

export function EditorView({
  editingArticle,
  onSaveArticle,
  onBackToList,
}) {
  const [formData, setFormData] = useState({
    title: editingArticle?.title || '',
    category: editingArticle?.category || 'Informe',
    author: editingArticle?.author || 'Lucía Rengifo',
    authorRole: editingArticle?.authorRole || 'Investigadora Principal',
    readTime: editingArticle?.readTime || 6,
    excerpt: editingArticle?.excerpt || '',
    coordinates: editingArticle?.coordinates || 'Lat: -3.4812 | Lon: -73.3541',
    affectedZone: editingArticle?.affectedZone || 'Cuenca del Río Nanay',
    threatLevel: editingArticle?.threatLevel || 'Crítico',
    image: editingArticle?.image || 'https://images.unsplash.com/photo-1569511166187-97b9b3e8e5e3?auto=format&fit=crop&w=1200&q=80',
    imageCaption: editingArticle?.imageCaption || 'Evidencia fotográfica documentada en la cuenca del Nanay.',
    body: editingArticle?.body || '<p>Escribe aquí el contenido de la investigación...</p>\n<h2>1. Diagnóstico de la zona</h2>\n<p>Detalles documentados en el terreno...</p>\n<blockquote class="pull-quote">\n  "Cita destacada de un líder o científico ambiental..."\n  <cite>— Nombre del declarante</cite>\n</blockquote>'
  })

  const [notification, setNotification] = useState(null)
  const fileInputRef = useRef(null)
  const textareaRef = useRef(null)

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      setFormData(prev => ({ ...prev, image: event.target.result }))
      setNotification({ msg: '✓ Imagen cargada con éxito para vista previa.', type: 'success' })
      setTimeout(() => setNotification(null), 3000)
    }
    reader.readAsDataURL(file)
  }

  const insertTag = (before, after = '') => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const currentText = formData.body
    const selectedText = currentText.substring(start, end)

    const newText = currentText.substring(0, start) + before + selectedText + after + currentText.substring(end)
    setFormData(prev => ({ ...prev, body: newText }))

    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + before.length, end + before.length)
    }, 50)
  }

  const handleSave = (status) => {
    if (!formData.title.trim()) {
      alert('Por favor ingrese el título del artículo.')
      return
    }

    const payload = {
      ...editingArticle,
      id: editingArticle?.id || 'art-' + Date.now().toString(36),
      title: formData.title.trim(),
      category: formData.category,
      author: formData.author.trim() || 'Equipo Nanay Vivo',
      authorRole: formData.authorRole.trim(),
      readTime: Number(formData.readTime) || 5,
      excerpt: formData.excerpt.trim() || formData.title,
      coordinates: formData.coordinates.trim(),
      affectedZone: formData.affectedZone.trim(),
      threatLevel: formData.threatLevel.trim(),
      image: formData.image,
      imageCaption: formData.imageCaption.trim(),
      body: formData.body,
      status: status, // 'Publicado' | 'Borrador'
      date: editingArticle?.date || new Date().toISOString().split('T')[0]
    }

    onSaveArticle(payload)
    setNotification({
      msg: status === 'Publicado' ? '🚀 ¡Artículo publicado con éxito!' : '💾 Borrador guardado correctamente.',
      type: 'success'
    })
    setTimeout(() => {
      onBackToList()
    }, 800)
  }

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '36px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <button
            type="button"
            onClick={onBackToList}
            style={{ color: 'var(--c-jungle-dark)', fontSize: '0.86rem', fontWeight: 700, marginBottom: 8, display: 'inline-block' }}
          >
            ← Volver al listado de artículos
          </button>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--c-amazon-dark)' }}>
            {editingArticle ? 'Editar Artículo / Informe' : 'Crear Nuevo Artículo / Informe'}
          </h2>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            className="filter-pill-btn"
            onClick={() => handleSave('Borrador')}
            style={{ background: 'var(--c-amber-light)', color: 'var(--c-amber-alert)', borderColor: 'var(--c-amber-alert)' }}
          >
            💾 Guardar borrador
          </button>

          <button
            type="button"
            className="btn-subscribe-gold"
            onClick={() => handleSave('Publicado')}
          >
            🚀 Publicar en la Web
          </button>
        </div>
      </div>

      {notification && (
        <div style={{ padding: '14px 20px', borderRadius: 'var(--radius-md)', background: '#DCFCE7', color: '#166534', fontWeight: 700, marginBottom: 24 }}>
          {notification.msg}
        </div>
      )}

      <div style={{ background: '#fff', borderRadius: 'var(--radius-3xl)', padding: 36, border: '1px solid var(--c-border-subtle)', boxShadow: 'var(--shadow-sm)' }}>
        {/* Título */}
        <div className="form-field-group">
          <label className="form-field-label">Título del Informe / Artículo *</label>
          <input
            type="text"
            required
            className="form-field-input"
            placeholder="Ej. Mercurio en el Nanay: La crisis silenciosa que envenena el agua"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            style={{ fontSize: '1.1rem', fontWeight: 700 }}
          />
        </div>

        {/* Categoría, Autor y Tiempo */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          <div className="form-field-group">
            <label className="form-field-label">Categoría</label>
            <select
              className="form-field-input"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option value="Informe">Informe</option>
              <option value="Investigación">Investigación</option>
              <option value="Noticia">Noticia</option>
              <option value="Proyectos">Proyectos</option>
              <option value="Medio Ambiente">Medio Ambiente</option>
              <option value="Comunidad">Comunidad</option>
            </select>
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Autor(a)</label>
            <input
              type="text"
              className="form-field-input"
              placeholder="Nombre del autor"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
            />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Lectura (minutos)</label>
            <input
              type="number"
              min="1"
              max="60"
              className="form-field-input"
              value={formData.readTime}
              onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
            />
          </div>
        </div>

        {/* Extracto breve */}
        <div className="form-field-group">
          <label className="form-field-label">Extracto Breve (Resumen para tarjetas)</label>
          <textarea
            rows="2"
            className="form-field-textarea"
            placeholder="Breve párrafo síntesis que aparecerá en la página principal..."
            value={formData.excerpt}
            onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
          />
        </div>

        {/* Coordenadas y Zona de Impacto */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-field-group">
            <label className="form-field-label">Zona Afectada</label>
            <input
              type="text"
              className="form-field-input"
              placeholder="Ej. Cuenca Alta del Nanay - Pintuyacu"
              value={formData.affectedZone}
              onChange={(e) => setFormData({ ...formData, affectedZone: e.target.value })}
            />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Coordenadas GPS (Lat / Lon)</label>
            <input
              type="text"
              className="form-field-input"
              placeholder="Lat: -3.4812 | Lon: -73.3541"
              value={formData.coordinates}
              onChange={(e) => setFormData({ ...formData, coordinates: e.target.value })}
            />
          </div>
        </div>

        {/* Imagen Principal y Vista Previa */}
        <div className="form-field-group" style={{ marginTop: 8 }}>
          <label className="form-field-label">Imagen Principal de Evidencia</label>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="text"
              className="form-field-input"
              placeholder="https://images.unsplash.com/..."
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              style={{ flex: 1, minWidth: 260 }}
            />
            <button
              type="button"
              className="filter-pill-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              📁 Subir archivo local
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleFileUpload}
            />
          </div>

          <div className="image-live-preview-box">
            {formData.image ? (
              <img
                src={formData.image}
                alt="Vista previa"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1569511166187-97b9b3e8e5e3?auto=format&fit=crop&w=1200&q=80'
                }}
              />
            ) : (
              <span style={{ color: 'var(--c-text-muted)' }}>Sin imagen para previsualizar</span>
            )}
          </div>
        </div>

        <div className="form-field-group">
          <label className="form-field-label">Pie de Foto / Créditos de la Imagen</label>
          <input
            type="text"
            className="form-field-input"
            placeholder="Evidencia fotográfica documentada en el Nanay..."
            value={formData.imageCaption}
            onChange={(e) => setFormData({ ...formData, imageCaption: e.target.value })}
          />
        </div>

        {/* Editor de Texto Enriquecido con Toolbar */}
        <div className="form-field-group" style={{ marginTop: 20 }}>
          <label className="form-field-label">Cuerpo del Artículo (Formato Enriquecido HTML)</label>

          <div className="editor-toolbar-strip">
            <button type="button" className="toolbar-action-btn" onClick={() => insertTag('<strong>', '</strong>')}>
              <strong>B</strong>
            </button>
            <button type="button" className="toolbar-action-btn" onClick={() => insertTag('<em>', '</em>')}>
              <em>I</em>
            </button>
            <button type="button" className="toolbar-action-btn" onClick={() => insertTag('<u>', '</u>')}>
              <u>U</u>
            </button>
            <button type="button" className="toolbar-action-btn" onClick={() => insertTag('<h2>', '</h2>')}>
              H2 Título
            </button>
            <button type="button" className="toolbar-action-btn" onClick={() => insertTag('<ul>\n  <li>', '</li>\n</ul>')}>
              • Lista
            </button>
            <button type="button" className="toolbar-action-btn" onClick={() => insertTag('<blockquote class="pull-quote">\n  "', '"\n  <cite>— Nombre</cite>\n</blockquote>')}>
              ❝ Cita Ámbar
            </button>
            <button type="button" className="toolbar-action-btn" onClick={() => insertTag('<a href="#" target="_blank">', '</a>')}>
              🔗 Enlace
            </button>
            <button type="button" className="toolbar-action-btn" onClick={() => insertTag('<img src="https://images.unsplash.com/photo-1560831815-aa8db6f9dd47?w=1000" alt="Evidencia" style="width:100%; border-radius:14px; margin:20px 0;" />')}>
              + Imagen
            </button>
            <button type="button" className="toolbar-action-btn" onClick={() => insertTag('<div style="background:#0F241D; color:#F59E0B; padding:16px; border-radius:12px; margin:20px 0; font-family:monospace;">📍 Coordenadas de Draga: Lat -3.4812, Lon -73.3541</div>')}>
              + Mapa/Coords
            </button>
          </div>

          <textarea
            ref={textareaRef}
            className="editor-textarea-styled"
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
          />
        </div>

        {/* Botones de Control Inferior */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32, paddingTop: 20, borderTop: '1px solid var(--c-border-subtle)', flexWrap: 'wrap', gap: 12 }}>
          <button
            type="button"
            className="filter-pill-btn"
            onClick={onBackToList}
          >
            ← Volver al listado
          </button>

          <div style={{ display: 'flex', gap: 12 }}>
            <button
              type="button"
              className="filter-pill-btn"
              onClick={() => handleSave('Borrador')}
              style={{ background: 'var(--c-amber-light)', color: 'var(--c-amber-alert)', borderColor: 'var(--c-amber-alert)' }}
            >
              Guardar borrador
            </button>

            <button
              type="button"
              className="btn-subscribe-gold"
              onClick={() => handleSave('Publicado')}
            >
              Publicar Artículo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

