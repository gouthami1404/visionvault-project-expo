import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import LanguageSwitcher from '../../components/ui/LanguageSwitcher'
import ThemeToggle from '../../components/ui/ThemeToggle'
import { useUserStore } from '../../store/user'

// Mock exam data - in real app this would come from API/seed data
const allExams = [
  {
    id: 'jee-main',
    name: 'JEE Main',
    eligibility: '10+2 with Physics, Chemistry, Mathematics',
    domainId: 'technology',
    applicationWindow: { start: '2025-01-01', end: '2025-12-15' }
  },
  {
    id: 'jee-advanced',
    name: 'JEE Advanced',
    eligibility: 'Top 2.5 lakh in JEE Main, 10+2 with PCM',
    domainId: 'technology',
    applicationWindow: { start: '2025-01-01', end: '2025-01-15' }
  },
  {
    id: 'neet',
    name: 'NEET UG',
    eligibility: '10+2 with Physics, Chemistry, Biology',
    domainId: 'medicine',
    applicationWindow: { start: '2024-12-01', end: '2025-01-10' }
  },
  {
    id: 'cuet',
    name: 'CUET UG',
    eligibility: '10+2 in any stream',
    domainId: 'commerce',
    applicationWindow: { start: '2025-02-01', end: '2025-03-30' }
  },
  {
    id: 'clat',
    name: 'CLAT',
    eligibility: '10+2 with minimum 45% marks',
    domainId: 'law',
    applicationWindow: { start: '2024-12-15', end: '2025-01-15' }
  },
  {
    id: 'nift',
    name: 'NIFT Entrance Exam',
    eligibility: '10+2 in any stream with minimum 50% marks',
    domainId: 'design',
    applicationWindow: { start: '2024-11-15', end: '2025-01-10' }
  },
  {
    id: 'icar',
    name: 'ICAR AIEEA',
    eligibility: '10+2 with PCB/PCM/PCMB',
    domainId: 'agriculture',
    applicationWindow: { start: '2025-01-20', end: '2025-02-20' }
  },
  {
    id: 'bitsat',
    name: 'BITSAT',
    eligibility: '10+2 with Physics, Chemistry, Mathematics, English',
    domainId: 'technology',
    applicationWindow: { start: '2025-01-15', end: '2025-03-15' }
  },
  {
    id: 'viteee',
    name: 'VITEEE',
    eligibility: '10+2 with Physics, Chemistry, Mathematics',
    domainId: 'technology',
    applicationWindow: { start: '2025-01-10', end: '2025-03-20' }
  },
  {
    id: 'aiims',
    name: 'AIIMS UG',
    eligibility: '10+2 with Physics, Chemistry, Biology, English',
    domainId: 'medicine',
    applicationWindow: { start: '2024-12-01', end: '2025-01-05' }
  }
]

const Exams: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { selectedInterests, selectedExams, setSelectedExams } = useUserStore()
  const [filteredExams, setFilteredExams] = useState(allExams)
  const [localSelectedExams, setLocalSelectedExams] = useState<string[]>(selectedExams)

  useEffect(() => {
    // Filter exams based on selected interests
    const filtered = allExams.filter(exam => 
      selectedInterests.includes(exam.domainId)
    )
    setFilteredExams(filtered)
  }, [selectedInterests])

  const toggleExam = (examId: string) => {
    setLocalSelectedExams(prev => 
      prev.includes(examId)
        ? prev.filter(id => id !== examId)
        : [...prev, examId]
    )
  }

  const handleContinue = () => {
    setSelectedExams(localSelectedExams)
    navigate('/quiz/summary')
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="absolute top-0 right-0 p-6 z-10">
        <div className="flex items-center space-x-4">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="pt-8 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center space-x-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-md">
              <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                5
              </div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Step 5 of 5
              </span>
            </div>
          </motion.div>
        </div>
      </div>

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
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t('quiz.exams.title')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              {t('quiz.exams.description')}
            </p>
          </motion.div>

          {/* Exam Grid */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6 mb-8">
            {filteredExams.map((exam) => {
              const isSelected = localSelectedExams.includes(exam.id)
              return (
                <motion.div
                  key={exam.id}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card
                    className={`cursor-pointer transition-all duration-300 border-2 ${
                      isSelected 
                        ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 shadow-lg' 
                        : 'border-transparent hover:border-gray-300'
                    }`}
                    onClick={() => toggleExam(exam.id)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-xl text-gray-900 dark:text-white">
                          {exam.name}
                        </CardTitle>
                        {isSelected && (
                          <div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center">
                            ✓
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {/* Eligibility */}
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                            Eligibility
                          </h4>
                          <p className="text-gray-600 dark:text-gray-300 text-sm">
                            {exam.eligibility}
                          </p>
                        </div>

                        {/* Application Window */}
                        {exam.applicationWindow && (
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                              Application Window
                            </h4>
                            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span>
                                {formatDate(exam.applicationWindow.start)} - {formatDate(exam.applicationWindow.end)}
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Domain */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300">
                            {exam.domainId}
                          </span>
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Empty State */}
          {filteredExams.length === 0 && (
            <motion.div variants={itemVariants} className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No exams found
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Please go back and select different interests
              </p>
            </motion.div>
          )}

          {/* Navigation */}
          <motion.div variants={itemVariants} className="flex justify-center space-x-4">
            <Button
              variant="outline"
              onClick={() => navigate('/quiz/courses')}
              className="px-8"
            >
              Previous
            </Button>
            <Button
              onClick={handleContinue}
              className="px-8"
            >
              View Summary ({localSelectedExams.length} selected)
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Exams
