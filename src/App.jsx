import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import PageLoader from './components/PageLoader'
import ProtectedRoute from './components/ProtectedRoute'

// Lazy-loaded pages: each route is downloaded only when it is visited.
const Home = lazy(() => import('./pages/Home'))
const Events = lazy(() => import('./pages/Events'))
const EventDetails = lazy(() => import('./pages/EventDetails'))
const Register = lazy(() => import('./pages/Register'))
const MyRegistrations = lazy(() => import('./pages/MyRegistrations'))
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))
const EventForm = lazy(() => import('./pages/EventForm'))
const Login = lazy(() => import('./pages/Login'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="events" element={<Events />} />
          <Route path="events/:id" element={<EventDetails />} />
          <Route
            path="register/:id"
            element={
              <ProtectedRoute role="student">
                <Register />
              </ProtectedRoute>
            }
          />
          <Route
            path="my-registrations"
            element={
              <ProtectedRoute role="student">
                <MyRegistrations />
              </ProtectedRoute>
            }
          />
          <Route
            path="dashboard"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/events/new"
            element={
              <ProtectedRoute role="admin">
                <EventForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/events/:id/edit"
            element={
              <ProtectedRoute role="admin">
                <EventForm />
              </ProtectedRoute>
            }
          />
          <Route path="login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
