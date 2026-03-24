import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

export default function ProtectedRoute({ adminOnly = false }) {
  const token = useAuthStore((s) => s.token)
  const roles = useAuthStore((s) => s.roles ?? [])

  if (!token) return <Navigate to="/login" replace />
  if (adminOnly && !roles.includes('ROLE_ADMIN')) return <Navigate to="/" replace />

  return <Outlet />
}
