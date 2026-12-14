import { photo } from '../lib/utils'

// Demo data. Dates are relative to today so the app always has upcoming events.
const inDays = (days, hour = 10, minute = 0) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  date.setHours(hour, minute, 0, 0)
  return date.toISOString()
}

export const CATEGORIES = [
  'Technology',
  'Workshop',
  'Cultural',
  'Sports',
  'Seminar',
  'Music',
  'Community',
]

export const seedEvents = [
  {
    id: 'evt-1001',
    title: 'TechFest 2026 — 24 Hour Hackathon',
    description:
      'Build a working product in 24 hours with your team. Mentors from top tech companies will guide you. Free food, swag and prizes for the best three teams.',
    category: 'Technology',
    date: inDays(6, 9),
    endDate: inDays(7, 9),
    venue: 'Innovation Lab, Block C',
    capacity: 120,
    organizer: 'Coding Club',
    image: photo('photo-1504384308090-c894fdcc538d'),
  },
  {
    id: 'evt-1002',
    title: 'Hands-on Workshop: Machine Learning with Python',
    description:
      'Learn the basics of machine learning in this practical workshop. Build your first model with scikit-learn and deploy a small prediction demo. Bring your own laptop.',
    category: 'Workshop',
    date: inDays(3, 14),
    endDate: inDays(3, 17),
    venue: 'Seminar Hall 2',
    capacity: 60,
    organizer: 'Department of Computer Science',
    image: photo('photo-1555949963-aa79dcee981c'),
  },
  {
    id: 'evt-1003',
    title: 'Rhythms of India — Cultural Night',
    description:
      'An evening of dance, drama and music from every corner of the country. Cultural Night is open to all students and their families. Entry is free with your student ID.',
    category: 'Cultural',
    date: inDays(10, 18),
    endDate: inDays(10, 22),
    venue: 'Main Auditorium',
    capacity: 400,
    organizer: 'Cultural Committee',
    image: photo('photo-1516450360452-9312f5e86fc7'),
  },
  {
    id: 'evt-1004',
    title: 'Inter-College Basketball Tournament',
    description:
      'Cheer for the campus team as eight colleges fight for the trophy. Registration is for players only. Spectators can enter free at the gate.',
    category: 'Sports',
    date: inDays(14, 8),
    endDate: inDays(16, 18),
    venue: 'Sports Complex, Court 1',
    capacity: 32,
    organizer: 'Sports Council',
    image: photo('photo-1546519638-68e109498ffc'),
  },
  {
    id: 'evt-1005',
    title: 'Startup Pitch Competition',
    description:
      'Present your startup idea to a panel of investors and alumni. Shortlisted teams get a pitch slot of eight minutes and feedback from the judges. Cash prize for the top idea.',
    category: 'Seminar',
    date: inDays(21, 11),
    endDate: inDays(21, 16),
    venue: 'Incubation Centre, Block A',
    capacity: 80,
    organizer: 'E-Cell',
    image: photo('photo-1552664730-d307ca884978'),
  },
  {
    id: 'evt-1006',
    title: 'Photography Walk: Campus in Monsoon',
    description:
      'Join the Photography Club for a guided photo walk around the lake and the old library. All camera types are welcome, phones too. Share your best shots at the end.',
    category: 'Community',
    date: inDays(2, 7, 30),
    endDate: inDays(2, 9, 30),
    venue: 'Meet at North Gate',
    capacity: 25,
    organizer: 'Photography Club',
    image: photo('photo-1502920917128-1aa500764cbd'),
  },
  {
    id: 'evt-1007',
    title: 'Open Mic & Poetry Slam',
    description:
      'Take the stage for five minutes. Poetry, stories or acoustic music — anything goes. Sign up as a performer or come as an audience member.',
    category: 'Cultural',
    date: inDays(8, 17),
    endDate: inDays(8, 20),
    venue: 'Student Centre Amphitheatre',
    capacity: 50,
    organizer: 'Literary Society',
    image: photo('photo-1516280440614-37939bbacd81'),
  },
  {
    id: 'evt-1008',
    title: 'Cyber Security Seminar: Stay Safe Online',
    description:
      'A guest talk by a security engineer from the industry. Learn about phishing, password hygiene and how to protect your accounts. Certificates for all attendees.',
    category: 'Seminar',
    date: inDays(12, 15),
    endDate: inDays(12, 17),
    venue: 'Seminar Hall 1',
    capacity: 150,
    organizer: 'Department of Information Technology',
    image: photo('photo-1550751827-4bd374c3f58b'),
  },
  {
    id: 'evt-1009',
    title: 'Blood Donation Camp',
    description:
      'A single donation can save up to three lives. The campus blood bank needs donors urgently. A light snack and a certificate are provided after donation.',
    category: 'Community',
    date: inDays(5, 9),
    endDate: inDays(5, 15),
    venue: 'Health Centre',
    capacity: 100,
    organizer: 'NSS Unit',
    image: photo('photo-1576091160399-112ba8d25d1d'),
  },
  {
    id: 'evt-1010',
    title: 'Acoustic Evening with the Campus Band',
    description:
      'The campus band plays an acoustic set by the lake. Blankets and snacks are welcome. Limited space, so register early.',
    category: 'Music',
    date: inDays(17, 19),
    endDate: inDays(17, 21),
    venue: 'Lake Lawn',
    capacity: 100,
    organizer: 'Music Club',
    image: photo('photo-1511379938547-c1f69419868d'),
  },
]

export const seedRegistrations = [
  {
    id: 'reg-2001',
    eventId: 'evt-1002',
    fullName: 'sneha Menon',
    email: 'sneha@campus.edu',
    studentId: 'CS22-014',
    year: '3rd Year',
    department: 'Computer Science',
    phone: '9876543210',
    registeredAt: inDays(-2, 11),
  },
  {
    id: 'reg-2002',
    eventId: 'evt-1006',
    fullName: 'sneha Menon',
    email: 'sneha@campus.edu',
    studentId: 'CS22-014',
    year: '3rd Year',
    department: 'Computer Science',
    phone: '9876543210',
    registeredAt: inDays(-1, 9),
  },
  {
    id: 'reg-2003',
    eventId: 'evt-1003',
    fullName: 'Rahul Verma',
    email: 'rahul@campus.edu',
    studentId: 'EC21-078',
    year: '4th Year',
    department: 'Electronics',
    phone: '9123456780',
    registeredAt: inDays(-3, 16),
  },
  {
    id: 'reg-2004',
    eventId: 'evt-1001',
    fullName: 'Priya Nair',
    email: 'priya@campus.edu',
    studentId: 'CS23-101',
    year: '2nd Year',
    department: 'Computer Science',
    phone: '9988776655',
    registeredAt: inDays(-4, 13),
  },
]

export const demoUsers = [
  {
    email: 'sneha@campus.edu',
    password: 'student123',
    name: 'sneha Menon',
    role: 'student',
    studentId: 'CS22-014',
    department: 'Computer Science',
    year: '3rd Year',
  },
  {
    email: 'admin@campus.edu',
    password: 'admin123',
    name: 'Campus Admin',
    role: 'admin',
  },
]
