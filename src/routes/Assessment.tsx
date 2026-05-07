import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { useUserStore } from '../store/user'
import { 
  saveAssessmentResults, 
  saveDomainAnalysis, 
  saveCareerRecommendations, 
  saveSkillRecommendations 
} from '../services/firebase'
import { analyzeAssessmentAnswers, enhancedQuestions } from '../services/domainAnalysis'
import { ArrowRight, Brain, Lightbulb } from 'lucide-react'

interface AssessmentAnswer {
  questionId: number
  answer: string
  confidence: number
}

const Assessment: React.FC = () => {
  const navigate = useNavigate()
  const { user } = useUserStore()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([])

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

  const questions = enhancedQuestions

  const handleAnswerSelect = (optionIndex: number) => {
    const question = questions[currentQuestion]
    const selectedOption = question.options[optionIndex]
    
    const newAnswer: AssessmentAnswer = {
      questionId: question.questionId,
      answer: selectedOption.text,
      confidence: 100
    }

    setAnswers(prev => {
      const filtered = prev.filter(a => a.questionId !== question.questionId)
      return [...filtered, newAnswer]
    })
  }

  const calculateResults = async () => {
    try {
      const analysis = analyzeAssessmentAnswers(answers)
      
      if (user.uid) {
        // Save basic assessment results
        await saveAssessmentResults(user.uid, analysis)
        
        // Save domain analysis separately
        await saveDomainAnalysis(user.uid, {
          topDomains: analysis.topDomains,
          personalityAnalysis: analysis.personalityAnalysis,
          interestAnalysis: analysis.interestAnalysis,
          confidence: analysis.confidence
        })
        
        // Save career recommendations
        await saveCareerRecommendations(user.uid, {
          careers: analysis.recommendedCareers
        })
        
        // Save skill recommendations
        await saveSkillRecommendations(user.uid, {
          skills: analysis.topDomains.flatMap(domain => domain.matchingSkills)
        })
      }
      
      localStorage.setItem('assessmentResults', JSON.stringify(analysis))
      navigate('/results')
    } catch (error) {
      console.error('Error saving assessment results:', error)
      const analysis = analyzeAssessmentAnswers(answers)
      localStorage.setItem('assessmentResults', JSON.stringify(analysis))
      navigate('/results')
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      calculateResults()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const currentQuestionData = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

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

      {/* Progress Header */}
      <div className="sticky top-0 z-50 backdrop-blur-xl" style={{
        background: 'rgba(0,0,0,0.2)',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Brain className="w-5 h-5 text-purple-400" />
                <span className="text-white font-medium">AI Assessment</span>
              </div>
              <div className="text-sm text-gray-300">
                Question {currentQuestion + 1} of {questions.length}
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => navigate('/onboarding')}
            >
              Back
            </Button>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="sticky top-20 z-40 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="h-2 rounded-full overflow-hidden" style={{
            background: 'rgba(255,255,255,0.1)'
          }}>
            <motion.div 
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
              }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex items-center justify-center min-h-screen px-6 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="w-full">
            <div className="rounded-3xl p-12 shadow-2xl" style={{
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(18px)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
            }}>
              {/* Question Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center space-x-3 mb-4">
                  <Lightbulb className="w-6 h-6 text-purple-400" />
                  <h2 className="text-2xl font-bold text-white">
                    {currentQuestionData.question}
                  </h2>
                </div>
                <p className="text-sm" style={{ color: '#9ca3af' }}>
                  Choose option that best describes you
                </p>
              </div>

              {/* Options */}
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {currentQuestionData.options.map((option, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswerSelect(index)}
                    className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                      answers.find(a => a.questionId === currentQuestionData.questionId && a.answer === option.text)
                        ? 'border-purple-500'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                    style={{
                      background: answers.find(a => a.questionId === currentQuestionData.questionId && a.answer === option.text)
                        ? 'rgba(124,58,237,0.2)'
                        : 'rgba(255,255,255,0.04)'
                    }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{
                        background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                      }}>
                        {String.fromCharCode(65 + index)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-2">
                          {option.text}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {option.mapping.interests.slice(0, 3).map(interest => (
                            <span key={interest} className="text-xs px-2 py-1 rounded-full" style={{
                              background: 'rgba(124,58,237,0.2)',
                              color: '#c9c9d4'
                            }}>
                              {interest}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/20 text-white hover:bg-white/10"
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                >
                  Previous
                </Button>
                
                <Button
                  size="lg"
                  className="text-white border-0 px-8 py-4 text-lg shadow-lg"
                  style={{
                    background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                  }}
                  onClick={handleNext}
                  disabled={!answers.find(a => a.questionId === currentQuestionData.questionId)}
                >
                  {currentQuestion === questions.length - 1 ? 'View Results' : 'Next Question'}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Assessment
