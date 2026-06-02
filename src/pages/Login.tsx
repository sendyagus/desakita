import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { ApiError } from '../lib/api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, user, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const routeState = location.state as
    | { from?: string; openBooking?: boolean; accommodation_id?: number }
    | undefined

  useEffect(() => {
    if (!authLoading && user) {
      if (routeState?.from) {
        navigate(routeState.from, {
          replace: true,
          state: routeState.openBooking
            ? { openBooking: true, accommodation_id: routeState.accommodation_id }
            : undefined,
        })
        return
      }
      navigate(user.is_admin ? '/admin' : '/dashboard', { replace: true })
    }
  }, [authLoading, user, navigate, routeState?.from, routeState?.openBooking, routeState?.accommodation_id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !password) {
      setError('Mohon isi semua field')
      return
    }

    try {
      setError('')
      setLoading(true)
      const loggedIn = await signIn(email, password)
      if (routeState?.from) {
        navigate(routeState.from, {
          replace: true,
          state: routeState.openBooking
            ? { openBooking: true, accommodation_id: routeState.accommodation_id }
            : undefined,
        })
        return
      }
      navigate(loggedIn.is_admin ? '/admin' : '/dashboard')
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Gagal masuk. Periksa email dan password Anda.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <Link to="/" className="inline-block">
              <h1 className="text-3xl font-bold text-primary-600 dark:text-green-400">
                DesaKita
              </h1>
            </Link>
            <h2 className="mt-4 text-2xl font-semibold text-gray-900 dark:text-white">
              Masuk ke Akun Anda
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Selamat datang kembali!</p>
          </div>

          {error && (
            <div className="mb-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-500 bg-white dark:bg-gray-900 dark:text-white"
                placeholder="nama@email.com"
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-500 bg-white dark:bg-gray-900 dark:text-white"
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition disabled:opacity-50"
            >
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>

          <p className="mt-4 text-xs text-center text-gray-500 dark:text-gray-400">
          </p>

          <div className="mt-6 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              Belum punya akun?{' '}
              <Link to="/register" className="text-primary-600 dark:text-green-400 font-medium">
                Daftar sekarang
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
