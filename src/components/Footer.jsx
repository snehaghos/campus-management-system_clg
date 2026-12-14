import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-[11px] text-white">
              CC
            </span>
            CampusConnect
          </p>
          <p className="mt-2 max-w-md text-sm text-slate-500">
            Find campus events, save your seat and keep all your registrations in one place.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-indigo-600">
            Home
          </Link>
          <Link to="/events" className="hover:text-indigo-600">
            All Events
          </Link>
          <Link to="/login" className="hover:text-indigo-600">
            Log in
          </Link>
        </div>
      </div>
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
        Campus Event Management System · Built for students and campus admins
      </div>
    </footer>
  )
}
