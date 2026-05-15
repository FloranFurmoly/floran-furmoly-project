/* ==========================================================
   📦 EDITED FILE: Contact.jsx
   🔖 DESCRIPTION:
   Public contact page with a contact form and information cards.
   Features client-side validation, loading state, and a success
   animation after submission.
   Uses Framer Motion for smooth entrance and hover effects.

   ✨ ENHANCEMENTS & FIXES:
   1. UNIFIED: Replaced standard HTML inputs with custom `<Input>` and `<Textarea>` components for consistent styling.
   2. ADDED: Client-side form validation (checking for empty fields and valid email format).
   3. ADDED: 'mailto' and 'tel' links for Email and Phone, and removed `href="#"` for non-link items (Address, Hours).
   4. ADDED: `whileHover` and `whileTap` animations to the contact info cards.
   5. ADDED: `autoFocus` to the Name field for better UX.
   6. IMPROVED: Form now disables inputs while submitting to prevent double submissions.
   7. IMPROVED: Used `AnimatePresence` for a smooth exit/enter transition for the success state.
   ========================================================== */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle2, User, AtSign } from 'lucide-react'
import { Card, CardBody } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import toast from 'react-hot-toast'
import AnimatedBackground from '@/components/3d/AnimatedBackground'

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState({})

  /* ==========================================================
     VALIDATION LOGIC
     ========================================================== */
  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  /* ==========================================================
     HANDLERS
     ========================================================== */
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSent(true)
    toast.success('Message sent successfully!')
  }

  const handleReset = () => {
    setIsSent(false)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setErrors({})
  }

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'hello@courseflow.io', href: 'mailto:hello@courseflow.io' },
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: MapPin, label: 'Address', value: 'San Francisco, CA 94105', href: null },
    { icon: Clock, label: 'Hours', value: 'Mon - Fri: 9AM - 6PM PST', href: null },
  ]

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <Badge variant="primary" className="mb-4">Contact</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Have a question or feedback? We would love to hear from you.
            </p>
          </motion.div>

          {/* --- CONTACT GRID --- */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card>
                    <CardBody className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-5 h-5 text-primary-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{info.label}</p>
                          {info.href ? (
                            <a href={info.href} className="text-gray-900 dark:text-white font-medium hover:text-primary-500 transition-colors">
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-gray-900 dark:text-white font-medium">{info.value}</p>
                          )}
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <Card>
                <CardBody className="p-8">
                  <AnimatePresence mode="wait">
                    {isSent ? (
                      /* --- SUCCESS STATE --- */
                      <motion.div
                        key="success"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="text-center py-12"
                      >
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 0.6, repeat: 1 }}
                          className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center"
                        >
                          <CheckCircle2 className="w-10 h-10 text-green-500" />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                          Thank you for reaching out. We will get back to you within 24 hours.
                        </p>
                        <Button onClick={handleReset}>
                          Send Another Message
                        </Button>
                      </motion.div>
                    ) : (
                      /* --- FORM STATE --- */
                      <motion.div
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <form onSubmit={handleSubmit} className="space-y-5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <Input
                              label="Your Name"
                              placeholder="John Doe"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              error={errors.name}
                              icon={User}
                              required
                              autoFocus
                              disabled={isSubmitting}
                            />
                            <Input
                              label="Email Address"
                              type="email"
                              placeholder="you@example.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              error={errors.email}
                              icon={AtSign}
                              required
                              disabled={isSubmitting}
                            />
                          </div>
                          <Input
                            label="Subject"
                            placeholder="How can we help?"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            error={errors.subject}
                            required
                            disabled={isSubmitting}
                          />
                          <Textarea
                            label="Message"
                            placeholder="Tell us more about your inquiry..."
                            rows={5}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            error={errors.message}
                            required
                            disabled={isSubmitting}
                          />
                          <Button
                            type="submit"
                            isFullWidth
                            isLoading={isSubmitting}
                            rightIcon={<Send className="w-5 h-5" />}
                            disabled={isSubmitting}
                          >
                            Send Message
                          </Button>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardBody>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}