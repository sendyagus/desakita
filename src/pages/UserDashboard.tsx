import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Navbar from '../components/Navbar'
import BookingReceipt from '../components/BookingReceipt'
import { api, ApiError, type Booking } from '../lib/api'
import { formatRupiah } from '../lib/booking'
import { resolveMediaUrl } from '../lib/media'

const statusLabel: Record<string, string> = {
  pending: 'Menunggu Verifikasi',
  approved: 'Disetujui',
  rejected: 'Ditolak',
}

const statusClass: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
}

export default function UserDashboard() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [reviewable, setReviewable] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [activeReviewBooking, setActiveReviewBooking] = useState<Booking | null>(null)
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')
  const [reviewSubmitting, setReviewSubmitting] = useState(false)
  const [reviewError, setReviewError] = useState<string | null>(null)
  const [receiptBooking, setReceiptBooking] = useState<Booking | null>(null)

  const loadData = () => {
    setLoading(true)
    Promise.all([api.getMyBookings(), api.getReviewableBookings()])
      .then(([bookRes, revRes]) => {
        setBookings(bookRes.data)
        setReviewable(revRes.data)
      })
      .catch(() => {
        setBookings([])
        setReviewable([])
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadData()
  }, [])

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeReviewBooking) return
    setReviewSubmitting(true)
    setReviewError(null)
    try {
      await api.createReview({
        booking_id: activeReviewBooking.id,
        rating: reviewRating,
        comment: reviewComment.trim(),
      })
      setActiveReviewBooking(null)
      setReviewComment('')
      setReviewRating(5)
      loadData()
    } catch (err) {
      setReviewError(err instanceof ApiError ? err.message : 'Gagal mengirim ulasan')
    } finally {
      setReviewSubmitting(false)
    }
  }

  const approved = bookings.filter((b) => b.status === 'approved').length
  const pending = bookings.filter((b) => b.status === 'pending').length

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-gray-900 dark:to-gray-900 transition-colors">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-3xl bg-white dark:bg-gray-800 shadow-lg border border-emerald-100 dark:border-gray-700 p-8 mb-8">
          <p className="text-emerald-700 dark:text-green-400 text-sm font-medium mb-1">
            Halo, Traveler 👋
          </p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {user?.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">{user?.email}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow border dark:border-gray-700">
            <p className="text-sm text-gray-500">Total Booking</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{bookings.length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow border dark:border-gray-700">
            <p className="text-sm text-gray-500">Disetujui</p>
            <p className="text-3xl font-bold text-green-600">{approved}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow border dark:border-gray-700">
            <p className="text-sm text-gray-500">Menunggu Verifikasi</p>
            <p className="text-3xl font-bold text-amber-600">{pending}</p>
          </div>
        </div>

        {reviewable.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow border border-amber-200 dark:border-amber-800 mb-8 overflow-hidden">
            <div className="p-6 border-b dark:border-gray-700 bg-amber-50/50 dark:bg-amber-900/10">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Beri Ulasan Wisata
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Booking Anda sudah diverifikasi dan selesai — bagikan pengalaman Anda.
              </p>
            </div>
            <ul className="divide-y dark:divide-gray-700">
              {reviewable.map((b) => (
                <li key={b.id} className="p-5 flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {b.destination?.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {b.accommodation_name} · selesai {b.check_out}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveReviewBooking(b)
                      setReviewError(null)
                      setReviewComment('')
                      setReviewRating(5)
                    }}
                    className="px-4 py-2 bg-[#2d5f3f] text-white rounded-lg text-sm font-medium hover:bg-[#234a32]"
                  >
                    Tulis Ulasan
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <Link
            to="/wisata"
            className="flex items-center justify-center gap-2 p-5 rounded-2xl bg-[#2d5f3f] text-white font-medium hover:bg-[#234a32] transition shadow"
          >
            Jelajahi Wisata
          </Link>
          <Link
            to="/guide"
            className="flex items-center justify-center gap-2 p-5 rounded-2xl border-2 border-[#2d5f3f] text-[#2d5f3f] dark:text-green-400 dark:border-green-400 font-medium hover:bg-emerald-50 dark:hover:bg-gray-800 transition"
          >
            Tanya AI Guide
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow border dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Riwayat Booking Saya
            </h2>
          </div>
          {loading ? (
            <p className="p-6 text-gray-500">Memuat...</p>
          ) : bookings.length === 0 ? (
            <p className="p-6 text-gray-500">
              Belum ada booking. Pilih penginapan di halaman detail wisata.
            </p>
          ) : (
            <ul className="divide-y dark:divide-gray-700">
              {bookings.map((b) => (
                <li key={b.id} className="p-5 flex flex-col sm:flex-row gap-4">
                  {b.destination?.image && (
                    <img
                      src={resolveMediaUrl(b.destination.image)}
                      alt=""
                      className="w-full sm:w-24 h-24 rounded-lg object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {b.accommodation_name}
                      </h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${statusClass[b.status]}`}
                      >
                        {statusLabel[b.status]}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {b.destination?.name} · {b.check_in} → {b.check_out}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {b.guests_count} tamu · {b.nights} malam ·{' '}
                      {b.total_amount ? formatRupiah(b.total_amount) : b.price_display}
                    </p>
                    {b.receipt_code && (
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            const { data } = await api.getBooking(b.id)
                            setReceiptBooking(data)
                          } catch {
                            setReceiptBooking(b)
                          }
                        }}
                        className="mt-2 text-xs text-[#2d5f3f] font-medium hover:underline"
                      >
                        Lihat struk ({b.receipt_code})
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {receiptBooking && (
        <BookingReceipt booking={receiptBooking} onClose={() => setReceiptBooking(null)} />
      )}

      {activeReviewBooking && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
              Ulasan: {activeReviewBooking.destination?.name}
            </h3>
            <p className="text-sm text-gray-500 mb-4">{activeReviewBooking.accommodation_name}</p>

            {reviewError && (
              <p className="mb-3 text-sm text-red-600 bg-red-50 dark:bg-red-900/30 p-2 rounded">
                {reviewError}
              </p>
            )}

            <form onSubmit={submitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-gray-200">
                  Rating (1–5)
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setReviewRating(n)}
                      className={`text-2xl ${n <= reviewRating ? 'text-yellow-400' : 'text-gray-300'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 dark:text-gray-200">
                  Ulasan Anda
                </label>
                <textarea
                  required
                  minLength={10}
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg dark:bg-gray-900 dark:border-gray-600 dark:text-white text-sm"
                  placeholder="Ceritakan pengalaman wisata Anda (min. 10 karakter)..."
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveReviewBooking(null)}
                  className="flex-1 py-2 border rounded-lg text-sm dark:border-gray-600 dark:text-gray-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={reviewSubmitting}
                  className="flex-1 py-2 bg-[#2d5f3f] text-white rounded-lg text-sm font-medium disabled:opacity-50"
                >
                  {reviewSubmitting ? 'Mengirim...' : 'Kirim Ulasan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
