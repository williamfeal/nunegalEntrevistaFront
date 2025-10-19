const PREFIX = 'itx-cache:'
const TTL_MS = 60 * 60 * 1000 // 1 hour

const isBrowser = typeof window !== 'undefined'

function getStorage() {
  if (!isBrowser) return null

  try {
    const { localStorage } = window
    if (!localStorage) return null
    return localStorage
  } catch {
    return null
  }
}

export function readCache(key) {
  const storage = getStorage()
  if (!storage) return null

  try {
    const raw = storage.getItem(`${PREFIX}${key}`)
    if (!raw) return null

    const entry = JSON.parse(raw)
    if (typeof entry !== 'object' || entry === null) {
      storage.removeItem(`${PREFIX}${key}`)
      return null
    }

    const { expiresAt, value } = entry
    if (typeof expiresAt === 'number' && expiresAt < Date.now()) {
      storage.removeItem(`${PREFIX}${key}`)
      return null
    }

    return value
  } catch {
    storage.removeItem(`${PREFIX}${key}`)
    return null
  }
}

export function writeCache(key, value, ttl = TTL_MS) {
  const storage = getStorage()
  if (!storage) return

  try {
    const entry = {
      value,
      expiresAt: Date.now() + ttl,
    }
    storage.setItem(`${PREFIX}${key}`, JSON.stringify(entry))
  } catch {
    // Ignore quota/security errors on localStorage writes
  }
}

export function clearCache(key) {
  const storage = getStorage()
  if (!storage) return

  try {
    storage.removeItem(`${PREFIX}${key}`)
  } catch {
    // no-op
  }
}

export function getTtlMs() {
  return TTL_MS
}
