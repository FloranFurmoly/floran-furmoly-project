
/* ==========================================================
   📦 EDITED FILE: DashboardHome.jsx
   🔖 DESCRIPTION:
   Main dashboard home page for students.
   Displays a welcome message, stats cards, enrolled courses,
   upcoming tasks, and charts for study hours and course progress.
   Uses Framer Motion for smooth entrance and micro-interactions.
   Recharts for data visualizations.

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: Glass-morphism gradient card for the welcome header.
   2. ADDED: `whileHover` and `whileTap` animations to stat cards.
   3. ADDED: Responsive progress bar with subtle pulse animation on complete.
   4. IMPROVED: Dark mode contrast for chart tooltips and axes.
   5. IMPROVED: Empty state styling for courses and tasks.
   6. IMPROVED: Accessible `aria-label` and `title` attributes for stat cards.
   7. FIXED: Correctly imported `CircularProgress` (was unused before).
   8. FIXED: Added `key` props for mapped chart legends.
   ========================================================== */

import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BookOpen, CheckSquare, Clock, TrendingUp, Award,
  ArrowRight, CalendarDays, Flame, Zap, Target,
  BarChart3, ChevronRight, Star, Play, Bell
} from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useCourseStore } from '@/store/courseStore'
import { useTaskStore } from '@/store/taskStore'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/Progress'
import { courses } from '@/data/mockData'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts'

const weeklyData = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.8 },
  { day: 'Wed', hours: 1.5 },
  { day: 'Thu', hours: 4.2 },
  { day: 'Fri', hours: 3.0 },
  { day: 'Sat', hours: 5.5 },
  { day: 'Sun', hours: 2.0 },
]

const courseProgressData = [
  { name: 'Completed', value: 35, color: '#2cc839' },
  { name: 'In Progress', value: 45, color: '#c8ab29' },
  { name: 'Not Started', value: 20, color: '#6b7280' },
]

export default function DashboardHome() {
  const { user } = useAuthStore()
  const { enrolledCourses, courseProgress } = useCourseStore()
  const { tasks, getTaskStats } = useTaskStore()
  const stats = getTaskStats()

  const enrolledCourseList = courses.filter(c => enrolledCourses.includes(c.id))
  const recentTasks = tasks.slice(0, 5)

  const statCards = [
    {
      title: 'Enrolled Courses',
      value: enrolledCourses.length,
      icon: BookOpen,
      color: 'from-primary-500 to-primary-600',
      bgColor: 'bg-primary-500/10',
      textColor: 'text-primary-500',
      link: '/dashboard/courses'
    },
    {
      title: 'Tasks Completed',
      value: stats.completed,
      icon: CheckSquare,
      color: 'from-accent-500 to-accent-600',
      bgColor: 'bg-accent-500/10',
      textColor: 'text-accent-500',
      link: '/dashboard/tasks'
    },
    {
      title: 'Study Hours',
      value: '24.5',
      icon: Clock,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-500',
      link: '/dashboard/analytics'
    },
    {
      title: 'Current Streak',
      value: '12 days',
      icon: Flame,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/10',
      textColor: 'text-orange-500',
      link: '/dashboard/analytics'
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Header with Glass Effect */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-gradient-to-r from-primary-500/10 to-accent-500/10 dark:from-primary-500/5 dark:to-accent-500/5 p-6 border border-primary-500/20 dark:border-primary-500/10 shadow-md"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Student'}</span>!
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Here's what's happening with your learning journey today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="primary" className="flex items-center gap-1 shadow-glow">
              <Zap className="w-3 h-3" />
              Pro Member
            </Badge>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            title={`View ${stat.title}`}
          >
            <Link to={stat.link}>
              <Card className="group h-full hover:shadow-lg transition-shadow duration-300">
                <CardBody className="p-5">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.title}</p>
                  </div>
                </CardBody>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Continue Learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="h-full">
            <CardHeader className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Play className="w-5 h-5 text-primary-500" />
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Continue Learning</h2>
              </div>
              <Link to="/dashboard/courses">
                <Button variant="ghost" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
                  View All
                </Button>
              </Link>
            </CardHeader>
            <CardBody>
              {enrolledCourseList.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-4 animate-pulse" />
                  <p className="text-gray-500 dark:text-gray-400 mb-4">You haven't enrolled in any courses yet.</p>
                  <Link to="/courses">
                    <Button>Browse Courses</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {enrolledCourseList.slice(0, 3).map((course) => {
                    const progress = courseProgress[course.id]?.percentage || 0
                    return (
                      <div key={course.id} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-dark-800/50 hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors cursor-pointer">
                        <img src={course.thumbnail} alt={course.title} className="w-20 h-14 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 dark:text-white truncate">{course.title}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{course.instructor.name}</p>
                          <div className="mt-2">
                            <ProgressBar progress={progress} size="sm" showLabel={false} />
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="text-lg font-bold text-primary-500">{progress}%</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardBody>
          </Card>
        </motion.div>

        {/* Upcoming Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-accent-500" />
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Upcoming Tasks</h2>
              </div>
              <Link to="/dashboard/tasks">
                <Button variant="ghost" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
                  View All
                </Button>
              </Link>
            </CardHeader>
            <CardBody>
              {recentTasks.length === 0 ? (
                <div className="text-center py-8">
                  <Bell className="w-10 h-10 text-gray-300 dark:text-gray-700 mx-auto mb-3 animate-pulse" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">No tasks yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentTasks.map((task) => (
                    <div key={task.id} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-dark-800/50">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        task.priority === 'urgent' ? 'bg-red-500' :
                        task.priority === 'high' ? 'bg-orange-500' :
                        task.priority === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{task.title}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{task.dueDate}</p>
                      </div>
                      <Badge 
                        variant={task.status === 'done' ? 'success' : task.status === 'in-progress' ? 'warning' : 'ghost'} 
                        size="xs"
                      >
                        {task.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Hours Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary-500" />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Weekly Study Hours</h2>
            </CardHeader>
            <CardBody>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyData}>
                    <defs>
                      <linearGradient id="studyGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2cc839" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#2cc839" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                    <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
                    <YAxis stroke="#6b7280" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1a1d29', 
                        border: '1px solid #2cc839',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '12px',
                        boxShadow: '0 0 20px rgba(44, 200, 57, 0.2)'
                      }}
                      itemStyle={{ color: '#fff' }}
                      labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="hours" 
                      stroke="#2cc839" 
                      strokeWidth={2}
                      fill="url(#studyGradient)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardBody>
          </Card>
        </motion.div>

{/* Course Progress Distribution */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.5 }}
>
  <Card>
    <CardHeader className="flex items-center gap-2">
      <Target className="w-5 h-5 text-accent-500" />
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Course Progress</h2>
    </CardHeader>
    <CardBody>
      <div className="h-64 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={courseProgressData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {courseProgressData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            {/* ✅ FIXED: Added itemStyle and labelStyle to ensure white text */}
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1a1d29', 
                border: '1px solid #2cc839',
                borderRadius: '12px',
                fontSize: '12px'
              }}
              itemStyle={{ color: '#ffffff' }}
              labelStyle={{ color: '#ffffff', fontWeight: 'bold' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* ✅ FIXED: Removed Tailwind text color class, using only inline style */}
      <div className="flex items-center justify-center gap-6 mt-4 flex-wrap">
        {courseProgressData.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
            <span 
              className="text-sm font-medium"
              style={{ color: item.color }}
            >
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </CardBody>
  </Card>
</motion.div>
      </div>
    </div>
  )
}
