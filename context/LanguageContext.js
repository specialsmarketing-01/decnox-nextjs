'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { translations } from '@/lib/translations'

const LanguageContext = createContext({
  language: 'de',
  setLanguage: () => {},
  t: (key) => key,
})

function getNestedValue(obj, path) {
  return path.split('.').reduce((current, key) => current?.[key], obj)
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('de')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const stored = typeof window !== 'undefined' && localStorage.getItem('decnox-language')
    if (stored && (stored === 'en' || stored === 'de')) {
      setLanguageState(stored)
    }
    setMounted(true)
  }, [])

  const setLanguage = (lang) => {
    setLanguageState(lang)
    if (typeof window !== 'undefined') {
      localStorage.setItem('decnox-language', lang)
      document.documentElement.lang = lang
    }
  }

  useEffect(() => {
    if (mounted && typeof document !== 'undefined') {
      document.documentElement.lang = language
    }
  }, [language, mounted])

  const t = (key) => {
    const value = getNestedValue(translations[language], key)
    return value ?? key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, mounted }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
