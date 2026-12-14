import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6">
      <p className="text-6xl" aria-hidden="true">
        🧭
      </p>
      <p className="mt-4 text-sm font-bold uppercase tracking-wider text-indigo-600">
        Error 404
      </p>
      <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Page not found</h1>
      <p className="mt-2 text-sm text-slate-500">
        The page you asked for does not exist or may have moved.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          Go to home page
        </Link>
        <Link to="/events" className="btn-secondary">
          Browse events
        </Link>
      </div>
    </div>
  )
}
