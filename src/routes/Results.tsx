import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { ArrowRight, Brain, TrendingUp, Target, Zap, Award, Star, BarChart3, Users, BookOpen, Lightbulb } from 'lucide-react'

interface AssessmentResults {
  interestScores: { [key: string]: number }
  personalityScores: { [key: string]: number }
  totalConfidence: number
  answers: any[]
  topInterests: string[]
  topPersonalityTraits: string[]
}

const Results: React.FC = () => {
  const navigate = useNavigate()
  const [results, setResults] = useState<AssessmentResults | null>(null)
  const [loading, setLoading] = useState(true)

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

  useEffect(() => {
    // Load results from localStorage
    const savedResults = localStorage.getItem('assessmentResults')
    if (savedResults) {
      setResults(JSON.parse(savedResults))
    }
    setLoading(false)
  }, [])

  const careerRecommendations = [
    {
      title: "Software Engineer",
      field: "Technology",
      matchPercentage: 95,
      skills: ["Programming", "Problem Solving", "System Design"],
      salaryRange: "₹8-25 LPA",
      growth: "High"
    },
    {
      title: "Data Scientist",
      field: "Analytics & AI",
      matchPercentage: 88,
      skills: ["Machine Learning", "Statistics", "Python", "Data Visualization"],
      salaryRange: "₹12-30 LPA",
      growth: "Very High"
    },
    {
      title: "Product Designer",
      field: "Design & UX",
      matchPercentage: 82,
      skills: ["UI/UX Design", "Prototyping", "User Research", "Figma"],
      salaryRange: "₹6-18 LPA",
      growth: "High"
    },
    {
      title: "Digital Marketing Manager",
      field: "Marketing & Business",
      matchPercentage: 78,
      skills: ["Marketing Strategy", "Analytics", "Content Creation", "SEO"],
      salaryRange: "₹8-20 LPA",
      growth: "Medium"
    },
    {
      title: "Healthcare Administrator",
      field: "Healthcare",
      matchPercentage: 75,
      skills: ["Healthcare Management", "Patient Care", "Medical Knowledge"],
      salaryRange: "₹5-15 LPA",
      growth: "Medium"
    }
  ]

  const skillRecommendations = [
    "Advanced JavaScript & TypeScript",
    "React & Modern Frontend Frameworks",
    "Python & Data Science Libraries",
    "Cloud Computing (AWS/Azure)",
    "UI/UX Design Principles",
    "Machine Learning Fundamentals",
    "Business Communication Skills",
    "Project Management Tools",
    "Data Analysis & Visualization"
  ]

  if (loading) {
    return (
      <div className="min-h-screen relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #0b1020 0%, #121a35 25%, #1a1040 55%, #24124d 100%)'
      }}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white mt-4">Generating your AI-powered results...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!results) {
    return (
      <div className="min-h-screen relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #0b1020 0%, #121a35 25%, #1a1040 55%, #24124d 100%)'
      }}>
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-white text-xl">No assessment results found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #0b1020 0%, #121a35 25%, #1a1040 55%, #24124d 100%)'
    }}>
      {/* Animated Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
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
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.02) 2px, transparent 2px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Header */}
      <div className="sticky top-0 z-50 backdrop-blur-xl" style={{
        background: 'rgba(0,0,0,0.2)',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex items-center space-x-4">
              <Brain className="w-5 h-5 text-purple-400" />
              <span className="text-white font-medium">AI Assessment Results</span>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => navigate('/dashboard')}
            >
              Go to Dashboard
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto space-y-8"
        >
          {/* Student Profile Summary */}
          <motion.div variants={itemVariants} className="rounded-3xl p-8 shadow-2xl" style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
          }}>
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{
                background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
              }}>
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Your AI-Powered Profile</h2>
                <p className="text-lg" style={{ color: '#c9c9d4' }}>Based on your assessment responses</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2" style={{ color: '#818cf8' }}>
                  {results.totalConfidence.toFixed(1)}%
                </div>
                <p className="text-sm" style={{ color: '#9ca3af' }}>Confidence Score</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2" style={{ color: '#818cf8' }}>
                  {results.topInterests.length}
                </div>
                <p className="text-sm" style={{ color: '#9ca3af' }}>Top Interests</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2" style={{ color: '#818cf8' }}>
                  {results.topPersonalityTraits.length}
                </div>
                <p className="text-sm" style={{ color: '#9ca3af' }}>Personality Traits</p>
              </div>
            </div>
          </motion.div>

          {/* Top Strengths */}
          <motion.div variants={itemVariants} className="rounded-3xl p-8 shadow-2xl" style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
          }}>
            <div className="flex items-center space-x-4 mb-6">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <h3 className="text-xl font-bold text-white">Your Top Strengths</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {results.topPersonalityTraits.map((trait, index) => (
                <motion.div
                  key={trait}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-3 p-4 rounded-2xl"
                  style={{
                    background: 'rgba(124,58,237,0.1)',
                    border: '1px solid rgba(124,58,237,0.2)'
                  }}
                >
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span className="text-white font-medium capitalize">{trait}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Career Recommendations */}
          <motion.div variants={itemVariants} className="rounded-3xl p-8 shadow-2xl" style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
          }}>
            <div className="flex items-center space-x-4 mb-6">
              <Target className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-bold text-white">AI Career Recommendations</h3>
            </div>
            
            <div className="space-y-4">
              {careerRecommendations.map((career, index) => (
                <motion.div
                  key={career.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    borderColor: career.matchPercentage > 85 ? 'rgba(34,197,94,0.5)' : 'rgba(255,255,255,0.1)'
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="text-2xl font-bold text-white">{career.title}</div>
                        <div className="px-3 py-1 rounded-full text-sm font-medium text-white" style={{
                          background: career.matchPercentage > 85 ? 'linear-gradient(90deg, #22c55e, #16a34a)' : 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                        }}>
                          {career.matchPercentage}% Match
                        </div>
                      </div>
                      <div className="text-sm" style={{ color: '#9ca3af' }}>
                        {career.field}
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {career.skills.map(skill => (
                          <span key={skill} className="text-xs px-2 py-1 rounded-full" style={{
                            background: 'rgba(124,58,237,0.2)',
                            color: '#c9c9d4'
                          }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-white mb-1">{career.salaryRange}</div>
                      <div className="text-sm" style={{ color: '#9ca3af' }}>
                        Growth: <span className="font-medium" style={{
                          color: career.growth === 'Very High' ? '#22c55e' : career.growth === 'High' ? '#818cf8' : '#f59e0b'
                        }}>{career.growth}</span>
                      </div>
                    </div>
                  </div>
                  </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skill Recommendations */}
          <motion.div variants={itemVariants} className="rounded-3xl p-8 shadow-2xl" style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
          }}>
            <div className="flex items-center space-x-4 mb-6">
              <Zap className="w-6 h-6 text-yellow-400" />
              <h3 className="text-xl font-bold text-white">Recommended Skills to Master</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-3">
              {skillRecommendations.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center space-x-3 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    borderColor: 'rgba(124,58,237,0.2)'
                  }}
                >
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                  <span className="text-white text-sm">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex justify-center space-x-4">
            <Button
              variant="outline"
              size="lg"
              className="border-white/20 text-white hover:bg-white/10 px-8 py-4"
              onClick={() => window.print()}
            >
              <BarChart3 className="mr-2 w-5 h-5" />
              Download Report
            </Button>
            <Button
              size="lg"
              className="text-white border-0 px-8 py-4 shadow-lg"
              style={{
                background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
              }}
              onClick={() => navigate('/dashboard')}
            >
              Continue to Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Results
