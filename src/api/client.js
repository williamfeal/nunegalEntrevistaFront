import { readCache, writeCache } from '../lib/cache.js'

const DEFAULT_BASE_URL = 'https://itx-frontend-test.onrender.com/api'

function getBaseUrl() {
  const envUrl = import.meta.env?.VITE_API_BASE_URL
  if (typeof envUrl === 'string' && envUrl.trim().length > 0) {
    return envUrl.trim().replace(/\/$/, '')
  }

  return DEFAULT_BASE_URL
}

async function request(path, options = {}) {
  const baseUrl = getBaseUrl()
  const url = `${baseUrl}${path}`

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const message = `Fallo al cargar ${path}: ${response.status} ${response.statusText}`
    throw new Error(message)
  }

  const contentType = response.headers.get('content-type')
  if (contentType && contentType.includes('application/json')) {
    return response.json()
  }

  return null
}

export async function getProducts({ useCache = true } = {}) {
  const cacheKey = 'product-list'
  if (useCache) {
    const cached = readCache(cacheKey)
    if (cached) return cached
  }

  const data = await request('/product', { method: 'GET' })
  writeCache(cacheKey, data)
  return data
}

export async function getProductById(id, { useCache = true } = {}) {
  if (!id) throw new Error('Se requiere un identificador de producto')

  const cacheKey = `product-detail:${id}`
  if (useCache) {
    const cached = readCache(cacheKey)
    if (cached) return cached
  }

  const data = await request(`/product/${id}`, { method: 'GET' })
  writeCache(cacheKey, data)
  return data
}

export async function addProductToCart({ id, colorCode, storageCode }) {
  if (!id || !colorCode || !storageCode) {
    throw new Error('ID, color y almacenamiento son obligatorios')
  }

  return request('/cart', {
    method: 'POST',
    body: JSON.stringify({ id, colorCode, storageCode }),
  })
}
