import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import {
  eventImage,
  formatDate,
  formatTime,
  isPast,
  seatsLeft,
  shortDate,
} from '../lib/utils'

export default function EventCard({ event }) {
  const { registrations } = useApp()
  const left = seatsLeft(registrations, event)
  const { day, month } = shortDate(event.date)
  const past = isPast(event)
  const full = left === 0
  const filled = Math.max(event.capacity - left, 0)

  return (
    <Link
      to={`/events/${event.id}`}
      className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-soft"
    >
      <div className="relative h-40 shrink-0 overflow-hidden">
        <img
          src={eventImage(event)}
          alt={event.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
        <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2 py-1 text-center leading-none shadow-sm">
          <span className="block text-base font-extrabold text-slate-900">{day}</span>
          <span className="block text-[10px] font-bold tracking-wider text-indigo-600">
            {month}
          </span>
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          {event.category}
        </span>
        <p className="absolute inset-x-3 bottom-2.5 truncate text-xs font-medium text-white/90">
          📍 {event.venue}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-base font-bold leading-snug text-slate-900 group-hover:text-indigo-700">
          {event.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-slate-500">
          {formatDate(event.date)} · {formatTime(event.date)}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{event.description}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className={full ? 'text-rose-600' : 'text-slate-500'}>
              {past
                ? 'Event ended'
                : full
                  ? 'Event is full'
                  : `${left} seat${left === 1 ? '' : 's'} left`}
            </span>
            <span className="text-slate-400">
              {filled}/{event.capacity}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${full ? 'bg-rose-500' : 'bg-indigo-500'}`}
              style={{ width: `${Math.min(100, (filled / Math.max(event.capacity, 1)) * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  )
}
