import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { ArrowRight, User, Calendar, Phone, Mail, MapPin, GraduationCap, BookOpen, Globe } from 'lucide-react'

interface PersonalDetails {
  fullName: string
  gender: string
  dateOfBirth: string
  mobileNumber: string
  email: string
  currentLocation: string
  state: string
  country: string
  educationLevel: string
  currentCourse: string
  schoolCollegeName: string
  preferredCareerLocation: string
  preferredLanguage: string
}

const Onboarding: React.FC = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<PersonalDetails>({
    fullName: '',
    gender: '',
    dateOfBirth: '',
    mobileNumber: '',
    email: '',
    currentLocation: '',
    state: '',
    country: '',
    educationLevel: '',
    currentCourse: '',
    schoolCollegeName: '',
    preferredCareerLocation: '',
    preferredLanguage: 'en'
  })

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

  const handleInputChange = (field: keyof PersonalDetails, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Save to localStorage for now, will be saved to Firebase later
    localStorage.setItem('onboardingData', JSON.stringify(formData))
    navigate('/assessment')
  }

  const educationLevels = [
    '10th', '12th', 'Diploma', 'UG', 'PG'
  ]

  const genders = ['Male', 'Female', 'Other', 'Prefer not to say']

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

      {/* Progress Stepper */}
      <div className="sticky top-0 z-50 backdrop-blur-xl" style={{
        background: 'rgba(0,0,0,0.2)',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= 1 ? 'text-white' : 'text-gray-400'
                }`} style={{
                  background: currentStep >= 1 ? 'linear-gradient(90deg, #7c3aed, #4f46e5)' : 'rgba(255,255,255,0.1)'
                }}>
                  1
                </div>
                <span className={`text-sm font-medium ${
                  currentStep >= 1 ? 'text-white' : 'text-gray-400'
                }`}>Personal Details</span>
              </div>
              <div className="w-16 h-px" style={{ background: 'rgba(255,255,255,0.1)' }}></div>
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= 2 ? 'text-white' : 'text-gray-400'
                }`} style={{
                  background: currentStep >= 2 ? 'linear-gradient(90deg, #7c3aed, #4f46e5)' : 'rgba(255,255,255,0.1)'
                }}>
                  2
                </div>
                <span className={`text-sm font-medium ${
                  currentStep >= 2 ? 'text-white' : 'text-gray-400'
                }`}>Education Details</span>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => navigate('/')}
            >
              Back to Home
            </Button>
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
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Header */}
                <div className="text-center mb-8">
                  <h1 className="text-4xl font-bold text-white mb-4">
                    Welcome to VisionVault
                  </h1>
                  <p className="text-xl" style={{ color: '#c9c9d4' }}>
                    Let's get to know you better
                  </p>
                  <p className="text-sm mt-2" style={{ color: '#9ca3af' }}>
                    Step 1 of 2: Personal Information
                  </p>
                </div>

                {/* Personal Details Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          outline: '2px solid rgba(124,58,237,0.5)'
                        }}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>

                  {/* Gender */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Gender
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) => handleInputChange('gender', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 backdrop-blur-sm"
                      style={{
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        outline: '2px solid rgba(124,58,237,0.5)'
                      }}
                      required
                    >
                      <option value="" className="bg-gray-800">Select gender</option>
                      {genders.map(gender => (
                        <option key={gender} value={gender} className="bg-gray-800">{gender}</option>
                      ))}
                    </select>
                  </div>

                  {/* Date of Birth */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Date of Birth
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 backdrop-blur-sm"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          outline: '2px solid rgba(124,58,237,0.5)'
                        }}
                        required
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Mobile Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        value={formData.mobileNumber}
                        onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          outline: '2px solid rgba(124,58,237,0.5)'
                        }}
                        placeholder="Enter your mobile number"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          outline: '2px solid rgba(124,58,237,0.5)'
                        }}
                        placeholder="Enter your email address"
                        required
                      />
                    </div>
                  </div>

                  {/* Current Location */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Current Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={formData.currentLocation}
                        onChange={(e) => handleInputChange('currentLocation', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          outline: '2px solid rgba(124,58,237,0.5)'
                        }}
                        placeholder="Enter your current location"
                        required
                      />
                    </div>
                  </div>

                  {/* State */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      State
                    </label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm"
                      style={{
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        outline: '2px solid rgba(124,58,237,0.5)'
                      }}
                      placeholder="Enter your state"
                      required
                    />
                  </div>

                  {/* Country */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Country
                    </label>
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm"
                      style={{
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        outline: '2px solid rgba(124,58,237,0.5)'
                      }}
                      placeholder="Enter your country"
                      required
                    />
                  </div>

                  {/* Education Level */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Current Education Level
                    </label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        value={formData.educationLevel}
                        onChange={(e) => handleInputChange('educationLevel', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 backdrop-blur-sm appearance-none"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          outline: '2px solid rgba(124,58,237,0.5)'
                        }}
                        required
                      >
                        <option value="" className="bg-gray-800">Select education level</option>
                        {educationLevels.map(level => (
                          <option key={level} value={level} className="bg-gray-800">{level}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Current Course/Stream */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Current Course / Stream
                    </label>
                    <div className="relative">
                      <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={formData.currentCourse}
                        onChange={(e) => handleInputChange('currentCourse', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          outline: '2px solid rgba(124,58,237,0.5)'
                        }}
                        placeholder="Enter your current course or stream"
                        required
                      />
                    </div>
                  </div>

                  {/* School/College Name */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      School / College Name
                    </label>
                    <input
                      type="text"
                      value={formData.schoolCollegeName}
                      onChange={(e) => handleInputChange('schoolCollegeName', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm"
                      style={{
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        outline: '2px solid rgba(124,58,237,0.5)'
                      }}
                      placeholder="Enter your school or college name"
                      required
                    />
                  </div>

                  {/* Preferred Career Location */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Preferred Career Location
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={formData.preferredCareerLocation}
                        onChange={(e) => handleInputChange('preferredCareerLocation', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 backdrop-blur-sm"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          outline: '2px solid rgba(124,58,237,0.5)'
                        }}
                        placeholder="Preferred location for career"
                        required
                      />
                    </div>
                  </div>

                  {/* Preferred Language */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium" style={{ color: '#c9c9d4' }}>
                      Preferred Language
                    </label>
                    <select
                      value={formData.preferredLanguage}
                      onChange={(e) => handleInputChange('preferredLanguage', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 backdrop-blur-sm appearance-none"
                      style={{
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        outline: '2px solid rgba(124,58,237,0.5)'
                      }}
                      required
                    >
                      <option value="en" className="bg-gray-800">English</option>
                      <option value="hi" className="bg-gray-800">हिन्दी</option>
                      <option value="kn" className="bg-gray-800">ಕನ್ನಡ</option>
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-center pt-8">
                  <Button
                    type="submit"
                    className="text-white border-0 px-8 py-4 text-lg shadow-lg"
                    style={{
                      background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                    }}
                  >
                    Continue to Education Details
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}

export default Onboarding
