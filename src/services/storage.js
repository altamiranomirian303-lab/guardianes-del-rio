// ============================================================================
// ATELIER CMS // Servicio de Almacenamiento Local, Respaldo y Exportación
// ============================================================================

import { validateAndNormalizeGallery } from './validator.js'

const STORAGE_KEYS = {
  THEME: 'atelier_theme',
  SOURCE_CONFIG: 'atelier_source_config',
  CACHED_REMOTE: 'atelier_cached_remote_data',
  CMS_LOCAL_ITEMS: 'atelier_cms_local_items',
  LAST_FETCH_TIME: 'atelier_last_fetch_timestamp',
}

// Datos de demostración de respaldo integrados
export const DEMO_BACKUP_ITEMS = [
  {
    id: 'demo-01',
    title: 'Monolito de Concreto y Bruma',
    category: 'Arquitectura',
    author: 'Elena Rostova',
    year: 2025,
    description: 'Estudio de las transiciones de sombra sobre superficies monolíticas de concreto en el pabellón de artes nórdico.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    tags: ['Brutalismo', 'Luz Natural', 'Minimalismo', 'Monocromo'],
    dimensions: '4800 x 3200 px',
    medium: 'Fotografía Analógica de Gran Formato',
  },
  {
    id: 'demo-02',
    title: 'Herbarium Nórdico N.° 12',
    category: 'Botánica',
    author: 'Marcus Lindqvist',
    year: 2026,
    description: 'Catálogo visual de flora endémica del archipiélago báltico bajo luz difusa de invierno.',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=85',
    tags: ['Botánica', 'Orgánico', 'Clorofila', 'Editorial'],
    dimensions: '4000 x 2667 px',
    medium: 'Macro Digital 100mm',
  },
  {
    id: 'demo-03',
    title: 'Vaso Asimétrico en Arcilla Volcánica',
    category: 'Escultura',
    author: 'Aoi Takahashi',
    year: 2024,
    description: 'Gres refractario esmaltado con cenizas volcánicas. Exploración del vacío y el equilibrio asimétrico.',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=85',
    tags: ['Cerámica', 'Wabi-Sabi', 'Textura', 'Gres'],
    dimensions: '3600 x 4500 px',
    medium: 'Gres y Esmalte Natural',
  },
  {
    id: 'demo-04',
    title: 'Transparencias en Vidrio Templado',
    category: 'Arquitectura',
    author: 'David K. Vance',
    year: 2025,
    description: 'Intervención arquitectónica en el límite entre el bosque caducifolio y el lago alpino.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    tags: ['Vidrio', 'Atmósfera', 'Paisaje', 'Estructura'],
    dimensions: '5120 x 2880 px',
    medium: 'Captura Digital Hasselblad',
  },
  {
    id: 'demo-05',
    title: 'Manifiesto Tipográfico Suizo',
    category: 'Diseño Gráfico',
    author: 'Sophie Bernard',
    year: 2026,
    description: 'Serie de carteles editoriales que investigan la tensión entre glifos de palo seco y márgenes extremos.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=85',
    tags: ['Tipografía', 'Suizo', 'Grid', 'Póster'],
    dimensions: '3500 x 5000 px',
    medium: 'Serigrafía a 2 Tintas',
  },
  {
    id: 'demo-06',
    title: 'Estudio de Silueta Tenebrista',
    category: 'Retrato',
    author: 'Mateo Delgado',
    year: 2025,
    description: 'Iluminación claroscuro inspirada en el tenebrismo clásico aplicada al retrato contemporáneo de estudio.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85',
    tags: ['Claroscuro', 'Estudio', 'Boceto', 'Expresión'],
    dimensions: '4200 x 5600 px',
    medium: 'Plata sobre Gelatina',
  },
]

// ======================== TEMA ========================
export function getStoredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME)
    if (saved === 'light' || saved === 'dark') return saved
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
  } catch (e) {
    // fallback
  }
  return 'light'
}

export function setStoredTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme)
    document.documentElement.setAttribute('data-theme', theme)
  } catch (e) {
    console.warn('No se pudo guardar el tema en localStorage', e)
  }
}

// ======================== CONFIGURACIÓN DE FUENTE ========================
export function getStoredSourceConfig() {
  const defaultConfig = {
    mode: 'remote', // 'remote' (fetch URL / JSON) | 'local' (CMS local editable)
    url: '/data/gallery.json',
    timeoutMs: 7000,
    autoFallback: true,
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SOURCE_CONFIG)
    if (raw) {
      return { ...defaultConfig, ...JSON.parse(raw) }
    }
  } catch (e) {
    console.warn('Error leyendo configuración de fuente:', e)
  }
  return defaultConfig
}

export function setStoredSourceConfig(config) {
  try {
    localStorage.setItem(STORAGE_KEYS.SOURCE_CONFIG, JSON.stringify(config))
  } catch (e) {
    console.warn('Error guardando configuración de fuente:', e)
  }
}

// ======================== CACHÉ REMOTO ========================
export function getCachedRemoteData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CACHED_REMOTE)
    if (raw) {
      const parsed = JSON.parse(raw)
      const validated = validateAndNormalizeGallery(parsed)
      const timestamp = localStorage.getItem(STORAGE_KEYS.LAST_FETCH_TIME)
      return {
        items: validated.items,
        meta: validated.meta,
        cachedAt: timestamp || null,
      }
    }
  } catch (e) {
    console.warn('Error leyendo caché remoto:', e)
  }
  return null
}

export function setCachedRemoteData(data) {
  try {
    localStorage.setItem(STORAGE_KEYS.CACHED_REMOTE, JSON.stringify(data))
    localStorage.setItem(STORAGE_KEYS.LAST_FETCH_TIME, new Date().toISOString())
  } catch (e) {
    console.warn('Error guardando caché remoto:', e)
  }
}

// ======================== CMS LOCAL (DRAFTS / EDICIÓN) ========================
export function getCmsLocalItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CMS_LOCAL_ITEMS)
    if (raw) {
      const parsed = JSON.parse(raw)
      const validated = validateAndNormalizeGallery(parsed)
      return validated.items
    }
  } catch (e) {
    console.warn('Error leyendo ítems locales del CMS:', e)
  }
  // Si no hay datos locales aún, inicializamos con los de demostración
  setCmsLocalItems(DEMO_BACKUP_ITEMS)
  return DEMO_BACKUP_ITEMS
}

export function setCmsLocalItems(items) {
  try {
    localStorage.setItem(STORAGE_KEYS.CMS_LOCAL_ITEMS, JSON.stringify(items))
  } catch (e) {
    console.warn('Error guardando ítems locales del CMS:', e)
  }
}

// ======================== EXPORTAR E IMPORTAR ========================
export function exportGalleryToJson(items, customMeta = {}) {
  const exportPayload = {
    version: '1.0.0',
    name: customMeta.name || 'ATELIER // Archivo Editorial & Galería',
    description: customMeta.description || 'Exportación completa del catálogo de obras.',
    exportedAt: new Date().toISOString(),
    totalItems: items.length,
    items,
  }

  const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  const timestamp = new Date().toISOString().slice(0, 10)
  anchor.href = url
  anchor.download = `atelier-gallery-${timestamp}.json`
  document.body.appendChild(anchor)
  anchor.click()
  document.body.removeChild(anchor)
  URL.revokeObjectURL(url)
}

export function parseAndValidateJsonFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      return reject(new Error('Ningún archivo fue proporcionado.'))
    }
    if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') {
      return reject(new Error('El archivo debe tener extensión .json o ser de tipo application/json.'))
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const text = e.target.result
        const parsed = JSON.parse(text)
        const validated = validateAndNormalizeGallery(parsed)
        resolve(validated)
      } catch (err) {
        reject(new Error(`Error al procesar el archivo JSON: ${err.message}`))
      }
    }
    reader.onerror = () => {
      reject(new Error('No se pudo leer el archivo seleccionado.'))
    }
    reader.readAsText(file)
  })
}

