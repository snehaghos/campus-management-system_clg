import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard'
import StatCard from '../components/StatCard'
import { useApp } from '../context/AppContext'
import {
  categoryClass,
  eventImage,
  formatDate,
  formatTime,
  isPast,
  isUpcoming,
  seatsLeft,
} from '../lib/utils'

export default function StudentDashboard() {
  const { user, events, registrations } = useApp()

  const mine = registrations
    .filter((r) => r.email.toLowerCase() === user.email.toLowerCase())
    .map((r) => ({ ...r, event: events.find((e) => e.id === r.eventId) }))
    .filter((r) => r.event)

  const upcomingMine = mine
    .filter((r) => !isPast(r.event))
    .sort((a, b) => new Date(a.event.date) - new Date(b.event.date))
  const pastMine = mine.filter((r) => isPast(r.event))
  const nextRegistration = upcomingMine[0]

  const recommended = events
    .filter(
      (e) =>
        isUpcoming(e) &&
        !mine.some((r) => r.eventId === e.id) &&
        seatsLeft(registrations, e) > 0,
    )
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3)

  const firstName = user.name?.split(' ')[0] || 'student'

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Student dashboard
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Hello, {firstName} 👋
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Here is what is happening with your campus events.
          </p>
        </div>
        <Link to="/events" className="btn-primary">
          Browse events
        </Link>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon="🎫" label="Registrations" value={mine.length} tone="indigo" />
        <StatCard icon="📅" label="Upcoming" value={upcomingMine.length} tone="emerald" />
        <StatCard icon="✅" label="Attended" value={pastMine.length} tone="violet" />
        <StatCard
          icon="🏫"
          label="Events on campus"
          value={events.filter(isUpcoming).length}
          tone="amber"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <section>
            <div className="flex items-end justify-between">
              <h2 className="text-lg font-bold text-slate-900">Your next event</h2>
              <Link to="/my-registrations" className="text-xs font-semibold text-indigo-600 hover:underline">
                All registrations →
              </Link>
            </div>

            {nextRegistration ? (
              <div className="card mt-3 overflow-hidden">
                <div className="relative h-36">
                  <img
                    src={eventImage(nextRegistration.event)}
                    alt={nextRegistration.event.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                  <div className="absolute inset-x-4 bottom-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                      {nextRegistration.event.category}
                    </p>
                    <h3 className="truncate text-lg font-bold text-white">
                      {nextRegistration.event.title}
                    </h3>
                    <p className="text-xs text-white/85">
                      {formatDate(nextRegistration.event.date)} ·{' '}
                      {formatTime(nextRegistration.event.date)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <p className="text-sm text-slate-600">📍 {nextRegistration.event.venue}</p>
                  <Link
                    to={`/events/${nextRegistration.event.id}`}
                    className="btn-secondary"
                  >
                    View event details
                  </Link>
                </div>
              </div>
            ) : (
              <div className="card mt-3 p-6 text-center">
                <p className="text-3xl">🗓️</p>
                <p className="mt-2 text-sm font-bold text-slate-900">
                  No upcoming registrations
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Pick an event below and save your seat.
                </p>
                <Link to="/events" className="btn-primary mt-4">
                  Find an event
                </Link>
              </div>
            )}
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Recommended for you</h2>
            <p className="mt-1 text-xs text-slate-500">
              Open events that you have not registered for yet.
            </p>
            {recommended.length > 0 ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {recommended.slice(0, 2).map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <p className="card mt-3 p-5 text-sm text-slate-500">
                You are registered for all open events. Well done! 🎉
              </p>
            )}
          </section>
        </div>

        <aside className="space-y-6">
          <section className="card p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Registration history</h2>
              <Link to="/my-registrations" className="text-xs font-semibold text-indigo-600 hover:underline">
                View all
              </Link>
            </div>
            {mine.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">Nothing registered yet.</p>
            ) : (
              <ul className="mt-3 divide-y divide-slate-100">
                {[...mine]
                  .sort((a, b) => new Date(b.event.date) - new Date(a.event.date))
                  .slice(0, 4)
                  .map((r) => (
                    <li key={r.id} className="flex items-center gap-3 py-3">
                      <img
                        src={eventImage(r.event)}
                        alt=""
                        className="h-9 w-9 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <Link
                          to={`/events/${r.event.id}`}
                          className="block truncate text-sm font-semibold text-slate-800 hover:text-indigo-600"
                        >
                          {r.event.title}
                        </Link>
                        <p className="text-[11px] text-slate-400">
                          {formatDate(r.event.date)}
                        </p>
                      </div>
                      <span
                        className={`ml-auto shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          isPast(r.event)
                            ? 'bg-slate-100 text-slate-600'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {isPast(r.event) ? 'Past' : 'Confirmed'}
                      </span>
                    </li>
                  ))}
              </ul>
            )}
          </section>

          <section className="card p-5">
            <h2 className="text-base font-bold text-slate-900">Your profile</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Email</dt>
                <dd className="truncate font-semibold text-slate-800">{user.email}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Student ID</dt>
                <dd className="font-semibold text-slate-800">{user.studentId || '—'}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Department</dt>
                <dd className="font-semibold text-slate-800">{user.department || '—'}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Year</dt>
                <dd className="font-semibold text-slate-800">{user.year || '—'}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-100">
              Categories for you
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Technology', 'Workshop', 'Cultural', 'Sports'].map((c) => (
                <Link
                  key={c}
                  to={`/events?category=${encodeURIComponent(c)}`}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryClass(c)}`}
                >
                  {c}
                </Link>
              ))}
            </div>
            <p className="mt-4 text-xs text-indigo-100">
              Students who explore more categories attend 2x more events.
            </p>
          </section>
        </aside>
      </div>
    </div>
  )
}
