import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import { useApp } from '../context/AppContext'
import {
  eventImage,
  formatDate,
  formatTime,
  isEmail,
  isPast,
  seatsLeft,
  seatsTaken,
} from '../lib/utils'

const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate']

export default function Register() {
  const { id } = useParams()
  const { events, registrations, user, registerForEvent, showToast, isRegistered } = useApp()
  const navigate = useNavigate()
  const event = events.find((e) => e.id === id)

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    studentId: user?.studentId || '',
    year: user?.year || '1st Year',
    department: user?.department || '',
    phone: '',
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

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

  const past = isPast(event)
  const full = seatsLeft(registrations, event) === 0
  const alreadyRegistered = isRegistered(event.id, user?.email)

  if (past || full || alreadyRegistered) {
    let title = 'Registration is closed'
    let message = 'This event has already taken place.'
    if (alreadyRegistered) {
      title = 'You are already registered'
      message = 'Your seat for this event is saved. You can find the details in My Registrations.'
    } else if (full && !past) {
      title = 'This event is full'
      message = 'All seats are taken. Check other events on the events page.'
    }

    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          icon={alreadyRegistered ? '✅' : '🚫'}
          title={title}
          message={message}
          actionLabel={alreadyRegistered ? 'View my registrations' : 'Browse other events'}
          actionTo={alreadyRegistered ? '/my-registrations' : '/events'}
        />
        <div className="mt-4 text-center">
          <Link to={`/events/${event.id}`} className="text-sm font-semibold text-indigo-600 hover:underline">
            Back to event details
          </Link>
        </div>
      </div>
    )
  }

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const next = {}
    if (form.fullName.trim().length < 2) next.fullName = 'Enter your full name.'
    if (!isEmail(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!form.studentId.trim()) next.studentId = 'Enter your student ID.'
    if (!form.department.trim()) next.department = 'Enter your department.'
    if (form.phone.trim() && !/^\d{10}$/.test(form.phone.trim())) {
      next.phone = 'Enter a 10-digit phone number, or leave it empty.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setFormError('')
    if (!validate()) return
    try {
      registerForEvent(event.id, {
        ...form,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        studentId: form.studentId.trim(),
        department: form.department.trim(),
        phone: form.phone.trim(),
      })
      showToast(`Your seat for "${event.title}" is confirmed.`)
      navigate('/my-registrations')
    } catch (err) {
      setFormError(err.message)
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs font-medium text-slate-500">
        <Link to="/events" className="hover:text-indigo-600">
          Events
        </Link>
        <span>/</span>
        <Link to={`/events/${event.id}`} className="max-w-[220px] truncate hover:text-indigo-600">
          {event.title}
        </Link>
        <span>/</span>
        <span className="text-slate-700">Register</span>
      </nav>

      <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Student registration</h1>
      <p className="mt-1 text-sm text-slate-500">
        Fill in your details to save a seat. All fields marked * are required.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_330px]">
        <form onSubmit={onSubmit} className="card p-5 sm:p-6" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className="label">
                Full name *
              </label>
              <input
                id="fullName"
                value={form.fullName}
                onChange={update('fullName')}
                className="input"
                placeholder="sneha Menon"
                autoComplete="name"
              />
              {errors.fullName && <p className="error-text">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="email" className="label">
                Campus email *
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={update('email')}
                className="input"
                placeholder="you@campus.edu"
                autoComplete="email"
              />
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="studentId" className="label">
                Student ID *
              </label>
              <input
                id="studentId"
                value={form.studentId}
                onChange={update('studentId')}
                className="input"
                placeholder="CS22-014"
              />
              {errors.studentId && <p className="error-text">{errors.studentId}</p>}
            </div>

            <div>
              <label htmlFor="year" className="label">
                Year of study *
              </label>
              <select id="year" value={form.year} onChange={update('year')} className="input">
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="department" className="label">
                Department *
              </label>
              <input
                id="department"
                value={form.department}
                onChange={update('department')}
                className="input"
                placeholder="Computer Science"
              />
              {errors.department && <p className="error-text">{errors.department}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="phone" className="label">
                Phone number <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                id="phone"
                inputMode="numeric"
                value={form.phone}
                onChange={update('phone')}
                className="input"
                placeholder="9876543210"
              />
              {errors.phone && <p className="error-text">{errors.phone}</p>}
            </div>
          </div>

          {formError && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700"
            >
              {formError}
            </p>
          )}

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link to={`/events/${event.id}`} className="btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn-primary">
              Confirm registration
            </button>
          </div>
        </form>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card overflow-hidden">
            <img
              src={eventImage(event)}
              alt={event.title}
              className="h-36 w-full object-cover"
            />
            <div className="p-5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                {event.category}
              </span>
              <h2 className="mt-1 text-base font-bold leading-snug text-slate-900">
                {event.title}
              </h2>
              <dl className="mt-4 space-y-2 text-sm text-slate-600">
                <div className="flex gap-2">
                  <dt aria-hidden="true">📅</dt>
                  <dd>{formatDate(event.date)}</dd>
                </div>
                <div className="flex gap-2">
                  <dt aria-hidden="true">🕒</dt>
                  <dd>{formatTime(event.date)}</dd>
                </div>
                <div className="flex gap-2">
                  <dt aria-hidden="true">📍</dt>
                  <dd>{event.venue}</dd>
                </div>
                <div className="flex gap-2">
                  <dt aria-hidden="true">👥</dt>
                  <dd>
                    {seatsTaken(registrations, event.id)} of {event.capacity} seats filled
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          <p className="rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-xs leading-relaxed text-indigo-800">
            Your registration is saved on this device. The admin can see it on the admin
            dashboard.
          </p>
        </aside>
      </div>
    </div>
  )
}
