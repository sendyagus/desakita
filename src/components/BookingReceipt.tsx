import type { Booking } from '../lib/api'
import { bookingStatusInfo, formatBookingDate, formatRupiah } from '../lib/booking'

interface BookingReceiptProps {
  booking: Booking
  onClose: () => void
}

export default function BookingReceipt({ booking, onClose }: BookingReceiptProps) {
  const handlePrint = () => window.print()
  const status = bookingStatusInfo[booking.status] ?? bookingStatusInfo.pending

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4 print:bg-white print:p-0">
      <div
        id="booking-receipt"
        className="bg-white rounded-xl max-w-md w-full shadow-xl overflow-hidden print:shadow-none print:max-w-none"
      >
        <div className="bg-[#2d5f3f] text-white px-6 py-4 print:bg-[#2d5f3f]">
          <h2 className="text-lg font-bold">DesaKita</h2>
          <p className="text-sm text-green-100">Struk Pembayaran Booking</p>
        </div>

        <div className="p-6 space-y-3 text-sm">
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500">No. Struk</span>
            <span className="font-mono font-semibold">{booking.receipt_code}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Status booking</span>
            <span className={`font-semibold ${status.className.split(' ')[0]}`}>
              {status.label}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Tanggal bayar</span>
            <span>
              {new Date(booking.created_at).toLocaleString('id-ID', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Destinasi wisata</span>
            <span className="font-medium text-right">{booking.destination?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Penginapan</span>
            <span className="text-right">{booking.accommodation_name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Tamu</span>
            <span>{booking.guest_name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Periode</span>
            <span className="text-right">
              {formatBookingDate(booking.check_in)} → {formatBookingDate(booking.check_out)}
              <br />
              <span className="text-gray-500">({booking.nights} malam)</span>
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Jumlah orang</span>
            <span>{booking.guests_count} orang</span>
          </div>
          <div className="flex justify-between text-xs text-gray-500 pt-2 border-t">
            <span>
              {formatRupiah(booking.price_per_day_per_person ?? 0)} × {booking.nights} malam ×{' '}
              {booking.guests_count} orang
            </span>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="font-semibold text-gray-900">Total Dibayar</span>
            <span className="text-xl font-bold text-[#2d5f3f]">
              {booking.price_display || formatRupiah(booking.total_amount ?? 0)}
            </span>
          </div>
          <p className={`text-xs p-3 rounded-lg border ${status.className}`}>
            <span className="font-semibold">Status: {status.label}.</span> {status.message}
          </p>
        </div>

        <div className="flex gap-2 p-4 border-t print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 py-2 border border-[#2d5f3f] text-[#2d5f3f] rounded-lg text-sm font-medium"
          >
            Cetak Struk
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2 bg-[#2d5f3f] text-white rounded-lg text-sm font-medium"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  )
}
