import { createI18nServerInstance, type Locale } from './i18n-server'

export async function getTranslations(locale: Locale, namespace: string = 'common') {
  const i18n = await createI18nServerInstance(locale, [namespace])
  
  const t = (key: string, options?: any): string => {
    const result = i18n.t(key, options)
    return typeof result === 'string' ? result : String(result)
  }
  
  return { t, locale, i18n }
}

export async function getStaticTranslations(locale: Locale) {
  return await getTranslations(locale, 'common')
}