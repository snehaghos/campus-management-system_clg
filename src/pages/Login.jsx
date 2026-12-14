import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Login() {
  const { login, user, showToast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const finishLogin = (loggedInUser) => {
    showToast(`Welcome back, ${loggedInUser.name}!`)
    const from = location.state?.from
    if (from) navigate(from, { replace: true })
    else navigate(loggedInUser.role === 'admin' ? '/admin' : '/dashboard', { replace: true })
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setError('')
    try {
      if (!email.trim() || !password) {
        throw new Error('Please enter your email and password.')
      }
      finishLogin(login(email, password))
    } catch (err) {
      setError(err.message)
    }
  }

  const fillDemo = (role) => {
    if (role === 'admin') {
      setEmail('admin@campus.edu')
      setPassword('admin123')
    } else {
      setEmail('sneha@campus.edu')
      setPassword('student123')
    }
    setError('')
  }

  if (user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
        <p className="text-5xl">👋</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">You are already logged in</h1>
        <p className="mt-2 text-sm text-slate-600">
          Signed in as <strong>{user.name}</strong> ({user.role}).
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

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:items-start lg:py-16">
      <div className="card p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          Welcome back
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Log in to CampusConnect</h1>
        <p className="mt-2 text-sm text-slate-500">
          Use your campus email to register for events or to manage them as an admin.
        </p>

        {location.state?.reason && (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-sm font-medium text-amber-800">
            {location.state.reason}
          </p>
        )}

        <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="login-email" className="label">
              Campus email
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              placeholder="you@campus.edu"
              required
            />
          </div>
          <div>
            <label htmlFor="login-password" className="label">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
              placeholder="Your password"
              required
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700"
            >
              {error}
            </p>
          )}

          <button type="submit" className="btn-primary w-full">
            Log in
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-400">
          This is a demo app. Accounts are stored on this device only.
        </p>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white shadow-soft">
          <h2 className="text-lg font-bold text-white">Demo accounts</h2>
          <p className="mt-1 text-sm text-indigo-100">
            Use one of these accounts to try both sides of the app.
          </p>
          <div className="mt-5 space-y-3">
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold">🎓 Student</p>
                  <p className="mt-0.5 text-xs text-indigo-100">
                    sneha@campus.edu · student123
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fillDemo('student')}
                  className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50"
                >
                  Use student
                </button>
              </div>
            </div>
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold">🛡️ Admin</p>
                  <p className="mt-0.5 text-xs text-indigo-100">
                    admin@campus.edu · admin123
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fillDemo('admin')}
                  className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50"
                >
                  Use admin
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <p className="text-sm font-bold text-slate-900">No account yet?</p>
          <p className="mt-1 text-sm text-slate-500">
            Students do not need to sign up. Any registration form on this device works without
            a login. Log in only to see your personal dashboard.
          </p>
          <Link to="/events" className="btn-secondary mt-4 w-full">
            Browse events instead
          </Link>
        </div>
      </div>
    </div>
  )
}
