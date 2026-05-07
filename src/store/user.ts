import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserProfile, InterestOption, Course, Exam } from '../types'

interface UserState {
  // User profile
  user: UserProfile | null
  isAuthenticated: boolean
  isLoading: boolean
  
  // Quiz flow state
  educationLevel: '10th' | '12th' | 'UG' | 'PG' | null
  selectedInterests: string[]
  selectedCourses: string[]
  selectedExams: string[]
  currentQuizStep: number
  
  // Recommendations
  recommendations: any[]
  
  // Actions
  setUser: (user: UserProfile | null) => void
  setAuthenticated: (isAuthenticated: boolean) => void
  setLoading: (isLoading: boolean) => void
  
  // Quiz actions
  setEducationLevel: (level: '10th' | '12th' | 'UG' | 'PG') => void
  setSelectedInterests: (interests: string[]) => void
  setSelectedCourses: (courses: string[]) => void
  setSelectedExams: (exams: string[]) => void
  setCurrentQuizStep: (step: number) => void
  
  // Recommendation actions
  setRecommendations: (recommendations: any[]) => void
  
  // Reset quiz state
  resetQuizState: () => void
  
  // Logout
  logout: () => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isLoading: false,
      
      educationLevel: null,
      selectedInterests: [],
      selectedCourses: [],
      selectedExams: [],
      currentQuizStep: 0,
      
      recommendations: [],
      
      // Actions
      setUser: (user) => set({ user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setLoading: (isLoading) => set({ isLoading }),
      
      setEducationLevel: (level) => set({ educationLevel: level }),
      setSelectedInterests: (interests) => set({ selectedInterests: interests }),
      setSelectedCourses: (courses) => set({ selectedCourses: courses }),
      setSelectedExams: (exams) => set({ selectedExams: exams }),
      setCurrentQuizStep: (step) => set({ currentQuizStep: step }),
      
      setRecommendations: (recommendations) => set({ recommendations }),
      
      resetQuizState: () => set({
        educationLevel: null,
        selectedInterests: [],
        selectedCourses: [],
        selectedExams: [],
        currentQuizStep: 0,
        recommendations: []
      }),
      
      logout: () => set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        educationLevel: null,
        selectedInterests: [],
        selectedCourses: [],
        selectedExams: [],
        currentQuizStep: 0,
        recommendations: []
      })
    }),
    {
      name: 'user-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        educationLevel: state.educationLevel,
        selectedInterests: state.selectedInterests,
        selectedCourses: state.selectedCourses,
        selectedExams: state.selectedExams,
        currentQuizStep: state.currentQuizStep,
        recommendations: state.recommendations
      })
    }
  )
)
