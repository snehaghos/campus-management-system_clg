import { Link } from 'react-router-dom'

export default function EmptyState({
  icon = '🎫',
  title,
  message,
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <span className="text-4xl" aria-hidden="true">
        {icon}
      </span>
      <h2 className="mt-4 text-lg font-bold text-slate-900">{title}</h2>
      {message && <p className="mt-1 max-w-sm text-sm text-slate-500">{message}</p>}
      {actionLabel &&
        (actionTo ? (
          <Link to={actionTo} className="btn-primary mt-6">
            {actionLabel}
          </Link>
        ) : (
          <button type="button" onClick={onAction} className="btn-primary mt-6">
            {actionLabel}
          </button>
        ))}
    </div>
  )
}
