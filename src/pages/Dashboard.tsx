import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Navbar from '../components/Navbar'
import AdminDestinationsPanel from '../components/AdminDestinationsPanel'

type DashboardView = 'overview' | 'destinations'

export default function Dashboard() {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const isDestinationsPath = location.pathname.includes('/destinasi')
  const [view, setView] = useState<DashboardView>(
    isDestinationsPath ? 'destinations' : 'overview'
  )

  useEffect(() => {
    setView(isDestinationsPath ? 'destinations' : 'overview')
  }, [isDestinationsPath])

  const goDestinations = () => navigate('/dashboard/destinasi')
  const goOverview = () => navigate('/dashboard')

  if (view === 'destinations' && !user?.is_admin) {
    return <Navigate to="/dashboard" replace />
  }

  const userDestinations = [
    {
      id: 1,
      name: 'Pantai Indah',
      visitDate: '15 Maret 2026',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&auto=format&fit=crop',
    },
    {
      id: 2,
      name: 'Gunung Hijau',
      visitDate: '20 Februari 2026',
      rating: 4,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format&fit=crop',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'destinations' ? (
          <AdminDestinationsPanel onBack={goOverview} />
        ) : (
          <>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Selamat Datang, {user?.name || 'Traveler'}!
              </h1>
              <p className="text-gray-600 dark:text-gray-400">Email: {user?.email}</p>
              {user?.is_admin && (
                <span className="inline-block mt-2 text-xs bg-[#2d5f3f] text-white px-2 py-0.5 rounded">
                  Administrator
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <p className="text-gray-600 dark:text-gray-400 text-sm">Destinasi Dikunjungi</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">12</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <p className="text-gray-600 dark:text-gray-400 text-sm">Total Review</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">8</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <p className="text-gray-600 dark:text-gray-400 text-sm">Wishlist</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">5</p>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Kunjungan Terakhir
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {userDestinations.map((destination) => (
                  <div
                    key={destination.id}
                    className="flex border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
                  >
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-32 h-32 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {destination.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Dikunjungi: {destination.visitDate}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Aksi Cepat
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <Link
                  to="/wisata"
                  className="flex items-center justify-center p-4 border-2 border-primary-600 text-primary-600 dark:text-green-400 dark:border-green-400 rounded-lg hover:bg-primary-50 dark:hover:bg-gray-700 transition"
                >
                  Cari Destinasi
                </Link>
                <Link
                  to="/guide"
                  className="flex items-center justify-center p-4 border-2 border-primary-600 text-primary-600 dark:text-green-400 dark:border-green-400 rounded-lg hover:bg-primary-50 dark:hover:bg-gray-700 transition"
                >
                  AI Guide
                </Link>
                {user?.is_admin && (
                  <button
                    type="button"
                    onClick={goDestinations}
                    className="flex items-center justify-center p-4 border-2 border-[#2d5f3f] bg-[#2d5f3f] text-white rounded-lg hover:bg-[#234a32] transition font-medium"
                  >
                    Kelola Destinasi
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
