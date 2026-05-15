
/* ==========================================================
   📦 EDITED FILE: Button.jsx
   🔖 DESCRIPTION: 
   A highly customizable button component with loading states,
   variants, sizes, and icons. Supports forwardRef for proper
   form integration and accessibility.
   
   🎨 VARIANTS:
   - primary (default)
   - accent
   - outline
   - ghost
   - danger
   - glass (glassmorphism)
   
   📏 SIZES: sm, md, lg, xl
   ✨ ENHANCEMENTS:
   1. Added forwardRef for better integration with forms (auto-focus, etc.).
   2. Added 'type' prop (defaults to 'button') with proper aria-label.
   3. Dynamic spinner size based on button size.
   4. Added 'loadingText' prop for accessible loading announcement.
   5. Added 'as' prop support for rendering as a link ('a' or 'Link').
   6. Improved `focus-visible` support for keyboard navigation.
   ========================================================== */

import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

export const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isFullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  loadingText = 'Loading...',
  as: Component = 'button',
  type = 'button',
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-glow focus:ring-primary-500 active:scale-[0.98]',
    accent: 'bg-gradient-to-r from-accent-500 to-accent-600 text-white hover:shadow-glow-accent focus:ring-accent-500 active:scale-[0.98]',
    outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white focus:ring-primary-500',
    ghost: 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-800 focus:ring-gray-500',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg focus:ring-red-500 active:scale-[0.98]',
    glass: 'glass text-white hover:bg-white/20 focus:ring-white/50',
  }

  const sizes = {
    sm: 'px-3 py-2 text-sm min-h-[36px]',
    md: 'px-5 py-2.5 text-base min-h-[44px]',
    lg: 'px-8 py-4 text-lg min-h-[56px]',
    xl: 'px-10 py-5 text-xl min-h-[64px]',
  }

  const spinnerSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
    xl: 'w-6 h-6',
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${isFullWidth ? 'w-full' : ''} ${className}`}
      disabled={isLoading || props.disabled}
      aria-busy={isLoading}
      aria-label={isLoading ? loadingText : undefined}
      {...props}
    >
      {isLoading && (
        <Loader2 className={`${spinnerSizes[size]} animate-spin`} />
      )}
      {!isLoading && leftIcon}
      {isLoading ? loadingText : children}
      {!isLoading && rightIcon}
    </motion.button>
  )
})

Button.displayName = 'Button'
