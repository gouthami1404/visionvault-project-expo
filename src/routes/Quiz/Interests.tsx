import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import LanguageSwitcher from '../../components/ui/LanguageSwitcher'
import ThemeToggle from '../../components/ui/ThemeToggle'
import { useUserStore } from '../../store/user'

const Interests: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { selectedInterests, setSelectedInterests } = useUserStore()
  const [localInterests, setLocalInterests] = useState<string[]>(selectedInterests)

  const interests = [
    { id: 'science', icon: '🔬', color: 'blue' },
    { id: 'technology', icon: '💻', color: 'purple' },
    { id: 'medicine', icon: '⚕️', color: 'red' },
    { id: 'arts', icon: '🎨', color: 'pink' },
    { id: 'commerce', icon: '💰', color: 'green' },
    { id: 'law', icon: '⚖️', color: 'yellow' },
    { id: 'sports', icon: '⚽', color: 'orange' },
    { id: 'it', icon: '🌐', color: 'cyan' },
    { id: 'design', icon: '🎯', color: 'indigo' },
    { id: 'agriculture', icon: '🌾', color: 'lime' },
    { id: 'socialService', icon: '🤝', color: 'teal' }
  ]

  const toggleInterest = (interestId: string) => {
    setLocalInterests(prev => 
      prev.includes(interestId)
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    )
  }

  const handleContinue = () => {
    setSelectedInterests(localInterests)
    navigate('/quiz/courses')
  }

  const getColorClasses = (color: string, isSelected: boolean) => {
    const colorMap = {
      blue: isSelected ? 'bg-blue-500 text-white border-blue-500' : 'hover:border-blue-500',
      purple: isSelected ? 'bg-purple-500 text-white border-purple-500' : 'hover:border-purple-500',
      red: isSelected ? 'bg-red-500 text-white border-red-500' : 'hover:border-red-500',
      pink: isSelected ? 'bg-pink-500 text-white border-pink-500' : 'hover:border-pink-500',
      green: isSelected ? 'bg-green-500 text-white border-green-500' : 'hover:border-green-500',
      yellow: isSelected ? 'bg-yellow-500 text-white border-yellow-500' : 'hover:border-yellow-500',
      orange: isSelected ? 'bg-orange-500 text-white border-orange-500' : 'hover:border-orange-500',
      cyan: isSelected ? 'bg-cyan-500 text-white border-cyan-500' : 'hover:border-cyan-500',
      indigo: isSelected ? 'bg-indigo-500 text-white border-indigo-500' : 'hover:border-indigo-500',
      lime: isSelected ? 'bg-lime-500 text-white border-lime-500' : 'hover:border-lime-500',
      teal: isSelected ? 'bg-teal-500 text-white border-teal-500' : 'hover:border-teal-500'
    }
    return colorMap[color as keyof typeof colorMap] || colorMap.blue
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-900 dark:to-gray-800">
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
              <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Step 3 of 5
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
              {t('quiz.interests.title')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">
              {t('quiz.interests.description')}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Select at least one interest to continue
            </p>
          </motion.div>

          {/* Interest Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {interests.map((interest) => {
              const isSelected = localInterests.includes(interest.id)
              return (
                <motion.div
                  key={interest.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleInterest(interest.id)}
                >
                  <Card
                    className={`cursor-pointer transition-all duration-300 border-2 ${getColorClasses(interest.color, isSelected)} ${
                      isSelected ? 'shadow-lg scale-105' : ''
                    }`}
                  >
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-3">{interest.icon}</div>
                      <h3 className={`font-semibold ${isSelected ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                        {t(`quiz.interests.${interest.id}`)}
                      </h3>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Learn More Link */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <a
              href="https://www.ncs.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center space-x-1"
            >
              <span>{t('quiz.interests.learnMore')}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={itemVariants} className="flex justify-center space-x-4">
            <Button
              variant="outline"
              onClick={() => navigate('/level')}
              className="px-8"
            >
              Previous
            </Button>
            <Button
              onClick={handleContinue}
              disabled={localInterests.length === 0}
              className="px-8"
            >
              Continue ({localInterests.length} selected)
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Interests
