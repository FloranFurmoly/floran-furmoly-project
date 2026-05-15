/* ==========================================================
   📦 ENHANCED FILE: App.jsx
   🔖 DESCRIPTION:
   Main application component with routing and theme management.
   Uses React.lazy and Suspense for code splitting to improve
   performance. The theme is synced with the document via useEffect.
   Includes protected routes for role-based access control.

   ✨ ENHANCEMENTS & FIXES:
   1. FIXED: Light mode background (now properly removes 'dark' class when switching).
   2. ADDED: React.lazy + Suspense for lazy loading all page components.
   3. ADDED: A shared <LoadingSpinner /> component for consistent loading UIs.
   4. CLEANED: Separated route protection logic into clear, well-commented sections.
   5. ADDED: JSDoc comments to document the behavior of protected routes.
   ========================================================== */

import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useThemeStore } from '@/store/themeStore';
import { useAuthStore } from '@/store/authStore';

// ─── Layouts ───
import PublicLayout from '@/layouts/PublicLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import InstructorLayout from '@/layouts/InstructorLayout';

// ─── Lazy Loaded Public Pages ───
const Home = lazy(() => import('@/pages/public/Home'));
const About = lazy(() => import('@/pages/public/About'));
const Courses = lazy(() => import('@/pages/public/Courses'));
const CourseDetails = lazy(() => import('@/pages/public/CourseDetails'));
const Instructors = lazy(() => import('@/pages/public/Instructors'));
const Testimonials = lazy(() => import('@/pages/public/Testimonials'));
const Pricing = lazy(() => import('@/pages/public/Pricing'));
const Blog = lazy(() => import('@/pages/public/Blog'));
const FAQ = lazy(() => import('@/pages/public/FAQ'));
const Contact = lazy(() => import('@/pages/public/Contact'));
const Login = lazy(() => import('@/pages/public/Login'));
const Register = lazy(() => import('@/pages/public/Register'));

// ─── Lazy Loaded Student Pages ───
const DashboardHome = lazy(() => import('@/pages/dashboard/DashboardHome'));
const MyCourses = lazy(() => import('@/pages/dashboard/MyCourses'));
const DashboardCourseDetails = lazy(() => import('@/pages/dashboard/DashboardCourseDetails'));
const TaskManager = lazy(() => import('@/pages/dashboard/TaskManager'));
const Calendar = lazy(() => import('@/pages/dashboard/Calendar'));
const Analytics = lazy(() => import('@/pages/dashboard/Analytics'));
const Notifications = lazy(() => import('@/pages/dashboard/Notifications'));
const Profile = lazy(() => import('@/pages/dashboard/Profile'));
const Settings = lazy(() => import('@/pages/dashboard/Settings'));

// ─── Lazy Loaded Instructor Pages ───
const InstructorDashboard = lazy(() => import('@/pages/instructor/InstructorDashboard'));
const ManageCourses = lazy(() => import('@/pages/instructor/ManageCourses'));
const GradeAssignments = lazy(() => import('@/pages/instructor/GradeAssignments'));
const StudentProgress = lazy(() => import('@/pages/instructor/StudentProgress'));
const Attendance = lazy(() => import('@/pages/instructor/Attendance'));

/* ==========================================================
   COMPONENT: LoadingSpinner
   DESCRIPTION: A simple spinner to show while lazy chunks load.
   ========================================================== */
const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-[#0a0a0a]">
    <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

/* ==========================================================
   COMPONENT: ProtectedRouteOutlet
   DESCRIPTION: For nested outlet routes (shared routes like /profile).
   ========================================================== */
function ProtectedRouteOutlet({ allowedRoles }) {
  const { isAuthenticated, user, isLoading } = useAuthStore();

  if (isLoading) return <LoadingSpinner />;

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'instructor') return <Navigate to="/instructor" replace />;
    if (user.role === 'student') return <Navigate to="/dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

/* ==========================================================
   COMPONENT: ProtectedRoute
   DESCRIPTION: For wrapping route elements (e.g., dashboard layouts).
   ========================================================== */
function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user, isLoading } = useAuthStore();

  if (isLoading) return <LoadingSpinner />;

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'instructor') return <Navigate to="/instructor" replace />;
    if (user.role === 'student') return <Navigate to="/dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
}

/* ==========================================================
   COMPONENT: RoleBasedLayout
   DESCRIPTION: Switches between Instructor and Dashboard layouts.
   ========================================================== */
function RoleBasedLayout() {
  const { user } = useAuthStore();
  if (user?.role === 'instructor') return <InstructorLayout />;
  return <DashboardLayout />;
}

/* ==========================================================
   MAIN APP COMPONENT
   ========================================================== */
function App() {
  const { theme, applyTheme } = useThemeStore();

  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* ─── Public Routes ─── */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:slug" element={<CourseDetails />} />
            <Route path="/instructors" element={<Instructors />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* ─── Shared Profile & Settings (Both roles) ─── */}
          <Route element={<ProtectedRouteOutlet />}>
            <Route element={<RoleBasedLayout />}>
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Route>

          {/* ─── Student Dashboard ─── */}
          <Route
            element={
              <ProtectedRoute allowedRoles={['student']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardHome />} />
            <Route path="/dashboard/courses" element={<MyCourses />} />
            <Route path="/dashboard/courses/:courseId" element={<DashboardCourseDetails />} />
            <Route path="/dashboard/tasks" element={<TaskManager />} />
            <Route path="/dashboard/calendar" element={<Calendar />} />
            <Route path="/dashboard/analytics" element={<Analytics />} />
            <Route path="/dashboard/notifications" element={<Notifications />} />
          </Route>

          {/* ─── Instructor Dashboard ─── */}
          <Route
            element={
              <ProtectedRoute allowedRoles={['instructor']}>
                <InstructorLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/instructor" element={<InstructorDashboard />} />
            <Route path="/instructor/courses" element={<ManageCourses />} />
            <Route path="/instructor/grade" element={<GradeAssignments />} />
            <Route path="/instructor/progress" element={<StudentProgress />} />
            <Route path="/instructor/attendance" element={<Attendance />} />
          </Route>

          {/* ─── Fallback ─── */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default App;