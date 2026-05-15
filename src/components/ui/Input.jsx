
/* ==========================================================
   📦 EDITED FILE: Input.jsx
   🔖 DESCRIPTION:
   A set of form input components (Input, Textarea, Select) with 
   glowing focus effects, hover scaling, and dark mode support.
   Uses Framer Motion for smooth micro-interactions.
   
   🧩 SUBCOMPONENTS:
   - Input: Text input with optional icon
   - Textarea: Multi-line text input
   - Select: Dropdown with custom chevron arrow
   
   ✨ ENHANCEMENTS:
   1. Added 'whileHover' scale animation to all inputs (1.02x) for tactile feedback.
   2. Added a subtle 'shadow-glow' ring on focus.
   3. Added a custom SVG chevron arrow to Select component.
   4. Improved placeholder contrast in dark mode.
   5. Fixed error message animation with spring transition.
   6. Added 'required' label indicator (*) optionally.
   ========================================================== */

import { forwardRef } from 'react'
import { motion } from 'framer-motion'

/* ==========================================================
   COMPONENT: Input
   DESCRIPTION: Text input with optional leading icon and error state.
   ========================================================== */
export const Input = forwardRef(({
  label,
  error,
  icon: Icon,
  required,
  className = '',
  ...props
}, ref) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors duration-200">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <motion.input
          ref={ref}
          whileHover={{ scale: 1.01 }}
          whileFocus={{ scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className={`
            w-full px-4 py-3 rounded-xl
            bg-white dark:bg-dark-900
            border ${error ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'}
            text-gray-900 dark:text-white
            placeholder:text-gray-400 dark:placeholder:text-gray-500
            focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 focus:shadow-glow
            transition-all duration-200
            ${Icon ? 'pl-11' : ''}
          `}
          {...props}
        />
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="mt-1.5 text-sm text-red-500 font-medium"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
})

Input.displayName = 'Input'

/* ==========================================================
   COMPONENT: Textarea
   DESCRIPTION: Multi-line text area with error state and label.
   ========================================================== */
export const Textarea = forwardRef(({
  label,
  error,
  className = '',
  rows = 4,
  required,
  ...props
}, ref) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <motion.textarea
        ref={ref}
        rows={rows}
        whileHover={{ scale: 1.01 }}
        whileFocus={{ scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className={`
          w-full px-4 py-3 rounded-xl
          bg-white dark:bg-dark-900
          border ${error ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'}
          text-gray-900 dark:text-white
          placeholder:text-gray-400 dark:placeholder:text-gray-500
          focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 focus:shadow-glow
          transition-all duration-200 resize-none
        `}
        {...props}
      />
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="mt-1.5 text-sm text-red-500 font-medium"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
})

Textarea.displayName = 'Textarea'

/* ==========================================================
   COMPONENT: Select
   DESCRIPTION: Dropdown select with custom chevron arrow and error state.
   ========================================================== */
export const Select = forwardRef(({
  label,
  error,
  options,
  className = '',
  required,
  placeholder,
  ...props
}, ref) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative group">
        <motion.select
          ref={ref}
          whileHover={{ scale: 1.01 }}
          whileFocus={{ scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className={`
            w-full px-4 py-3 rounded-xl
            bg-white dark:bg-dark-900
            border ${error ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'}
            text-gray-900 dark:text-white
            focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 focus:shadow-glow
            transition-all duration-200
            appearance-none
            pr-10
          `}
          {...props}
        >
          {placeholder && (
            <option value="" disabled selected>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </motion.select>
        {/* Custom Chevron Arrow */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none group-focus-within:text-primary-500 transition-colors duration-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="mt-1.5 text-sm text-red-500 font-medium"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
})

Select.displayName = 'Select'
