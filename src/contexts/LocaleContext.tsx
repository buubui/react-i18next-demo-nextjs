'use client'

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useSearchParams } from 'next/navigation'

export type Locale = 'en' | 'ja'
export type DetectionSource = 'url' | 'localStorage' | 'api' | 'default'

interface LocaleContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  detectionSource: DetectionSource
  isLoading: boolean
  error: string | null
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined)

const SUPPORTED_LOCALES: Locale[] = ['en', 'ja']
const DEFAULT_LOCALE: Locale = 'en'
const LOCALE_PARAM = 'wv_locale'
const STORAGE_KEY = 'timecard_locale'

async function fetchUserLocale(): Promise<Locale> {
  await new Promise(resolve => setTimeout(resolve, 500))
  
  const mockUserLocales = ['en', 'ja', 'fr', 'de']
  const randomLocale = mockUserLocales[Math.floor(Math.random() * mockUserLocales.length)]
  
  return SUPPORTED_LOCALES.includes(randomLocale as Locale) 
    ? randomLocale as Locale 
    : DEFAULT_LOCALE
}

function isValidLocale(locale: string | null): locale is Locale {
  return locale !== null && SUPPORTED_LOCALES.includes(locale as Locale)
}

interface LocaleProviderProps {
  children: ReactNode
}

export function LocaleProvider({ children }: LocaleProviderProps) {
  const searchParams = useSearchParams()
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE)
  const [detectionSource, setDetectionSource] = useState<DetectionSource>('default')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem(STORAGE_KEY, newLocale)
  }

  useEffect(() => {
    const detectLocale = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const urlLocale = searchParams.get(LOCALE_PARAM)
        if (isValidLocale(urlLocale)) {
          setLocaleState(urlLocale)
          setDetectionSource('url')
          setIsLoading(false)
          return
        }

        const storedLocale = localStorage.getItem(STORAGE_KEY)
        if (isValidLocale(storedLocale)) {
          setLocaleState(storedLocale)
          setDetectionSource('localStorage')
          setIsLoading(false)
          return
        }

        const apiLocale = await fetchUserLocale()
        setLocaleState(apiLocale)
        setDetectionSource('api')
        localStorage.setItem(STORAGE_KEY, apiLocale)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to detect locale')
        setLocaleState(DEFAULT_LOCALE)
        setDetectionSource('default')
      } finally {
        setIsLoading(false)
      }
    }

    detectLocale()
  }, [searchParams])

  const value: LocaleContextType = {
    locale,
    setLocale,
    detectionSource,
    isLoading,
    error
  }

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale(): LocaleContextType {
  const context = useContext(LocaleContext)
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return context
}