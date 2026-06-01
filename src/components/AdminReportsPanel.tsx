import { useEffect, useRef, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { api, ApiError, type AdminReport } from '../lib/api'

type Period = 'daily' | 'monthly' | 'quarterly'

const periodLabel: Record<Period, string> = {
  daily: '7 Hari Terakhir',
  monthly: '30 Hari Terakhir',
  quarterly: '3 Bulan Terakhir',
}

export default function AdminReportsPanel() {
  const [period, setPeriod] = useState<Period>('daily')
  const [report, setReport] = useState<AdminReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setLoading(true)
    api
      .adminGetReport(period)
      .then(setReport)
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : 'Gagal memuat laporan')
      )
      .finally(() => setLoading(false))
  }, [period])

  const exportPdf = () => {
    if (!report) return
    const doc = new jsPDF()
    const title = `Laporan Booking - ${periodLabel[period]}`
    doc.setFontSize(16)
    doc.text('DesaKita - Laporan Booking', 14, 18)
    doc.setFontSize(11)
    doc.text(title, 14, 26)
    doc.text(`Periode: ${report.range.start} s/d ${report.range.end}`, 14, 33)

    doc.setFontSize(10)
    doc.text(
      `Total: ${report.summary.total} | Disetujui: ${report.summary.approved} | Menunggu: ${report.summary.pending} | Ditolak: ${report.summary.rejected}`,
      14,
      41
    )

    autoTable(doc, {
      startY: 48,
      head: [['Periode', 'Total', 'Disetujui', 'Menunggu', 'Ditolak']],
      body: report.chart.map((row) => [
        row.label,
        String(row.total),
        String(row.approved),
        String(row.pending),
        String(row.rejected),
      ]),
    })

    const finalY = (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable
      ?.finalY ?? 48

    autoTable(doc, {
      startY: finalY + 10,
      head: [['Tanggal', 'Pengguna', 'Destinasi', 'Penginapan', 'Status']],
      body: report.bookings.slice(0, 30).map((b) => [
        b.created_at?.slice(0, 10) ?? '',
        b.user?.name ?? b.guest_name,
        b.destination?.name ?? '',
        b.accommodation_name,
        b.status,
      ]),
    })

    doc.save(`laporan-booking-${period}-${report.range.end}.pdf`)
  }

  return (
    <div>
      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            Laporan Booking
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Grafik dan ringkasan booking — dapat dicetak ke PDF
          </p>
        </div>
        <button
          type="button"
          onClick={exportPdf}
          disabled={!report || loading}
          className="px-4 py-2 bg-[#2d5f3f] text-white rounded-lg text-sm font-medium disabled:opacity-50 hover:bg-[#234a32]"
        >
          Cetak PDF
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">{error}</div>
      )}

      <div className="flex gap-2 mb-6 flex-wrap">
        {(['daily', 'monthly', 'quarterly'] as Period[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPeriod(p)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              period === p
                ? 'bg-[#2d5f3f] text-white'
                : 'bg-white dark:bg-gray-800 border dark:border-gray-600'
            }`}
          >
            {periodLabel[p]}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-gray-500">Memuat laporan...</p>
      ) : report ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total', value: report.summary.total, color: 'text-gray-900' },
              { label: 'Disetujui', value: report.summary.approved, color: 'text-green-600' },
              { label: 'Menunggu', value: report.summary.pending, color: 'text-amber-600' },
              { label: 'Ditolak', value: report.summary.rejected, color: 'text-red-600' },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow border dark:border-gray-700"
              >
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className={`text-2xl font-bold ${s.color} dark:text-white`}>{s.value}</p>
              </div>
            ))}
          </div>

          <div
            ref={chartRef}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow border dark:border-gray-700 mb-8"
          >
            <h3 className="font-semibold dark:text-white mb-4">Grafik Booking</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={report.chart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="approved" name="Disetujui" fill="#2d5f3f" />
                  <Bar dataKey="pending" name="Menunggu" fill="#f59e0b" />
                  <Bar dataKey="rejected" name="Ditolak" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow border dark:border-gray-700 overflow-hidden">
            <div className="p-4 border-b dark:border-gray-700">
              <h3 className="font-semibold dark:text-white">Detail Booking</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-900/50 text-left">
                  <tr>
                    <th className="p-3">Tanggal</th>
                    <th className="p-3">Pengguna</th>
                    <th className="p-3">Destinasi</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y dark:divide-gray-700">
                  {report.bookings.map((b) => (
                    <tr key={b.id}>
                      <td className="p-3 dark:text-gray-300">
                        {b.created_at?.slice(0, 10)}
                      </td>
                      <td className="p-3 dark:text-gray-300">{b.user?.name}</td>
                      <td className="p-3 dark:text-gray-300">{b.destination?.name}</td>
                      <td className="p-3 capitalize dark:text-gray-300">{b.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}
