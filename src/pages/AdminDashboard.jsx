import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import StatCard from '../components/StatCard'
import { useApp } from '../context/AppContext'
import {
  categoryClass,
  eventImage,
  formatDate,
  formatDateTime,
  isPast,
  isUpcoming,
  seatsTaken,
} from '../lib/utils'

export default function AdminDashboard() {
  const { events, registrations, deleteEvent, showToast, user } = useApp()
  const [query, setQuery] = useState('')
  const [toDelete, setToDelete] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return [...events]
      .filter(
        (e) =>
          !q ||
          [e.title, e.category, e.venue, e.organizer].join(' ').toLowerCase().includes(q),
      )
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  }, [events, query])

  const upcomingCount = events.filter(isUpcoming).length
  const totalSeats = events.reduce((sum, e) => sum + e.capacity, 0)
  const fillRate = totalSeats ? Math.round((registrations.length / totalSeats) * 100) : 0

  const recent = [...registrations]
    .sort((a, b) => new Date(b.registeredAt) - new Date(a.registeredAt))
    .slice(0, 5)
    .map((r) => ({ ...r, event: events.find((e) => e.id === r.eventId) }))

  const handleDelete = () => {
    if (!toDelete) return
    deleteEvent(toDelete.id)
    showToast(`"${toDelete.title}" was deleted.`)
    setToDelete(null)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Admin console
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Event dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage events and see who registered. Signed in as {user.name}.
          </p>
        </div>
        <Link to="/admin/events/new" className="btn-primary">
          + Add new event
        </Link>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon="🗓️" label="Total events" value={events.length} tone="indigo" />
        <StatCard icon="📅" label="Upcoming" value={upcomingCount} tone="emerald" />
        <StatCard icon="🎫" label="Registrations" value={registrations.length} tone="violet" />
        <StatCard
          icon="📊"
          label="Seats filled"
          value={`${fillRate}%`}
          hint={`${registrations.length} of ${totalSeats} seats`}
          tone="amber"
        />
      </div>

      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">All events</h2>
            <p className="text-xs text-slate-500">
              Edit an event or remove it with the action buttons.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              🔍
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events…"
              aria-label="Search events in admin table"
              className="input pl-9"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              icon="📋"
              title={events.length === 0 ? 'No events yet' : 'No events match your search'}
              message={
                events.length === 0
                  ? 'Create your first campus event to get started.'
                  : 'Try a different keyword.'
              }
              actionLabel={events.length === 0 ? 'Add an event' : 'Clear search'}
              {...(events.length === 0
                ? { actionTo: '/admin/events/new' }
                : { onAction: () => setQuery('') })}
            />
          </div>
        ) : (
          <div className="card mt-4 overflow-hidden">
            <div className="thin-scroll overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Event</th>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="hidden px-4 py-3 font-semibold sm:table-cell">Category</th>
                    <th className="px-4 py-3 font-semibold">Seats</th>
                    <th className="px-4 py-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((event) => {
                    const taken = seatsTaken(registrations, event.id)
                    const pct = Math.min(100, Math.round((taken / event.capacity) * 100))
                    return (
                      <tr key={event.id} className="align-middle hover:bg-slate-50/60">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={eventImage(event)}
                              alt=""
                              className="h-10 w-10 shrink-0 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                              <Link
                                to={`/events/${event.id}`}
                                className="block max-w-[260px] truncate font-semibold text-slate-900 hover:text-indigo-700"
                              >
                                {event.title}
                              </Link>
                              <p className="truncate text-xs text-slate-500">
                                📍 {event.venue}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <p className="font-medium text-slate-700">{formatDate(event.date)}</p>
                          <p className="text-xs text-slate-400">
                            {isPast(event) ? 'Past' : 'Upcoming'}
                          </p>
                        </td>
                        <td className="hidden px-4 py-3 sm:table-cell">
                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${categoryClass(event.category)}`}
                          >
                            {event.category}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <p className="whitespace-nowrap text-xs font-semibold text-slate-700">
                            {taken} / {event.capacity}
                          </p>
                          <div className="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${
                                pct >= 100 ? 'bg-rose-500' : 'bg-indigo-500'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-1.5">
                            <Link
                              to={`/admin/events/${event.id}/edit`}
                              className="btn-secondary px-3 py-1.5 text-xs"
                            >
                              Edit
                            </Link>
                            <button
                              type="button"
                              onClick={() => setToDelete(event)}
                              className="btn px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-slate-900">Recent registrations</h2>
        <p className="text-xs text-slate-500">The latest five student sign-ups.</p>
        {recent.length === 0 ? (
          <p className="card mt-3 p-5 text-sm text-slate-500">No registrations yet.</p>
        ) : (
          <div className="card mt-3 overflow-hidden">
            <div className="thin-scroll overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Student</th>
                    <th className="px-4 py-3 font-semibold">Event</th>
                    <th className="hidden px-4 py-3 font-semibold md:table-cell">Student ID</th>
                    <th className="px-4 py-3 font-semibold">Registered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recent.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-800">{r.fullName}</p>
                        <p className="text-xs text-slate-500">{r.email}</p>
                      </td>
                      <td className="px-4 py-3">
                        {r.event ? (
                          <Link
                            to={`/events/${r.event.id}`}
                            className="block max-w-[240px] truncate font-medium text-slate-700 hover:text-indigo-700"
                          >
                            {r.event.title}
                          </Link>
                        ) : (
                          <span className="text-slate-400">Deleted event</span>
                        )}
                      </td>
                      <td className="hidden px-4 py-3 text-slate-600 md:table-cell">
                        {r.studentId || '—'}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
                        {formatDateTime(r.registeredAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this event?"
        message={
          toDelete
            ? `"${toDelete.title}" and all ${seatsTaken(registrations, toDelete)} registration(s) will be removed. This cannot be undone.`
            : ''
        }
        confirmLabel="Delete event"
        danger
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  )
}
