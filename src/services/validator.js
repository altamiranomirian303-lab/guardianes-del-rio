// ============================================================================
// ATELIER CMS // Validador y Normalizador de Datos de Galería
// ============================================================================

/**
 * Placeholder SVG elegante para imágenes caídas o no disponibles
 */
export const FALLBACK_IMAGE = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" fill="%231a1a1a"><rect width="800" height="600" fill="%23121212"/><rect x="40" y="40" width="720" height="520" fill="none" stroke="%23333333" stroke-width="2" stroke-dasharray="8 8"/><text x="50%25" y="48%25" dominant-baseline="middle" text-anchor="middle" fill="%23777777" font-family="serif" font-size="28" font-style="italic">Imagen No Disponible</text><text x="50%25" y="55%25" dominant-baseline="middle" text-anchor="middle" fill="%23555555" font-family="sans-serif" font-size="14" letter-spacing="3">ATELIER ARCHIVE // 404 ASSET</text></svg>`

/**
 * Genera un ID único para nuevos ítems
 */
export function generateUniqueId(prefix = 'item') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 7)}`
}

/**
 * Normaliza un ítem individual asegurando que todos los campos requeridos existan
 */
export function normalizeGalleryItem(raw, index = 0) {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`El elemento en el índice ${index} no es un objeto válido.`)
  }

  const id = String(raw.id || generateUniqueId(`auto-${index}`))
  const title = String(raw.title || `Obra sin título ${index + 1}`).trim()
  const category = String(raw.category || 'General').trim()
  const author = String(raw.author || 'Atelier Studio').trim()
  const year = Number(raw.year) || new Date().getFullYear()
  const description = String(raw.description || 'Sin descripción disponible para esta pieza.').trim()
  const image = String(raw.image || '').trim() || FALLBACK_IMAGE

  let tags = []
  if (Array.isArray(raw.tags)) {
    tags = raw.tags.map(t => String(t).trim()).filter(Boolean)
  } else if (typeof raw.tags === 'string') {
    tags = raw.tags.split(',').map(t => t.trim()).filter(Boolean)
  }
  if (tags.length === 0) tags = [category]

  const dimensions = String(raw.dimensions || 'Variable / No especificado').trim()
  const medium = String(raw.medium || 'Técnica mixta').trim()

  return {
    id,
    title,
    category,
    author,
    year,
    description,
    image,
    tags,
    dimensions,
    medium,
    updatedAt: raw.updatedAt || new Date().toISOString(),
  }
}

/**
 * Valida un array o estructura de galería completa
 */
export function validateAndNormalizeGallery(payload) {
  if (!payload) {
    throw new Error('La respuesta o archivo está vacío.')
  }

  let itemsRaw = []
  let meta = {
    version: '1.0.0',
    name: 'Galería Editorial',
    description: '',
    updatedAt: new Date().toISOString(),
  }

  if (Array.isArray(payload)) {
    itemsRaw = payload
  } else if (typeof payload === 'object' && Array.isArray(payload.items)) {
    itemsRaw = payload.items
    meta = {
      version: payload.version || '1.0.0',
      name: payload.name || 'Galería Editorial',
      description: payload.description || '',
      updatedAt: payload.updatedAt || new Date().toISOString(),
    }
  } else {
    throw new Error(
      'Estructura de JSON inválida. Debe ser un arreglo de ítems o un objeto que contenga la propiedad "items": [...]'
    )
  }

  if (itemsRaw.length === 0) {
    return {
      meta,
      items: [],
      warning: 'La fuente de datos no contiene elementos.',
    }
  }

  const normalizedItems = []
  const seenIds = new Set()

  itemsRaw.forEach((raw, idx) => {
    try {
      const item = normalizeGalleryItem(raw, idx)
      if (seenIds.has(item.id)) {
        item.id = `${item.id}-${idx + 1}`
      }
      seenIds.add(item.id)
      normalizedItems.push(item)
    } catch (err) {
      console.warn(`[Atelier Validator] Saltando elemento inválido en índice ${idx}:`, err.message)
    }
  })

  if (normalizedItems.length === 0) {
    throw new Error('Ningún elemento en el archivo superó los requisitos mínimos de validación.')
  }

  return {
    meta,
    items: normalizedItems,
  }
}

