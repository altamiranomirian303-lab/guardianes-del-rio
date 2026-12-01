// ============================================================================
// ATELIER CMS // Cliente API REST / JSON Asíncrono con AbortController & Timeout
// ============================================================================

import { validateAndNormalizeGallery } from './validator.js'

/**
 * Realiza una petición asíncrona a una API REST o archivo JSON con soporte de timeout y cancelación segura
 * @param {string} url - URL absoluta o relativa
 * @param {object} options - { signal, timeoutMs = 7000 }
 */
export async function fetchGalleryResource(url, options = {}) {
  const { signal: externalSignal, timeoutMs = 7000 } = options

  // Creamos un AbortController interno para controlar el timeout sin colisionar
  const controller = new AbortController()
  const timeoutId = setTimeout(() => {
    controller.abort(new Error(`Tiempo de espera agotado (${timeoutMs}ms) al consultar: ${url}`))
  }, timeoutMs)

  // Escuchamos cancelación externa si se proporciona
  if (externalSignal) {
    externalSignal.addEventListener('abort', () => {
      clearTimeout(timeoutId)
      controller.abort(externalSignal.reason || new Error('Petición cancelada por el usuario o cambio de vista.'))
    })
  }

  const startTime = performance.now()

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json, text/plain, */*',
      },
      cache: 'no-cache',
    })

    clearTimeout(timeoutId)
    const durationMs = Math.round(performance.now() - startTime)

    if (!response.ok) {
      let errorBody = ''
      try {
        errorBody = await response.text()
      } catch (e) {
        // ignore
      }
      const message = `Error HTTP ${response.status} (${response.statusText || 'Respuesta no exitosa'})${
        errorBody ? `: ${errorBody.slice(0, 150)}` : ''
      }`
      const httpError = new Error(message)
      httpError.status = response.status
      httpError.statusText = response.statusText
      httpError.url = url
      throw httpError
    }

    const contentType = response.headers.get('content-type') || ''
    let json
    try {
      json = await response.json()
    } catch (parseError) {
      throw new Error(
        `La respuesta recibida de ${url} no es un JSON válido (Content-Type: ${contentType}). Verifique que la URL apunte a una API REST o archivo .json.`
      )
    }

    // Validación y normalización con nuestro esquema
    const validated = validateAndNormalizeGallery(json)

    return {
      success: true,
      data: validated.items,
      meta: validated.meta,
      warning: validated.warning || null,
      durationMs,
      url,
      timestamp: new Date().toISOString(),
    }
  } catch (err) {
    clearTimeout(timeoutId)
    const durationMs = Math.round(performance.now() - startTime)

    // Identificar si fue timeout o cancelación intencional
    const isAborted = controller.signal.aborted
    const isTimeout = isAborted && controller.signal.reason?.message?.includes('Tiempo de espera')

    let friendlyMessage = err.message
    let errorCode = 'NETWORK_ERROR'

    if (isTimeout) {
      errorCode = 'TIMEOUT'
      friendlyMessage = `La petición tardó más de ${timeoutMs / 1000}s en responder. Verifique la conexión a ${url}.`
    } else if (isAborted) {
      errorCode = 'ABORTED'
      friendlyMessage = 'La petición fue cancelada.'
    } else if (err.status) {
      errorCode = `HTTP_${err.status}`
      friendlyMessage = err.message
    } else if (err.name === 'TypeError' && err.message.includes('fetch')) {
      errorCode = 'CONNECTION_REFUSED'
      friendlyMessage = `No se pudo conectar con el servidor en "${url}". Verifique CORS o conectividad de red.`
    }

    const customError = new Error(friendlyMessage)
    customError.code = errorCode
    customError.url = url
    customError.durationMs = durationMs
    customError.originalError = err
    throw customError
  }
}

