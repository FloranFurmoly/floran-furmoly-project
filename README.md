# Top In Town Academic Center - Top In Town Technology Academy

A modern, production-ready React application for an online learning platform. Built with React 18, Vite, Tailwind CSS, Framer Motion, and more.

## Features

### Public Website
- **Home** - Hero with 3D animations, stats, features, popular courses, testimonials, CTA
- **About** - Company story, values, timeline milestones
- **Courses** - Advanced filtering, search, grid/list views, bookmarks
- **Course Details** - Curriculum, instructor info, reviews, enrollment
- **Instructors** - Instructor profiles with stats
- **Testimonials** - Student success stories
- **Pricing** - Three-tier pricing with toggle
- **Blog** - Featured and article cards
- **FAQ** - Animated accordion
- **Contact** - Contact form with validation
- **Login/Register** - Multi-step auth with social login UI

### Dashboard
- **Dashboard Home** - Stats, continue learning, upcoming tasks, charts
- **My Courses** - Enrolled courses with progress
- **Course Learning** - Video player, lesson navigation, assignment uploads
- **Task Manager** - Kanban board, list view, file attachments, comments, subtasks
- **Calendar** - Monthly view with task deadlines
- **Analytics** - Study hours, skill radar, progress charts
- **Notifications** - Real-time notification center
- **Profile** - Editable profile with avatar upload
- **Settings** - Appearance, notifications, privacy, language

## Tech Stack

- React 18 + Vite
- React Router v6
- Tailwind CSS (Dark/Light mode)
- Framer Motion (Animations)
- React Hook Form + Yup
- Zustand (State Management)
- Recharts (Charts)
- React Three Fiber + Drei (3D)
- Lucide React (Icons)
- React Hot Toast (Notifications)

## Getting Started

```bash
# 1. Navigate to project
cd topintownacademic

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open http://localhost:3000
```

## Project Structure

```
topintownacademic/
├── public/
│   └── logo.png              # Academy logo
├── src/
│   ├── assets/               # Static assets
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── public/          # Public layout components
│   │   ├── dashboard/       # Dashboard layout components
│   │   └── 3d/              # 3D components (Three.js)
│   ├── layouts/
│   │   ├── PublicLayout.jsx
│   │   └── DashboardLayout.jsx
│   ├── pages/
│   │   ├── public/          # Public pages
│   │   └── dashboard/       # Dashboard pages
│   ├── routes/              # Route definitions
│   ├── hooks/               # Custom hooks
│   ├── store/               # Zustand stores
│   ├── services/            # API services
│   ├── data/                # Mock data
│   ├── utils/               # Utilities
│   ├── styles/              # Global styles
│   └── context/             # React context
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Brand Colors

- **Primary**: #2cc839 (Green from logo)
- **Accent**: #c8ab29 (Gold from logo)
- **Dark**: #0a0a0a (Dark backgrounds)

## License

MIT License - Top In Town Technology
