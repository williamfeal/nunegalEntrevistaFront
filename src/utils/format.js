export function formatPrice(value) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) {
    return String(value)
  }

  try {
    const formatter = new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    })
    return formatter.format(numericValue)
  } catch {
    return `${numericValue} €`
  }
}

export function formatDetailValue(value) {
  if (Array.isArray(value)) {
    const cleaned = value.filter(Boolean)
    if (!cleaned.length) return '—'
    return cleaned.join(', ')
  }

  if (value === null || value === undefined) return '—'

  const trimmed = String(value).trim()
  return trimmed.length ? trimmed : '—'
}
