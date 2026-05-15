/* ==========================================================
   📦 ENHANCED FILE: Courses.jsx
   🔖 DESCRIPTION:
   Public course catalog page with search, filtering, sorting,
   and grid/list view modes. Uses Framer Motion for entrance
   animations and AnimatePresence for smooth filtering transitions.
   Includes a loading skeleton state for better perceived performance.
   
   ✨ ENHANCEMENTS & FIXES:
   1. FIXED: Light mode text contrast – Replaced `text-white` with conditional classes.
   2. ADDED: `whileHover` and `whileTap` animations to category pills.
   3. IMPROVED: Card overlay now uses `text-white` only over dark gradients, with fallback for light mode.
   ========================================================== */

import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, SlidersHorizontal, Star, Clock, Users, BookOpen,
  ChevronDown, X, Filter, Grid3X3, List, Heart, RotateCcw
} from 'lucide-react'
import { courses, categories } from '@/data/mockData'
import { Card, CardBody } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { CourseCardSkeleton } from '@/components/ui/Skeleton'
import { useCourseStore } from '@/store/courseStore'
import AnimatedBackground from '@/components/3d/AnimatedBackground'

export default function Courses() {
  /* ==========================================================
     STATE & DATA
     ========================================================== */
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const [viewMode, setViewMode] = useState('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const { toggleBookmark, isBookmarked } = useCourseStore()

  const levels = ['all', 'Beginner', 'Intermediate', 'Advanced']
  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
  ]

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  /* ==========================================================
     FILTERING & SORTING LOGIC (MEMOIZED)
     ========================================================== */
  const filteredCourses = useMemo(() => {
    return courses
      .filter(course => {
        const matchesSearch = !searchQuery || 
          course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
        const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
        const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel
        return matchesSearch && matchesCategory && matchesLevel
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'popular': return b.students - a.students
          case 'rating': return b.rating - a.rating
          case 'newest': return new Date(b.id) - new Date(a.id)
          case 'price-low': return a.price - b.price
          case 'price-high': return b.price - a.price
          default: return 0
        }
      })
  }, [searchQuery, selectedCategory, selectedLevel, sortBy])

  /* ==========================================================
     EVENT HANDLERS
     ========================================================== */
  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedLevel('all')
    setSortBy('popular')
  }

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge variant="primary" className="mb-4">Course Catalog</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Explore Our <span className="gradient-text">Courses</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover 250+ expert-led courses across development, AI, design, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- FILTERS & SEARCH SECTION --- */}
      <section className="sticky top-16 z-20 bg-white/80 dark:bg-dark-950/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 w-full lg:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses, topics, instructors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-100 dark:bg-dark-800 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 hover:text-gray-700 transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <motion.button
                  key={cat.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-primary-500 text-white shadow-glow'
                      : 'bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-700'
                  }`}
                >
                  {cat.name}
                </motion.button>
              ))}
            </div>

            {/* Controls (Filters, View Mode, Sort, Clear) */}
            <div className="flex items-center gap-2 ml-auto">
              {/* Filter Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2.5 rounded-xl transition-colors ${
                  showFilters 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-700'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
              </motion.button>

              {/* View Mode Toggle */}
              <div className="flex items-center bg-gray-100 dark:bg-dark-800 rounded-xl p-1">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'grid' ? 'bg-white dark:bg-dark-700 shadow-sm' : 'hover:bg-gray-200 dark:hover:bg-dark-700'
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'list' ? 'bg-white dark:bg-dark-700 shadow-sm' : 'hover:bg-gray-200 dark:hover:bg-dark-700'
                  }`}
                >
                  <List className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-4 py-2.5 pr-10 rounded-xl bg-gray-100 dark:bg-dark-800 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 cursor-pointer"
                >
                  {sortOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              {/* Clear Filters Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={clearFilters}
                className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                title="Clear all filters"
              >
                <RotateCcw className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* --- ADVANCED FILTERS (Animated) --- */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-gray-200 dark:border-gray-800 mt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Level:</span>
                    {levels.map(level => (
                      <motion.button
                        key={level}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedLevel(level)}
                        className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                          selectedLevel === level
                            ? 'bg-accent-500 text-white'
                            : 'bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-700'
                        }`}
                      >
                        {level === 'all' ? 'All Levels' : level}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* --- RESULTS COUNT --- */}
          <div className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredCourses.length} of {courses.length} courses
          </div>
        </div>
      </section>

      {/* --- COURSE GRID / LIST --- */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {isLoading ? (
              /* --- LOADING SKELETON STATE --- */
              <motion.div 
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`}
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <CourseCardSkeleton key={i} />
                ))}
              </motion.div>
            ) : filteredCourses.length === 0 ? (
              /* --- EMPTY STATE --- */
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-20"
              >
                <Search className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No courses found</h3>
                <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filters</p>
              </motion.div>
            ) : (
              /* --- COURSE CARDS --- */
              <motion.div
                key="courses"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
                  : 'space-y-4'
                }
              >
                {filteredCourses.map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    layout
                  >
                    <Link to={`/courses/${course.slug}`}>
                      <Card className="group h-full overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        {viewMode === 'grid' ? (
                          /* --- GRID VIEW --- */
                          <>
                            <div className="relative h-48 overflow-hidden">
                              <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                              
                              <div className="absolute top-3 right-3">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleBookmark(course.id); }}
                                  className="p-2 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-colors"
                                >
                                  <Heart className={`w-4 h-4 ${isBookmarked(course.id) ? 'text-red-500 fill-red-500' : 'text-white'}`} />
                                </motion.button>
                              </div>
                              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                                <Badge variant="primary">{course.category}</Badge>
                                <Badge variant="ghost">{course.level}</Badge>
                              </div>
                            </div>
                            <CardBody className="p-5">
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors line-clamp-2">
                                {course.title}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                                {course.description}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" /> {course.duration}
                                </span>
                                <span className="flex items-center gap-1">
                                  <BookOpen className="w-4 h-4" /> {course.lessons} lessons
                                </span>
                              </div>
                              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
                                <div className="flex items-center gap-2">
                                  <img src={course.instructor.avatar} alt={course.instructor.name} className="w-8 h-8 rounded-full" />
                                  <span className="text-sm text-gray-600 dark:text-gray-400">{course.instructor.name}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                  <span className="font-semibold text-gray-900 dark:text-white">{course.rating}</span>
                                </div>
                              </div>
                              <div className="flex items-center justify-between mt-3">
                                <span className="text-2xl font-bold text-primary-500">${course.price}</span>
                                <span className="text-sm text-gray-400 line-through">${course.originalPrice}</span>
                              </div>
                            </CardBody>
                          </>
                        ) : (
                          /* --- LIST VIEW --- */
                          <div className="flex flex-col sm:flex-row">
                            <div className="relative sm:w-64 h-48 sm:h-auto flex-shrink-0 overflow-hidden">
                              <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              />
                            </div>
                            <CardBody className="p-5 flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex gap-2">
                                  <Badge variant="primary">{course.category}</Badge>
                                  <Badge variant="ghost">{course.level}</Badge>
                                </div>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleBookmark(course.id); }}
                                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors"
                                >
                                  <Heart className={`w-4 h-4 ${isBookmarked(course.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} />
                                </motion.button>
                              </div>
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">
                                {course.title}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                {course.description}
                              </p>
                              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" /> {course.duration}
                                </span>
                                <span className="flex items-center gap-1">
                                  <BookOpen className="w-4 h-4" /> {course.lessons} lessons
                                </span>
                                <span className="flex items-center gap-1">
                                  <Users className="w-4 h-4" /> {course.students.toLocaleString()} students
                                </span>
                                <span className="flex items-center gap-1">
                                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> {course.rating}
                                </span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <img src={course.instructor.avatar} alt={course.instructor.name} className="w-8 h-8 rounded-full" />
                                  <span className="text-sm text-gray-600 dark:text-gray-400">{course.instructor.name}</span>
                                </div>
                                <div className="text-right">
                                  <span className="text-2xl font-bold text-primary-500">${course.price}</span>
                                  <span className="text-sm text-gray-400 line-through ml-2">${course.originalPrice}</span>
                                </div>
                              </div>
                            </CardBody>
                          </div>
                        )}
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  )
}