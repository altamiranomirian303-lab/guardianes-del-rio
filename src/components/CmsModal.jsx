import React, { useState, useRef } from 'react'
import {
  generateUniqueId,
  FALLBACK_IMAGE,
} from '../services/validator.js'
import {
  exportGalleryToJson,
  parseAndValidateJsonFile,
  DEMO_BACKUP_ITEMS,
} from '../services/storage.js'

export function CmsModal({
  isOpen,
  onClose,
  items,
  onSaveItems,
  onRestoreDemo,
}) {
  const [activeTab, setActiveTab] = useState('list') // 'list' | 'create' | 'edit' | 'import'
  const [editingItem, setEditingItem] = useState(null)
  const [searchFilter, setSearchFilter] = useState('')
  const [imageErrorState, setImageErrorState] = useState(false)
  const [imageLoadedSuccess, setImageLoadedSuccess] = useState(false)
  const [notification, setNotification] = useState(null)
  const fileInputRef = useRef(null)
  const jsonImportRef = useRef(null)

  // Estado del formulario
  const [formData, setFormData] = useState({
    title: '',
    category: 'Arquitectura',
    author: '',
    year: new Date().getFullYear(),
    description: '',
    image: '',
    tags: '',
    medium: 'Fotografía Analógica',
    dimensions: '4000 x 3000 px',
  })

  if (!isOpen) return null

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type })
    setTimeout(() => setNotification(null), 3500)
  }

  const handleStartCreate = () => {
    setFormData({
      title: '',
      category: 'Arquitectura',
      author: 'Atelier Studio',
      year: new Date().getFullYear(),
      description: '',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      tags: 'Minimalismo, Concreto, Luz',
      medium: 'Fotografía de Archivo',
      dimensions: '4800 x 3200 px',
    })
    setEditingItem(null)
    setImageErrorState(false)
    setImageLoadedSuccess(true)
    setActiveTab('form')
  }

  const handleStartEdit = (item) => {
    setEditingItem(item)
    setFormData({
      title: item.title,
      category: item.category,
      author: item.author,
      year: item.year,
      description: item.description,
      image: item.image,
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : item.tags,
      medium: item.medium || '',
      dimensions: item.dimensions || '',
    })
    setImageErrorState(false)
    setImageLoadedSuccess(true)
    setActiveTab('form')
  }

  const handleDeleteItem = (id) => {
    const target = items.find((it) => it.id === id)
    if (!target) return
    if (window.confirm(`¿Está seguro de eliminar permanentemente "${target.title}"?`)) {
      const updated = items.filter((it) => it.id !== id)
      onSaveItems(updated)
      showNotification(`"${target.title}" fue eliminada.`)
    }
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!formData.title.trim()) {
      showNotification('El título de la pieza es obligatorio.', 'error')
      return
    }

    const tagsArray = formData.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    if (editingItem) {
      // Modificar existente
      const updated = items.map((it) => {
        if (it.id === editingItem.id) {
          return {
            ...it,
            title: formData.title.trim(),
            category: formData.category.trim(),
            author: formData.author.trim() || 'Atelier Studio',
            year: Number(formData.year) || new Date().getFullYear(),
            description: formData.description.trim(),
            image: formData.image.trim() || FALLBACK_IMAGE,
            tags: tagsArray.length > 0 ? tagsArray : [formData.category],
            medium: formData.medium.trim(),
            dimensions: formData.dimensions.trim(),
            updatedAt: new Date().toISOString(),
          }
        }
        return it
      })
      onSaveItems(updated)
      showNotification('Obra actualizada con éxito.')
    } else {
      // Crear nuevo
      const newItem = {
        id: generateUniqueId('piece'),
        title: formData.title.trim(),
        category: formData.category.trim(),
        author: formData.author.trim() || 'Atelier Studio',
        year: Number(formData.year) || new Date().getFullYear(),
        description: formData.description.trim(),
        image: formData.image.trim() || FALLBACK_IMAGE,
        tags: tagsArray.length > 0 ? tagsArray : [formData.category],
        medium: formData.medium.trim(),
        dimensions: formData.dimensions.trim(),
        updatedAt: new Date().toISOString(),
      }
      onSaveItems([newItem, ...items])
      showNotification('Nueva obra agregada al catálogo.')
    }

    setActiveTab('list')
  }

  // Manejador de subida local de imagen
  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      showNotification('Por favor seleccione un archivo de imagen válido (JPEG, PNG, WebP).', 'error')
      return
    }

    const reader = new FileReader()
    reader.onload = (uploadEvent) => {
      const dataUrl = uploadEvent.target.result
      setFormData((prev) => ({ ...prev, image: dataUrl }))
      setImageErrorState(false)
      setImageLoadedSuccess(true)
      showNotification('Imagen local cargada con éxito.')
    }
    reader.onerror = () => {
      showNotification('Error al leer el archivo de imagen.', 'error')
    }
    reader.readAsDataURL(file)
  }

  // Importar JSON
  const handleImportJsonFile = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    try {
      const result = await parseAndValidateJsonFile(file)
      onSaveItems(result.items)
      showNotification(`Se importaron exitosamente ${result.items.length} obras validadas.`)
      setActiveTab('list')
    } catch (err) {
      showNotification(err.message, 'error')
    } finally {
      if (jsonImportRef.current) jsonImportRef.current.value = ''
    }
  }

  const filteredItems = items.filter((it) => {
    const q = searchFilter.toLowerCase()
    return (
      it.title.toLowerCase().includes(q) ||
      it.author.toLowerCase().includes(q) ||
      it.category.toLowerCase().includes(q)
    )
  })

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="cms-modal-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Cabecera del CMS */}
        <div className="modal-header">
          <div>
            <div className="modal-header-title">
              <span>Gestor Editorial CMS</span>
              <span className="modal-header-subtitle">// Panel de Control de Obras</span>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar panel CMS"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Notificaciones del CMS */}
        {notification && (
          <div
            style={{
              padding: '12px 28px',
              backgroundColor:
                notification.type === 'error' ? 'var(--accent-danger-bg)' : 'var(--accent-success-bg)',
              color: notification.type === 'error' ? 'var(--accent-danger)' : 'var(--accent-success)',
              fontSize: '0.86rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span>{notification.type === 'error' ? '⚠' : '✓'}</span>
            <span>{notification.msg}</span>
          </div>
        )}

        {/* Pestañas de Navegación del CMS */}
        <div className="cms-modal-tabs">
          <button
            type="button"
            className={`cms-tab-btn ${activeTab === 'list' ? 'active' : ''}`}
            onClick={() => setActiveTab('list')}
          >
            Inventario ({items.length})
          </button>
          <button
            type="button"
            className={`cms-tab-btn ${activeTab === 'form' ? 'active' : ''}`}
            onClick={handleStartCreate}
          >
            + Nueva Obra
          </button>
        </div>

        {/* Cuerpo del CMS */}
        <div className="cms-modal-body">
          {activeTab === 'list' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '18px',
                  gap: '14px',
                  flexWrap: 'wrap',
                }}
              >
                <input
                  type="text"
                  placeholder="Filtrar catálogo en CMS..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="form-input"
                  style={{ maxWidth: '320px' }}
                />

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn-editorial btn-editorial-outline"
                    onClick={() => exportGalleryToJson(items)}
                    title="Exportar archivo JSON listo para respaldar"
                  >
                    ⬇ Exportar JSON
                  </button>

                  <button
                    type="button"
                    className="btn-editorial btn-editorial-outline"
                    onClick={() => jsonImportRef.current?.click()}
                    title="Importar archivo JSON"
                  >
                    ⬆ Importar JSON
                  </button>
                  <input
                    ref={jsonImportRef}
                    type="file"
                    accept=".json,application/json"
                    style={{ display: 'none' }}
                    onChange={handleImportJsonFile}
                  />

                  <button
                    type="button"
                    className="btn-editorial btn-editorial-primary"
                    onClick={handleStartCreate}
                  >
                    + Crear Obra
                  </button>
                </div>
              </div>

              <div className="cms-table-wrapper">
                <table className="cms-table">
                  <thead>
                    <tr>
                      <th style={{ width: '60px' }}>Miniatura</th>
                      <th>Título</th>
                      <th>Categoría</th>
                      <th>Autor / Año</th>
                      <th>Técnica</th>
                      <th style={{ textAlign: 'right' }}>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredItems.map((it) => (
                      <tr key={it.id}>
                        <td>
                          <img
                            src={it.image}
                            alt=""
                            className="cms-thumb"
                            onError={(e) => {
                              e.target.onerror = null
                              e.target.src = FALLBACK_IMAGE
                            }}
                          />
                        </td>
                        <td style={{ fontWeight: 600 }}>{it.title}</td>
                        <td>
                          <span className="category-pill" style={{ fontSize: '0.7rem', padding: '3px 8px' }}>
                            {it.category}
                          </span>
                        </td>
                        <td style={{ color: 'var(--text-muted)' }}>
                          {it.author} ({it.year})
                        </td>
                        <td style={{ color: 'var(--text-muted)' }}>{it.medium || 'N/A'}</td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            type="button"
                            className="icon-btn"
                            style={{ width: '32px', height: '32px', marginRight: '6px' }}
                            onClick={() => handleStartEdit(it)}
                            title="Editar obra"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            style={{
                              width: '32px',
                              height: '32px',
                              color: 'var(--accent-danger)',
                              borderColor: 'rgba(194, 59, 34, 0.3)',
                            }}
                            onClick={() => handleDeleteItem(it.id)}
                            title="Eliminar obra"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredItems.length === 0 && (
                      <tr>
                        <td colSpan="6" style={{ textAlign: 'center', padding: '36px', color: 'var(--text-muted)' }}>
                          No se encontraron piezas en el inventario.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'form' && (
            <form onSubmit={handleFormSubmit} className="cms-form-grid">
              <div>
                <div className="form-group">
                  <label className="form-label">Título de la Obra *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="Ej. Geometría Monolítica"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Disciplina / Categoría</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Ej. Arquitectura, Escultura, Botánica"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Autor / Artista</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Nombre del creador"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Año</label>
                    <input
                      type="number"
                      className="form-input"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Técnica / Medio</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Ej. Fotografía analógica"
                      value={formData.medium}
                      onChange={(e) => setFormData({ ...formData, medium: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Dimensiones</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Ej. 4000 x 3000 px"
                      value={formData.dimensions}
                      onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Descripción Curatorial</label>
                  <textarea
                    rows="4"
                    className="form-textarea"
                    placeholder="Contexto editorial de la pieza..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Etiquetas (separadas por coma)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ej. Brutalismo, Minimalismo, Sombra"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  />
                </div>
              </div>

              {/* Columna derecha: Gestión de Imagen & Previsualización */}
              <div>
                <div className="form-group">
                  <label className="form-label">Origen de la Imagen</label>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="URL remota https://..."
                      value={formData.image}
                      onChange={(e) => {
                        setFormData({ ...formData, image: e.target.value })
                        setImageErrorState(false)
                        setImageLoadedSuccess(false)
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
                    <button
                      type="button"
                      className="btn-editorial btn-editorial-outline"
                      style={{ fontSize: '0.78rem' }}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      📁 Subir Archivo Local
                    </button>
                    <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      o pegar enlace HTTPS
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleFileUpload}
                    />
                  </div>
                </div>

                {/* Caja de Vista Previa de Imagen en Vivo */}
                <div className="form-label" style={{ marginTop: '16px' }}>
                  Previsualización en Tiempo Real
                </div>
                <div className="image-preview-box">
                  {formData.image ? (
                    <>
                      <img
                        src={formData.image}
                        alt="Previsualización"
                        onLoad={() => {
                          setImageLoadedSuccess(true)
                          setImageErrorState(false)
                        }}
                        onError={() => {
                          setImageErrorState(true)
                          setImageLoadedSuccess(false)
                        }}
                      />
                      <span
                        className="image-status-pill"
                        style={{
                          backgroundColor: imageErrorState
                            ? 'var(--accent-danger)'
                            : imageLoadedSuccess
                            ? 'var(--accent-success)'
                            : 'rgba(18, 18, 18, 0.85)',
                        }}
                      >
                        {imageErrorState ? '⚠ Imagen Inaccesible' : imageLoadedSuccess ? '✓ Lista' : 'Cargando...'}
                      </span>
                    </>
                  ) : (
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      Sin imagen seleccionada
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
                  <button
                    type="button"
                    className="btn-editorial btn-editorial-outline"
                    onClick={() => setActiveTab('list')}
                    style={{ flex: 1, justifyContent: 'center' }}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn-editorial btn-editorial-primary"
                    style={{ flex: 1, justifyContent: 'center' }}
                  >
                    {editingItem ? 'Guardar Cambios' : 'Publicar Obra'}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Pie del CMS */}
        <div className="modal-footer">
          <button
            type="button"
            className="btn-editorial btn-editorial-outline"
            style={{ fontSize: '0.78rem', color: 'var(--accent-danger)' }}
            onClick={() => {
              if (window.confirm('¿Restaurar las 8 obras de demostración originales? Esto reemplazará los datos actuales en el CMS.')) {
                onRestoreDemo()
                showNotification('Catálogo restaurado a datos de demostración.')
              }
            }}
          >
            Restaurar Datos de Demostración
          </button>

          <button
            type="button"
            className="btn-editorial btn-editorial-primary"
            onClick={onClose}
          >
            Cerrar CMS
          </button>
        </div>
      </div>
    </div>
  )
}

