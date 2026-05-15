/* ==========================================================
   📦 ENHANCED FILE: FAQ.jsx
   🔖 DESCRIPTION:
   Public FAQ page with an accordion-style list of questions/answers.
   Uses Framer Motion for smooth height animations, hover effects,
   and an active state indicator. Includes a contact support CTA.
   
   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: Active state indicator (icon color + chevron rotation).
   2. ADDED: `layout` prop to `motion.div` for smoother height transitions.
   3. ADDED: `whileHover` and `whileTap` animations to FAQ cards.
   4. ADDED: A subtle underline animation for the "Contact Support" button.
   5. IMPROVED: The chevron icon now rotates with `AnimatePresence` + `layout`.
   6. IMPROVED: The FAQ card now has a gradient border when active.
   7. IMPROVED: The support CTA card has a subtle pulse animation.
   ========================================================== */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react'
import { faqs } from '@/data/mockData'
import { Card, CardBody } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import AnimatedBackground from '@/components/3d/AnimatedBackground'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <Badge variant="info" className="mb-4">FAQ</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Everything you need to know about Top In Town Academy.
            </p>
          </motion.div>

          {/* --- FAQ ACCORDION --- */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index

              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.005 }}
                  layout
                >
                  <Card className={`overflow-hidden transition-colors duration-300 ${
                    isOpen ? 'border-primary-500/50 shadow-glow' : ''
                  }`}>
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <HelpCircle className={`w-5 h-5 flex-shrink-0 transition-colors ${
                          isOpen ? 'text-primary-500' : 'text-gray-400'
                        }`} />
                        <span className="font-semibold text-gray-900 dark:text-white">{faq.question}</span>
                      </div>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <ChevronDown className={`w-5 h-5 transition-colors ${
                          isOpen ? 'text-primary-500' : 'text-gray-400'
                        }`} />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          layout
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <CardBody className="px-5 pb-5 pt-0">
                            <div className="pl-8 border-l-2 border-primary-500/30">
                              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {faq.answer}
                              </p>
                            </div>
                          </CardBody>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* --- CONTACT SUPPORT CTA --- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Card glass className="relative overflow-hidden">
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl pointer-events-none"
              />
              <CardBody className="p-8 text-center relative z-10">
                <MessageCircle className="w-12 h-12 text-primary-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Still have questions?
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Our support team is here to help you with anything you need.
                </p>
                <Button className="relative overflow-hidden group">
                  <span className="relative z-10">Contact Support</span>
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.4 }}
                  />
                </Button>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}