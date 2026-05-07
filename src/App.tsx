import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Toaster } from 'sonner'

import { useUIStore } from './store/ui'
import { useUserStore } from './store/user'

import './i18n'
import './index.css'

// Lazy loaded components
const Landing = React.lazy(() => import('./routes/Landing'))
const Login = React.lazy(() => import('./routes/Login'))
const ParentLogin = React.lazy(() => import('./routes/ParentLogin'))
const Level = React.lazy(() => import('./routes/Level'))
const Onboarding = React.lazy(() => import('./routes/Onboarding'))
const Assessment = React.lazy(() => import('./routes/Assessment'))
const Results = React.lazy(() => import('./routes/Results'))
const QuizInterests = React.lazy(() => import('./routes/Quiz/Interests'))
const QuizCourses = React.lazy(() => import('./routes/Quiz/Courses'))
const QuizExams = React.lazy(() => import('./routes/Quiz/Exams'))
const QuizSummary = React.lazy(() => import('./routes/Quiz/Summary'))
const Recommendations = React.lazy(() => import('./routes/Recommendations'))
const Dashboard = React.lazy(() => import('./routes/Dashboard'))
const Offline = React.lazy(() => import('./routes/Offline'))
const Settings = React.lazy(() => import('./routes/Settings'))
const Privacy = React.lazy(() => import('./routes/legal/Privacy'))
const Terms = React.lazy(() => import('./routes/legal/Terms'))

// Create a client
const queryClient = new QueryClient()

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
  </div>
)

// App shell component
const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isDarkMode, language } = useUIStore()
  const { t } = useTranslation()

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  React.useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  return (
    <div className={`min-h-screen bg-background text-foreground ${isDarkMode ? 'dark' : ''}`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen"
      >
        {children}
      </motion.div>
      <Toaster />
    </div>
  )
}

// Route guard component
const RouteGuard: React.FC<{ children: React.ReactNode; requiredStep?: number }> = ({ 
  children, 
  requiredStep = 0 
}) => {
  const { isAuthenticated, educationLevel, selectedInterests } = useUserStore()
  const { isOfflineMode } = useUIStore()

  // Allow offline mode with cached data
  if (isOfflineMode) {
    return <>{children}</>
  }

  // Check authentication for protected routes
  if (requiredStep > 0 && !isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Check education level
  if (requiredStep >= 2 && !educationLevel) {
    return <Navigate to="/level" replace />
  }

  // Check interests
  if (requiredStep >= 3 && selectedInterests.length === 0) {
    return <Navigate to="/quiz/interests" replace />
  }

  return <>{children}</>
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppShell>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/parent/login" element={<ParentLogin />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/assessment" element={<Assessment />} />
              <Route path="/results" element={<Results />} />
              
              {/* Protected routes */}
              <Route 
                path="/level" 
                element={
                  <RouteGuard requiredStep={0}>
                    <Level />
                  </RouteGuard>
                } 
              />
              
              {/* Quiz flow */}
              <Route 
                path="/quiz/interests" 
                element={
                  <RouteGuard requiredStep={2}>
                    <QuizInterests />
                  </RouteGuard>
                } 
              />
              <Route 
                path="/quiz/courses" 
                element={
                  <RouteGuard requiredStep={3}>
                    <QuizCourses />
                  </RouteGuard>
                } 
              />
              <Route 
                path="/quiz/exams" 
                element={
                  <RouteGuard requiredStep={4}>
                    <QuizExams />
                  </RouteGuard>
                } 
              />
              <Route 
                path="/quiz/summary" 
                element={
                  <RouteGuard requiredStep={5}>
                    <QuizSummary />
                  </RouteGuard>
                } 
              />
              
              {/* Post-quiz routes */}
              <Route 
                path="/recommendations" 
                element={
                  <RouteGuard requiredStep={6}>
                    <Recommendations />
                  </RouteGuard>
                } 
              />
              <Route 
                path="/dashboard" 
                element={
                  <RouteGuard requiredStep={7}>
                    <Dashboard />
                  </RouteGuard>
                } 
              />
              
              {/* Utility routes */}
              <Route path="/offline" element={<Offline />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/legal/privacy" element={<Privacy />} />
              <Route path="/legal/terms" element={<Terms />} />
              
              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AppShell>
      </Router>
    </QueryClientProvider>
  )
}

export default App
