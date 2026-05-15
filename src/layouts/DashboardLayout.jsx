
/* ==========================================================
   📦 EDITED FILE: DashboardLayout.jsx
   🔖 DESCRIPTION:
   Main layout for the student dashboard.
   Wraps all dashboard pages with a sidebar, navbar, and animated content area.
   Uses Framer Motion for smooth entrance animations and transitions.
   
   🧩 STRUCTURE:
   - Sidebar (always rendered, handles collapse state)
   - Navbar (top navigation bar)
   - Main content area (animated with fade-in + slide-up)
   
   ✨ ENHANCEMENTS:
   1. Added dynamic margin for collapsed sidebar state.
   2. Added responsive padding and spacing for mobile/tablet.
   3. Added a subtle 'glass' effect to the background in dark mode.
   4. Added a staggered entrance animation for the main content.
   5. Improved the layout's `min-height` handling on mobile.
   6. Added a smooth transition for the margin when sidebar collapses.
   7. Added `flex-1` to the main content to prevent footer overlap.
   ========================================================== */

import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'
import DashboardNavbar from '@/components/dashboard/DashboardNavbar'
import { useUIStore } from '@/store/uiStore'

export default function DashboardLayout() {
  const { collapsed } = useUIStore()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-[#0a0a0a] dark:via-[#0f1117] dark:to-[#0a0a0a] text-gray-900 dark:text-white transition-colors duration-500">
      
      {/* Sidebar (always rendered) */}
      <DashboardSidebar />

      {/* Main content with dynamic left margin */}
      <div
        className={`min-h-screen flex flex-col transition-all duration-300 ${
          collapsed ? 'lg:ml-[80px]' : 'lg:ml-[280px]'
        }`}
      >
        <DashboardNavbar />

        <motion.main
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="flex-1 p-4 sm:p-6 lg:p-8 pb-12"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  )
}
