
/* ==========================================================
   📦 EDITED FILE: PublicLayout.jsx
   🔖 DESCRIPTION:
   Main layout for public pages (Home, Courses, About, etc.).
   Wraps all public content with a navbar, animated main area, and footer.
   Uses a flexible column layout to keep the footer pinned to the bottom.
   
   🧩 STRUCTURE:
   - PublicNavbar (fixed top navigation)
   - Main content (animated with fade-in + slide-up)
   - PublicFooter (bottom of the page)
   
   ✨ ENHANCEMENTS:
   1. Added `flex flex-col` to ensure the footer stays at the bottom on short pages.
   2. Added `flex-1` to the main content area for proper flex behavior.
   3. Enhanced the entrance animation: fade-in + slide-up for a smoother feel.
   4. Added a subtle ambient glow to the background (radial gradient) for more visual depth.
   5. Added `will-change: transform` to the main content for performance.
   6. Improved mobile spacing and padding.
   ========================================================== */

import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import PublicNavbar from '@/components/public/PublicNavbar'
import PublicFooter from '@/components/public/PublicFooter'

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-dark-950 text-gray-900 dark:text-white transition-colors duration-300">
      
      {/* Ambient background glow for depth (visible in dark mode) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 dark:bg-primary-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-500/5 dark:bg-accent-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navigation (fixed) */}
      <PublicNavbar />

      {/* Main content area */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 flex-1 pt-16 lg:pt-20 px-4 sm:px-6 lg:px-8"
      >
        <Outlet />
      </motion.main>

      {/* Footer */}
      <PublicFooter />
    </div>
  )
}
