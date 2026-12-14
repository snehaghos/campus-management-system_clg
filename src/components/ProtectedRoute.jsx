import { Link, Navigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function ProtectedRoute({ role, children }) {
  const { user } = useApp()
  const location = useLocation()

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname, reason: 'Please log in to continue.' }}
      />
    )
  }

  if (role && user.role !== role) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-5xl">🔒</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">Access denied</h1>
        <p className="mt-2 text-sm text-slate-600">
          This page is only for {role === 'admin' ? 'administrators' : 'students'}. You are
          logged in as a {user.role}.
        </p>
        <Link
          to={user.role === 'admin' ? '/admin' : '/dashboard'}
          className="btn-primary mt-6"
        >
          Go to my dashboard
        </Link>
      </div>
    )
  }

  return children
}
