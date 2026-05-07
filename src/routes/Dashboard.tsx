import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs'
import LanguageSwitcher from '../components/ui/LanguageSwitcher'
import ThemeToggle from '../components/ui/ThemeToggle'
import { useUserStore } from '../store/user'

// Mock data for dashboard
const mockColleges = [
  {
    id: 'iit-bombay',
    name: 'Indian Institute of Technology Bombay',
    distanceKm: 5.2,
    type: 'govt',
    fees: 250000,
    courses: ['B.Tech CSE', 'B.Tech IT'],
    cutoffs: 'JEE Advanced Rank < 1000'
  },
  {
    id: 'nitk-surathkal',
    name: 'National Institute of Technology Karnataka',
    distanceKm: 12.8,
    type: 'govt',
    fees: 180000,
    courses: ['B.Tech CSE', 'B.Tech IT'],
    cutoffs: 'JEE Main Rank < 15000'
  }
]

const mockTimeline = [
  {
    id: 'jee-main-2025',
    title: 'JEE Main 2025 Application',
    date: '2025-01-01',
    category: 'application',
    description: 'First session of JEE Main 2025 applications open'
  },
  {
    id: 'neet-2025-exam',
    title: 'NEET UG 2025 Exam',
    date: '2025-05-05',
    category: 'exam',
    description: 'NEET UG 2025 examination date'
  },
  {
    id: 'jee-counselling-2025',
    title: 'JEE Counselling 2025',
    date: '2025-06-15',
    category: 'counselling',
    description: 'JoSAA counselling for IITs/NITs/IIITs'
  }
]

const mockMaterials = [
  {
    id: 'math-foundations',
    title: 'Mathematics for JEE',
    kind: 'ebook',
    url: 'https://example.com/math-ebook',
    cached: false
  },
  {
    id: 'physics-video-course',
    title: 'Physics Video Lectures',
    kind: 'video',
    url: 'https://youtube.com/physics-playlist',
    cached: true
  },
  {
    id: 'chemistry-mock-tests',
    title: 'Chemistry Mock Tests',
    kind: 'course',
    url: 'https://example.com/chemistry-course',
    cached: false
  }
]

const mockScholarships = [
  {
    id: 'pm-scholarship',
    name: 'PM Scholarship Scheme',
    category: 'Merit-based',
    annualIncomeLimit: 800000,
    deadline: '2025-03-31'
  },
  {
    id: 'national-scholarship',
    name: 'National Scholarship Portal',
    category: 'Merit-based',
    annualIncomeLimit: 600000,
    deadline: '2025-02-28'
  }
]

const Dashboard: React.FC = () => {
  const { t } = useTranslation()
  const { user } = useUserStore()
  const [activeTab, setActiveTab] = useState('colleges')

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {t('dashboard.welcome')}
              </h1>
              <span className="text-gray-600 dark:text-gray-400">
                {user?.displayName}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <ThemeToggle />
              <Link to="/settings">
                <Button variant="outline" size="sm">
                  Settings
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Stats Cards */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-white dark:bg-gray-800">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Colleges
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {mockColleges.length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-800">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Timeline
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {mockTimeline.length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-800">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Materials
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {mockMaterials.length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-800">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Scholarships
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {mockScholarships.length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Dashboard Tabs */}
          <motion.div variants={itemVariants}>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="colleges">Colleges</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="materials">Materials</TabsTrigger>
                <TabsTrigger value="scholarships">Scholarships</TabsTrigger>
                <TabsTrigger value="jobs">Jobs</TabsTrigger>
              </TabsList>

              {/* Colleges Tab */}
              <TabsContent value="colleges" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Nearby Colleges */}
                  <Card className="bg-white dark:bg-gray-800">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <span className="text-xl">📍</span>
                        <span>{t('dashboard.colleges.nearby')}</span>
                      </CardTitle>
                      <CardDescription>
                        Government colleges near your location
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {mockColleges.map(college => (
                        <div key={college.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {college.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {college.distanceKm} km away • ₹{college.fees.toLocaleString()} fees
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {college.cutoffs}
                          </p>
                        </div>
                      ))}
                      <Button className="w-full" variant="outline">
                        {t('dashboard.colleges.viewMap')}
                      </Button>
                    </CardContent>
                  </Card>

                  {/* National Institutes */}
                  <Card className="bg-white dark:bg-gray-800">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <span className="text-xl">🏛️</span>
                        <span>{t('dashboard.colleges.national')}</span>
                      </CardTitle>
                      <CardDescription>
                        Top government institutes across India
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-8">
                        <div className="text-4xl mb-4">🎓</div>
                        <p className="text-gray-600 dark:text-gray-400">
                          National institutes data coming soon
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Timeline Tab */}
              <TabsContent value="timeline" className="space-y-6">
                <Card className="bg-white dark:bg-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl">📅</span>
                        <span>{t('dashboard.timeline.title')}</span>
                      </div>
                      <Button size="sm">
                        {t('dashboard.timeline.addReminder')}
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockTimeline.map(item => (
                        <div key={item.id} className="flex items-start space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                          <div className={`w-3 h-3 rounded-full mt-1 ${
                            item.category === 'exam' ? 'bg-red-500' :
                            item.category === 'application' ? 'bg-blue-500' :
                            'bg-green-500'
                          }`} />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {item.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {item.date}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Materials Tab */}
              <TabsContent value="materials" className="space-y-6">
                <Card className="bg-white dark:bg-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <span className="text-xl">📚</span>
                      <span>{t('dashboard.materials.title')}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {mockMaterials.map(material => (
                        <div key={material.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              material.kind === 'ebook' ? 'bg-blue-100 text-blue-800' :
                              material.kind === 'video' ? 'bg-red-100 text-red-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {material.kind}
                            </span>
                            {material.cached && (
                              <span className="text-green-500 text-sm">✓ Cached</span>
                            )}
                          </div>
                          <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                            {material.title}
                          </h3>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" className="flex-1">
                              View
                            </Button>
                            <Button size="sm" className="flex-1">
                              {material.cached ? 'Remove' : t('dashboard.materials.downloadOffline')}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Scholarships Tab */}
              <TabsContent value="scholarships" className="space-y-6">
                <Card className="bg-white dark:bg-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <span className="text-xl">💰</span>
                      <span>{t('dashboard.scholarships.title')}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockScholarships.map(scholarship => (
                        <div key={scholarship.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900 dark:text-white">
                                {scholarship.name}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {scholarship.category} • Income limit: ₹{scholarship.annualIncomeLimit.toLocaleString()}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                Deadline: {scholarship.deadline}
                              </p>
                            </div>
                            <Button size="sm">Apply</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Jobs Tab */}
              <TabsContent value="jobs" className="space-y-6">
                <Card className="bg-white dark:bg-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <span className="text-xl">💼</span>
                      <span>{t('dashboard.jobs.title')}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4">🚧</div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {t('dashboard.jobs.comingSoon')}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Career services and job opportunities will be available soon
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Dashboard
