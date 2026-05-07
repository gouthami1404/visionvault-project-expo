import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import LanguageSwitcher from '../components/ui/LanguageSwitcher'
import ThemeToggle from '../components/ui/ThemeToggle'
import { useUserStore } from '../store/user'

const Recommendations: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { recommendations, educationLevel, selectedInterests } = useUserStore()

  // Mock recommendation data
  const mockRecommendations = {
    courses: [
      {
        id: 'btech-cse',
        name: 'B.Tech Computer Science Engineering',
        shortDescription: 'Study programming, algorithms, AI, and software development',
        reason: 'Perfect match for your Technology interest',
        duration: '4 years',
        careerScope: 'Software Engineer, Data Scientist, AI Specialist',
        avgPackage: '₹8-25 LPA'
      },
      {
        id: 'mbbs',
        name: 'MBBS - Bachelor of Medicine and Surgery',
        shortDescription: 'Comprehensive medical education and clinical training',
        reason: 'Aligns with your Medicine interest',
        duration: '5.5 years',
        careerScope: 'Doctor, Surgeon, Medical Researcher',
        avgPackage: '₹12-50 LPA'
      },
      {
        id: 'bcom',
        name: 'B.Com - Bachelor of Commerce',
        shortDescription: 'Business studies, accounting, finance, and economics',
        reason: 'Strong foundation for Commerce careers',
        duration: '3 years',
        careerScope: 'Accountant, Financial Analyst, Business Manager',
        avgPackage: '₹4-15 LPA'
      }
    ],
    rationale: 'Based on your interests in Technology, Medicine, and Commerce, along with your education level, we recommend these paths that offer strong career prospects and align with your strengths.',
    nextSteps: [
      'Prepare for entrance exams (JEE, NEET, CUET)',
      'Research colleges offering these courses',
      'Understand admission requirements',
      'Connect with professionals in these fields'
    ]
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="absolute top-0 right-0 p-6 z-10">
        <div className="flex items-center space-x-4">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex items-center justify-center min-h-screen px-4 pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-6xl w-full"
        >
          {/* Title */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Your Career Recommendations
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Personalized career paths based on your interests and education level
            </p>
          </motion.div>

          {/* Rationale */}
          <motion.div variants={itemVariants} className="mb-8">
            <Card className="bg-white dark:bg-gray-800 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-2xl">💡</span>
                  <span>Why These Recommendations?</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {mockRecommendations.rationale}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Course Recommendations */}
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Recommended Courses
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockRecommendations.courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <Card className="h-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg text-gray-900 dark:text-white">
                          {course.name}
                        </CardTitle>
                        <span className="text-sm px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                          Top {index + 1}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        {course.shortDescription}
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Duration:</span>
                          <span className="font-medium text-gray-900 dark:text-white">{course.duration}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Career Scope:</span>
                          <span className="font-medium text-gray-900 dark:text-white">{course.careerScope}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Avg Package:</span>
                          <span className="font-medium text-green-600 dark:text-green-400">{course.avgPackage}</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                          {course.reason}
                        </p>
                      </div>

                      <Button className="w-full" variant="outline">
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div variants={itemVariants} className="mb-8">
            <Card className="bg-white dark:bg-gray-800 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-2xl">🚀</span>
                  <span>Next Steps</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {mockRecommendations.nextSteps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">{step}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex justify-center space-x-4">
            <Button
              variant="outline"
              onClick={() => navigate('/quiz/summary')}
              className="px-8"
            >
              Back to Summary
            </Button>
            <Button
              onClick={() => navigate('/dashboard')}
              className="px-8"
            >
              Go to Dashboard
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Recommendations
