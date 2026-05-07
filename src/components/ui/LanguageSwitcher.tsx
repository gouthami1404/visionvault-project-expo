import React from 'react'
import { useTranslation } from 'react-i18next'
import { useUIStore } from '../../store/ui'
import { Button } from './Button'
import * as Select from '@radix-ui/react-select'

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation()
  const { language, setLanguage } = useUIStore()

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' }
  ]

  const handleLanguageChange = (newLanguage: string) => {
    i18n.changeLanguage(newLanguage)
    setLanguage(newLanguage as 'en' | 'hi' | 'kn')
  }

  return (
    <Select.Root value={language} onValueChange={handleLanguageChange}>
      <Select.Trigger asChild>
        <Button variant="outline" size="sm" className="flex items-center space-x-2">
          <span className="text-lg">
            {languages.find(lang => lang.code === language)?.flag}
          </span>
          <span className="hidden sm:inline">
            {languages.find(lang => lang.code === language)?.name}
          </span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </Button>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 p-1 min-w-[120px] z-50">
          <Select.Viewport>
            {languages.map((lang) => (
              <Select.Item
                key={lang.code}
                value={lang.code}
                className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer outline-none data-[highlighted]:bg-gray-100 dark:data-[highlighted]:bg-gray-700"
              >
                <Select.ItemText>
                  <span className="flex items-center space-x-2">
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </span>
                </Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}

export default LanguageSwitcher
