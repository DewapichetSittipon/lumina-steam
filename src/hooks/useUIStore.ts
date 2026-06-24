import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useUIStore } from '@/stores/uiStore'

export const useLanguageToggle = () => {
  const { language, setLanguage } = useUIStore()
  const { i18n } = useTranslation()

  useEffect(() => {
    i18n.changeLanguage(language)
  }, [language, i18n])

  const toggle = () => setLanguage(language === 'th' ? 'en' : 'th')

  return { language, toggle }
}

export { useUIStore }
