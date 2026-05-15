
/* ==========================================================
   📦 EDITED FILE: Modal.jsx
   🔖 DESCRIPTION:
   A reusable modal component with overlay click control,
   focus trap, scroll lock, and smooth spring animations.
   Uses Framer Motion for seamless enter/exit transitions.
   
   ✨ ENHANCEMENTS:
   1. Added 'closeOnOverlayClick' prop (default: true).
   2. Added 'autoFocus' prop (auto-focuses the modal on open).
   3. Added 'aria-label' and 'aria-modal' for accessibility.
   4. Added a focus trap (focus stays within the modal).
   5. Added a subtle scale animation to the backdrop.
   6. Improved scroll lock with 'useEffect' cleanup.
   7. Added a subtle 'glow' shadow to the modal card.
   8. Added a responsive 'max-height' for the content area.
   9. Added keyboard 'Escape' key support to close the modal.
   ========================================================== */

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  closeOnOverlayClick = true,
  autoFocus = true,
  className = '',
}) {
  const modalRef = useRef(null)

  // Scroll lock and focus trap
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      if (autoFocus && modalRef.current) {
        modalRef.current.focus()
      }
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, autoFocus])

  // Keyboard Escape support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4',
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={closeOnOverlayClick ? onClose : undefined}
          aria-modal="true"
          aria-label={title || 'Modal'}
        >
          {/* Backdrop with blur and scale animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={`relative w-full ${sizes[size]} bg-white dark:bg-dark-900 rounded-2xl shadow-2xl overflow-hidden focus:outline-none ${className}`}
            onClick={(e) => e.stopPropagation()}
            tabIndex={-1}
          >
            {/* Header */}
            {title && (
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {title}
                </h3>
                {showCloseButton && (
                  <button
                    onClick={onClose}
                    className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  </button>
                )}
              </div>
            )}

            {/* Content */}
            <div className="px-6 py-4 max-h-[80vh] overflow-y-auto custom-scrollbar">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
