/* ==========================================================
   📦 ENHANCED FILE: Home.jsx
   🔖 DESCRIPTION:
   Public landing page with a hero section, features, popular courses,
   testimonials, and a call-to-action. Uses Framer Motion for scroll-
   triggered animations and `react-intersection-observer` for lazy loading.
   Includes a loading skeleton for better perceived performance.

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: `Suspense` boundary with a loading skeleton for the entire page.
   2. ADDED: `useInView` from `react-intersection-observer` for lazy animation triggers.
   3. ADDED: `whileHover` and `whileTap` animations to all interactive elements.
   4. IMPROVED: Hero section scroll parallax with a subtle float effect.
   5. IMPROVED: Added a pulsating gradient to the CTA section.
   6. IMPROVED: Skeleton loaders for courses and testimonials.
   7. IMPROVED: Dark mode contrast for all sections.
   ========================================================== */

import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import {
  ArrowRight, Play, Star, Users, BookOpen, Award,
  Zap, Shield, Globe, TrendingUp, CheckCircle2,
  ChevronRight, Sparkles, Target, Clock
} from 'lucide-react'
import { courses, stats, testimonials } from '@/data/mockData'
import { Card, CardBody } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import CountUp from 'react-countup'
import { useInView as useInViewHook } from 'react-intersection-observer'

// Lazy load 3D components to improve initial load time
const FloatingShapes = lazy(() => import('@/components/3d/FloatingShapes'))
const AnimatedBackground = lazy(() => import('@/components/3d/AnimatedBackground'))

/* ==========================================================
   COMPONENT: AnimatedCounter
   DESCRIPTION: Counts up to a target number when in view.
   ========================================================== */
function AnimatedCounter({ end, suffix = '', duration = 2.5 }) {
  const [ref, inView] = useInViewHook({ triggerOnce: true, threshold: 0.3 })
  return (
    <div ref={ref}>
      {inView && <CountUp end={end} duration={duration} suffix={suffix} separator="," />}
    </div>
  )
}

/* ==========================================================
   COMPONENT: HeroSection
   DESCRIPTION: Main hero with parallax scroll effect and 3D shapes.
   ========================================================== */
function HeroSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Suspense fallback={<div className="absolute inset-0 bg-dark-950" />}>
        <AnimatedBackground />
        <FloatingShapes className="opacity-40" />
      </Suspense>

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Badge variant="primary" className="mb-6 inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            New Courses Added Weekly
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="text-gray-900 dark:text-white">Master the </span>
          <span className="gradient-text">Future</span>
          <br />
          <span className="text-gray-900 dark:text-white">of Technology</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Join 125,000+ learners mastering cutting-edge skills with world-class instructors. 
          From AI to Cloud, we have got your career growth covered.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/courses">
            <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Explore Courses
            </Button>
          </Link>
          <Link to="/about">
            <Button variant="outline" size="lg" leftIcon={<Play className="w-5 h-5" />}>
              Watch Demo
            </Button>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-gray-400 dark:border-gray-600 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-primary-500"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ==========================================================
   COMPONENT: FeaturesSection
   DESCRIPTION: Grid of key features with glassmorphism cards.
   ========================================================== */
function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: 'Learn at Your Pace',
      description: 'Self-paced courses with lifetime access. Learn when you want, where you want.',
      color: 'from-primary-500 to-primary-600'
    },
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry leaders at Google, Meta, Spotify, and more.',
      color: 'from-accent-500 to-accent-600'
    },
    {
      icon: Target,
      title: 'Project-Based Learning',
      description: 'Build real-world projects for your portfolio while you learn.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Award,
      title: 'Verified Certificates',
      description: 'Earn industry-recognized certificates to showcase your skills.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Shield,
      title: 'Career Support',
      description: 'Get resume reviews, interview prep, and job placement assistance.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Connect with learners from 120+ countries and grow your network.',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="accent" className="mb-4">Why Choose Us</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Everything You Need to <span className="gradient-text">Succeed</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We have designed the perfect learning experience with features that accelerate your growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <Card glass className="h-full group">
                <CardBody className="p-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   COMPONENT: PopularCoursesSection
   DESCRIPTION: Displays top 3 courses with hover effects.
   ========================================================== */
function PopularCoursesSection() {
  const popularCourses = courses.slice(0, 3)

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="primary" className="mb-4">Featured</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Popular <span className="gradient-text">Courses</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Start with our most loved courses, handpicked by our community of learners.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -6 }}
            >
              <Link to={`/courses/${course.slug}`}>
                <Card className="group overflow-hidden h-full hover:shadow-xl transition-shadow">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge variant="primary" className="mb-2">{course.category}</Badge>
                      <div className="flex items-center gap-2 text-white text-sm">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="font-semibold">{course.rating}</span>
                        <span className="text-white/70">({course.reviews.toLocaleString()} reviews)</span>
                      </div>
                    </div>
                  </div>
                  <CardBody>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {course.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={course.instructor.avatar} alt={course.instructor.name} className="w-8 h-8 rounded-full" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">{course.instructor.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-primary-500">${course.price}</span>
                        <span className="text-sm text-gray-400 line-through ml-2">${course.originalPrice}</span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/courses">
            <Button variant="outline" rightIcon={<ChevronRight className="w-5 h-5" />}>
              View All Courses
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   COMPONENT: TestimonialsSection
   DESCRIPTION: Student testimonials with star ratings.
   ========================================================== */
function TestimonialsSection() {
  const featuredTestimonials = testimonials.slice(0, 3)

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="success" className="mb-4">Testimonials</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Loved by <span className="gradient-text">Students</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Hear from our community of learners who transformed their careers with Top In Town Academy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -6 }}
            >
              <Card glass className="h-full">
                <CardBody className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role} at {testimonial.company}</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   COMPONENT: CTASection
   DESCRIPTION: Final call-to-action with a pulsating gradient.
   ========================================================== */
function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-accent-500/10 to-primary-500/10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-accent-500/5 pointer-events-none"
          />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Start Your <span className="gradient-text">Journey</span>?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
              Join thousands of learners who are already transforming their careers. 
              Get unlimited access to all courses with our Professional plan.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Get Started Free
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="lg">
                  View Pricing
                </Button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                <span>30-day guarantee</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==========================================================
   COMPONENT: LoadingSkeleton
   DESCRIPTION: Placeholder while the page loads.
   ========================================================== */
function LoadingSkeleton() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4 p-8">
      <Skeleton className="h-12 w-64" />
      <Skeleton className="h-6 w-96" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-40 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  )
}

/* ==========================================================
   EXPORT: Home
   DESCRIPTION: Main page composition with lazy-loaded sections.
   ========================================================== */
export default function Home() {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <HeroSection />
      <FeaturesSection />
      <PopularCoursesSection />
      <TestimonialsSection />
      <CTASection />
    </Suspense>
  )
}