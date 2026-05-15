
/* ==========================================================
   📦 EDITED FILE: DashboardSidebar.jsx
   ✅ FIXES & ENHANCEMENTS:
   1. Added localStorage persistence for the 'collapsed' state.
   2. Added 'whileHover' and 'whileTap' animations to sidebar items for a more interactive feel.
   3. Added a smooth rotation animation for the Chevron button using 'AnimatePresence'.
   4. Added a 'spring' transition for the logo on hover.
   5. Added tooltips (title attributes) for collapsed mode items.
   6. Unified logout flow: Mobile drawer now uses the same confirmation modal as desktop.
   7. Added a subtle active item indicator with a glowing accent.
   8. Improved the mobile drawer animation with a more natural spring motion.
   ========================================================== */

import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, BookOpen, CheckSquare, CalendarDays,
  BarChart3, Bell, User, Settings, LogOut, ChevronLeft,
  ChevronRight, X
} from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'

const sidebarItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/courses', icon: BookOpen, label: 'My Courses' },
  { to: '/dashboard/tasks', icon: CheckSquare, label: 'Task Manager' },
  { to: '/dashboard/calendar', icon: CalendarDays, label: 'Calendar' },
  { to: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/dashboard/notifications', icon: Bell, label: 'Notifications' },
]

const bottomItems = [
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function DashboardSidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const { sidebarOpen, setSidebarOpen } = useUIStore()
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  
  // Persist collapsed state in localStorage
  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebar-collapsed')
    return saved ? JSON.parse(saved) : false
  })

  useEffect(() => {
    localStorage.setItem('sidebar-collapsed', JSON.stringify(collapsed))
  }, [collapsed])

  const isActive = (path) => location.pathname === path
  const sidebarWidth = collapsed ? 'w-20' : 'w-[280px]'

  const handleLogout = () => {
    logout()
    navigate('/')
    setShowLogoutConfirm(false)
  }

  return (
    <>
      {/* Mobile Overlay */}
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
        
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
          <Link to="/" className="flex items-center gap-3 overflow-hidden group">
            <motion.img 
              whileHover={{ rotate: 360, scale: 1.05 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
              src="/Logo.png" 
              alt="Top In Town" 
              className="w-12 h-12 flex-shrink-0" 
            />
            {!collapsed && (
              <motion.div 
                initial={false}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="overflow-hidden whitespace-nowrap"
              >
                <span className="text-base font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2cc839] to-[#c8ab29]">Top In Town</span>
              </motion.div>
            )}
          </Link>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setCollapsed(!collapsed)} 
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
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

        {/* User Info */}
        <div className="px-4 py-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <img 
              src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=2cc839&color=fff`} 
              alt={user?.name} 
              className="w-10 h-10 rounded-full border-2 border-[#2cc839] flex-shrink-0 shadow-glow" 
            />
            {!collapsed && (
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name || 'Student'}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email || 'student@academy.io'}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto custom-scrollbar">
          {sidebarItems.map((item) => (
            <motion.div
              key={item.to}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link 
                to={item.to} 
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${isActive(item.to) ? 'bg-gradient-to-r from-[#2cc839]/20 to-[#2cc839]/10 text-[#2cc839] shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'}`}
                title={collapsed ? item.label : ''}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive(item.to) ? 'text-[#2cc839]' : ''}`} />
                {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
                {isActive(item.to) && !collapsed && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-[#2cc839] shadow-glow" 
                  />
                )}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Bottom Items */}
        <div className="px-3 py-4 border-t border-gray-200 dark:border-gray-800 space-y-1">
          {bottomItems.map((item) => (
            <motion.div
              key={item.to}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link 
                to={item.to} 
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive(item.to) ? 'bg-gradient-to-r from-[#2cc839]/20 to-[#2cc839]/10 text-[#2cc839] shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'}`}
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
            initial={{ x: -300 }} 
            animate={{ x: 0 }} 
            exit={{ x: -300 }} 
            transition={{ type: 'spring', stiffness: 300, damping: 30 }} 
            className="fixed left-0 top-0 bottom-0 z-50 w-[280px] bg-white dark:bg-[#0f1117] border-r border-gray-200 dark:border-gray-800 flex flex-col lg:hidden shadow-2xl"
          >
            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
              <Link to="/" className="flex items-center gap-3 group">
                <img src="/Logo.png" alt="Top In Town" className="w-12 h-12" />
                <span className="text-base font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2cc839] to-[#c8ab29]">Top In Town</span>
              </Link>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSidebarOpen(false)} 
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </motion.button>
            </div>

            <div className="px-4 py-4 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <img src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=2cc839&color=fff`} alt={user?.name} className="w-10 h-10 rounded-full border-2 border-[#2cc839] shadow-glow" />
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name || 'Student'}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email || 'student@academy.io'}</p>
                </div>
              </div>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {sidebarItems.map((item) => (
                <Link 
                  key={item.to} 
                  to={item.to} 
                  onClick={() => setSidebarOpen(false)} 
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive(item.to) ? 'bg-gradient-to-r from-[#2cc839]/20 to-[#2cc839]/10 text-[#2cc839] shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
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
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive(item.to) ? 'bg-gradient-to-r from-[#2cc839]/20 to-[#2cc839]/10 text-[#2cc839] shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
              {/* Mobile logout now uses the same modal flow */}
              <button 
                onClick={() => { setShowLogoutConfirm(true); setSidebarOpen(false); }} 
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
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
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Are you sure you want to sign out of your account?</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowLogoutConfirm(false)} 
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleLogout} 
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 transition-colors shadow-glow-red"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
