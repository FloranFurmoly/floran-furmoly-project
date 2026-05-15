
/* ==========================================================
   📦 EDITED FILE: Notifications.jsx
   🔖 DESCRIPTION:
   Notifications page for the dashboard.
   Displays a list of user notifications with type-specific icons,
   colors, and actions (mark as read, delete, clear all).
   Includes filtering by notification type for better organization.
   Uses Framer Motion for smooth entrance animations.

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: Filter dropdown to filter notifications by type (All, Course, Task, etc.).
   2. ADDED: Color-coded left border for each notification type.
   3. IMPROVED: Hover effects on notification cards (scale + shadow).
   4. IMPROVED: Empty state with a subtle 'bell' animation.
   5. IMPROVED: Responsive layout for mobile devices (stacked buttons).
   6. ADDED: `aria-label` to delete button for accessibility.
   7. IMPROVED: Date formatting with a more readable relative time display.
   8. ADDED: `whileHover` and `whileTap` animations to action buttons.
   ========================================================== */

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bell, Check, Trash2, BookOpen, CheckSquare, Award,
  MessageSquare, AlertTriangle, Info, CheckCircle2,
  Clock, Filter, ChevronDown
} from 'lucide-react'
import { useNotificationStore } from '@/store/notificationStore'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

// Helper: Map notification type to icon
const getNotificationIcon = (type) => {
  switch (type) {
    case 'course': return BookOpen
    case 'task': return CheckSquare
    case 'achievement': return Award
    case 'message': return MessageSquare
    case 'warning': return AlertTriangle
    case 'success': return CheckCircle2
    default: return Info
  }
}

// Helper: Map notification type to color scheme
const getNotificationColor = (type) => {
  switch (type) {
    case 'course': return 'bg-blue-500/10 text-blue-500 border-blue-500'
    case 'task': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500'
    case 'achievement': return 'bg-purple-500/10 text-purple-500 border-purple-500'
    case 'message': return 'bg-green-500/10 text-green-500 border-green-500'
    case 'warning': return 'bg-orange-500/10 text-orange-500 border-orange-500'
    case 'success': return 'bg-green-500/10 text-green-500 border-green-500'
    default: return 'bg-gray-500/10 text-gray-500 border-gray-500'
  }
}

// Helper: Format timestamp to relative time (e.g., "2 hours ago")
const formatRelativeTime = (dateString) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now - date) / 1000)

  if (diffInSeconds < 60) return 'Just now'
  const diffInMinutes = Math.floor(diffInSeconds / 60)
  if (diffInMinutes < 60) return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`
  const diffInHours = Math.floor(diffInMinutes / 60)
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`
  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`
  return date.toLocaleDateString()
}

export default function Notifications() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification, clearAll } = useNotificationStore()
  const [filterType, setFilterType] = useState('all')

  // Filter notifications by type
  const filteredNotifications = useMemo(() => {
    if (filterType === 'all') return notifications
    return notifications.filter(n => n.type === filterType)
  }, [notifications, filterType])

  // Available filter options based on existing notification types
  const filterOptions = useMemo(() => {
    const types = new Set(notifications.map(n => n.type))
    return ['all', ...Array.from(types)]
  }, [notifications])

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notifications</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'No unread notifications'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* Filter Dropdown */}
          <div className="relative">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="appearance-none px-4 py-2.5 pr-10 rounded-xl bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500/50 cursor-pointer"
            >
              <option value="all">All Types</option>
              {filterOptions.filter(t => t !== 'all').map(type => (
                <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button variant="outline" size="sm" leftIcon={<Check className="w-4 h-4" />} onClick={markAllAsRead}>
              Mark All Read
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button variant="ghost" size="sm" leftIcon={<Trash2 className="w-4 h-4" />} onClick={clearAll}>
              Clear All
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Notification List */}
      <div className="space-y-3">
        <AnimatePresence mode="wait">
          {filteredNotifications.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <Card>
                <CardBody className="p-12 text-center">
                  <motion.div
                    animate={{ y: [0, -6, 0], rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-dark-800 dark:to-dark-700 flex items-center justify-center"
                  >
                    <Bell className="w-8 h-8 text-gray-500 dark:text-gray-400" />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {filterType === 'all' ? 'No notifications' : `No ${filterType} notifications`}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    {filterType === 'all' ? "You're all caught up!" : `Try changing the filter to see more.`}
                  </p>
                </CardBody>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filteredNotifications.map((notification, index) => {
                const Icon = getNotificationIcon(notification.type)
                const colorClasses = getNotificationColor(notification.type)
                const borderColor = colorClasses.split(' ').find(c => c.startsWith('border-'))

                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.005, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                  >
                    <Card
                      className={`group cursor-pointer transition-all duration-200 ${
                        !notification.read ? `border-l-4 ${borderColor} shadow-sm` : ''
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <CardBody className="p-4">
                        <div className="flex items-start gap-4">
                          {/* Icon */}
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClasses.split(' ').slice(0, 2).join(' ')}`}>
                            <Icon className="w-5 h-5" />
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                              <div className="min-w-0">
                                <p className={`font-medium truncate ${!notification.read ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                                  {notification.title}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">
                                  {notification.message}
                                </p>
                              </div>
                              <div className="flex items-center gap-2 flex-shrink-0 self-start sm:self-auto">
                                {!notification.read && (
                                  <div className="w-2 h-2 rounded-full bg-primary-500" />
                                )}
                                <button
                                  onClick={(e) => { e.stopPropagation(); deleteNotification(notification.id); }}
                                  aria-label="Delete notification"
                                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 transition-all"
                                >
                                  <Trash2 className="w-4 h-4 text-red-500" />
                                </button>
                              </div>
                            </div>

                            {/* Timestamp */}
                            <div className="flex items-center gap-2 mt-2">
                              <Clock className="w-3 h-3 text-gray-400" />
                              <span className="text-xs text-gray-400">
                                {formatRelativeTime(notification.createdAt)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardBody>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
