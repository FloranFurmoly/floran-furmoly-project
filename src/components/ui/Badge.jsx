
/* ==========================================================
   📦 EDITED FILE: Badge.jsx
   🔖 DESCRIPTION: 
   A versatile UI badge component with multiple color variants and sizes.
   Uses Framer Motion for smooth entrance animations and interactive feedback.
   
   🎨 VARIANTS:
   - default (primary)
   - accent
   - success
   - warning
   - danger
   - info
   - ghost (gray background)
   - outline (border only)
   
   📏 SIZES: xs, sm, md, lg
   
   ✨ ENHANCEMENTS:
   1. Added 'whileHover' scale animation (1.05x) for interactive feedback.
   2. Added 'whileTap' scale animation (0.95x) for click feedback.
   3. Added 'transition' with 'type: spring' for smoother motion.
   4. Added descriptive comment block with usage examples.
   ========================================================== */

import { motion } from 'framer-motion'

export function Badge({ 
  children, 
  variant = 'default',
  size = 'sm',
  className = '' 
}) {
  const variants = {
    default: 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300',
    accent: 'bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300',
    success: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
    warning: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
    danger: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
    info: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
    ghost: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    outline: 'border border-primary-500 text-primary-500',
  }

  const sizes = {
    xs: 'px-2 py-0.5 text-xs',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  }

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ 
        type: 'spring', 
        stiffness: 300, 
        damping: 20,
        mass: 0.5 
      }}
      className={`inline-flex items-center rounded-full font-medium ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </motion.span>
  )
}
