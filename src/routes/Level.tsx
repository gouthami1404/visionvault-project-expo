import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import LanguageSwitcher from '../components/ui/LanguageSwitcher'
import ThemeToggle from '../components/ui/ThemeToggle'
import { useUserStore } from '../store/user'
import { ArrowRight, BookOpen, GraduationCap, Award, Users, Brain } from 'lucide-react'

const Level: React.FC = () => {
  const navigate = useNavigate()
  const { educationLevel, setEducationLevel } = useUserStore()

  const levels = [
    {
      id: '10th' as const,
      title: '10th',
      description: 'Secondary School Certificate',
      icon: BookOpen,
      gradient: 'from-blue-400 to-cyan-400',
      glowColor: 'shadow-blue-500/50'
    },
    {
      id: '12th' as const,
      title: '12th',
      description: 'Higher Secondary Certificate',
      icon: GraduationCap,
      gradient: 'from-green-400 to-emerald-400',
      glowColor: 'shadow-green-500/50'
    },
    {
      id: 'UG' as const,
      title: 'UG',
      description: "Bachelor's Degree",
      icon: Award,
      gradient: 'from-purple-400 to-pink-400',
      glowColor: 'shadow-purple-500/50'
    },
    {
      id: 'PG' as const,
      title: 'PG',
      description: "Master's Degree",
      icon: Users,
      gradient: 'from-orange-400 to-red-400',
      glowColor: 'shadow-orange-500/50'
    }
  ]

  const handleLevelSelect = (level: '10th' | '12th' | 'UG' | 'PG') => {
    setEducationLevel(level)
    navigate('/quiz/interests')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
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

  const floatingVariants = {
    initial: { y: 0, x: 0 },
    animate: {
      y: [-15, 15, -15],
      x: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut" as const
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

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #0b1020 0%, #121a35 25%, #1a1040 55%, #24124d 100%)'
    }}>
      {/* Animated Background Effects */}
      <div className="absolute inset-0">
        {/* Radial Gradient Orbs */}
        <motion.div
          variants={glowVariants}
          initial="initial"
          animate="animate"
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full filter blur-3xl opacity-20"
          style={{ 
            background: 'radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)'
          }}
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
        
        {/* Floating Particles */}
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full opacity-60"
        />
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="absolute top-40 right-20 w-3 h-3 bg-purple-400 rounded-full opacity-50"
          style={{ animationDelay: '1.5s' }}
        />
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="absolute bottom-40 left-20 w-2 h-2 bg-cyan-400 rounded-full opacity-60"
          style={{ animationDelay: '3s' }}
        />
      </div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 2px, transparent 2px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Premium Header */}
      <header className="relative z-20 sticky top-0 backdrop-blur-xl bg-black/20 border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-white">
                VisionVault
              </span>
              <span className="text-sm text-gray-400 ml-2">
                AI-Powered Career Guidance
              </span>
            </motion.div>
            
            {/* Navigation */}
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <ThemeToggle />
              <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:from-gray-500 hover:to-gray-600 transition-all duration-300">
                <span className="text-white text-xs font-medium">US</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex items-center justify-center min-h-screen px-6 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-6xl"
        >
          {/* Hero Section */}
          <motion.div 
            variants={itemVariants} 
            className="text-center mb-20"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              Where are you in your<br />education journey?
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light">
              Help us understand your current educational status
            </p>
          </motion.div>

          {/* Education Cards Grid */}
          <motion.div 
            variants={itemVariants}
            className="grid md:grid-cols-2 gap-8 mb-20"
          >
            {levels.map((level, index) => (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.15,
                  duration: 0.6,
                  type: "spring" as const,
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { type: "spring" as const, stiffness: 300 }
                }}
                className="group"
              >
                <div className="relative">
                  {/* Glow Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${level.gradient} rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500 ${level.glowColor}`} />
                  
                  {/* Glassmorphism Card */}
                  <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-10 hover:border-white/20 transition-all duration-500 cursor-pointer"
                       onClick={() => handleLevelSelect(level.id)}>
                    {/* Icon Container */}
                    <div className="flex items-center justify-center mb-8">
                      <div className={`w-20 h-20 bg-gradient-to-br ${level.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                        <level.icon className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="text-center">
                      <h3 className="text-3xl font-bold text-white mb-4">
                        {level.title}
                      </h3>
                      <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                        {level.description}
                      </p>
                      
                      {/* Modern Outline Button */}
                      <button className={`group/btn relative px-8 py-4 rounded-xl border-2 border-white/20 text-white font-medium transition-all duration-300 hover:border-white/40 hover:bg-white/10 overflow-hidden`}>
                        <span className="relative z-10 flex items-center justify-center">
                          Continue
                          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                        </span>
                        {/* Hover Fill Effect */}
                        <div className={`absolute inset-0 bg-gradient-to-r ${level.gradient} opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300`} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Progress Section */}
          <motion.div 
            variants={itemVariants}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-white/5 backdrop-blur-lg rounded-full border border-white/10">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">2</span>
                </div>
                <span className="text-gray-300 font-medium">
                  Step 2 of 5 - Your education level helps us provide better recommendations
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Level
