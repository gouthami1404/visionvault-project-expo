import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import type { 
  AnalysisResults 
} from '../services/domainAnalysis'
import { 
  getDomainRecommendations, 
  getCareerRecommendations, 
  getSkillRecommendations
} from '../services/domainAnalysis'
import { 
  ArrowRight, 
  Brain, 
  TrendingUp, 
  Target, 
  Zap, 
  Award, 
  Star, 
  BarChart3, 
  Users, 
  Lightbulb,
  Activity
} from 'lucide-react'

const Results: React.FC = () => {
  const navigate = useNavigate()
  const [results, setResults] = useState<AnalysisResults | null>(null)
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
    const savedResults = localStorage.getItem('assessmentResults')
    if (savedResults) {
      try {
        const parsedResults = JSON.parse(savedResults)
        setResults(parsedResults)
      } catch (error) {
        console.error('Error parsing results:', error)
      }
    }
    setLoading(false)
  }, [])

  if (loading || !results) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{
        background: 'linear-gradient(135deg, #0b1020 0%, #121a35 25%, #1a1040 55%, #24124d 100%)'
      }}>
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Brain className="w-8 h-8 text-purple-400 animate-pulse" />
            <span className="text-white text-xl font-semibold">Analyzing Your Results...</span>
          </div>
          <div className="text-gray-300">Please wait while we process your assessment</div>
        </div>
      </div>
    )
  }

  const domainRecommendations = getDomainRecommendations(results)
  const careerRecommendations = getCareerRecommendations(results)
  const skillRecommendations = getSkillRecommendations(results)

  const PersonalitySection = () => (
    <motion.div variants={itemVariants} className="mb-8">
      <div className="rounded-2xl p-8 shadow-2xl" style={{
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(18px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
      }}>
        <div className="flex items-center mb-6">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
            background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
          }}>
            <Users className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white ml-4">Personality Analysis</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Target className="w-5 h-5 mr-2 text-purple-400" />
              Top Personality Traits
            </h4>
            <div className="space-y-3">
              {results.personalityAnalysis.topTraits.slice(0, 5).map((trait, index) => (
                <motion.div
                  key={trait}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg"
                  style={{
                    background: 'rgba(124,58,237,0.1)',
                    border: '1px solid rgba(124,58,237,0.2)'
                  }}
                >
                  <span className="text-white font-medium">{trait}</span>
                  <div className="flex items-center">
                    <div className="w-20 h-2 rounded-full overflow-hidden" style={{
                      background: 'rgba(255,255,255,0.1)'
                    }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${results.personalityAnalysis.traits[trait] || 0}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-purple-400" />
              Confidence Score
            </h4>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">{results.personalityAnalysis.confidence}%</div>
              <div className="text-sm text-gray-300">Analysis Confidence</div>
              <div className="mt-4 w-32 h-32 mx-auto relative">
                <svg className="transform -rotate-90 w-32 h-32">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="12"
                    fill="none"
                  />
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - results.personalityAnalysis.confidence / 100)}`}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 1.5 }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="100%" stopColor="#4f46e5" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )

  const InterestSection = () => (
    <motion.div variants={itemVariants} className="mb-8">
      <div className="rounded-2xl p-8 shadow-2xl" style={{
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(18px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
      }}>
        <div className="flex items-center mb-6">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
            background: 'linear-gradient(90deg, #f59e0b, #ef4444)'
          }}>
            <Star className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white ml-4">Interest Analysis</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Lightbulb className="w-5 h-5 mr-2 text-orange-400" />
              Top Interests
            </h4>
            <div className="space-y-3">
              {results.interestAnalysis.topInterests.slice(0, 5).map((interest, index) => (
                <motion.div
                  key={interest}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg"
                  style={{
                    background: 'rgba(245,158,11,0.1)',
                    border: '1px solid rgba(245,158,11,0.2)'
                  }}
                >
                  <span className="text-white font-medium">{interest}</span>
                  <div className="text-sm text-gray-300">
                    Score: {results.interestAnalysis.interests[interest] || 0}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-orange-400" />
              Interest Distribution
            </h4>
            <div className="space-y-2">
              {Object.entries(results.interestAnalysis.interests)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 6)
                .map(([interest, score], index) => (
                  <div key={interest} className="flex items-center">
                    <span className="text-white text-sm w-24">{interest}</span>
                    <div className="flex-1 mx-3">
                      <div className="h-6 rounded-full overflow-hidden" style={{
                        background: 'rgba(255,255,255,0.1)'
                      }}>
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: 'linear-gradient(90deg, #f59e0b, #ef4444)'
                          }}
                          initial={{ width: 0 }}
                          animate={{ width: `${(score / Math.max(...Object.values(results.interestAnalysis.interests))) * 100}%` }}
                          transition={{ duration: 0.8, delay: index * 0.1 }}
                        />
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 ml-2">{score}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )

  const DomainSection = () => (
    <motion.div variants={itemVariants} className="mb-8">
      <div className="rounded-2xl p-8 shadow-2xl" style={{
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(18px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
      }}>
        <div className="flex items-center mb-6">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
            background: 'linear-gradient(90deg, #10b981, #059669)'
          }}>
            <Award className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white ml-4">Top Suitable Domains</h3>
        </div>
        
        <div className="space-y-4">
          {domainRecommendations.map((domain, index) => (
            <motion.div
              key={domain.domainName}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="p-6 rounded-2xl border-2"
              style={{
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.2)',
                boxShadow: '0 4px 16px rgba(0,0,0,0.15)'
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">{domain.domainName}</h4>
                  <div className="flex items-center space-x-2">
                    <div className="text-2xl font-bold text-green-400">{domain.matchPercentage}%</div>
                    <span className="text-sm text-gray-300">Match</span>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{
                  background: domain.growthLevel === 'Very High' ? '#10b981' : 
                           domain.growthLevel === 'High' ? '#059669' : 
                           domain.growthLevel === 'Medium' ? '#f59e0b' : '#6b7280'
                }}>
                  {domain.growthLevel} Growth
                </div>
              </div>
              
              <p className="text-gray-300 mb-4">{domain.description}</p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <h5 className="text-sm font-semibold text-white mb-2">Matching Interests</h5>
                  <div className="flex flex-wrap gap-1">
                    {domain.matchingInterests.slice(0, 4).map(interest => (
                      <span key={interest} className="text-xs px-2 py-1 rounded-full" style={{
                        background: 'rgba(16,185,129,0.2)',
                        color: '#a7f3d0'
                      }}>
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-white mb-2">Matching Traits</h5>
                  <div className="flex flex-wrap gap-1">
                    {domain.matchingPersonalityTraits.slice(0, 4).map(trait => (
                      <span key={trait} className="text-xs px-2 py-1 rounded-full" style={{
                        background: 'rgba(16,185,129,0.2)',
                        color: '#a7f3d0'
                      }}>
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-4 p-4 rounded-lg" style={{
                background: 'rgba(16,185,129,0.05)',
                border: '1px solid rgba(16,185,129,0.1)'
              }}>
                <h5 className="text-sm font-semibold text-white mb-2">Why This Domain Suits You</h5>
                <p className="text-sm text-gray-300">{domain.whyItSuits}</p>
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <div>
                  <span className="text-sm text-gray-300">Salary Range:</span>
                  <span className="text-sm font-semibold text-white ml-2">{domain.salaryRange}</span>
                </div>
                <div>
                  <span className="text-sm text-gray-300">Future Scope:</span>
                  <span className="text-sm font-semibold text-green-400 ml-2">{domain.futureScope}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )

  const CareerSection = () => (
    <motion.div variants={itemVariants} className="mb-8">
      <div className="rounded-2xl p-8 shadow-2xl" style={{
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(18px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
      }}>
        <div className="flex items-center mb-6">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
            background: 'linear-gradient(90deg, #8b5cf6, #7c3aed)'
          }}>
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white ml-4">Recommended Careers</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {careerRecommendations.slice(0, 6).map((career, index) => (
            <motion.div
              key={career.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl border-2 hover:border-purple-500 transition-all duration-300 cursor-pointer"
              style={{
                background: 'rgba(139,92,246,0.1)',
                border: '1px solid rgba(139,92,246,0.2)',
                boxShadow: '0 4px 16px rgba(0,0,0,0.15)'
              }}
              whileHover={{ scale: 1.05, y: -4 }}
            >
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-lg font-bold text-white">{career.title}</h4>
                <div className="px-2 py-1 rounded-full text-xs font-semibold text-white" style={{
                  background: career.growthLevel === 'Very High' ? '#10b981' : 
                           career.growthLevel === 'High' ? '#059669' : 
                           career.growthLevel === 'Medium' ? '#f59e0b' : '#6b7280'
                }}>
                  {career.growthLevel}
                </div>
              </div>
              
              <p className="text-sm text-gray-300 mb-4">{career.description}</p>
              
              <div className="mb-4">
                <h5 className="text-sm font-semibold text-white mb-2">Required Skills</h5>
                <div className="flex flex-wrap gap-1">
                  {career.requiredSkills.slice(0, 4).map(skill => (
                    <span key={skill} className="text-xs px-2 py-1 rounded-full" style={{
                      background: 'rgba(139,92,246,0.2)',
                      color: '#e9d5ff'
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-gray-300">Salary:</span>
                  <span className="text-sm font-semibold text-white ml-2">{career.salaryRange}</span>
                </div>
                <div className="text-xs px-2 py-1 rounded-full text-white" style={{
                  background: 'linear-gradient(90deg, #8b5cf6, #7c3aed)'
                }}>
                  {career.domainMatch}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )

  const SkillsSection = () => (
    <motion.div variants={itemVariants} className="mb-8">
      <div className="rounded-2xl p-8 shadow-2xl" style={{
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(18px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
      }}>
        <div className="flex items-center mb-6">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
            background: 'linear-gradient(90deg, #06b6d4, #10b981)'
          }}>
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white ml-4">Recommended Skills</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillRecommendations.map((skill, index) => (
            <motion.div
              key={skill.skill}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-2xl border-2"
              style={{
                background: 'rgba(6,182,212,0.1)',
                border: '1px solid rgba(6,182,212,0.2)',
                boxShadow: '0 4px 16px rgba(0,0,0,0.15)'
              }}
              whileHover={{ scale: 1.05, y: -4 }}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-lg font-bold text-white">{skill.skill}</h4>
                <div className="px-2 py-1 rounded-full text-xs font-semibold text-white" style={{
                  background: skill.importance === 'High' ? '#10b981' : '#06b6d4'
                }}>
                  {skill.importance}
                </div>
              </div>
              
              <div className="text-sm text-gray-300 mb-3">
                Related to: {skill.relatedDomains.join(', ')}
              </div>
              
              <div className="w-full h-2 rounded-full overflow-hidden mt-3" style={{
                background: 'rgba(255,255,255,0.1)'
              }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #06b6d4, #10b981)'
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )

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
          <div className="flex items-center justify-between max-w-6xl mx-auto">
            <div className="flex items-center space-x-4">
              <Brain className="w-6 h-6 text-purple-400" />
              <h1 className="text-2xl font-bold text-white">Your AI Career Analysis</h1>
              <div className="px-3 py-1 rounded-full text-sm font-semibold text-green-400" style={{
                background: 'rgba(16,185,129,0.2)'
              }}>
                {results.confidence}% Confidence
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => navigate('/assessment')}
            >
              Retake Assessment
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-6xl mx-auto space-y-8"
        >
          <PersonalitySection />
          <InterestSection />
          <DomainSection />
          <CareerSection />
          <SkillsSection />
          
          {/* Action Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex justify-center space-x-4 mt-12"
          >
            <Button
              variant="outline"
              size="lg"
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => navigate('/assessment')}
            >
              Retake Assessment
            </Button>
            <Button
              size="lg"
              className="text-white border-0 px-8 py-4 text-lg shadow-lg"
              style={{
                background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
              }}
              onClick={() => navigate('/dashboard')}
            >
              Explore Learning Paths
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Results
