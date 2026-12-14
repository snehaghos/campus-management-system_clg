# CampusConnect — Campus Event Management System

A React web app where students find campus events and register for them, and admins create, edit and delete events. Events, registrations and the login session are saved in the browser's localStorage.

## Run the app

```bash
npm install
npm run dev
```

Open the URL that Vite prints (for example `http://localhost:5173/`).

Other scripts:

```bash
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Demo accounts

| Role    | Email              | Password     |
| ------- | ------------------ | ------------ |
| Student | `sneha@campus.edu`  | `student123` |
| Admin   | `admin@campus.edu` | `admin123`   |

The login page has buttons that fill these details for you.

## Modules

- **Home** — hero search, next event card, featured upcoming events, categories, how it works.
- **All Events** — text search, category, date range and sort filters. Filters are kept in the URL.
- **Event Details** — banner, full description, venue, seats left and a register button that changes with the state (open, full, closed, already registered).
- **Student Registration** — validated form, pre-filled from the logged-in student, duplicate and capacity checks.
- **Student Dashboard** — own stats, next event, registration history, recommendations and profile.
- **My Registrations** — upcoming, past and all tabs, with cancel (confirm dialog).
- **Admin Dashboard** — stats, event table with search, edit/delete actions, recent registrations.
- **Add / Edit Event** — validated form with a live card preview and an optional image link. Delete has a confirmation dialog.

## Technical requirements met

- React 19 with JavaScript ES6, function components and hooks (`useState`, `useEffect`, `useMemo`, `useContext`, `useRef`).
- Tailwind CSS with a responsive layout for mobile, tablet and desktop, including a mobile menu.
- React Router (`react-router-dom`) with nested routes and a shared layout.
- Lazy loading with `React.lazy()` and `Suspense` for every page (`src/App.jsx`). The production build shows a separate chunk per page.
- Data storage in localStorage behind a React context (`src/context/AppContext.jsx`). Seed data is in `src/data/seed.js`.
- Search and filter logic in `src/pages/Events.jsx`.
- Route protection for student and admin pages (`src/components/ProtectedRoute.jsx`).

## Project structure

```
src/
  components/   Navbar, Layout, EventCard, ConfirmDialog, Toast, ProtectedRoute, ...
  context/      AppContext: data, login, event CRUD, registrations
  data/         seed events, students and demo accounts
  lib/          date and seat helpers
  pages/        one lazy-loaded component per page
```

## Notes

- Event images are links to Unsplash photos. An admin can paste any image link. If the link is empty, the event uses the image of its category (`CATEGORY_IMAGES` in `src/lib/utils.js`).
- This is a front-end demo. Data lives in the browser, so another device or browser starts with the seed data.
- To reset the demo data, clear the site data for this app (localStorage keys start with `campus-`).
