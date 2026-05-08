import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Navbar() {
  const { user, signOut } = useAuth()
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
    <nav className="bg-[#e8f0e8] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#2d5f3f] rounded-md flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-[#2d5f3f]">DesaKita</span>
          </Link>
          
          {/* Center Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-[#2d5f3f] text-sm font-medium transition">
              Beranda
            </Link>
            <Link to="/wisata" className="text-gray-700 hover:text-[#2d5f3f] text-sm font-medium transition">
              Wisata
            </Link>
            <Link to="/guide" className="text-gray-700 hover:text-[#2d5f3f] text-sm font-medium transition">
              AI Guide
            </Link>
            <Link to="/tentang" className="text-gray-700 hover:text-[#2d5f3f] text-sm font-medium transition">
              Tentang
            </Link>
          </div>
          
          {/* Right Menu */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/dashboard" className="text-gray-700 hover:text-[#2d5f3f] text-sm font-medium transition">
                  Dashboard
                </Link>
                <button
                  onClick={handleSignOut}
                  className="text-gray-700 hover:text-[#2d5f3f] text-sm font-medium transition"
                >
                  Keluar
                </button>
                <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition border border-gray-200">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/download"
                  className="text-gray-700 hover:text-[#2d5f3f] text-sm font-medium transition"
                >
                  Download
                </Link>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-[#2d5f3f] text-sm font-medium transition"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="bg-[#2d5f3f] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#234a32] transition flex items-center space-x-1"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                  <span>Daftar</span>
                </Link>
                <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition border border-gray-200">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
