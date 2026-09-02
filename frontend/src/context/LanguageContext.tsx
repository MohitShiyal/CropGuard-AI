import React, { createContext, useContext, useState, useEffect } from 'react'
import { Language, translate } from '@/lib/translations'

interface LanguageContextType {
  currentLang: Language
  setLanguage: (lang: Language) => void
  t: (key: string, fallback?: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const STORAGE_KEY = 'cropguard_lang'

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLang, setCurrentLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en'
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'en' || saved === 'hi' || saved === 'mr') {
        return saved
      }
      return 'en'
    } catch {
      return 'en'
    }
  })

  const setLanguage = (lang: Language) => {
    setCurrentLangState(lang)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch (e) {
      console.warn('Could not persist language to localStorage', e)
    }
  }

  const t = (key: string, fallback?: string) => {
    return translate(key, currentLang, fallback)
  }

  return (
    <LanguageContext.Provider value={{ currentLang, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
