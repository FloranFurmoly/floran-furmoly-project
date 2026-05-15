
/* ==========================================================
   📦 EDITED FILE: InstructorSidebar.jsx
   ✅ FIXES & ENHANCEMENTS:
   1. Added localStorage persistence for the 'collapsed' state.
   2. Added unified logout flow: Mobile drawer now triggers the confirmation modal.
   3. Added smooth animations (hover, tap, spin) to Links, Avatar, and Chevron button.
   4. Added tooltips (title attributes) for collapsed mode items.
   5. Added 'shadow-glow' to the user avatar for a premium feel.
   6. Wrapped Chevron button with AnimatePresence for a smooth rotation animation.
   ========================================================== */

import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, BookOpen, CheckSquare, BarChart3, CalendarDays,
  LogOut, ChevronLeft, ChevronRight, X, User, Settings
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';

const sidebarItems = [
  { to: '/instructor', icon: LayoutDashboard, label: 'Overview' },
  { to: '/instructor/courses', icon: BookOpen, label: 'My Courses' },
  { to: '/instructor/grade', icon: CheckSquare, label: 'Grade Assignments' },
  { to: '/instructor/progress', icon: BarChart3, label: 'Student Progress' },
  { to: '/instructor/attendance', icon: CalendarDays, label: 'Attendance' },
];

const bottomItems = [
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function InstructorSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  
  // Persist collapsed state in localStorage
  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem('instructor-sidebar-collapsed');
    return saved ? JSON.parse(saved) : false;
  });
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    localStorage.setItem('instructor-sidebar-collapsed', JSON.stringify(collapsed));
  }, [collapsed]);

  const isActive = (path) => location.pathname === path;
  const sidebarWidth = collapsed ? 'w-20' : 'w-[280px]';

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowLogoutConfirm(false);
  };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className={`fixed left-0 top-0 bottom-0 z-50 bg-white dark:bg-[#0f1117] border-r border-gray-200 dark:border-gray-800 flex flex-col transition-all duration-300 ${sidebarWidth} hidden lg:flex`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
          <Link to="/instructor" className="flex items-center gap-3 overflow-hidden group">
            <motion.img 
              whileHover={{ rotate: 360, scale: 1.05 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
              src="/Logo.png" 
              alt="Logo" 
              className="w-12 h-12 flex-shrink-0" 
            />
            {!collapsed && (
              <motion.div 
                initial={false}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="overflow-hidden whitespace-nowrap"
              >
                <span className="text-base font-bold gradient-text">Instructor Hub</span>
              </motion.div>
            )}
          </Link>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setCollapsed(!collapsed)} 
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <AnimatePresence mode="wait">
              {collapsed ? (
                <motion.div key="right" initial={{ rotate: -180 }} animate={{ rotate: 0 }} transition={{ duration: 0.3 }}>
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                </motion.div>
              ) : (
                <motion.div key="left" initial={{ rotate: 180 }} animate={{ rotate: 0 }} transition={{ duration: 0.3 }}>
                  <ChevronLeft className="w-4 h-4 text-gray-500" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <div className="px-4 py-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'Instructor'}&background=2cc839&color=fff`}
              alt={user?.name}
              className="w-10 h-10 rounded-full border-2 border-primary-500 flex-shrink-0 shadow-glow"
            />
            {!collapsed && (
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name || 'Instructor'}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">Instructor</p>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto custom-scrollbar">
          {sidebarItems.map((item) => (
            <motion.div
              key={item.to}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive(item.to)
                    ? 'bg-gradient-to-r from-primary-500/20 to-primary-500/10 text-primary-500 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                }`}
                title={collapsed ? item.label : ''}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
                {isActive(item.to) && !collapsed && (
                  <motion.div 
                    layoutId="sidebar-active-instructor"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500 shadow-glow" 
                  />
                )}
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-gray-200 dark:border-gray-800 space-y-1">
          {bottomItems.map((item) => (
            <motion.div
              key={item.to}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive(item.to)
                    ? 'bg-gradient-to-r from-primary-500/20 to-primary-500/10 text-primary-500 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                }`}
                title={collapsed ? item.label : ''}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
              </Link>
            </motion.div>
          ))}
          <motion.button
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            title={collapsed ? 'Sign Out' : ''}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span className="whitespace-nowrap">Sign Out</span>}
          </motion.button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 bottom-0 z-50 w-[280px] bg-white dark:bg-[#0f1117] border-r border-gray-200 dark:border-gray-800 flex flex-col lg:hidden shadow-2xl"
          >
            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
              <Link to="/instructor" className="flex items-center gap-3">
                <img src="/logo.png" alt="Logo" className="w-9 h-9" />
                <span className="text-base font-bold gradient-text">Instructor Hub</span>
              </Link>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSidebarOpen(false)} 
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="w-5 h-5 text-gray-500" />
              </motion.button>
            </div>
            <div className="px-4 py-4 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <img
                  src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'Instructor'}&background=2cc839&color=fff`}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full border-2 border-primary-500 shadow-glow"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name || 'Instructor'}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Instructor</p>
                </div>
              </div>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {sidebarItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive(item.to)
                      ? 'bg-gradient-to-r from-primary-500/20 to-primary-500/10 text-primary-500 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
            <div className="px-3 py-4 border-t border-gray-200 dark:border-gray-800 space-y-1">
              {bottomItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive(item.to)
                      ? 'bg-gradient-to-r from-primary-500/20 to-primary-500/10 text-primary-500 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
              <button
                onClick={() => { setShowLogoutConfirm(true); setSidebarOpen(false); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <LogOut className="w-5 h-5" />
                <span>Sign Out</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Logout Confirmation Modal - Unified */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowLogoutConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#1a1d29] rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-gray-200 dark:border-gray-800"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Sign Out?</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Are you sure you want to sign out?</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 shadow-glow-red"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
