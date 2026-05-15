
/* ==========================================================
   📦 EDITED FILE: Skeleton.jsx
   🔖 DESCRIPTION:
   Skeleton loading components for improved perceived performance.
   Supports variants (rect, circle, text), custom widths, and
   shared animation patterns.
   
   🧩 SUBCOMPONENTS:
   - Skeleton: Base skeleton with variant support
   - CourseCardSkeleton: Matching skeleton for course cards
   - DashboardSkeleton: Structured skeleton for the dashboard

   ✨ ENHANCEMENTS:
   1. Added 'variant' prop (rect, circle, text) for different use cases.
   2. Added 'width' prop for flexible sizing.
   3. Added 'rounded-full' for circle variant.
   4. Improved animation with smoother easing and staggered delays.
   5. Added 'displayName' for better React DevTools debugging.
   6. Refined CourseCardSkeleton to match actual card layout.
   7. Enhanced DashboardSkeleton to include sidebar placeholder.
   ========================================================== */

import { motion } from 'framer-motion'

/* ==========================================================
   COMPONENT: Skeleton
   DESCRIPTION: Base skeleton loader with shape variants.
   ========================================================== */
export function Skeleton({
  className = '',
  count = 1,
  variant = 'rect', // 'rect' | 'circle' | 'text'
  width = 'w-full',
  height = 'h-4',
  delay = 0,
}) {
  const baseClasses = `bg-gray-200 dark:bg-dark-800 animate-pulse rounded-lg ${width} ${height}`

  const variantClasses = {
    rect: `rounded-lg ${baseClasses}`,
    circle: `rounded-full ${baseClasses}`,
    text: `rounded-md ${baseClasses}`,
  }

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.3 }}
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.15 + delay,
          }}
          className={`${variantClasses[variant]} ${className}`}
        />
      ))}
    </>
  )
}

Skeleton.displayName = 'Skeleton'

/* ==========================================================
   COMPONENT: CourseCardSkeleton
   DESCRIPTION: Skeleton loader matching the course card layout.
   ========================================================== */
export function CourseCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden bg-white dark:bg-dark-900 border border-gray-200 dark:border-gray-800 shadow-card">
      {/* Image placeholder */}
      <Skeleton className="h-48 w-full" />

      <div className="p-5 space-y-4">
        {/* Badge and rating placeholder */}
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-4 w-12" />
        </div>

        {/* Title placeholder */}
        <Skeleton className="h-6 w-3/4" />

        {/* Instructor avatar + name placeholder */}
        <div className="flex items-center gap-3">
          <Skeleton variant="circle" className="h-8 w-8" />
          <Skeleton className="h-4 w-32" />
        </div>

        {/* Description placeholder */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>

        {/* Footer (price + action) placeholder */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-800">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-8 w-20 rounded-xl" />
        </div>
      </div>
    </div>
  )
}

CourseCardSkeleton.displayName = 'CourseCardSkeleton'

/* ==========================================================
   COMPONENT: DashboardSkeleton
   DESCRIPTION: Full dashboard skeleton with sidebar, header, and content.
   ========================================================== */
export function DashboardSkeleton() {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-[#0a0a0a]">
      {/* Sidebar skeleton */}
      <div className="hidden lg:block w-[280px] bg-white dark:bg-[#0f1117] border-r border-gray-200 dark:border-gray-800 p-4">
        <div className="flex items-center gap-3 mb-6">
          <Skeleton variant="circle" className="h-10 w-10" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full rounded-xl" />
          ))}
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 p-6 space-y-6">
        {/* Navbar skeleton */}
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-48" />
          <div className="flex items-center gap-3">
            <Skeleton variant="circle" className="h-8 w-8" />
            <Skeleton variant="circle" className="h-8 w-8" />
          </div>
        </div>

        {/* Stats grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>

        {/* Charts row skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-80 rounded-2xl lg:col-span-2" />
          <Skeleton className="h-80 rounded-2xl" />
        </div>
      </div>
    </div>
  )
}

DashboardSkeleton.displayName = 'DashboardSkeleton'
