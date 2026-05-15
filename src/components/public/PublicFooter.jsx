/* ==========================================================
   📦 EDITED FILE: PublicFooter.jsx
   ✅ FIXES & ENHANCEMENTS:
   1. FIXED: Added `dark:` variants for all hardcoded dark mode styles (now supports Light Mode).
   2. FIXED: `bg-dark-950` is now `bg-white dark:bg-dark-950`.
   3. FIXED: `border-gray-800` is now `border-gray-200 dark:border-gray-800`.
   4. FIXED: `text-white` is now `text-gray-900 dark:text-white`.
   5. FIXED: `text-gray-400` is now `text-gray-600 dark:text-gray-400`.
   6. FIXED: `bg-dark-800` is now `bg-gray-100 dark:bg-dark-800`.
   7. FIXED: `text-gray-500` is now `text-gray-600 dark:text-gray-500`.
   8. FIXED: Social icons now have proper light mode hover states.
   9. KEPT: All existing animations, hover effects, and the Back to Top button.
   ========================================================== */

import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  GraduationCap, Mail, Phone, MapPin, 
  Twitter, Linkedin, Github, Youtube,
  ArrowUpRight, ArrowUp
} from 'lucide-react'

export default function PublicFooter() {
  const footerLinks = {
    'Platform': [
      { label: 'Browse Courses', to: '/courses' },
      { label: 'Instructors', to: '/instructors' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'For Business', to: '/pricing' },
    ],
    'Company': [
      { label: 'About Us', to: '/about' },
      { label: 'Blog', to: '/blog' },
      { label: 'Careers', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
    'Resources': [
      { label: 'Help Center', to: '/faq' },
      { label: 'Community', to: '/testimonials' },
      { label: 'Webinars', to: '/courses' },
      { label: 'API Docs', to: '/' },
    ],
    'Legal': [
      { label: 'Privacy Policy', to: '/' },
      { label: 'Terms of Service', to: '/' },
      { label: 'Cookie Policy', to: '/' },
      { label: 'Accessibility', to: '/' },
    ],
  }

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
  ]

  // Back to top functionality
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative bg-white dark:bg-dark-950 border-t border-gray-200 dark:border-gray-800 overflow-hidden group transition-colors duration-300"
    >
      {/* Background decoration with breathing animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.05, 1], opacity: [0.05, 0.08, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 dark:bg-primary-500/10 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-500/10 dark:bg-accent-500/10 rounded-full blur-3xl" 
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Link to="/" className="flex items-center gap-3 mb-6">
                <img src="/Logo.png" alt="Top In Town Academy" className="w-14 h-14" />
                <div>
                  <span className="text-xl font-bold text-gray-900 dark:text-white font-display">Top In Town Academy</span>
                  <p className="text-[10px] text-primary-500 tracking-wider uppercase">Empowering the Future</p>
                </div>
              </Link>
            </motion.div>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Empowering learners worldwide with cutting-edge technology education. 
              Join 125,000+ students transforming their careers.
            </p>

            <div className="space-y-3">
              <motion.div 
                whileHover={{ x: 5 }} 
                className="flex items-center gap-3 text-gray-600 dark:text-gray-400 text-sm"
              >
                <Mail className="w-4 h-4 text-primary-500" />
                <span>hello@courseflow.io</span>
              </motion.div>
              <motion.div 
                whileHover={{ x: 5 }} 
                className="flex items-center gap-3 text-gray-600 dark:text-gray-400 text-sm"
              >
                <Phone className="w-4 h-4 text-primary-500" />
                <span>+1 (555) 123-4567</span>
              </motion.div>
              <motion.div 
                whileHover={{ x: 5 }} 
                className="flex items-center gap-3 text-gray-600 dark:text-gray-400 text-sm"
              >
                <MapPin className="w-4 h-4 text-primary-500" />
                <span>San Francisco, CA</span>
              </motion.div>
            </div>

            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 rounded-xl bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-400 hover:text-white hover:bg-primary-500 hover:dark:text-white hover:dark:bg-primary-500 transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-gray-900 dark:text-white font-semibold mb-4 relative inline-block">
                {title}
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group flex items-center gap-1 text-gray-600 dark:text-gray-400 text-sm hover:text-primary-500 transition-colors"
                    >
                      <span className="relative">
                        {link.label}
                        <span className="absolute left-0 bottom-0 w-full h-[1px] bg-primary-500 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                      </span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 dark:text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Top In Town Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/" className="text-gray-600 dark:text-gray-500 text-sm hover:text-primary-500 transition-colors">Privacy</Link>
            <Link to="/" className="text-gray-600 dark:text-gray-500 text-sm hover:text-primary-500 transition-colors">Terms</Link>
            <Link to="/" className="text-gray-600 dark:text-gray-500 text-sm hover:text-primary-500 transition-colors">Cookies</Link>
          </div>
        </div>

        {/* Back to Top Button - Appears on hover */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-primary-500 text-white shadow-lg hover:shadow-glow transition-all"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.footer>
  )
}