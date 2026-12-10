export function ago(at: number) {
  const m = Math.max(0, Math.round((Date.now() - at) / 60_000))
  if (m < 1) return 'baru saja'
  if (m < 60) return `${m} mnt lalu`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} jam lalu`
  return `${Math.round(h / 24)} hari lalu`
}
