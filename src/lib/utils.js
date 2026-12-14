const PHOTO = 'https://images.unsplash.com/'

// Build a cropped, compressed image link.
export const photo = (id, width = 800) =>
  `${PHOTO}${id}?auto=format&fit=crop&w=${width}&q=70`

export const CATEGORY_IMAGES = {
  Technology: photo('photo-1504384308090-c894fdcc538d'),
  Workshop: photo('photo-1555949963-aa79dcee981c'),
  Cultural: photo('photo-1516450360452-9312f5e86fc7'),
  Sports: photo('photo-1546519638-68e109498ffc'),
  Seminar: photo('photo-1552664730-d307ca884978'),
  Music: photo('photo-1511379938547-c1f69419868d'),
  Community: photo('photo-1502920917128-1aa500764cbd'),
}

// Every event shows an image: its own one, or the image of its category.
export function eventImage(event) {
  return event.image || CATEGORY_IMAGES[event.category] || CATEGORY_IMAGES.Technology
}

export const CATEGORY_STYLES = {
  Technology: 'bg-indigo-100 text-indigo-700',
  Workshop: 'bg-amber-100 text-amber-700',
  Cultural: 'bg-rose-100 text-rose-700',
  Sports: 'bg-emerald-100 text-emerald-700',
  Seminar: 'bg-sky-100 text-sky-700',
  Music: 'bg-violet-100 text-violet-700',
  Community: 'bg-teal-100 text-teal-700',
}

export function categoryClass(category) {
  return CATEGORY_STYLES[category] || 'bg-slate-100 text-slate-700'
}

export function formatDate(iso) {
  if (!iso) return 'Date to be announced'
  return new Date(iso).toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatTime(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function formatDateTime(iso) {
  return `${formatDate(iso)} · ${formatTime(iso)}`
}

export function toDateInput(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function toTimeInput(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

// Build an ISO string from a date input (YYYY-MM-DD) and a time input (HH:mm).
export function combineDateAndTime(dateStr, timeStr) {
  if (!dateStr) return null
  const date = new Date(`${dateStr}T${timeStr || '00:00'}:00`)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

export function isUpcoming(event) {
  return new Date(event.date).getTime() >= Date.now()
}

export function isPast(event) {
  const end = event.endDate || event.date
  return new Date(end).getTime() < Date.now()
}

export function seatsTaken(registrations, eventId) {
  return registrations.filter((r) => r.eventId === eventId).length
}

export function seatsLeft(registrations, event) {
  return Math.max(event.capacity - seatsTaken(registrations, event.id), 0)
}

export function shortDate(iso) {
  const d = new Date(iso)
  return {
    day: d.toLocaleDateString('en-US', { day: '2-digit' }),
    month: d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
  }
}

export function makeId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}
