import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import LanguageSwitcher from '../../components/ui/LanguageSwitcher'
import ThemeToggle from '../../components/ui/ThemeToggle'
import { useUserStore } from '../../store/user'

// Mock course data - in real app this would come from API/seed data
const allCourses = [
  {
    id: 'btech-cse',
    name: 'B.Tech Computer Science Engineering',
    shortDescription: 'Study programming, algorithms, AI, and software development',
    domainId: 'technology',
    videoUrl: 'https://youtube.com/watch?v=btech-cse-intro'
  },
  {
    id: 'mbbs',
    name: 'MBBS - Bachelor of Medicine and Surgery',
    shortDescription: 'Comprehensive medical education and clinical training',
    domainId: 'medicine',
    videoUrl: 'https://youtube.com/watch?v=mbbs-intro'
  },
  {
    id: 'bcom',
    name: 'B.Com - Bachelor of Commerce',
    shortDescription: 'Business studies, accounting, finance, and economics',
    domainId: 'commerce',
    videoUrl: 'https://youtube.com/watch?v=bcom-intro'
  },
  {
    id: 'ba-english',
    name: 'BA English Literature',
    shortDescription: 'Study English literature, language, and critical analysis',
    domainId: 'arts',
    videoUrl: 'https://youtube.com/watch?v=ba-english-intro'
  },
  {
    id: 'llb',
    name: 'LLB - Bachelor of Law',
    shortDescription: 'Legal studies, constitutional law, and judicial procedures',
    domainId: 'law',
    videoUrl: 'https://youtube.com/watch?v=llb-intro'
  },
  {
    id: 'btech-it',
    name: 'B.Tech Information Technology',
    shortDescription: 'Network systems, cybersecurity, and IT infrastructure',
    domainId: 'it',
    videoUrl: 'https://youtube.com/watch?v=btech-it-intro'
  },
  {
    id: 'bdes',
    name: 'B.Des - Bachelor of Design',
    shortDescription: 'Visual communication, product design, and digital media',
    domainId: 'design',
    videoUrl: 'https://youtube.com/watch?v=bdes-intro'
  },
  {
    id: 'bsc-agriculture',
    name: 'B.Sc Agriculture',
    shortDescription: 'Modern farming techniques, agronomy, and food science',
    domainId: 'agriculture',
    videoUrl: 'https://youtube.com/watch?v=bsc-agriculture-intro'
  },
  {
    id: 'bsw',
    name: 'BSW - Bachelor of Social Work',
    shortDescription: 'Community development, social welfare, and counseling',
    domainId: 'socialService',
    videoUrl: 'https://youtube.com/watch?v=bsw-intro'
  },
  {
    id: 'bpe',
    name: 'B.P.E - Bachelor of Physical Education',
    shortDescription: 'Sports science, physical training, and athletics management',
    domainId: 'sports',
    videoUrl: 'https://youtube.com/watch?v=bpe-intro'
  },
  {
    id: 'bsc-physics',
    name: 'B.Sc Physics',
    shortDescription: 'Classical and modern physics, mathematical methods, and research',
    domainId: 'science',
    videoUrl: 'https://youtube.com/watch?v=bsc-physics-intro'
  },
  {
    id: 'bsc-chemistry',
    name: 'B.Sc Chemistry',
    shortDescription: 'Organic, inorganic, and physical chemistry with laboratory work',
    domainId: 'science',
    videoUrl: 'https://youtube.com/watch?v=bsc-chemistry-intro'
  }
]

const Courses: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { selectedInterests, selectedCourses, setSelectedCourses } = useUserStore()
  const [filteredCourses, setFilteredCourses] = useState(allCourses)
  const [localSelectedCourses, setLocalSelectedCourses] = useState<string[]>(selectedCourses)

  useEffect(() => {
    // Filter courses based on selected interests
    const filtered = allCourses.filter(course => 
      selectedInterests.includes(course.domainId)
    )
    setFilteredCourses(filtered)
  }, [selectedInterests])

  const toggleCourse = (courseId: string) => {
    setLocalSelectedCourses(prev => 
      prev.includes(courseId)
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    )
  }

  const handleContinue = () => {
    setSelectedCourses(localSelectedCourses)
    navigate('/quiz/exams')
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

      {/* Progress Indicator */}
      <div className="pt-8 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center space-x-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-md">
              <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Step 4 of 5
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
              {t('quiz.courses.title')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              {t('quiz.courses.description')}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Based on your interests: {selectedInterests.map(interest => 
                t(`quiz.interests.${interest}`)
              ).join(', ')}
            </p>
          </motion.div>

          {/* Course Grid */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredCourses.map((course) => {
              const isSelected = localSelectedCourses.includes(course.id)
              return (
                <motion.div
                  key={course.id}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card
                    className={`cursor-pointer transition-all duration-300 border-2 ${
                      isSelected 
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20 shadow-lg' 
                        : 'border-transparent hover:border-gray-300'
                    }`}
                    onClick={() => toggleCourse(course.id)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg text-gray-900 dark:text-white">
                          {course.name}
                        </CardTitle>
                        {isSelected && (
                          <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center">
                            ✓
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-600 dark:text-gray-300 mb-4">
                        {course.shortDescription}
                      </CardDescription>
                      
                      {/* Video Preview */}
                      {course.videoUrl && (
                        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 mb-3">
                          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Video introduction available</span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">
                          {course.domainId}
                        </span>
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Empty State */}
          {filteredCourses.length === 0 && (
            <motion.div variants={itemVariants} className="text-center py-12">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No courses found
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
              onClick={() => navigate('/quiz/interests')}
              className="px-8"
            >
              Previous
            </Button>
            <Button
              onClick={handleContinue}
              className="px-8"
            >
              Continue ({localSelectedCourses.length} selected)
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Courses
