'use client'

import { useEffect, ReactNode } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { useTranslation } from 'react-i18next'
import '@/lib/i18n'

interface I18nProviderProps {
  children: ReactNode
}

export default function I18nProvider({ children }: I18nProviderProps) {
  const { locale, isLoading } = useLocale()
  const { i18n } = useTranslation()

  useEffect(() => {
    if (!isLoading && i18n.language !== locale) {
      i18n.changeLanguage(locale)
    }
  }, [locale, isLoading, i18n])

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Detecting locale...</p>
        
        <style jsx>{`
          .loading-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
            gap: 1rem;
          }
          
          .loading-spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #f3f3f3;
            border-top: 4px solid #007bff;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  return <>{children}</>
}