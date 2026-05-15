/* ==========================================================
   📦 EDITED FILE: AnimatedBackground.jsx
   ✅ FIXES & ENHANCEMENTS:
   1. Removed non-standard 'light:' Tailwind variants.
   2. Default background is now 'bg-gray-50' (light mode) with 'dark:bg-dark-950' override.
   3. All gradient orbs now default to light mode colors with dark mode overrides.
   4. Added a white/gray vignette overlay for light mode to match the dark mode glow.
   5. Grid pattern now switches cleanly between modes.
   6. Light mode now looks bright, clean, and professional.
   ========================================================== */

import { motion } from 'framer-motion'

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      
      {/* 1. Base Gradient - Defaults to Light, overrides to Dark */}
      <div className="absolute inset-0 bg-gray-50 dark:bg-dark-950 transition-colors duration-300" />

      {/* 2. Light Mode Vignette (For cleanliness) */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-transparent to-gray-100/80 dark:opacity-0 pointer-events-none transition-opacity duration-500" />

      {/* 3. The "Sun" - Large Rotating Premium Glow Orb */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full blur-[100px] opacity-30 dark:opacity-10 mix-blend-screen dark:mix-blend-lighten"
        style={{ background: 'radial-gradient(circle at 30% 30%, #c8ab29, #2cc839, transparent 70%)' }}
        animate={{ rotate: [0, 360], scale: [0.9, 1.1, 0.9] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />

      {/* 4. Floating Gradient Orbs - Light by default */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[100px] opacity-40 dark:opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(200, 171, 41, 0.15), transparent)' }}
        animate={{
          x: [0, 120, 0],
          y: [0, -80, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        initial={{ x: '-10%', y: '10%' }}
      />

      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[80px] opacity-30 dark:opacity-10"
        style={{ background: 'radial-gradient(circle, rgba(44, 200, 57, 0.15), transparent)' }}
        animate={{
          x: [0, -100, 0],
          y: [0, 80, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 5,
        }}
        initial={{ x: '60%', y: '50%' }}
      />

      {/* 5. Animated Grid Pattern - Clean in Light mode */}
      <motion.div
        className="absolute inset-0 opacity-[0.05] dark:opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(200, 171, 41, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200, 171, 41, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '60px 60px'],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* 6. Subtle Light Dot Field */}
      <div 
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(#2cc839 0.5px, transparent 0.5px)',
          backgroundSize: '60px 60px',
        }}
      />
      
    </div>
  )
}