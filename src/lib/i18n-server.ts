import { createInstance, i18n } from 'i18next'
import { initReactI18next } from 'react-i18next/initReactI18next'

export const SUPPORTED_LOCALES = ['en', 'ja'] as const
export const DEFAULT_LOCALE = 'en' as const
export const LOCALE_PARAM = 'wv_locale'

export type Locale = typeof SUPPORTED_LOCALES[number]

async function getTranslationResources(locale: Locale, namespace: string = 'common') {
  try {
    const resource = await import(`../locales/${locale}/${namespace}.json`)
    return resource.default || resource
  } catch (error) {
    console.warn(`Failed to load translation for ${locale}/${namespace}:`, error)
    return {}
  }
}

export async function createI18nServerInstance(
  locale: Locale = DEFAULT_LOCALE,
  namespaces: string[] = ['common']
): Promise<i18n> {
  const i18nInstance = createInstance()
  
  const resources: Record<string, Record<string, any>> = {}
  
  for (const ns of namespaces) {
    const translations = await getTranslationResources(locale, ns)
    if (!resources[locale]) {
      resources[locale] = {}
    }
    resources[locale][ns] = translations
  }

  await i18nInstance
    .use(initReactI18next)
    .init({
      lng: locale,
      fallbackLng: DEFAULT_LOCALE,
      supportedLngs: [...SUPPORTED_LOCALES],
      defaultNS: 'common',
      ns: namespaces,
      resources,
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false,
      },
    })

  return i18nInstance
}

export function isValidLocale(locale: string | null | undefined): locale is Locale {
  return locale !== null && locale !== undefined && SUPPORTED_LOCALES.includes(locale as Locale)
}