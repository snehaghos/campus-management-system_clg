import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { demoUsers, seedEvents, seedRegistrations } from '../data/seed'
import { makeId } from '../lib/utils'

const KEYS = {
  events: 'campus-events',
  registrations: 'campus-registrations',
  session: 'campus-session',
}

const AppContext = createContext(null)

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage may be full or blocked; keep the app usable in memory.
  }
}

export function AppProvider({ children }) {
  const [events, setEvents] = useState(() => readStore(KEYS.events, seedEvents))
  const [registrations, setRegistrations] = useState(() =>
    readStore(KEYS.registrations, seedRegistrations),
  )
  const [user, setUser] = useState(() => readStore(KEYS.session, null))
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => writeStore(KEYS.events, events), [events])
  useEffect(() => writeStore(KEYS.registrations, registrations), [registrations])
  useEffect(() => writeStore(KEYS.session, user), [user])
  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const showToast = (message, type = 'success') => {
    clearTimeout(toastTimer.current)
    setToast({ message, type, id: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 3200)
  }

  const login = (email, password) => {
    const found = demoUsers.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password,
    )
    if (!found) {
      throw new Error('Email or password is not correct.')
    }
    const { password: _pw, ...safeUser } = found
    setUser(safeUser)
    return safeUser
  }

  const logout = () => setUser(null)

  const addEvent = (data) => {
    const event = { ...data, id: makeId('evt') }
    setEvents((prev) => [event, ...prev])
    return event
  }

  const updateEvent = (id, data) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...data, id } : e)))
  }

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id))
    setRegistrations((prev) => prev.filter((r) => r.eventId !== id))
  }

  const isRegistered = (eventId, email) => {
    if (!email) return false
    return registrations.some(
      (r) =>
        r.eventId === eventId &&
        r.email.toLowerCase() === email.trim().toLowerCase(),
    )
  }

  const registerForEvent = (eventId, form) => {
    const event = events.find((e) => e.id === eventId)
    if (!event) throw new Error('This event no longer exists.')

    const taken = registrations.filter((r) => r.eventId === eventId).length
    if (taken >= event.capacity) throw new Error('Sorry, this event is full.')

    if (isRegistered(eventId, form.email)) {
      throw new Error('This email is already registered for this event.')
    }

    const registration = {
      ...form,
      id: makeId('reg'),
      eventId,
      registeredAt: new Date().toISOString(),
    }
    setRegistrations((prev) => [registration, ...prev])
    return registration
  }

  const cancelRegistration = (id) => {
    setRegistrations((prev) => prev.filter((r) => r.id !== id))
  }

  const value = {
    events,
    registrations,
    user,
    toast,
    showToast,
    login,
    logout,
    addEvent,
    updateEvent,
    deleteEvent,
    registerForEvent,
    cancelRegistration,
    isRegistered,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
