export function calcNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0
  const start = new Date(checkIn)
  const end = new Date(checkOut)
  const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  return diff > 0 ? diff : 0
}

export function calcBookingTotal(
  pricePerDayPerPerson: number,
  nights: number,
  guests: number
): number {
  if (nights <= 0 || guests <= 0 || pricePerDayPerPerson <= 0) return 0
  return pricePerDayPerPerson * nights * guests
}

/** Format tanggal booking (hindari ISO mentah dari API) */
export function formatBookingDate(value: string | undefined | null): string {
  if (!value) return '—'
  const d = value.includes('T') ? value.slice(0, 10) : value
  const parsed = new Date(d + 'T12:00:00')
  if (Number.isNaN(parsed.getTime())) return d
  return parsed.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export const bookingStatusInfo: Record<
  string,
  { label: string; message: string; className: string }
> = {
  pending: {
    label: 'Menunggu Verifikasi',
    message: 'Pembayaran diterima. Booking menunggu verifikasi admin.',
    className: 'text-amber-800 bg-amber-50 border-amber-200',
  },
  approved: {
    label: 'Disetujui',
    message: 'Booking telah diverifikasi admin dan aktif.',
    className: 'text-green-800 bg-green-50 border-green-200',
  },
  rejected: {
    label: 'Ditolak',
    message: 'Booking ditolak admin. Hubungi layanan jika perlu konfirmasi.',
    className: 'text-red-800 bg-red-50 border-red-200',
  },
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`
}

export function parseRupiah(text: string): number {
  return parseInt(text.replace(/\D/g, ''), 10) || 0
}
