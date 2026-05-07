import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '../components/ui/Button'
import LanguageSwitcher from '../components/ui/LanguageSwitcher'
import ThemeToggle from '../components/ui/ThemeToggle'
import { useUserStore } from '../store/user'
import { signInWithGoogle, signUpWithEmail, signInWithEmail, resetPassword } from '../services/firebase'
import { LoginFormSchema, SignupFormSchema } from '../types'
import { Brain, Mail, Lock, Eye, EyeOff } from 'lucide-react'

const Login: React.FC = () => {
  const navigate = useNavigate()
  const { setUser, setAuthenticated } = useUserStore()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login')

  // Login form
  const loginForm = useForm({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  })

  // Signup form
  const signupForm = useForm({
    resolver: zodResolver(SignupFormSchema),
    defaultValues: {
      displayName: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100
      }
    }
  }

  const floatingVariants = {
    initial: { y: 0, x: 0 },
    animate: {
      y: [-15, 15, -15],
      x: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  }

  const glowVariants = {
    initial: { opacity: 0.3 },
    animate: {
      opacity: [0.3, 0.8, 0.3],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  }

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true)
      setError('')
      const user = await signInWithGoogle()
      setUser({
        uid: user.uid,
        role: 'student',
        displayName: user.displayName || '',
        email: user.email || '',
        language: 'en',
        createdAt: new Date(),
        updatedAt: new Date()
      })
      setAuthenticated(true)
      navigate('/level')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEmailLogin = async (data: any) => {
    console.log('Login data:', data)
    try {
      setIsLoading(true)
      setError('')
      const user = await signInWithEmail(data.email, data.password)
      console.log('User logged in:', user)
      setUser({
        uid: user.uid,
        role: 'student',
        displayName: user.displayName || '',
        email: user.email || '',
        language: 'en',
        createdAt: new Date(),
        updatedAt: new Date()
      })
      setAuthenticated(true)
      navigate('/level')
    } catch (err: any) {
      console.error('Login error:', err)
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEmailSignup = async (data: any) => {
    console.log('Signup data:', data)
    try {
      setIsLoading(true)
      setError('')
      const user = await signUpWithEmail(data.email, data.password, data.displayName)
      console.log('User created:', user)
      setUser({
        uid: user.uid,
        role: 'student',
        displayName: data.displayName,
        email: data.email,
        language: 'en',
        createdAt: new Date(),
        updatedAt: new Date()
      })
      setAuthenticated(true)
      navigate('/level')
    } catch (err: any) {
      console.error('Signup error:', err)
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordReset = async () => {
    const email = activeTab === 'login' ? loginForm.getValues('email') : signupForm.getValues('email')
    if (!email) {
      setError('Please enter your email address first')
      return
    }

    try {
      setIsLoading(true)
      setError('')
      await resetPassword(email)
      setError('Password reset email sent!')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #0b1020 0%, #121a35 25%, #1a1040 55%, #24124d 100%)'
    }}>
      {/* Animated Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial Gradient Orbs */}
        <motion.div
          variants={glowVariants}
          initial="initial"
          animate="animate"
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full filter blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)' }}
        />
        <motion.div
          variants={glowVariants}
          initial="initial"
          animate="animate"
          className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full filter blur-3xl opacity-25"
          style={{ 
            background: 'radial-gradient(circle, rgba(79,70,229,0.4) 0%, transparent 70%)',
            animationDelay: '1s'
          }}
        />
        <motion.div
          variants={glowVariants}
          initial="initial"
          animate="animate"
          className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full filter blur-3xl opacity-20"
          style={{ 
            background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
            animationDelay: '2s'
          }}
        />
        
        {/* Floating Particles */}
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="absolute top-20 left-10 w-2 h-2 rounded-full opacity-60"
          style={{ background: 'rgba(124,58,237,0.6)' }}
        />
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="absolute top-40 right-20 w-3 h-3 rounded-full opacity-50"
          style={{ 
            background: 'rgba(79,70,229,0.5)',
            animationDelay: '1.5s'
          }}
        />
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="absolute bottom-40 left-20 w-2 h-2 rounded-full opacity-60"
          style={{ 
            background: 'rgba(139,92,246,0.6)',
            animationDelay: '3s'
          }}
        />
      </div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.02) 2px, transparent 2px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Premium Header */}
      <header className="relative z-20 sticky top-0 backdrop-blur-xl" style={{
        background: 'rgba(0,0,0,0.2)',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
                background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
              }}>
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-white">
                VisionVault
              </span>
              <span className="text-sm text-gray-400 ml-2">
                AI-Powered Career Guidance
              </span>
            </motion.div>
            
            {/* Navigation */}
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <ThemeToggle />
              <div className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300" style={{
                background: 'linear-gradient(135deg, #6b7280, #4b5563)'
              }}>
                <span className="text-white text-xs font-medium">US</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex items-center justify-center min-h-screen px-6 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-6xl"
        >
          {/* Auth Card */}
          <motion.div variants={itemVariants} className="w-full">
            <div className="rounded-3xl p-12 shadow-2xl" style={{
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(18px)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
            }}>
              <div className="grid md:grid-cols-2 gap-12">
                {/* Left Side - Branding */}
                <motion.div variants={itemVariants} className="flex flex-col justify-center">
                  <div className="text-center mb-8">
                    <h2 className="text-4xl font-bold text-white mb-4">
                      Welcome Back
                    </h2>
                    <p className="text-lg" style={{ color: '#c9c9d4' }}>
                      Your AI-powered career journey continues here
                    </p>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3" style={{ color: '#9ca3af' }}>
                      <Mail className="w-5 h-5" />
                      <span className="text-sm">Secure authentication</span>
                    </div>
                    <div className="flex items-center space-x-3" style={{ color: '#9ca3af' }}>
                      <Lock className="w-5 h-5" />
                      <span className="text-sm">Your data is protected</span>
                    </div>
                    <div className="flex items-center space-x-3" style={{ color: '#9ca3af' }}>
                      <Brain className="w-5 h-5" />
                      <span className="text-sm">Personalized experience</span>
                    </div>
                  </div>
                </motion.div>

                {/* Right Side - Auth Forms */}
                <motion.div variants={itemVariants} className="space-y-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      {activeTab === 'login' ? 'Sign In' : 'Create Account'}
                    </h3>
                    <p className="text-gray-300">
                      {activeTab === 'login' 
                        ? 'Enter your credentials to access your account'
                        : 'Join thousands of students discovering their career path'
                      }
                    </p>
                  </div>

                  {/* Tab Toggle */}
                  <div className="rounded-xl p-1 mb-6" style={{
                    background: 'rgba(255,255,255,0.06)'
                  }}>
                    <button
                      onClick={() => setActiveTab('login')}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        activeTab === 'login'
                          ? 'text-gray-900 shadow-sm'
                          : 'text-gray-400 hover:text-white'
                      }`}
                      style={{
                        background: activeTab === 'login' ? 'white' : 'transparent'
                      }}
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => setActiveTab('signup')}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        activeTab === 'signup'
                          ? 'text-gray-900 shadow-sm'
                          : 'text-gray-400 hover:text-white'
                      }`}
                      style={{
                        background: activeTab === 'signup' ? 'white' : 'transparent'
                      }}
                    >
                      Sign Up
                    </button>
                  </div>

                  {error && (
                    <div className="px-4 py-3 rounded-lg mb-6" style={{
                      background: 'rgba(239,68,68,0.2)',
                      border: '1px solid rgba(239,68,68,0.5)',
                      color: '#fca5a5'
                    }}>
                      <p className="text-sm">{error}</p>
                    </div>
                  )}

                  {activeTab === 'login' ? (
                    /* Login Form */
                    <form onSubmit={loginForm.handleSubmit(handleEmailLogin)} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#c9c9d4' }}>
                          Email Address
                        </label>
                        <div className="relative">
                          <input
                            {...loginForm.register('email')}
                            type="email"
                            className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm pr-12"
                            style={{
                              background: 'rgba(255,255,255,0.08)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              outline: '2px solid rgba(124,58,237,0.5)'
                            }}
                            placeholder="Enter your email"
                          />
                          <Mail className="absolute right-3 top-1/2 w-5 h-5 text-gray-400" />
                        </div>
                        {loginForm.formState.errors.email && (
                          <p className="text-red-400 text-sm mt-1">{loginForm.formState.errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#c9c9d4' }}>
                          Password
                        </label>
                        <div className="relative">
                          <input
                            {...loginForm.register('password')}
                            type={showPassword ? 'text' : 'password'}
                            className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm pr-12"
                            style={{
                              background: 'rgba(255,255,255,0.08)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              outline: '2px solid rgba(124,58,237,0.5)'
                            }}
                            placeholder="Enter your password"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 text-gray-400 hover:text-white"
                          >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                        {loginForm.formState.errors.password && (
                          <p className="text-red-400 text-sm mt-1">{loginForm.formState.errors.password.message}</p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        className="w-full text-white border-0 shadow-lg"
                        style={{
                          background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                        }}
                        disabled={isLoading}
                      >
                        {isLoading ? 'Signing In...' : 'Sign In'}
                      </Button>

                      <div className="text-center mt-4">
                        <button
                          type="button"
                          onClick={handlePasswordReset}
                          className="text-sm transition-colors duration-200"
                          style={{ color: '#818cf8' }}
                        >
                          Forgot your password?
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* Signup Form */
                    <form onSubmit={signupForm.handleSubmit(handleEmailSignup)} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#c9c9d4' }}>
                          Full Name
                        </label>
                        <input
                          {...signupForm.register('displayName')}
                          type="text"
                          className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm"
                          style={{
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            outline: '2px solid rgba(124,58,237,0.5)'
                          }}
                          placeholder="Enter your full name"
                        />
                        {signupForm.formState.errors.displayName && (
                          <p className="text-red-400 text-sm mt-1">{signupForm.formState.errors.displayName.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#c9c9d4' }}>
                          Email Address
                        </label>
                        <div className="relative">
                          <input
                            {...signupForm.register('email')}
                            type="email"
                            className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm pr-12"
                            style={{
                              background: 'rgba(255,255,255,0.08)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              outline: '2px solid rgba(124,58,237,0.5)'
                            }}
                            placeholder="Enter your email"
                          />
                          <Mail className="absolute right-3 top-1/2 w-5 h-5 text-gray-400" />
                        </div>
                        {signupForm.formState.errors.email && (
                          <p className="text-red-400 text-sm mt-1">{signupForm.formState.errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#c9c9d4' }}>
                          Password
                        </label>
                        <div className="relative">
                          <input
                            {...signupForm.register('password')}
                            type={showPassword ? 'text' : 'password'}
                            className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm pr-12"
                            style={{
                              background: 'rgba(255,255,255,0.08)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              outline: '2px solid rgba(124,58,237,0.5)'
                            }}
                            placeholder="Create a strong password"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 text-gray-400 hover:text-white"
                          >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                        {signupForm.formState.errors.password && (
                          <p className="text-red-400 text-sm mt-1">{signupForm.formState.errors.password.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#c9c9d4' }}>
                          Confirm Password
                        </label>
                        <div className="relative">
                          <input
                            {...signupForm.register('confirmPassword')}
                            type={showPassword ? 'text' : 'password'}
                            className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm pr-12"
                            style={{
                              background: 'rgba(255,255,255,0.08)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              outline: '2px solid rgba(124,58,237,0.5)'
                            }}
                            placeholder="Confirm your password"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 text-gray-400 hover:text-white"
                          >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                        {signupForm.formState.errors.confirmPassword && (
                          <p className="text-red-400 text-sm mt-1">{signupForm.formState.errors.confirmPassword.message}</p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        className="w-full text-white border-0 shadow-lg"
                        style={{
                          background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                        }}
                        disabled={isLoading}
                      >
                        {isLoading ? 'Creating Account...' : 'Create Account'}
                      </Button>
                    </form>
                  )}

                  {/* Google Sign In */}
                  <div className="mt-6">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.1)' }}></div>
                        <span className="relative px-4 text-sm" style={{ background: 'rgba(0,0,0,0.3)', color: '#9ca3af' }}>OR</span>
                      </div>
                    </div>
                    <Button
                      onClick={handleGoogleSignIn}
                      disabled={isLoading}
                      className="w-full shadow-sm"
                      style={{
                        background: 'white',
                        color: '#374151',
                        border: '1px solid rgba(255,255,255,0.1)'
                      }}
                    >
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-7.7 7.7z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 6.16.47.53z"/>
                      </svg>
                      Continue with Google
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Back to Landing */}
          <div className="text-center mt-8">
            <Link
              to="/"
              className="transition-colors duration-200 inline-flex items-center"
              style={{ color: '#9ca3af' }}
            >
              <svg className="w-4 h-4 mr-2 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default Login
