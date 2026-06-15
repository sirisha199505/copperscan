// Formatting helpers shared across pages.

export function formatLength(cm) {
  const value = Number(cm) || 0
  const meters = value / 100
  return {
    cm: `${value.toFixed(1)} cm`,
    m: `${meters.toFixed(2)} m`,
  }
}

export function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
