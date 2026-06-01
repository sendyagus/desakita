/** Origin backend Laravel (untuk gambar /storage saat dev dengan Vite) */
export const API_ORIGIN =
  import.meta.env.VITE_API_ORIGIN ||
  (import.meta.env.DEV ? 'http://localhost:8000' : window.location.origin)

export function resolveMediaUrl(url: string | undefined | null): string {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  if (url.startsWith('/storage')) return `${API_ORIGIN.replace(/\/$/, '')}${url}`
  return url
}
