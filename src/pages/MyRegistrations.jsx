import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import StatCard from '../components/StatCard'
import { useApp } from '../context/AppContext'
import { formatDate, formatDateTime, formatTime, isPast, shortDate } from '../lib/utils'

const TABS = ['Upcoming', 'Past', 'All']

export default function MyRegistrations() {
  const { registrations, events, user, cancelRegistration, showToast } = useApp()
  const [tab, setTab] = useState('Upcoming')
  const [toCancel, setToCancel] = useState(null)

  const mine = useMemo(() => {
    const rows = registrations
      .filter((r) => r.email.toLowerCase() === user.email.toLowerCase())
      .map((r) => ({ ...r, event: events.find((e) => e.id === r.eventId) }))
      .filter((r) => r.event)
    return rows.sort((a, b) => new Date(a.event.date) - new Date(b.event.date))
  }, [registrations, events, user.email])

  const upcoming = mine.filter((r) => !isPast(r.event))
  const past = mine.filter((r) => isPast(r.event))
  const visible = tab === 'Upcoming' ? upcoming : tab === 'Past' ? past : mine

  const handleCancel = () => {
    if (!toCancel) return
    cancelRegistration(toCancel.id)
    showToast(`Registration for "${toCancel.event.title}" is cancelled.`)
    setToCancel(null)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Your tickets
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            My registrations
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            All events you signed up for, in one place.
          </p>
        </div>
        <Link to="/events" className="btn-primary">
          Find more events
        </Link>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <StatCard icon="🎫" label="Total registrations" value={mine.length} tone="indigo" />
        <StatCard icon="📅" label="Upcoming" value={upcoming.length} tone="emerald" />
        <StatCard icon="✅" label="Attended" value={past.length} tone="violet" />
      </div>

      <div className="mt-6 flex w-full max-w-sm rounded-xl border border-slate-200 bg-white p-1">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
              tab === t ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            {t}
            <span className="ml-1.5 text-xs opacity-70">
              {t === 'Upcoming' ? upcoming.length : t === 'Past' ? past.length : mine.length}
            </span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon="🎟️"
            title={
              tab === 'Past' ? 'No past registrations yet' : 'You have no registrations here'
            }
            message={
              tab === 'Upcoming'
                ? 'Browse the events page and save a seat at your next campus event.'
                : tab === 'Past'
                  ? 'Events you attended will appear here after the event date.'
                  : 'Register for an event to see it here.'
            }
            actionLabel="Browse events"
            actionTo="/events"
          />
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {visible.map((registration) => {
            const { day, month } = shortDate(registration.event.date)
            return (
              <li key={registration.id} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-indigo-50 leading-none">
                    <div className="text-center">
                      <span className="block text-lg font-extrabold text-indigo-700">{day}</span>
                      <span className="block text-[10px] font-bold tracking-wider text-indigo-500">
                        {month}
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <Link
                      to={`/events/${registration.event.id}`}
                      className="text-base font-bold leading-snug text-slate-900 hover:text-indigo-700"
                    >
                      {registration.event.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {formatDate(registration.event.date)} · {formatTime(registration.event.date)}
                    </p>
                    <p className="text-xs text-slate-500">📍 {registration.event.venue}</p>
                  </div>
                </div>

                <div className="sm:ml-auto sm:text-right">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      isPast(registration.event)
                        ? 'bg-slate-100 text-slate-600'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {isPast(registration.event) ? 'Past event' : 'Confirmed'}
                  </span>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Booked on {formatDateTime(registration.registeredAt)}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 sm:justify-end">
                    <Link
                      to={`/events/${registration.event.id}`}
                      className="btn-secondary px-3 py-1.5 text-xs"
                    >
                      View event
                    </Link>
                    {!isPast(registration.event) && (
                      <button
                        type="button"
                        onClick={() => setToCancel(registration)}
                        className="btn px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <ConfirmDialog
        open={Boolean(toCancel)}
        title="Cancel this registration?"
        message={
          toCancel
            ? `Your seat for "${toCancel.event.title}" will be released. You can register again later if seats are open.`
            : ''
        }
        confirmLabel="Yes, cancel"
        cancelLabel="Keep my seat"
        danger
        onConfirm={handleCancel}
        onCancel={() => setToCancel(null)}
      />
    </div>
  )
}
