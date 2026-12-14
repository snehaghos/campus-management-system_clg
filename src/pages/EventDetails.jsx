import { Link, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import EventCard from '../components/EventCard'
import { useApp } from '../context/AppContext'
import {
  categoryClass,
  eventImage,
  formatDate,
  formatTime,
  isPast,
  seatsLeft,
  seatsTaken,
} from '../lib/utils'

export default function EventDetails() {
  const { id } = useParams()
  const { events, registrations, user, isRegistered } = useApp()
  const event = events.find((e) => e.id === id)

  if (!event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          icon="🗓️"
          title="Event not found"
          message="This event may have been removed by the admin."
          actionLabel="Browse all events"
          actionTo="/events"
        />
      </div>
    )
  }

  const taken = seatsTaken(registrations, event.id)
  const left = seatsLeft(registrations, event)
  const past = isPast(event)
  const full = left === 0
  const registered = user?.role === 'student' && isRegistered(event.id, user.email)

  const related = events
    .filter((e) => e.id !== event.id && e.category === event.category && !isPast(e))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3)

  let cta
  if (past) {
    cta = <span className="btn-secondary w-full cursor-not-allowed">Registration closed</span>
  } else if (registered) {
    cta = (
      <Link to="/my-registrations" className="btn-primary w-full">
        ✓ You are registered — view ticket
      </Link>
    )
  } else if (full) {
    cta = <span className="btn-secondary w-full cursor-not-allowed">Event is full</span>
  } else if (!user) {
    cta = (
      <>
        <Link to={`/register/${event.id}`} className="btn-primary w-full">
          Register for this event
        </Link>
        <p className="mt-2 text-center text-xs text-slate-500">
          You will be asked to log in first.
        </p>
      </>
    )
  } else if (user.role === 'admin') {
    cta = (
      <Link to={`/admin/events/${event.id}/edit`} className="btn-primary w-full">
        Edit this event
      </Link>
    )
  } else {
    cta = (
      <Link to={`/register/${event.id}`} className="btn-primary w-full">
        Register for this event
      </Link>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs font-medium text-slate-500">
        <Link to="/" className="hover:text-indigo-600">
          Home
        </Link>
        <span>/</span>
        <Link to="/events" className="hover:text-indigo-600">
          Events
        </Link>
        <span>/</span>
        <span className="truncate text-slate-700">{event.title}</span>
      </nav>

      <div className="relative overflow-hidden rounded-2xl text-white shadow-soft">
        <img
          src={eventImage(event)}
          alt={event.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/70 to-slate-950/40" />
        <div className="relative flex flex-col gap-4 p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              {event.category}
            </span>
            {past ? (
              <span className="rounded-full bg-rose-500/90 px-3 py-1 text-xs font-semibold">
                Past event
              </span>
            ) : (
              <span className="rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-semibold">
                Registration open
              </span>
            )}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold leading-tight text-white sm:text-4xl">
              {event.title}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/85">
              <span>📅 {formatDate(event.date)}</span>
              <span>🕒 {formatTime(event.date)}</span>
              <span>📍 {event.venue}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="text-lg font-bold text-slate-900">About this event</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-600">
              {event.description}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { icon: '📅', label: 'Date', value: formatDate(event.date) },
                {
                  icon: '🕒',
                  label: 'Time',
                  value: event.endDate
                    ? `${formatTime(event.date)} – ${formatTime(event.endDate)}`
                    : formatTime(event.date),
                },
                { icon: '📍', label: 'Venue', value: event.venue },
                { icon: '👥', label: 'Organised by', value: event.organizer },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3"
                >
                  <span className="text-lg" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-800">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-6">
            <h2 className="text-lg font-bold text-slate-900">Who can join</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              This event is open to all current students of the college. Bring your student ID
              card on the day of the event. Seats are confirmed on a first-come, first-served
              basis.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li className="flex gap-2">
                <span className="text-emerald-600">✓</span> Free campus entry with a valid
                student ID
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-600">✓</span> Cancel your registration at any
                time from My Registrations
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-600">✓</span> Reach the venue 15 minutes early
                for a smooth check-in
              </li>
            </ul>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <div className="flex items-baseline justify-between">
              <p className="text-sm font-bold text-slate-900">Seats</p>
              <p className="text-sm font-semibold text-slate-500">
                {taken} / {event.capacity} filled
              </p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${full ? 'bg-rose-500' : 'bg-indigo-500'}`}
                style={{ width: `${Math.min(100, (taken / event.capacity) * 100)}%` }}
              />
            </div>
            <p className={`mt-2 text-xs font-semibold ${full ? 'text-rose-600' : 'text-slate-500'}`}>
              {full ? 'No seats left' : `${left} seat${left === 1 ? '' : 's'} still open`}
            </p>
            <div className="mt-5">{cta}</div>
            <p className="mt-3 text-center text-[11px] text-slate-400">
              Cancel free of charge from your dashboard.
            </p>
          </div>

          <div className="card flex items-center gap-3 p-4">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-lg">
              🎓
            </span>
            <div>
              <p className="text-xs text-slate-500">Organised by</p>
              <p className="text-sm font-bold text-slate-900">{event.organizer}</p>
            </div>
            <span
              className={`ml-auto rounded-full px-2.5 py-1 text-[11px] font-semibold ${categoryClass(event.category)}`}
            >
              {event.category}
            </span>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="section-title">More {event.category} events</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
