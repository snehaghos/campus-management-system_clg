import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const navLinkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition ${
    isActive
      ? 'bg-indigo-50 text-indigo-700'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`

export default function Navbar() {
  const { user, logout, showToast } = useApp()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/events', label: 'All Events' },
  ]

  if (user?.role === 'student') {
    links.push(
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/my-registrations', label: 'My Registrations' },
    )
  }

  if (user?.role === 'admin') {
    links.push({ to: '/admin', label: 'Admin Dashboard' })
  }

  const handleLogout = () => {
    logout()
    setOpen(false)
    showToast('You are logged out.')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-base font-extrabold text-white shadow-soft">
            CC
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              CampusConnect
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
              Event Hub
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {user.name?.charAt(0) || 'U'}
                </span>
                <span className="text-xs leading-tight">
                  <span className="block font-semibold text-slate-800">{user.name}</span>
                  <span className="block capitalize text-slate-500">{user.role}</span>
                </span>
              </div>
              <button type="button" onClick={handleLogout} className="btn-secondary">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">
                Log in
              </Link>
              <Link to="/events" className="btn-primary">
                Browse events
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-lg">{open ? '✕' : '☰'}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 border-t border-slate-100 pt-3">
            {user ? (
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm">
                  <p className="font-semibold text-slate-800">{user.name}</p>
                  <p className="text-xs capitalize text-slate-500">{user.role}</p>
                </div>
                <button type="button" onClick={handleLogout} className="btn-secondary">
                  Log out
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="btn-primary w-full">
                Log in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
