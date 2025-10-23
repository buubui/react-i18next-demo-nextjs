import { headers } from 'next/headers'
import { SUPPORTED_LOCALES, DEFAULT_LOCALE, LOCALE_PARAM, isValidLocale, type Locale } from './i18n-server'

export async function detectLocaleFromURL(searchParams?: URLSearchParams | null): Promise<Locale> {
  if (searchParams) {
    const urlLocale = searchParams.get(LOCALE_PARAM)
    if (isValidLocale(urlLocale)) {
      return urlLocale
    }
  }
  
  return DEFAULT_LOCALE
}

export async function detectLocaleFromHeaders(): Promise<Locale> {
  try {
    const headersList = await headers()
    const acceptLanguage = headersList.get('accept-language')
    
    if (acceptLanguage) {
      const languages = acceptLanguage
        .split(',')
        .map(lang => lang.split(';')[0].trim().toLowerCase())
      
      for (const lang of languages) {
        const shortLang = lang.split('-')[0]
        if (isValidLocale(shortLang)) {
          return shortLang
        }
      }
    }
  } catch (error) {
    console.warn('Failed to detect locale from headers:', error)
  }
  
  return DEFAULT_LOCALE
}

export async function detectLocale(searchParams?: URLSearchParams | null): Promise<Locale> {
  const urlLocale = await detectLocaleFromURL(searchParams)
  if (urlLocale !== DEFAULT_LOCALE) {
    return urlLocale
  }
  
  return await detectLocaleFromHeaders()
}