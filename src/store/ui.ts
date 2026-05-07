import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UIState {
  // Theme
  isDarkMode: boolean
  
  // Language
  language: 'en' | 'hi' | 'kn'
  
  // Offline mode
  isOfflineMode: boolean
  
  // UI state
  sidebarOpen: boolean
  notifications: boolean
  
  // Actions
  toggleDarkMode: () => void
  setLanguage: (language: 'en' | 'hi' | 'kn') => void
  toggleOfflineMode: () => void
  setSidebarOpen: (open: boolean) => void
  toggleNotifications: () => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      // Initial state
      isDarkMode: false,
      language: 'en',
      isOfflineMode: false,
      sidebarOpen: false,
      notifications: true,
      
      // Actions
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      setLanguage: (language) => set({ language }),
      toggleOfflineMode: () => set((state) => ({ isOfflineMode: !state.isOfflineMode })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleNotifications: () => set((state) => ({ notifications: !state.notifications }))
    }),
    {
      name: 'ui-store',
      partialize: (state) => ({
        isDarkMode: state.isDarkMode,
        language: state.language,
        isOfflineMode: state.isOfflineMode,
        notifications: state.notifications
      })
    }
  )
)
