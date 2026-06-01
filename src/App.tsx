import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import Home from './pages/Home'
import Login from './pages/Login.tsx'
import Register from './pages/Register.tsx'
import UserDashboard from './pages/UserDashboard.tsx'
import AdminDashboard from './pages/AdminDashboard.tsx'
import AIGuide from './pages/AIGuide'
import Wisata from './pages/Wisata'
import WisataDetail from './pages/WisataDetail'
import RekomendasiHasil from './pages/RekomendasiHasil'
import Tentang from './pages/Tentang'
function DashboardRedirect() {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
      </div>
    )
  }
  if (user?.is_admin) return <Navigate to="/admin" replace />
  return <UserDashboard />
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
      </div>
    )
  }

  return user ? <>{children}</> : <Navigate to="/login" replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/guide" element={<AIGuide />} />
      <Route path="/wisata" element={<Wisata />} />
      <Route path="/wisata/rekomendasi" element={<RekomendasiHasil />} />
      <Route path="/wisata/:id" element={<WisataDetail />} />
      <Route path="/tentang" element={<Tentang />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardRedirect />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/dashboard/destinasi" element={<Navigate to="/admin/destinasi" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </Router>
    </ThemeProvider>
  )
}

export default App
