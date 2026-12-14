import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import { useApp } from '../context/AppContext'
import { CATEGORIES } from '../data/seed'
import {
  combineDateAndTime,
  eventImage,
  toDateInput,
  toTimeInput,
} from '../lib/utils'

const emptyForm = {
  title: '',
  category: 'Technology',
  description: '',
  date: '',
  startTime: '10:00',
  endTime: '13:00',
  venue: '',
  capacity: 50,
  organizer: '',
  image: '',
}

export default function EventForm() {
  const { id } = useParams()
  const { events, addEvent, updateEvent, showToast } = useApp()
  const navigate = useNavigate()
  const editing = Boolean(id)
  const existing = editing ? events.find((e) => e.id === id) : null

  const [form, setForm] = useState(() =>
    editing && existing
      ? {
          title: existing.title,
          category: existing.category,
          description: existing.description,
          date: toDateInput(existing.date),
          startTime: toTimeInput(existing.date),
          endTime: toTimeInput(existing.endDate || existing.date),
          venue: existing.venue,
          capacity: existing.capacity,
          organizer: existing.organizer,
          image: existing.image || '',
        }
      : emptyForm,
  )
  const [errors, setErrors] = useState({})

  if (editing && !existing) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          icon="🗓️"
          title="Event not found"
          message="This event may have already been deleted."
          actionLabel="Back to admin dashboard"
          actionTo="/admin"
        />
      </div>
    )
  }

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const next = {}
    if (form.title.trim().length < 4) next.title = 'Enter a title of at least 4 characters.'
    if (form.description.trim().length < 20) {
      next.description = 'Write at least 20 characters so students know what to expect.'
    }
    if (!form.date) next.date = 'Choose a date.'
    if (!form.startTime) next.startTime = 'Choose a start time.'
    if (!form.endTime) next.endTime = 'Choose an end time.'
    if (form.date && form.startTime && form.endTime) {
      const start = combineDateAndTime(form.date, form.startTime)
      const end = combineDateAndTime(form.date, form.endTime)
      if (end && start && new Date(end) <= new Date(start)) {
        next.endTime = 'End time must be after the start time.'
      }
    }
    if (!form.venue.trim()) next.venue = 'Enter the venue.'
    if (!form.capacity || Number(form.capacity) < 1) {
      next.capacity = 'Capacity must be at least 1.'
    }
    if (!form.organizer.trim()) next.organizer = 'Enter the club or department name.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const data = {
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      date: combineDateAndTime(form.date, form.startTime),
      endDate: combineDateAndTime(form.date, form.endTime),
      venue: form.venue.trim(),
      capacity: Number(form.capacity),
      organizer: form.organizer.trim(),
      image: form.image.trim(),
    }

    if (editing) {
      updateEvent(id, data)
      showToast(`"${data.title}" was updated.`)
    } else {
      addEvent(data)
      showToast(`"${data.title}" was added to the events list.`)
    }
    navigate('/admin')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav className="mb-4 flex items-center gap-1 text-xs font-medium text-slate-500">
        <Link to="/admin" className="hover:text-indigo-600">
          Admin dashboard
        </Link>
        <span>/</span>
        <span className="text-slate-700">{editing ? 'Edit event' : 'New event'}</span>
      </nav>

      <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
        {editing ? 'Edit event' : 'Add a new event'}
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        {editing
          ? 'Update the details below. Changes appear at once for students.'
          : 'Fill in the event details. It will be visible to students immediately.'}
      </p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]" noValidate>
        <div className="card space-y-4 p-5 sm:p-6">
          <div>
            <label htmlFor="title" className="label">
              Event title *
            </label>
            <input
              id="title"
              value={form.title}
              onChange={update('title')}
              className="input"
              placeholder="TechFest 2026 — 24 Hour Hackathon"
            />
            {errors.title && <p className="error-text">{errors.title}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="category" className="label">
                Category *
              </label>
              <select
                id="category"
                value={form.category}
                onChange={update('category')}
                className="input"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="organizer" className="label">
                Organiser *
              </label>
              <input
                id="organizer"
                value={form.organizer}
                onChange={update('organizer')}
                className="input"
                placeholder="Coding Club"
              />
              {errors.organizer && <p className="error-text">{errors.organizer}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="description" className="label">
              Description *
            </label>
            <textarea
              id="description"
              rows={5}
              value={form.description}
              onChange={update('description')}
              className="input resize-y"
              placeholder="What will happen at the event? Who should attend?"
            />
            <div className="flex justify-between">
              {errors.description ? (
                <p className="error-text">{errors.description}</p>
              ) : (
                <span />
              )}
              <span className="mt-1 text-[11px] text-slate-400">
                {form.description.trim().length} characters
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="date" className="label">
                Date *
              </label>
              <input
                id="date"
                type="date"
                value={form.date}
                onChange={update('date')}
                className="input"
              />
              {errors.date && <p className="error-text">{errors.date}</p>}
            </div>
            <div>
              <label htmlFor="startTime" className="label">
                Starts *
              </label>
              <input
                id="startTime"
                type="time"
                value={form.startTime}
                onChange={update('startTime')}
                className="input"
              />
              {errors.startTime && <p className="error-text">{errors.startTime}</p>}
            </div>
            <div>
              <label htmlFor="endTime" className="label">
                Ends *
              </label>
              <input
                id="endTime"
                type="time"
                value={form.endTime}
                onChange={update('endTime')}
                className="input"
              />
              {errors.endTime && <p className="error-text">{errors.endTime}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="venue" className="label">
                Venue *
              </label>
              <input
                id="venue"
                value={form.venue}
                onChange={update('venue')}
                className="input"
                placeholder="Main Auditorium"
              />
              {errors.venue && <p className="error-text">{errors.venue}</p>}
            </div>
            <div>
              <label htmlFor="capacity" className="label">
                Seat capacity *
              </label>
              <input
                id="capacity"
                type="number"
                min="1"
                max="5000"
                value={form.capacity}
                onChange={update('capacity')}
                className="input"
              />
              {errors.capacity && <p className="error-text">{errors.capacity}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="image" className="label">
              Image link <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="image"
              value={form.image}
              onChange={update('image')}
              className="input"
              placeholder="https://images.unsplash.com/photo-..."
            />
            <p className="mt-1 text-[11px] text-slate-400">
              Leave empty to use the image of the selected category.
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <Link to="/admin" className="btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn-primary">
              {editing ? 'Save changes' : 'Create event'}
            </button>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Live preview
          </p>
          <div className="card overflow-hidden">
            <div className="relative h-32">
              <img
                src={eventImage({ image: form.image, category: form.category })}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
            </div>
            <div className="p-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                {form.category}
              </span>
              <h2 className="mt-1 line-clamp-2 text-base font-bold text-slate-900">
                {form.title || 'Your event title'}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {form.date || 'Date'} · {form.startTime || 'Time'}
              </p>
              <p className="text-xs text-slate-500">📍 {form.venue || 'Venue'}</p>
              <p className="mt-2 line-clamp-3 text-xs text-slate-500">
                {form.description || 'Your event description will appear here.'}
              </p>
              <p className="mt-3 text-xs font-semibold text-slate-600">
                {form.capacity || 0} seats · {form.organizer || 'Organiser'}
              </p>
            </div>
          </div>
        </aside>
      </form>
    </div>
  )
}
