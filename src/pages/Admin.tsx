import { Navigate } from 'react-router-dom'

/** Halaman admin lama — dialihkan ke dashboard */
export default function Admin() {
  return <Navigate to="/dashboard/destinasi" replace />
}
