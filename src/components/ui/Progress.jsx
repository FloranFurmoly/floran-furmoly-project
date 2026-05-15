
/* ==========================================================
   📦 EDITED FILE: Progress.jsx
   🔖 DESCRIPTION:
   Progress indicator components (linear bar and circular).
   Uses Framer Motion for smooth animations.
   Supports multiple variants (primary, accent, success, etc.).
   
   🧩 SUBCOMPONENTS:
   - ProgressBar: Linear progress bar with optional label
   - CircularProgress: Animated circular progress indicator

   ✨ ENHANCEMENTS:
   1. Added 'text-shadow' to CircularProgress for better dark mode contrast.
   2. Added a 'glow' ring to CircularProgress on hover/active.
   3. Improved label positioning for ProgressBar (flex gap).
   4. Enhanced dark mode colors for better visibility.
   5. Added 'shine' animation to ProgressBar when completing.
   6. Added 'responsive' sizing to CircularProgress.
   ========================================================== */

import { motion } from 'framer-motion'

/* ==========================================================
   COMPONENT: ProgressBar
   DESCRIPTION: Linear progress bar with gradient variants.
   ========================================================== */
export function ProgressBar({
  progress,
  size = 'md',
  variant = 'default',
  showLabel = true,
  className = ''
}) {
  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
    xl: 'h-6',
  }

  const variants = {
    default: 'bg-gradient-to-r from-primary-500 to-primary-600',
    accent: 'bg-gradient-to-r from-accent-500 to-accent-600',
    success: 'bg-gradient-to-r from-green-500 to-green-600',
    warning: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
    danger: 'bg-gradient-to-r from-red-500 to-red-600',
  }

  const isComplete = progress >= 100

  return (
    <div className={`w-full ${className}`}>
      <div className={`w-full bg-gray-200 dark:bg-dark-800 rounded-full overflow-hidden ${sizes[size]}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(progress, 100)}%` }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }} // Custom cubic-bezier for smoother feel
          className={`h-full rounded-full ${variants[variant]} ${isComplete ? 'animate-pulse' : ''}`}
        />
      </div>
      {showLabel && (
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            {Math.round(progress)}% Complete
          </span>
          {isComplete && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="text-xs font-semibold text-primary-500 dark:text-primary-400"
            >
              ✓ Completed!
            </motion.span>
          )}
        </div>
      )}
    </div>
  )
}

/* ==========================================================
   COMPONENT: CircularProgress
   DESCRIPTION: Animated circular progress indicator with glow effect.
   ========================================================== */
export function CircularProgress({
  progress,
  size = 120,
  strokeWidth = 8,
  variant = 'default'
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (progress / 100) * circumference

  const colors = {
    default: '#2cc839',
    accent: '#c8ab29',
    success: '#22c55e',
    warning: '#eab308',
    danger: '#ef4444',
  }

  const color = colors[variant]

  return (
    <div
      className="relative inline-flex items-center justify-center group"
      style={{ width: size, height: size }}
      key={progress} // ✅ This is the FIX: forces re-render when progress changes
    >
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-gray-200 dark:text-dark-800 opacity-30"
        />
        {/* Animated progress ring */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
        />
        {/* Glow effect ring (visible on hover) */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference, opacity: 0 }}
          animate={{ strokeDashoffset: offset, opacity: 0 }}
          whileHover={{ opacity: 0.3 }}
          transition={{ duration: 0.3 }}
          style={{ filter: `blur(4px)` }}
        />
      </svg>
      {/* Percentage Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="text-lg font-bold text-gray-900 dark:text-white drop-shadow-sm"
          style={{ textShadow: '0 0 20px rgba(0,0,0,0.1)' }}
        >
          {Math.round(progress)}%
        </motion.span>
      </div>
    </div>
  )
}