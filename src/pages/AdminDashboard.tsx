import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import AdminLayout from '../components/AdminLayout'
import AdminDestinationsPanel from '../components/AdminDestinationsPanel'
import AdminBookingsPanel from '../components/AdminBookingsPanel'
import AdminUsersPanel from '../components/AdminUsersPanel'
import AdminReportsPanel from '../components/AdminReportsPanel'
import { api } from '../lib/api'

function AdminOverview() {
  const [stats, setStats] = useState({
    destinations: 0,
    bookings: 0,
    pending: 0,
    users: 0,
  })

  useEffect(() => {
    Promise.all([
      api.adminListDestinations(),
      api.adminListBookings(),
      api.adminListUsers(),
    ]).then(([dest, book, users]) => {
      setStats({
        destinations: dest.data.length,
        bookings: book.data.length,
        pending: book.data.filter((b) => b.status === 'pending').length,
        users: users.data.length,
      })
    })
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
        Ringkasan Admin
      </h2>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
        Pantau aktivitas platform DesaKita
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Destinasi', value: stats.destinations, icon: '🏝️' },
          { label: 'Total Booking', value: stats.bookings, icon: '📋' },
          { label: 'Booking Menunggu', value: stats.pending, icon: '⏳' },
          { label: 'Pengguna', value: stats.users, icon: '👥' },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow border dark:border-gray-700"
          >
            <span className="text-2xl">{s.icon}</span>
            <p className="text-sm text-gray-500 mt-2">{s.label}</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2d5f3f]" />
      </div>
    )
  }

  if (!user?.is_admin) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <AdminLayout>
      <Routes>
        <Route index element={<AdminOverview />} />
        <Route path="destinasi" element={<AdminDestinationsPanel />} />
        <Route path="booking" element={<AdminBookingsPanel />} />
        <Route path="laporan" element={<AdminReportsPanel />} />
        <Route path="users" element={<AdminUsersPanel />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminLayout>
  )
}
