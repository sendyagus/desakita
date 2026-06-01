import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    try {
      await signOut()
      navigate('/')
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <nav className="bg-[#e8f0e8] dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-14">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#2d5f3f] rounded-md flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-[#2d5f3f] dark:text-green-400">DesaKita</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-[#2d5f3f] dark:hover:text-green-400 text-sm font-medium">
              Beranda
            </Link>
            <Link to="/wisata" className="text-gray-700 dark:text-gray-300 hover:text-[#2d5f3f] dark:hover:text-green-400 text-sm font-medium">
              Wisata
            </Link>
            <Link to="/guide" className="text-gray-700 dark:text-gray-300 hover:text-[#2d5f3f] dark:hover:text-green-400 text-sm font-medium">
              AI Guide
            </Link>
          </div>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full border border-gray-200 dark:border-gray-600 flex items-center justify-center text-lg hover:bg-white/50 dark:hover:bg-gray-700"
              title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            {user ? (
              <>
                <Link
                  to={user.is_admin ? '/admin' : '/dashboard'}
                  className="text-gray-700 dark:text-gray-300 hover:text-[#2d5f3f] text-sm font-medium hidden sm:inline"
                >
                  {user.is_admin ? 'Admin' : 'Dashboard'}
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="text-gray-700 dark:text-gray-300 hover:text-[#2d5f3f] text-sm font-medium"
                >
                  Keluar
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 dark:text-gray-300 hover:text-[#2d5f3f] text-sm font-medium"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="bg-[#2d5f3f] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#234a32]"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
