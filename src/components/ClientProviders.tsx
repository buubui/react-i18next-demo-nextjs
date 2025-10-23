'use client'

import { ReactNode, useEffect, useState } from 'react'
import { I18nextProvider } from 'react-i18next'
import { createInstance } from 'i18next'
import { initReactI18next } from 'react-i18next'
import { type Locale, SUPPORTED_LOCALES, DEFAULT_LOCALE, LOCALE_PARAM } from '@/lib/i18n-server'

interface ClientProvidersProps {
  children: ReactNode
  initialLocale: Locale
}

async function createClientI18nInstance(locale: Locale) {
  const i18nInstance = createInstance()

  const resource = await import(`../locales/${locale}/common.json`)
  const translations = resource.default || resource

  await i18nInstance
    .use(initReactI18next)
    .init({
      lng: locale,
      fallbackLng: DEFAULT_LOCALE,
      supportedLngs: [...SUPPORTED_LOCALES],
      defaultNS: 'common',
      ns: ['common'],
      resources: {
        [locale]: {
          common: translations
        }
      },
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false,
      },
    })

  return i18nInstance
}

export default function ClientProviders({ children, initialLocale }: ClientProvidersProps) {
  const [i18nInstance, setI18nInstance] = useState<any>(null)
  const [currentLocale, setCurrentLocale] = useState<Locale>(initialLocale)
  
  useEffect(() => {
    createClientI18nInstance(initialLocale).then(setI18nInstance)
  }, [initialLocale])

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const urlLocale = urlParams.get(LOCALE_PARAM)
    
    if (urlLocale && SUPPORTED_LOCALES.includes(urlLocale as Locale) && urlLocale !== currentLocale) {
      setCurrentLocale(urlLocale as Locale)
      createClientI18nInstance(urlLocale as Locale).then(instance => {
        setI18nInstance(instance)
      })
    }
  }, [currentLocale])

  useEffect(() => {
    const handlePopState = () => {
      const urlParams = new URLSearchParams(window.location.search)
      const urlLocale = urlParams.get(LOCALE_PARAM)
      
      if (urlLocale && SUPPORTED_LOCALES.includes(urlLocale as Locale) && urlLocale !== currentLocale) {
        setCurrentLocale(urlLocale as Locale)
        createClientI18nInstance(urlLocale as Locale).then(setI18nInstance)
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [currentLocale])

  if (!i18nInstance) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading translations...</p>
        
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

  return (
    <I18nextProvider i18n={i18nInstance}>
      {children}
    </I18nextProvider>
  )
}