import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { ROLE_HOME } from '../data/demoUsers'
import type { UserRole } from '../types'

export function ProtectedRoute({ allowed }: { allowed: UserRole[] }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />
  if (!allowed.includes(user.role)) {
    return <Navigate to={ROLE_HOME[user.role]} replace />
  }

  return <Outlet />
}
