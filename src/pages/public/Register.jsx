/* ==========================================================
   📦 ENHANCED FILE: Register.jsx
   🔖 DESCRIPTION:
   Public registration page with a two-step form (personal info + password/role).
   Features client-side validation, password strength indicator,
   animated progress bar, and role-based instructor code field.
   Uses Framer Motion for smooth transitions between steps.

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: Custom `<Input>` component with icons (User, Mail, Lock).
   2. ADDED: Animated step indicator with a progress bar.
   3. ADDED: Password strength indicator (Weak/Medium/Strong).
   4. ADDED: Demo hint for instructor code (auto-fills with a click).
   5. ADDED: `whileHover` and `whileTap` animations to all buttons.
   6. IMPROVED: Error messages with `AnimatePresence` for smooth entry/exit.
   7. IMPROVED: The form now auto-focuses the first field on mount.
   8. IMPROVED: Better dark mode contrast and accessibility.
   ========================================================== */

import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, CheckCircle2, Shield, Key } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    instructorCode: '',
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);

  // Auto-focus the name field on mount
  useEffect(() => {
    if (nameRef.current) {
      nameRef.current.focus();
    }
  }, []);

  /* ==========================================================
     VALIDATION LOGIC
     ========================================================== */
  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms';
    if (formData.role === 'instructor' && formData.instructorCode !== 'INST2025') {
      newErrors.instructorCode = 'Invalid instructor code';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ==========================================================
     PASSWORD STRENGTH CALCULATION
     ========================================================== */
  const getPasswordStrength = (password) => {
    if (password.length === 0) return { label: '', color: '', score: 0 };
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^a-zA-Z0-9]/.test(password)) score += 1;
    
    if (score >= 4) return { label: 'Strong', color: 'bg-green-500', score };
    if (score >= 3) return { label: 'Medium', color: 'bg-yellow-500', score };
    return { label: 'Weak', color: 'bg-red-500', score };
  };

  /* ==========================================================
     HANDLERS
     ========================================================== */
  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep2()) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    register(
      {
        name: formData.name,
        email: formData.email,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=2cc839&color=fff`,
        enrolledCourses: [],
        courseProgress: {},
      },
      formData.role
    );

    toast.success('Account created successfully!');
    if (formData.role === 'instructor') navigate('/instructor');
    else navigate('/dashboard');
    setIsLoading(false);
  };

  const fillInstructorDemo = () => {
    setFormData(prev => ({ ...prev, instructorCode: 'INST2025' }));
    toast.success('Demo instructor code filled!');
  };

  /* ==========================================================
     COMPONENT: Main Render
     ========================================================== */
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* --- BACKGROUND GLOW --- */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-primary-900/30" />
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* --- REGISTRATION CARD --- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md mx-4"
      >
        <div className="glass-card rounded-3xl p-8 shadow-2xl border border-gray-800/50">
          
          {/* --- HEADER --- */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center"
            >
              <img src="/Logo.png" alt="Top In Town Academy" className="w-14 h-14" />
            </motion.div>
            <h1 className="text-2xl font-bold text-white mb-2">Create Account</h1>
            <p className="text-gray-400 text-sm">Start your learning journey today</p>
          </div>

          {/* --- STEP INDICATOR --- */}
          <div className="flex items-center gap-2 mb-8">
            <motion.div
              animate={{ width: step >= 1 ? '100%' : '0%' }}
              transition={{ duration: 0.3 }}
              className={`flex-1 h-2 rounded-full ${step >= 1 ? 'bg-primary-500' : 'bg-gray-700'}`}
            />
            <motion.div
              animate={{ width: step >= 2 ? '100%' : '0%' }}
              transition={{ duration: 0.3 }}
              className={`flex-1 h-2 rounded-full ${step >= 2 ? 'bg-primary-500' : 'bg-gray-700'}`}
            />
          </div>

          {/* --- FORM --- */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <Input
                    ref={nameRef}
                    label="Full Name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    error={errors.name}
                    icon={User}
                    required
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    error={errors.email}
                    icon={Mail}
                    required
                  />

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button type="button" isFullWidth onClick={handleNext} rightIcon={<ArrowRight className="w-5 h-5" />}>
                      Continue
                    </Button>
                  </motion.div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <Input
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    error={errors.password}
                    icon={Lock}
                    rightIcon={
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-gray-500 hover:text-gray-300 transition-colors"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    }
                    required
                  />
                  
                  {/* Password Strength Indicator */}
                  {formData.password.length > 0 && (
                    <div className="mt-1">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1 bg-gray-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(getPasswordStrength(formData.password).score / 5) * 100}%` }}
                            transition={{ duration: 0.5 }}
                            className={`h-full rounded-full ${getPasswordStrength(formData.password).color}`}
                          />
                        </div>
                        <span className={`text-xs font-medium ${getPasswordStrength(formData.password).color.replace('bg-', 'text-')}`}>
                          {getPasswordStrength(formData.password).label}
                        </span>
                      </div>
                    </div>
                  )}

                  <Input
                    label="Confirm Password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    error={errors.confirmPassword}
                    icon={Lock}
                    rightIcon={
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="text-gray-500 hover:text-gray-300 transition-colors"
                        aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    }
                    required
                  />

                  {/* Role Selection */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-300">I am a:</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="role"
                          value="student"
                          checked={formData.role === 'student'}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value, instructorCode: '' })}
                          className="w-4 h-4 text-primary-500 focus:ring-primary-500"
                        />
                        <span className="text-gray-300">Student</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="role"
                          value="instructor"
                          checked={formData.role === 'instructor'}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          className="w-4 h-4 text-primary-500 focus:ring-primary-500"
                        />
                        <span className="text-gray-300">Instructor</span>
                      </label>
                    </div>
                  </div>

                  {/* Instructor Code (conditional) */}
                  {formData.role === 'instructor' && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-sm font-medium text-gray-300">Instructor Code</label>
                        <button
                          type="button"
                          onClick={fillInstructorDemo}
                          className="text-xs text-primary-500 hover:text-primary-400 underline transition-colors"
                        >
                          Demo code
                        </button>
                      </div>
                      <Input
                        placeholder="Enter your instructor code"
                        value={formData.instructorCode}
                        onChange={(e) => setFormData({ ...formData, instructorCode: e.target.value })}
                        error={errors.instructorCode}
                        icon={Key}
                        required={formData.role === 'instructor'}
                      />
                    </div>
                  )}

                  {/* Terms Agreement */}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.agreeTerms}
                      onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-gray-600 bg-dark-800 text-primary-500 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-400">
                      I agree to the <Link to="/" className="text-primary-500 hover:text-primary-400 transition-colors">Terms of Service</Link> and{' '}
                      <Link to="/" className="text-primary-500 hover:text-primary-400 transition-colors">Privacy Policy</Link>
                    </span>
                  </label>
                  {errors.agreeTerms && <p className="text-sm text-red-400">{errors.agreeTerms}</p>}

                  <div className="flex gap-3">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1"
                    >
                      <Button type="button" variant="outline" isFullWidth onClick={() => setStep(1)}>
                        Back
                      </Button>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1"
                    >
                      <Button type="submit" isFullWidth isLoading={isLoading}>
                        Create Account
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          {/* --- FOOTER --- */}
          <p className="mt-6 text-center text-sm text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 hover:text-primary-400 font-semibold transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}