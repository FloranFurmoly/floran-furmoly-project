/* ==========================================================
   📦 EDITED FILE: Blog.jsx
   🔖 DESCRIPTION:
   Public blog page displaying a featured post and a grid of recent posts.
   Includes a "Subscribe to Newsletter" section and uses Framer Motion
   for smooth entrance and interactive hover animations.
   
   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: "Subscribe to Newsletter" section with an email input.
   2. ADDED: Proper `Link` wrappers around "Read More" buttons.
   3. ADDED: Staggered entrance animations for the blog grid items.
   4. ADDED: Interactive hover effects (scale + shadow) to grid cards.
   5. ADDED: A subtle gradient overlay to the featured post image on hover.
   6. IMPROVED: Layout responsiveness for mobile devices.
   7. IMPROVED: Readability of the featured post with better typography.
   ========================================================== */

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Clock, ArrowRight, User, Calendar, Mail, Send } from 'lucide-react'
import { blogPosts } from '@/data/mockData'
import { Card, CardBody } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import AnimatedBackground from '@/components/3d/AnimatedBackground'
import toast from 'react-hot-toast'

export default function Blog() {
  const featuredPost = blogPosts[0]
  const otherPosts = blogPosts.slice(1)

  /* ==========================================================
     HANDLERS
     ========================================================== */
  const handleSubscribe = (e) => {
    e.preventDefault()
    toast.success('Successfully subscribed to our newsletter!')
  }

  /* ==========================================================
     COMPONENT: Main Render
     ========================================================== */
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
            <Badge variant="primary" className="mb-4">Blog</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Latest <span className="gradient-text">Insights</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Stay updated with the latest trends, tutorials, and insights from the tech world.
            </p>
          </motion.div>

          {/* --- FEATURED POST --- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <Card className="group overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardBody className="p-8 flex flex-col justify-center">
                  <Badge variant="primary" className="mb-4 w-fit">{featuredPost.category}</Badge>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-primary-500 transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" /> {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" /> {featuredPost.readTime}
                    </span>
                  </div>
                  <Link to="#">
                    <Button variant="outline" className="w-fit" rightIcon={<ArrowRight className="w-4 h-4" />}>
                      Read More
                    </Button>
                  </Link>
                </CardBody>
              </div>
            </Card>
          </motion.div>

          {/* --- SUBSCRIBE NEWSLETTER SECTION --- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 p-8 lg:p-12 rounded-3xl bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-500/20 dark:border-primary-500/10"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Subscribe to our <span className="gradient-text">Newsletter</span>
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Get the latest blog posts and updates delivered straight to your inbox.
                </p>
              </div>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <div className="relative w-full lg:w-80">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Enter your email address..."
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
                  />
                </div>
                <Button type="submit" rightIcon={<Send className="w-4 h-4" />}>
                  Subscribe
                </Button>
              </form>
            </div>
          </motion.div>

          {/* --- OTHER POSTS (GRID) --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <Card className="group h-full overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <CardBody className="p-5">
                    <Badge variant="outline" className="mb-3">{post.category}</Badge>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-primary-500 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" /> {post.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {post.readTime}
                        </span>
                      </div>
                      <Link to="#">
                        <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-3 h-3" />}>
                          Read
                        </Button>
                      </Link>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}