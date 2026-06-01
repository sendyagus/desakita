import { useEffect, useState } from 'react'
import { api, ApiError, type Booking, type BookingStatus } from '../lib/api'

const statusLabel: Record<BookingStatus, string> = {
  pending: 'Menunggu',
  approved: 'Disetujui',
  rejected: 'Ditolak',
}

export default function AdminBookingsPanel() {
  const [list, setList] = useState<Booking[]>([])
  const [filter, setFilter] = useState<BookingStatus | ''>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [processingId, setProcessingId] = useState<number | null>(null)

  const load = () => {
    setLoading(true)
    api
      .adminListBookings(filter || undefined)
      .then(({ data }) => setList(data))
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : 'Gagal memuat booking')
      )
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [filter])

  const updateStatus = async (id: number, status: BookingStatus) => {
    setProcessingId(id)
    setError(null)
    try {
      await api.adminUpdateBooking(id, { status })
      load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal memperbarui')
    } finally {
      setProcessingId(null)
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
        Kelola Booking
      </h2>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
        Verifikasi permintaan booking dari pengguna
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-2 mb-6 flex-wrap">
        {(['', 'pending', 'approved', 'rejected'] as const).map((s) => (
          <button
            key={s || 'all'}
            type="button"
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === s
                ? 'bg-[#2d5f3f] text-white'
                : 'bg-white dark:bg-gray-800 border dark:border-gray-600 text-gray-700 dark:text-gray-300'
            }`}
          >
            {s === '' ? 'Semua' : statusLabel[s]}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow border dark:border-gray-700 overflow-hidden">
        {loading ? (
          <p className="p-6 text-gray-500">Memuat...</p>
        ) : list.length === 0 ? (
          <p className="p-6 text-gray-500">Tidak ada data booking.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-900/50 text-left">
                <tr>
                  <th className="p-4 font-medium">Pengguna</th>
                  <th className="p-4 font-medium">Destinasi</th>
                  <th className="p-4 font-medium">Penginapan</th>
                  <th className="p-4 font-medium">Tanggal</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-gray-700">
                {list.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="p-4">
                      <p className="font-medium dark:text-white">{b.guest_name}</p>
                      <p className="text-xs text-gray-500">{b.user?.email}</p>
                      <p className="text-xs text-gray-500">{b.phone}</p>
                    </td>
                    <td className="p-4 dark:text-gray-300">{b.destination?.name}</td>
                    <td className="p-4 dark:text-gray-300">
                      {b.accommodation_name}
                      <br />
                      <span className="text-xs text-gray-500">
                        {b.price_display}
                        {b.nights ? ` · ${b.nights} malam` : ''}
                      </span>
                      {b.receipt_code && (
                        <br />
                      )}
                      {b.receipt_code && (
                        <span className="text-xs font-mono text-gray-400">{b.receipt_code}</span>
                      )}
                    </td>
                    <td className="p-4 text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      {b.check_in}
                      <br />→ {b.check_out}
                      <br />
                      <span className="text-xs">{b.guests_count} tamu</span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          b.status === 'approved'
                            ? 'bg-green-100 text-green-800'
                            : b.status === 'rejected'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {statusLabel[b.status]}
                      </span>
                    </td>
                    <td className="p-4">
                      {b.status === 'pending' ? (
                        <div className="flex flex-col gap-1">
                          <button
                            type="button"
                            disabled={processingId === b.id}
                            onClick={() => updateStatus(b.id, 'approved')}
                            className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg disabled:opacity-50"
                          >
                            Setujui
                          </button>
                          <button
                            type="button"
                            disabled={processingId === b.id}
                            onClick={() => updateStatus(b.id, 'rejected')}
                            className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg disabled:opacity-50"
                          >
                            Tolak
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
