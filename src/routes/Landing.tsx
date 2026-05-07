import React from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import LanguageSwitcher from '../components/ui/LanguageSwitcher'
import ThemeToggle from '../components/ui/ThemeToggle'
import { ArrowRight, Brain, GraduationCap, Users, TrendingUp, Award, Target, Zap, Globe } from 'lucide-react'

const Landing: React.FC = () => {
  const navigate = useNavigate()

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 20
      }
    }
  }

  const floatingVariants = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #0b1020 0%, #121a35 25%, #1a1040 55%, #24124d 100%)'
    }}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="absolute top-20 left-10 w-72 h-72 rounded-full filter blur-3xl opacity-20"
          style={{ 
            background: 'radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 70%)'
          }}
        />
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="absolute top-40 right-10 w-96 h-96 rounded-full filter blur-3xl opacity-25"
          style={{ 
            background: 'radial-gradient(circle, rgba(79,70,229,0.3) 0%, transparent 70%)',
            animationDelay: '1s'
          }}
        />
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="absolute bottom-20 left-1/4 w-80 h-80 rounded-full filter blur-3xl opacity-20"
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

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl" style={{
        background: 'rgba(0,0,0,0.2)',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
                background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
              }}>
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">
                VisionVault
              </span>
            </motion.div>
            
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <ThemeToggle />
              <Button 
                variant="outline" 
                size="sm" 
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => {
                  console.log('Sign In button clicked')
                  navigate('/login')
                }}
              >
                Sign In
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex items-center justify-center min-h-screen px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-6xl mx-auto"
        >
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-8xl font-bold mb-6 text-white"
          >
            <span style={{
              background: 'linear-gradient(90deg, #7c3aed, #4f46e5)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              AI-Powered Career
            </span>
            <br />
            <span style={{
              background: 'linear-gradient(90deg, #4f46e5, #7c3aed)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Guidance Platform
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-2xl md:text-3xl mb-4" style={{ color: '#c9c9d4' }}>
            AI-Powered Personalized Career & Education Guidance
          </motion.p>

          <motion.p variants={itemVariants} className="text-lg mb-12 max-w-3xl mx-auto" style={{ color: '#9ca3af' }}>
            Discover career paths, colleges, scholarships, roadmaps, aptitude insights, and future opportunities tailored for you.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-white border-0 px-8 py-4 text-lg" 
              style={{
                background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
              }}
              onClick={() => {
                console.log('Get Started button clicked')
                navigate('/onboarding')
              }}
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg"
              onClick={() => {
                console.log('Explore Careers button clicked')
                navigate('/recommendations')
              }}
            >
              Explore Careers
              <Globe className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Role Selection Section */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Choose Your Journey
            </h2>
            <p className="text-xl" style={{ color: '#c9c9d4' }}>
              Start your personalized career guidance experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Student Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="group relative rounded-3xl p-8 border transition-all duration-300" style={{
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(18px)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
              }}>
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
                  background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)'
                }} />
                
                <div className="relative z-10">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{
                    background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                  }}>
                    <GraduationCap className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4">Student</h3>
                  <p className="mb-6" style={{ color: '#9ca3af' }}>
                    Explore career paths, colleges, exams, scholarships, and AI recommendations tailored to your interests and aptitude.
                  </p>
                  
                  <Link to="/login">
                    <Button className="w-full text-white border-0" style={{
                      background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                    }}>
                      Start Journey
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Parent Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="group relative rounded-3xl p-8 border transition-all duration-300" style={{
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(18px)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
              }}>
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
                  background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)'
                }} />
                
                <div className="relative z-10">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{
                    background: 'linear-gradient(90deg, #8b5cf6, #4f46e5)'
                  }}>
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4">Parent</h3>
                  <p className="mb-6" style={{ color: '#9ca3af' }}>
                    Track and support your child's educational and career journey with insights and recommendations for their future success.
                  </p>
                  
                  <Link to="/parent/login">
                    <Button className="w-full text-white border-0" style={{
                      background: 'linear-gradient(90deg, #8b5cf6, #4f46e5)'
                    }}>
                      Guide Child
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-xl" style={{ color: '#c9c9d4' }}>
              Everything you need for successful career guidance
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: "AI Career Guidance", desc: "Get personalized career recommendations based on your interests and skills" },
              { icon: Target, title: "Aptitude Analysis", desc: "Discover your strengths and areas for improvement" },
              { icon: TrendingUp, title: "Personalized Roadmaps", desc: "Step-by-step guidance to reach your career goals" },
              { icon: GraduationCap, title: "College Recommendations", desc: "Find the best colleges matching your profile" },
              { icon: Award, title: "Scholarship Finder", desc: "Discover scholarships you're eligible for" },
              { icon: Zap, title: "Future Skills Insights", desc: "Learn skills that will be in demand" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="group rounded-2xl p-6 border transition-all duration-300" style={{
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(18px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.35)'
                }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300" style={{
                    background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                  }}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm" style={{ color: '#9ca3af' }}>{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl" style={{ color: '#c9c9d4' }}>
              Simple steps to get started
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Create Profile", desc: "Sign up and tell us about your interests and goals" },
              { step: "02", title: "Take Assessment", desc: "Complete our comprehensive aptitude and interest test" },
              { step: "03", title: "Get Guidance", desc: "Receive personalized recommendations and roadmaps" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{
                  background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                }}>
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm" style={{ color: '#9ca3af' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12" style={{
        borderTop: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Brain className="w-6 h-6" style={{ color: '#7c3aed' }} />
              <span className="text-xl font-bold text-white">
                VisionVault
              </span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm" style={{ color: '#9ca3af' }}>
              <span>&copy; 2024 VisionVault. All rights reserved.</span>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
