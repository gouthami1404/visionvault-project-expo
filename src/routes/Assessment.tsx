import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { useUserStore } from '../store/user'
import { saveAssessmentResults } from '../services/firebase'
import { ArrowRight, Brain, Lightbulb, Users, Briefcase, Code, Heart, TrendingUp, Target, Zap } from 'lucide-react'

interface AssessmentAnswer {
  questionId: number
  answer: string
  confidence: number
}

interface Question {
  id: number
  question: string
  options: {
    text: string
    interests: string[]
    personalityTags: string[]
    weightage: number
  }[]
}

const Assessment: React.FC = () => {
  const navigate = useNavigate()
  const { user } = useUserStore()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([])
  const [showResults, setShowResults] = useState(false)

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

  const questions: Question[] = [
    {
      id: 1,
      question: "What type of activity excites you most?",
      options: [
        {
          text: "Solving logical problems",
          interests: ["technology", "programming", "engineering", "research"],
          personalityTags: ["analytical", "logical", "problem-solver"],
          weightage: 10
        },
        {
          text: "Designing or creating content",
          interests: ["design", "creative", "content", "multimedia"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 10
        },
        {
          text: "Helping people",
          interests: ["healthcare", "education", "social", "community"],
          personalityTags: ["empathetic", "caring", "social"],
          weightage: 10
        },
        {
          text: "Leading teams",
          interests: ["management", "leadership", "business", "entrepreneurship"],
          personalityTags: ["leader", "confident", "strategic"],
          weightage: 10
        },
        {
          text: "Managing business ideas",
          interests: ["business", "entrepreneurship", "finance", "strategy"],
          personalityTags: ["entrepreneurial", "strategic", "business-oriented"],
          weightage: 10
        }
      ]
    },
    {
      id: 2,
      question: "How do your friends usually describe you?",
      options: [
        {
          text: "Analytical",
          interests: ["technology", "research", "engineering", "data"],
          personalityTags: ["analytical", "logical", "detail-oriented"],
          weightage: 8
        },
        {
          text: "Creative",
          interests: ["design", "art", "content", "creative"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 8
        },
        {
          text: "Caring",
          interests: ["healthcare", "education", "social", "community"],
          personalityTags: ["empathetic", "caring", "supportive"],
          weightage: 8
        },
        {
          text: "Confident leader",
          interests: ["management", "leadership", "business", "entrepreneurship"],
          personalityTags: ["leader", "confident", "charismatic"],
          weightage: 8
        },
        {
          text: "Good communicator",
          interests: ["communication", "education", "media", "social"],
          personalityTags: ["communicative", "social", "persuasive"],
          weightage: 8
        }
      ]
    },
    {
      id: 3,
      question: "Which type of challenge do you enjoy solving?",
      options: [
        {
          text: "Technical challenges",
          interests: ["technology", "engineering", "programming", "research"],
          personalityTags: ["analytical", "technical", "problem-solver"],
          weightage: 9
        },
        {
          text: "Creative challenges",
          interests: ["design", "art", "content", "creative"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 9
        },
        {
          text: "Human/social problems",
          interests: ["healthcare", "education", "social", "community"],
          personalityTags: ["empathetic", "social", "people-oriented"],
          weightage: 9
        },
        {
          text: "Business challenges",
          interests: ["business", "entrepreneurship", "finance", "strategy"],
          personalityTags: ["strategic", "business-oriented", "analytical"],
          weightage: 9
        },
        {
          text: "Research problems",
          interests: ["research", "science", "academics", "discovery"],
          personalityTags: ["analytical", "curious", "detail-oriented"],
          weightage: 9
        }
      ]
    },
    {
      id: 4,
      question: "What kind of environment would you enjoy working in?",
      options: [
        {
          text: "Tech company",
          interests: ["technology", "programming", "engineering", "innovation"],
          personalityTags: ["analytical", "innovative", "tech-savvy"],
          weightage: 8
        },
        {
          text: "Creative studio",
          interests: ["design", "art", "content", "creative"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 8
        },
        {
          text: "Healthcare environment",
          interests: ["healthcare", "medicine", "social", "community"],
          personalityTags: ["empathetic", "caring", "service-oriented"],
          weightage: 8
        },
        {
          text: "Corporate office",
          interests: ["business", "management", "finance", "strategy"],
          personalityTags: ["professional", "strategic", "organized"],
          weightage: 8
        },
        {
          text: "Research laboratory",
          interests: ["research", "science", "academics", "discovery"],
          personalityTags: ["analytical", "curious", "detail-oriented"],
          weightage: 8
        }
      ]
    },
    {
      id: 5,
      question: "What motivates you most?",
      options: [
        {
          text: "Innovation",
          interests: ["technology", "engineering", "research", "discovery"],
          personalityTags: ["innovative", "curious", "forward-thinking"],
          weightage: 9
        },
        {
          text: "Helping society",
          interests: ["healthcare", "education", "social", "community"],
          personalityTags: ["empathetic", "altruistic", "service-oriented"],
          weightage: 9
        },
        {
          text: "Financial success",
          interests: ["business", "finance", "entrepreneurship", "strategy"],
          personalityTags: ["ambitious", "goal-oriented", "pragmatic"],
          weightage: 9
        },
        {
          text: "Creativity",
          interests: ["design", "art", "content", "creative"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 9
        },
        {
          text: "Discovery & research",
          interests: ["research", "science", "academics", "discovery"],
          personalityTags: ["analytical", "curious", "detail-oriented"],
          weightage: 9
        }
      ]
    },
    {
      id: 6,
      question: "What would you enjoy learning practically?",
      options: [
        {
          text: "Coding and AI",
          interests: ["technology", "programming", "engineering", "ai"],
          personalityTags: ["analytical", "technical", "logical"],
          weightage: 10
        },
        {
          text: "Medical procedures",
          interests: ["healthcare", "medicine", "biology", "science"],
          personalityTags: ["empathetic", "detail-oriented", "service-oriented"],
          weightage: 10
        },
        {
          text: "Business management",
          interests: ["business", "management", "finance", "strategy"],
          personalityTags: ["strategic", "leader", "organized"],
          weightage: 10
        },
        {
          text: "Graphic designing",
          interests: ["design", "art", "creative", "multimedia"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 10
        },
        {
          text: "Scientific research",
          interests: ["research", "science", "academics", "discovery"],
          personalityTags: ["analytical", "curious", "detail-oriented"],
          weightage: 10
        }
      ]
    },
    {
      id: 7,
      question: "Which activity sounds most enjoyable?",
      options: [
        {
          text: "Building apps",
          interests: ["technology", "programming", "engineering", "innovation"],
          personalityTags: ["creative", "technical", "problem-solver"],
          weightage: 8
        },
        {
          text: "Conducting experiments",
          interests: ["research", "science", "academics", "discovery"],
          personalityTags: ["analytical", "curious", "methodical"],
          weightage: 8
        },
        {
          text: "Organizing events",
          interests: ["management", "social", "community", "planning"],
          personalityTags: ["organized", "social", "leader"],
          weightage: 8
        },
        {
          text: "Designing products",
          interests: ["design", "art", "creative", "innovation"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 8
        },
        {
          text: "Teaching others",
          interests: ["education", "social", "communication", "community"],
          personalityTags: ["empathetic", "communicative", "supportive"],
          weightage: 8
        }
      ]
    },
    {
      id: 8,
      question: "What type of projects excite you most?",
      options: [
        {
          text: "Technology projects",
          interests: ["technology", "programming", "engineering", "innovation"],
          personalityTags: ["technical", "innovative", "problem-solver"],
          weightage: 9
        },
        {
          text: "Social impact projects",
          interests: ["social", "community", "healthcare", "education"],
          personalityTags: ["empathetic", "altruistic", "service-oriented"],
          weightage: 9
        },
        {
          text: "Business ideas",
          interests: ["business", "entrepreneurship", "finance", "strategy"],
          personalityTags: ["strategic", "ambitious", "business-oriented"],
          weightage: 9
        },
        {
          text: "Creative design projects",
          interests: ["design", "art", "creative", "multimedia"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 9
        },
        {
          text: "Research-based projects",
          interests: ["research", "science", "academics", "discovery"],
          personalityTags: ["analytical", "curious", "detail-oriented"],
          weightage: 9
        }
      ]
    },
    {
      id: 9,
      question: "Which skill would you most like to master?",
      options: [
        {
          text: "Programming",
          interests: ["technology", "programming", "engineering", "ai"],
          personalityTags: ["analytical", "logical", "technical"],
          weightage: 10
        },
        {
          text: "Leadership",
          interests: ["management", "leadership", "business", "entrepreneurship"],
          personalityTags: ["leader", "confident", "strategic"],
          weightage: 10
        },
        {
          text: "Communication",
          interests: ["communication", "media", "social", "education"],
          personalityTags: ["communicative", "social", "persuasive"],
          weightage: 10
        },
        {
          text: "Designing",
          interests: ["design", "art", "creative", "multimedia"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 10
        },
        {
          text: "Research analysis",
          interests: ["research", "science", "academics", "data"],
          personalityTags: ["analytical", "detail-oriented", "methodical"],
          weightage: 10
        }
      ]
    },
    {
      id: 10,
      question: "What type of future work style do you prefer?",
      options: [
        {
          text: "Flexible creative work",
          interests: ["design", "art", "content", "creative"],
          personalityTags: ["creative", "innovative", "independent"],
          weightage: 8
        },
        {
          text: "Office/tech environment",
          interests: ["technology", "business", "management", "corporate"],
          personalityTags: ["professional", "organized", "structured"],
          weightage: 8
        },
        {
          text: "Public service",
          interests: ["healthcare", "education", "social", "government"],
          personalityTags: ["empathetic", "altruistic", "service-oriented"],
          weightage: 8
        },
        {
          text: "Entrepreneurial work",
          interests: ["business", "entrepreneurship", "innovation", "strategy"],
          personalityTags: ["ambitious", "risk-taker", "independent"],
          weightage: 8
        },
        {
          text: "Research-oriented work",
          interests: ["research", "science", "academics", "discovery"],
          personalityTags: ["analytical", "curious", "methodical"],
          weightage: 8
        }
      ]
    },
    {
      id: 11,
      question: "When working on a project, what role do you usually prefer?",
      options: [
        {
          text: "Solving technical issues",
          interests: ["technology", "programming", "engineering", "problem-solving"],
          personalityTags: ["analytical", "technical", "problem-solver"],
          weightage: 9
        },
        {
          text: "Designing visuals or presentations",
          interests: ["design", "art", "creative", "communication"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 9
        },
        {
          text: "Leading team",
          interests: ["management", "leadership", "business", "teamwork"],
          personalityTags: ["leader", "confident", "strategic"],
          weightage: 9
        },
        {
          text: "Researching information",
          interests: ["research", "science", "academics", "data"],
          personalityTags: ["analytical", "curious", "detail-oriented"],
          weightage: 9
        },
        {
          text: "Managing schedules and planning",
          interests: ["management", "planning", "organization", "strategy"],
          personalityTags: ["organized", "strategic", "detail-oriented"],
          weightage: 9
        }
      ]
    },
    {
      id: 12,
      question: "What type of YouTube videos or content do you watch most often?",
      options: [
        {
          text: "Technology or coding",
          interests: ["technology", "programming", "engineering", "innovation"],
          personalityTags: ["analytical", "curious", "tech-savvy"],
          weightage: 7
        },
        {
          text: "Medical or science facts",
          interests: ["healthcare", "medicine", "science", "research"],
          personalityTags: ["analytical", "curious", "detail-oriented"],
          weightage: 7
        },
        {
          text: "Business and finance",
          interests: ["business", "finance", "entrepreneurship", "strategy"],
          personalityTags: ["ambitious", "strategic", "business-oriented"],
          weightage: 7
        },
        {
          text: "Art, animation, or design",
          interests: ["design", "art", "creative", "multimedia"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 7
        },
        {
          text: "Motivational leadership content",
          interests: ["leadership", "management", "self-improvement", "business"],
          personalityTags: ["leader", "ambitious", "growth-oriented"],
          weightage: 7
        }
      ]
    },
    {
      id: 13,
      question: "What kind of impact do you want to create in the future?",
      options: [
        {
          text: "Technological innovation",
          interests: ["technology", "engineering", "programming", "innovation"],
          personalityTags: ["innovative", "forward-thinking", "problem-solver"],
          weightage: 10
        },
        {
          text: "Improving healthcare",
          interests: ["healthcare", "medicine", "social", "community"],
          personalityTags: ["empathetic", "altruistic", "service-oriented"],
          weightage: 10
        },
        {
          text: "Helping society",
          interests: ["social", "education", "community", "government"],
          personalityTags: ["empathetic", "altruistic", "service-oriented"],
          weightage: 10
        },
        {
          text: "Creating businesses/jobs",
          interests: ["business", "entrepreneurship", "innovation", "strategy"],
          personalityTags: ["ambitious", "strategic", "business-oriented"],
          weightage: 10
        },
        {
          text: "Inspiring people creatively",
          interests: ["design", "art", "creative", "media"],
          personalityTags: ["creative", "innovative", "inspirational"],
          weightage: 10
        }
      ]
    },
    {
      id: 14,
      question: "What are you naturally better at?",
      options: [
        {
          text: "Problem-solving",
          interests: ["technology", "engineering", "programming", "research"],
          personalityTags: ["analytical", "logical", "detail-oriented"],
          weightage: 9
        },
        {
          text: "Creativity",
          interests: ["design", "art", "creative", "innovation"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 9
        },
        {
          text: "Communication",
          interests: ["communication", "media", "social", "education"],
          personalityTags: ["communicative", "social", "persuasive"],
          weightage: 9
        },
        {
          text: "Leadership",
          interests: ["management", "leadership", "business", "teamwork"],
          personalityTags: ["leader", "confident", "strategic"],
          weightage: 9
        },
        {
          text: "Observation",
          interests: ["research", "science", "academics", "analysis"],
          personalityTags: ["analytical", "curious", "detail-oriented"],
          weightage: 9
        }
      ]
    },
    {
      id: 15,
      question: "What type of future career sounds most exciting to you?",
      options: [
        {
          text: "Engineer or AI Expert",
          interests: ["technology", "engineering", "programming", "ai"],
          personalityTags: ["analytical", "technical", "innovative"],
          weightage: 10
        },
        {
          text: "Doctor or Healthcare Professional",
          interests: ["healthcare", "medicine", "biology", "science"],
          personalityTags: ["empathetic", "service-oriented", "detail-oriented"],
          weightage: 10
        },
        {
          text: "Entrepreneur or Manager",
          interests: ["business", "management", "entrepreneurship", "strategy"],
          personalityTags: ["ambitious", "leader", "strategic"],
          weightage: 10
        },
        {
          text: "Designer or Animator",
          interests: ["design", "art", "creative", "multimedia"],
          personalityTags: ["creative", "innovative", "artistic"],
          weightage: 10
        },
        {
          text: "Scientist or Researcher",
          interests: ["research", "science", "academics", "discovery"],
          personalityTags: ["analytical", "curious", "methodical"],
          weightage: 10
        }
      ]
    }
  ]

  const handleAnswerSelect = (optionIndex: number) => {
    const question = questions[currentQuestion]
    const selectedOption = question.options[optionIndex]
    
    const newAnswer: AssessmentAnswer = {
      questionId: question.id,
      answer: selectedOption.text,
      confidence: 100 // Default confidence, can be adjusted later
    }

    setAnswers(prev => {
      const filtered = prev.filter(a => a.questionId !== question.id)
      return [...filtered, newAnswer]
    })
  }

  const calculateResults = async () => {
    // Calculate interest scores
    const interestScores: { [key: string]: number } = {}
    const personalityScores: { [key: string]: number } = {}

    answers.forEach(answer => {
      const question = questions.find(q => q.id === answer.questionId)
      if (question) {
        const selectedOption = question.options.find(o => o.text === answer.answer)
        if (selectedOption) {
          // Add to interest scores
          selectedOption.interests.forEach(interest => {
            interestScores[interest] = (interestScores[interest] || 0) + selectedOption.weightage
          })

          // Add to personality scores
          selectedOption.personalityTags.forEach(tag => {
            personalityScores[tag] = (personalityScores[tag] || 0) + selectedOption.weightage
          })
        }
      }
    })

    // Calculate total confidence
    const totalConfidence = answers.reduce((sum, answer) => sum + answer.confidence, 0) / answers.length

    const results = {
      interestScores,
      personalityScores,
      totalConfidence,
      answers,
      topInterests: Object.entries(interestScores)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([interest]) => interest),
      topPersonalityTraits: Object.entries(personalityScores)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([trait]) => trait)
    }

    try {
      // Save results to Firebase
      if (user.uid) {
        await saveAssessmentResults(user.uid, results)
      }
      navigate('/results')
    } catch (error) {
      console.error('Error saving assessment results:', error)
      // Fallback to localStorage
      localStorage.setItem('assessmentResults', JSON.stringify(results))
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
                  Choose the option that best describes you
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
                      answers.find(a => a.questionId === currentQuestionData.id && a.answer === option.text)
                        ? 'border-purple-500'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                    style={{
                      background: answers.find(a => a.questionId === currentQuestionData.id && a.answer === option.text)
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
                          {option.interests.slice(0, 3).map(interest => (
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
                  disabled={!answers.find(a => a.questionId === currentQuestionData.id)}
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
