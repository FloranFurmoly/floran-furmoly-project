/* ==========================================================
   📦 UPDATED FILE: Card.jsx
   🔖 DESCRIPTION:
   A flexible card component with subcomponents (Header, Body, Footer).
   Supports glassmorphism, hover animations, and dark mode.
   Uses Framer Motion for smooth interactions.

   🧩 SUBCOMPONENTS:
   - Card: Main wrapper with hover & glass effects
   - CardHeader: Top section with border
   - CardBody: Main content area
   - CardFooter: Bottom section with border

   ✨ ENHANCEMENTS:
   1. Added 'whileTap' animation (scale 0.98) for click feedback.
   2. Improved transition stiffness and damping for a more elastic feel.
   3. Added 'cursor-pointer' when 'hover' is enabled.
   4. Added a subtle border highlight on hover (primary-500/50).
   5. Added 'flex flex-col' to ensure full-height card behavior.
   6. Enhanced 'glass' effect with 'shadow-xl' for better depth.
   7. Replaced custom shadows with Tailwind's 'shadow-md' and 'shadow-xl' for consistency.
   8. ✅ Added light green border (`border-primary-500/30`) in dark mode for better section visibility.
   ========================================================== */

import { motion } from 'framer-motion'

export function Card({
  children,
  className = '',
  hover = true,
  glass = false,
  ...props
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -6, scale: 1.01 } : {}}
      whileTap={hover ? { scale: 0.98 } : {}}
      transition={{ type: 'spring', stiffness: 250, damping: 15 }}
      className={`
        flex flex-col rounded-2xl overflow-hidden
        ${glass
          ? 'glass-card backdrop-blur-xl shadow-xl'
          : 'bg-white dark:bg-dark-900 border border-gray-200/50 dark:border-primary-500/30 shadow-md'
        }
        ${hover ? 'hover:border-primary-500/50 hover:shadow-xl transition-all duration-300' : ''}
        ${hover ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ==========================================================
   COMPONENT: CardHeader
   DESCRIPTION: Top section of the card with a bottom border.
   ========================================================== */
export function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-6 py-4 border-b border-gray-200/50 dark:border-primary-500/20 ${className}`}>
      {children}
    </div>
  )
}

/* ==========================================================
   COMPONENT: CardBody
   DESCRIPTION: Main content area with padding.
   ========================================================== */
export function CardBody({ children, className = '' }) {
  return (
    <div className={`px-6 py-4 flex-1 ${className}`}>
      {children}
    </div>
  )
}

/* ==========================================================
   COMPONENT: CardFooter
   DESCRIPTION: Bottom section with a top border.
   ========================================================== */
export function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-6 py-4 border-t border-gray-200/50 dark:border-primary-500/20 ${className}`}>
      {children}
    </div>
  )
}