/* ==========================================================
   📦 EDITED FILE: MyCourses.jsx
   🔖 DESCRIPTION:
   Student's enrolled courses page with global search.
   Displays a grid or list of enrolled courses with progress tracking.
   Uses Framer Motion for smooth entrance animations.
   
   ✨ ENHANCEMENTS & FIXES:
   1. REMOVED: Local search state (`searchQuery`, `setSearchQuery`) and local input field.
   2. ADDED: Global search query from `useUIStore` to filter courses.
   3. IMPROVED: Search filtering is now handled by the global navbar input.
   4. KEPT: "Resume" badges, "View Mode" toggle, and accessibility features.
   5. IMPROVED: Added a fallback for `searchQuery` to prevent undefined errors.
   ========================================================== */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BookOpen, Play, CheckCircle2, Clock, Award, ArrowRight,
  Search, Filter, Grid3X3, List, Star, Lock, FileText, Video, HelpCircle
} from 'lucide-react'
import { useCourseStore } from '@/store/courseStore'
import { useUIStore } from '@/store/uiStore' // ✅ Import UI store for global search
import { courses } from '@/data/mockData'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/Progress'

export default function MyCourses() {
  const { enrolledCourses, courseProgress, getProgress } = useCourseStore()
  const { searchQuery = '' } = useUIStore() // ✅ Default to empty string to prevent undefined
  const [viewMode, setViewMode] = useState('grid')

  const myCourses = courses.filter(c => enrolledCourses.includes(c.id))
  
  // ✅ Filter courses based on global search query
  const filteredCourses = myCourses.filter(c => 
    !searchQuery || 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.instructor.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Courses</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {enrolledCourses.length} courses enrolled
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* 🚀 REMOVED local search input – it is now handled by the global navbar */}
          
          {/* View Mode Toggle */}
          <div className="flex items-center bg-gray-100 dark:bg-dark-800 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-white dark:bg-dark-700 shadow-sm' : 'hover:bg-gray-200 dark:hover:bg-dark-700'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-white dark:bg-dark-700 shadow-sm' : 'hover:bg-gray-200 dark:hover:bg-dark-700'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <Link to="/courses">
            <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Browse Courses
            </Button>
          </Link>
        </div>
      </motion.div>

      {filteredCourses.length === 0 ? (
        <Card>
          <CardBody className="p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center">
              <BookOpen className="w-10 h-10 text-primary-500 dark:text-primary-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {searchQuery ? `No courses match "${searchQuery}"` : 'No courses yet'}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              {searchQuery 
                ? 'Try a different search term or browse the course catalog.' 
                : 'Start your learning journey by enrolling in a course.'}
            </p>
            <Link to="/courses">
              <Button>Browse Courses</Button>
            </Link>
          </CardBody>
        </Card>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {filteredCourses.map((course, index) => {
            const progress = getProgress(course.id)
            const isInProgress = progress > 0 && progress < 100
            
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/dashboard/courses/${course.id}`}>
                  <Card className="group h-full overflow-hidden hover:shadow-lg hover:shadow-primary-500/10 transition-all duration-300">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      
                      <div className="absolute bottom-3 left-3 right-3 z-10">
                        <div className="flex items-center justify-between">
                          <Badge variant="primary" size="sm">{course.category}</Badge>
                          <div className="flex items-center gap-1 text-white/90 text-sm">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            {course.rating}
                          </div>
                        </div>
                      </div>

                      <div className="absolute top-3 right-3 z-10">
                        <div className="w-12 h-12 rounded-full bg-black/30 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">
                          <span className="text-white text-sm font-bold">{progress}%</span>
                        </div>
                      </div>

                      {isInProgress && (
                        <div className="absolute top-3 left-3 z-10">
                          <Badge variant="accent" size="sm" className="shadow-lg">
                            <Play className="w-3 h-3 mr-1" /> Resume
                          </Badge>
                        </div>
                      )}
                    </div>
                    <CardBody className="p-5">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors line-clamp-2" title={course.title}>
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{course.instructor.name}</p>
                      <ProgressBar progress={progress} size="sm" />
                      <div className="flex items-center justify-between mt-4 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <Play className="w-4 h-4" /> {course.lessons} lessons
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" /> {course.duration}
                        </span>
                      </div>
                    </CardBody>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}