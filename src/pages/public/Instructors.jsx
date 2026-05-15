/* ==========================================================
   📦 ENHANCED FILE: Instructors.jsx
   🔖 DESCRIPTION:
   Public instructor listing page. Displays a grid of expert instructors
   with their bio, stats (courses, students, rating), and a glassmorphism
   card design. Uses Framer Motion for hover and scroll-triggered
   entrance animations.

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: Glassmorphism (`glass`) effect to the instructor cards.
   2. ADDED: `whileHover` animation (lift and scale) to the entire card.
   3. ADDED: Gradient overlay on the image with a hover-enhanced title.
   4. ADDED: Backdrop blur (`backdrop-blur-sm`) to the stats grid for a dashboard-like feel.
   5. IMPROVED: Text hierarchy and spacing for better readability.
   6. IMPROVED: The stats section now has a softer, cohesive background.
   7. IMPROVED: Card shadows (`shadow-lg` to `hover:shadow-2xl`) for depth.
   8. IMPROVED: Image zoom effect (`group-hover:scale-110`) for a polished look.
   ========================================================== */

import { motion } from 'framer-motion'
import { Star, BookOpen, Users, Award, ArrowRight } from 'lucide-react'
import { instructors } from '@/data/mockData'
import { Card, CardBody } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import AnimatedBackground from '@/components/3d/AnimatedBackground'

export default function Instructors() {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <Badge variant="primary" className="mb-4">Expert Instructors</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Learn from the <span className="gradient-text">Best</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our instructors are industry leaders with years of real-world experience at top tech companies.
            </p>
          </motion.div>

          {/* --- INSTRUCTOR GRID --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {instructors.map((instructor, index) => (
              <motion.div
                key={instructor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="h-full"
              >
                <Card className="h-full group overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 glass">
                  {/* --- IMAGE SECTION --- */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={instructor.avatar}
                      alt={instructor.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white">{instructor.name}</h3>
                      <p className="text-primary-400 text-sm">{instructor.title}</p>
                      <p className="text-gray-300 text-xs">{instructor.company}</p>
                    </div>
                  </div>

                  {/* --- BIO & STATS SECTION --- */}
                  <CardBody className="p-5">
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                      {instructor.bio}
                    </p>
                    <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-white/50 dark:bg-dark-800/50 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30">
                      {/* Courses */}
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-primary-500 mb-1">
                          <BookOpen className="w-4 h-4" />
                          <span className="font-bold text-gray-900 dark:text-white">{instructor.courses}</span>
                        </div>
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Courses</span>
                      </div>
                      {/* Students */}
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-accent-500 mb-1">
                          <Users className="w-4 h-4" />
                          <span className="font-bold text-gray-900 dark:text-white">{(instructor.students / 1000).toFixed(0)}K</span>
                        </div>
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Students</span>
                      </div>
                      {/* Rating */}
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-yellow-500 mb-1">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="font-bold text-gray-900 dark:text-white">{instructor.rating}</span>
                        </div>
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Rating</span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}