import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import EventCard from '../components/EventCard'
import { useApp } from '../context/AppContext'
import { CATEGORIES } from '../data/seed'
import { eventImage, formatDate, formatTime, isUpcoming, seatsLeft } from '../lib/utils'

export default function Home() {
  const { events, registrations, user } = useApp()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const upcoming = events
    .filter(isUpcoming)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
  const featured = upcoming.slice(0, 3)
  const nextEvent = upcoming[0]
  const totalSeats = upcoming.reduce((sum, e) => sum + e.capacity, 0)

  const onSubmit = (e) => {
    e.preventDefault()
    navigate(query.trim() ? `/events?q=${encodeURIComponent(query.trim())}` : '/events')
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-indigo-50">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              {upcoming.length} upcoming events on campus
            </p>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Find your next campus moment.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-indigo-100 sm:text-lg">
              Discover hackathons, workshops and cultural nights. Register in seconds and
              keep every seat you book in one simple dashboard.
            </p>

            <form onSubmit={onSubmit} className="mt-7 flex max-w-xl flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  🔍
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search events, clubs or venues…"
                  aria-label="Search events"
                  className="w-full rounded-xl border border-transparent bg-white py-3 pl-10 pr-3 text-sm text-slate-900 shadow-lg placeholder-slate-400 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-white/40"
                />
              </div>
              <button type="submit" className="btn bg-white text-indigo-700 hover:bg-indigo-50">
                Search events
              </button>
            </form>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-indigo-100">
              <span>
                <strong className="text-white">{totalSeats}</strong> seats available
              </span>
              <span>
                <strong className="text-white">{CATEGORIES.length}</strong> event categories
              </span>
              <span>
                <strong className="text-white">{registrations.length}</strong> registrations
                made
              </span>
            </div>
          </div>

          {nextEvent && (
            <div className="rounded-2xl bg-white/95 p-5 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                  Happening next
                </p>
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                  {nextEvent.category}
                </span>
              </div>
              <div className="relative mt-4 h-32 overflow-hidden rounded-xl">
                <img
                  src={eventImage(nextEvent)}
                  alt={nextEvent.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                <p className="absolute inset-x-3 bottom-2 text-xs font-medium text-white/90">
                  📍 {nextEvent.venue}
                </p>
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">{nextEvent.title}</h2>
              <p className="mt-1 text-sm text-slate-500">
                {formatDate(nextEvent.date)} · {formatTime(nextEvent.date)}
              </p>
              <p className="text-sm text-slate-500">📍 {nextEvent.venue}</p>
              <div className="mt-4 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-500">
                  {seatsLeft(registrations, nextEvent)} of {nextEvent.capacity} seats left
                </span>
                <Link to={`/events/${nextEvent.id}`} className="text-indigo-600 hover:underline">
                  View details →
                </Link>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-indigo-500"
                  style={{
                    width: `${Math.min(
                      100,
                      ((nextEvent.capacity - seatsLeft(registrations, nextEvent)) /
                        nextEvent.capacity) *
                        100,
                    )}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quick actions */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="-mt-7 grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: '🔎',
              title: 'Explore events',
              text: 'Search by name, club or category.',
              to: '/events',
            },
            {
              icon: '⚡',
              title: 'Register fast',
              text: 'Reserve a seat with a short form.',
              to: user?.role === 'student' ? '/dashboard' : '/login',
            },
            {
              icon: '🎫',
              title: 'Track your seats',
              text: 'See and manage every registration.',
              to: user?.role === 'student' ? '/my-registrations' : '/login',
            },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="card group flex items-start gap-3 bg-white/95 p-4 shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-lg">
                {item.icon}
              </span>
              <span>
                <span className="flex items-center gap-1 text-sm font-bold text-slate-900">
                  {item.title}
                  <span className="text-indigo-500 transition group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
                <span className="mt-0.5 block text-xs text-slate-500">{item.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured events */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="section-title">Upcoming on campus</h2>
            <p className="mt-1 text-sm text-slate-500">
              The next three events that are open for registration.
            </p>
          </div>
          <Link to="/events" className="btn-secondary">
            View all events
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="section-title">Browse by category</h2>
          <p className="mt-1 text-sm text-slate-500">Pick what fits your mood this week.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {CATEGORIES.map((category) => (
              <Link
                key={category}
                to={`/events?category=${encodeURIComponent(category)}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="section-title">How it works</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Create your profile',
              text: 'Log in with your campus account so your details fill in automatically.',
            },
            {
              step: '02',
              title: 'Pick an event',
              text: 'Use search and filters to find events that match your interests and free time.',
            },
            {
              step: '03',
              title: 'Save your seat',
              text: 'Send the registration form and your seat is saved right on this device.',
            },
          ].map((item) => (
            <div key={item.step} className="card p-6">
              <span className="text-sm font-extrabold text-indigo-600">{item.step}</span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
