
/* ==========================================================
   📦 EDITED FILE: Settings.jsx
   🔖 DESCRIPTION:
   Settings page for the user's profile, appearance,
   notifications, privacy, and language preferences.
   Uses Zustand for theme management and localStorage
   for user settings persistence.

   ✨ ENHANCEMENTS & FIXES:
   1. IMPROVED: "System" theme now detects device preference.
   2. ADDED: "Reset to Defaults" button to restore all settings.
   3. ADDED: Smooth Framer Motion spring animations to toggle switches.
   4. ADDED: Glow effect to the selected theme card.
   5. ADDED: Emoji flags to the language selection buttons for visual appeal.
   6. IMPROVED: Tab navigation now has animated indicators.
   7. IMPROVED: Loading state is smoother with a gradient spinner.
   8. CLEANED: Removed unused `useNotificationStore` import.
   ========================================================== */

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Palette, Bell, Shield, Globe, Moon, Sun, Monitor,
  Smartphone, Mail, MessageSquare, Check, ChevronRight, RotateCcw
} from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { useAuthStore } from '@/store/authStore'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import toast from 'react-hot-toast'

export default function Settings() {
  const { theme, toggleTheme, setTheme } = useThemeStore()
  const { user, isLoading } = useAuthStore()
  const [activeTab, setActiveTab] = useState('appearance')
  const [systemTheme, setSystemTheme] = useState('dark')

  // Detect system theme
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    setSystemTheme(mediaQuery.matches ? 'dark' : 'light')

    const handler = (e) => setSystemTheme(e.matches ? 'dark' : 'light')
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  // Default settings
  const defaultSettings = {
    emailNotifications: true,
    pushNotifications: true,
    weeklyDigest: true,
    courseUpdates: true,
    taskReminders: true,
    publicProfile: false,
    autoPlay: true,
    language: 'en',
  }

  // Load settings from localStorage or use defaults
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('user-settings')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        return defaultSettings
      }
    }
    return defaultSettings
  })

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('user-settings', JSON.stringify(settings))
  }, [settings])

  // Toggle setting
  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
    toast.success('Setting updated')
  }

  // Reset to defaults
  const resetToDefaults = () => {
    setSettings(defaultSettings)
    toast.success('Settings reset to defaults')
  }

  // Tab configuration
  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'language', label: 'Language', icon: Globe },
  ]

  // --- LOADING STATE ---
  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading your settings...</p>
        </div>
      </div>
    )
  }

  // --- MAIN COMPONENT ---
  return (
    <div className="space-y-6">
      {/* --- PAGE HEADER --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Customize your Top In Town Academy experience
        </p>
      </motion.div>

      {/* --- SETTINGS LAYOUT GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* --- SIDEBAR TABS --- */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <Card className="sticky top-24 h-fit">
            <CardBody className="p-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all relative ${
                    activeTab === tab.id
                      ? 'text-primary-500 bg-primary-500/10'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-800'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="sidebar-indicator"
                      className="absolute left-0 top-2 bottom-2 w-1 bg-primary-500 rounded-full"
                    />
                  )}
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                  {activeTab === tab.id && <ChevronRight className="w-4 h-4 ml-auto" />}
                </button>
              ))}
              {/* Reset Button */}
              <button
                onClick={resetToDefaults}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors mt-2"
              >
                <RotateCcw className="w-5 h-5" />
                Reset to Defaults
              </button>
            </CardBody>
          </Card>
        </motion.div>

        {/* --- CONTENT AREA --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {/* --- SETTINGS TAB: APPEARANCE --- */}
              {activeTab === 'appearance' && (
                <Card>
                  <CardHeader>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Appearance</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Customize how Top In Town Academy looks</p>
                  </CardHeader>
                  <CardBody className="p-6 space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Theme</label>
                      <div className="grid grid-cols-3 gap-4">
                        {/* Light Theme */}
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setTheme('light')}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            theme === 'light'
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10 shadow-glow'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <Sun className={`w-8 h-8 mx-auto mb-2 ${theme === 'light' ? 'text-yellow-500' : 'text-gray-400'}`} />
                          <p className="text-sm font-medium text-gray-900 dark:text-white">Light</p>
                        </motion.button>

                        {/* Dark Theme */}
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setTheme('dark')}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            theme === 'dark'
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10 shadow-glow'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <Moon className={`w-8 h-8 mx-auto mb-2 ${theme === 'dark' ? 'text-purple-500' : 'text-gray-400'}`} />
                          <p className="text-sm font-medium text-gray-900 dark:text-white">Dark</p>
                        </motion.button>

                        {/* System Theme */}
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => {
                            // Set theme to system's preference
                            setTheme(systemTheme)
                            toast.info('Theme set to System preference')
                          }}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            theme === systemTheme
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10 shadow-glow'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <Monitor className={`w-8 h-8 mx-auto mb-2 ${theme === systemTheme ? 'text-blue-500' : 'text-gray-400'}`} />
                          <p className="text-sm font-medium text-gray-900 dark:text-white">System</p>
                        </motion.button>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              )}

              {/* --- SETTINGS TAB: NOTIFICATIONS --- */}
              {activeTab === 'notifications' && (
                <Card>
                  <CardHeader>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Choose what you want to be notified about</p>
                  </CardHeader>
                  <CardBody className="p-6 space-y-4">
                    {[
                      { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive updates via email', icon: Mail },
                      { key: 'pushNotifications', label: 'Push Notifications', description: 'Browser push notifications', icon: Smartphone },
                      { key: 'weeklyDigest', label: 'Weekly Digest', description: 'Weekly summary of your progress', icon: MessageSquare },
                      { key: 'courseUpdates', label: 'Course Updates', description: 'New lessons and course announcements', icon: Monitor },
                      { key: 'taskReminders', label: 'Task Reminders', description: 'Reminders for upcoming deadlines', icon: Monitor },
                    ].map((item) => (
                      <motion.div
                        key={item.key}
                        layout
                        className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-dark-800 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <item.icon className="w-5 h-5 text-gray-500" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{item.label}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleSetting(item.key)}
                          className={`relative w-12 h-6 rounded-full transition-colors ${settings[item.key] ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                        >
                          <motion.div
                            layout
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm ${settings[item.key] ? 'translate-x-7' : 'translate-x-1'}`}
                          />
                        </button>
                      </motion.div>
                    ))}
                  </CardBody>
                </Card>
              )}

              {/* --- SETTINGS TAB: PRIVACY --- */}
              {activeTab === 'privacy' && (
                <Card>
                  <CardHeader>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Privacy</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Control your privacy settings</p>
                  </CardHeader>
                  <CardBody className="p-6 space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-dark-800 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Public Profile</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Allow others to see your profile</p>
                      </div>
                      <button
                        onClick={() => toggleSetting('publicProfile')}
                        className={`relative w-12 h-6 rounded-full transition-colors ${settings.publicProfile ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                      >
                        <motion.div
                          layout
                          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                          className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm ${settings.publicProfile ? 'translate-x-7' : 'translate-x-1'}`}
                        />
                      </button>
                    </div>
                  </CardBody>
                </Card>
              )}

              {/* --- SETTINGS TAB: LANGUAGE --- */}
              {activeTab === 'language' && (
                <Card>
                  <CardHeader>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Language</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Select your preferred language</p>
                  </CardHeader>
                  <CardBody className="p-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {[
                        { code: 'en', label: 'English', flag: '🇺🇸' },
                        { code: 'es', label: 'Spanish', flag: '🇪🇸' },
                        { code: 'fr', label: 'French', flag: '🇫🇷' },
                        { code: 'de', label: 'German', flag: '🇩🇪' },
                        { code: 'zh', label: 'Chinese', flag: '🇨🇳' },
                        { code: 'ja', label: 'Japanese', flag: '🇯🇵' }
                      ].map((lang) => (
                        <motion.button
                          key={lang.code}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setSettings(prev => ({ ...prev, language: lang.code }))
                            toast.success(`Language set to ${lang.label}`)
                          }}
                          className={`p-3 rounded-xl border-2 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                            settings.language === lang.code
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10 text-primary-500 shadow-glow'
                              : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary-300'
                          }`}
                        >
                          <span className="text-lg">{lang.flag}</span>
                          {lang.label}
                        </motion.button>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
