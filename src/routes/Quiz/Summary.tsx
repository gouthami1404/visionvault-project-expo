import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import LanguageSwitcher from '../../components/ui/LanguageSwitcher'
import ThemeToggle from '../../components/ui/ThemeToggle'
import { useUserStore } from '../../store/user'

const Summary: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { 
    educationLevel, 
    selectedInterests, 
    selectedCourses, 
    selectedExams, 
    setRecommendations 
  } = useUserStore()
  const [isGenerating, setIsGenerating] = useState(false)

  // Mock data for demonstration
  const mockCourses = [
    { id: 'btech-cse', name: 'B.Tech Computer Science Engineering', reason: 'Perfect match for Technology interest' },
    { id: 'mbbs', name: 'MBBS - Bachelor of Medicine and Surgery', reason: 'Aligns with Medicine interest' },
    { id: 'bcom', name: 'B.Com - Bachelor of Commerce', reason: 'Strong foundation for Commerce careers' }
  ]

  const mockExams = [
    { id: 'jee-main', name: 'JEE Main', date: 'January 2025' },
    { id: 'neet', name: 'NEET UG', date: 'May 2025' },
    { id: 'cuet', name: 'CUET UG', date: 'February 2025' }
  ]

  const generateRecommendations = async () => {
    setIsGenerating(true)
    
    // Simulate API call for generating recommendations
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const recommendations = {
      courses: mockCourses,
      exams: mockExams,
      rationale: 'Based on your interests in Technology, Medicine, and Commerce, along with your education level, we recommend these paths that offer strong career prospects and align with your strengths.'
    }
    
    setRecommendations([recommendations])
    setIsGenerating(false)
    navigate('/recommendations')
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 dark:from-gray-900 dark:to-gray-800">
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
          className="max-w-4xl w-full"
        >
          {/* Title */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t('quiz.summary.title')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              {t('quiz.summary.description')}
            </p>
          </motion.div>

          {/* Summary Cards */}
          <motion.div variants={itemVariants} className="space-y-6 mb-8">
            {/* Education Level */}
            <Card className="bg-white dark:bg-gray-800 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-2xl">🎓</span>
                  <span>Education Level</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-medium text-gray-900 dark:text-white">
                  {educationLevel === '10th' && t('education.10th')}
                  {educationLevel === '12th' && t('education.12th')}
                  {educationLevel === 'UG' && t('education.UG')}
                  {educationLevel === 'PG' && t('education.PG')}
                </p>
              </CardContent>
            </Card>

            {/* Selected Interests */}
            <Card className="bg-white dark:bg-gray-800 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-2xl">🎯</span>
                  <span>Your Interests</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {selectedInterests.map(interest => (
                    <span
                      key={interest}
                      className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 rounded-full text-sm"
                    >
                      {t(`quiz.interests.${interest}`)}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Selected Courses */}
            <Card className="bg-white dark:bg-gray-800 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-2xl">📚</span>
                  <span>Selected Courses ({selectedCourses.length})</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockCourses.map(course => (
                    <div key={course.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {course.name}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {course.reason}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Selected Exams */}
            <Card className="bg-white dark:bg-gray-800 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-2xl">📝</span>
                  <span>Relevant Exams ({selectedExams.length})</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockExams.map(exam => (
                    <div key={exam.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {exam.name}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {exam.date}
                      </span>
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
              onClick={() => navigate('/quiz/exams')}
              className="px-8"
              disabled={isGenerating}
            >
              Previous
            </Button>
            <Button
              onClick={generateRecommendations}
              disabled={isGenerating}
              className="px-8"
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Recommendations...
                </>
              ) : (
                t('quiz.summary.goToDashboard')
              )}
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Summary
