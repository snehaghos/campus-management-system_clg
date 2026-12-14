import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import EventCard from '../components/EventCard'
import { useApp } from '../context/AppContext'
import { CATEGORIES } from '../data/seed'
import { isPast, isUpcoming, seatsLeft } from '../lib/utils'

const TIME_FILTERS = ['Upcoming', 'This week', 'This month', 'Past', 'All']
const SORTS = [
  { value: 'date-asc', label: 'Date: soonest first' },
  { value: 'date-desc', label: 'Date: latest first' },
  { value: 'title', label: 'Title: A to Z' },
  { value: 'seats', label: 'Seats left: fewest first' },
]

function endOfThisWeek() {
  const d = new Date()
  d.setHours(23, 59, 59, 999)
  d.setDate(d.getDate() + (7 - d.getDay()))
  return d
}

function endOfThisMonth() {
  const d = new Date()
  d.setHours(23, 59, 59, 999)
  d.setMonth(d.getMonth() + 1, 0)
  return d
}

export default function Events() {
  const { events, registrations } = useApp()
  const [params, setParams] = useSearchParams()

  const [query, setQuery] = useState(params.get('q') || '')
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [time, setTime] = useState(
    TIME_FILTERS.includes(params.get('time')) ? params.get('time') : 'Upcoming',
  )
  const [sort, setSort] = useState(
    SORTS.some((s) => s.value === params.get('sort')) ? params.get('sort') : 'date-asc',
  )

  useEffect(() => {
    const next = {}
    if (query.trim()) next.q = query.trim()
    if (category !== 'All') next.category = category
    if (time !== 'Upcoming') next.time = time
    if (sort !== 'date-asc') next.sort = sort
    setParams(next, { replace: true })
  }, [query, category, time, sort, setParams])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()

    let list = events.filter((event) => {
      const matchesQuery =
        !q ||
        [event.title, event.description, event.venue, event.organizer, event.category]
          .join(' ')
          .toLowerCase()
          .includes(q)
      const matchesCategory = category === 'All' || event.category === category

      let matchesTime = true
      if (time === 'Upcoming') matchesTime = isUpcoming(event)
      else if (time === 'Past') matchesTime = isPast(event)
      else if (time === 'This week') {
        const date = new Date(event.date)
        matchesTime = date >= new Date() && date <= endOfThisWeek()
      } else if (time === 'This month') {
        const date = new Date(event.date)
        matchesTime = date >= new Date() && date <= endOfThisMonth()
      }

      return matchesQuery && matchesCategory && matchesTime
    })

    list = [...list].sort((a, b) => {
      if (sort === 'date-asc') return new Date(a.date) - new Date(b.date)
      if (sort === 'date-desc') return new Date(b.date) - new Date(a.date)
      if (sort === 'title') return a.title.localeCompare(b.title)
      return seatsLeft(registrations, a) - seatsLeft(registrations, b)
    })

    return list
  }, [events, registrations, query, category, time, sort])

  const hasFilters =
    query.trim() !== '' || category !== 'All' || time !== 'Upcoming' || sort !== 'date-asc'

  const clearFilters = () => {
    setQuery('')
    setCategory('All')
    setTime('Upcoming')
    setSort('date-asc')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Event catalogue
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            All campus events
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Search and filter to find the events you want to join.
          </p>
        </div>
        <p className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600">
          {filtered.length} event{filtered.length === 1 ? '' : 's'} found
        </p>
      </div>

      {/* Filters */}
      <div className="card mt-6 p-4 sm:p-5">
        <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto_auto]">
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              🔍
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, club, venue or keyword…"
              aria-label="Search events"
              className="input pl-10"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
            className="input lg:w-44"
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-label="Filter by date"
            className="input lg:w-40"
          >
            {TIME_FILTERS.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'Any date' : t === 'Past' ? 'Past events' : t}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort events"
            className="input lg:w-52"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(category === c ? 'All' : c)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                category === c
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700'
              }`}
            >
              {c}
            </button>
          ))}
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="ml-auto text-xs font-bold text-rose-600 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon="🔍"
            title="No events match your filters"
            message="Try a different keyword, category or date range."
            actionLabel="Clear filters"
            onAction={clearFilters}
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  )
}
