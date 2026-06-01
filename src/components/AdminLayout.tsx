import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Navbar from './Navbar'

const navItems = [
  { path: '/admin', label: 'Ringkasan', icon: '📊', end: true },
  { path: '/admin/destinasi', label: 'Destinasi', icon: '🏝️' },
  { path: '/admin/booking', label: 'Booking', icon: '📋' },
  { path: '/admin/laporan', label: 'Laporan', icon: '📈' },
  { path: '/admin/users', label: 'Pengguna', icon: '👥' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const location = useLocation()

  const isActive = (path: string, end?: boolean) => {
    if (end) return location.pathname === path
    return location.pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-gray-950 transition-colors">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 shrink-0">
            <div className="bg-[#1a3d2e] text-white rounded-2xl p-5 shadow-lg">
              <p className="text-xs uppercase tracking-wider text-green-200/80 mb-1">
                Panel Admin
              </p>
              <h2 className="font-bold text-lg truncate">{user?.name}</h2>
              <p className="text-sm text-green-100/70 truncate mb-5">{user?.email}</p>
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                      isActive(item.path, item.end)
                        ? 'bg-white/20 text-white'
                        : 'text-green-100 hover:bg-white/10'
                    }`}
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link
                to="/"
                className="mt-5 block text-center text-xs text-green-200 hover:text-white"
              >
                ← Kembali ke situs
              </Link>
            </div>
          </aside>
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  )
}
