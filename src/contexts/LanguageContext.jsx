import { createContext, useContext, useState, useCallback } from 'react'
import { translations } from '../utils/translations'
import { SUPPORTED_LANGUAGES, STORAGE_KEY } from '../utils/constants'

const LanguageContext = createContext(null)

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      return saved
    }
  } catch {
    // localStorage may be unavailable
  }

  // Detect browser language
  try {
    const browserLang = navigator.language?.slice(0, 2)
    if (browserLang === 'ru') return 'ru'
    if (browserLang === 'uk') return 'ua'
    if (browserLang === 'zh') return 'zh'
  } catch {
    // navigator may be unavailable
  }

  return 'en'
}

function mergeTranslations(base, override) {
  if (Array.isArray(base)) {
    return Array.isArray(override) ? override : base
  }

  if (typeof base !== 'object' || base === null) {
    return override ?? base
  }

  const merged = { ...base }
  if (!override || typeof override !== 'object') {
    return merged
  }

  Object.keys(override).forEach((key) => {
    merged[key] = mergeTranslations(base[key], override[key])
  })

  return merged
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)

  const setLanguage = useCallback((lang) => {
    if (SUPPORTED_LANGUAGES.includes(lang)) {
      setLanguageState(lang)
      try {
        localStorage.setItem(STORAGE_KEY, lang)
      } catch {
        // localStorage may be unavailable
      }
    }
  }, [])

  const t = mergeTranslations(translations.en, translations[language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

