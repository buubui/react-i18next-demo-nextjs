import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import Backend from 'i18next-resources-to-backend'

const SUPPORTED_LOCALES = ['en', 'ja'] as const
const DEFAULT_LOCALE = 'en'

i18n
  .use(Backend((language: string, namespace: string) => 
    import(`../../public/locales/${language}/${namespace}.json`)
  ))
  .use(initReactI18next)
  .init({
    lng: DEFAULT_LOCALE,
    fallbackLng: DEFAULT_LOCALE,
    supportedLngs: SUPPORTED_LOCALES,
    
    ns: ['common'],
    defaultNS: 'common',
    
    interpolation: {
      escapeValue: false,
    },
    
    react: {
      useSuspense: false,
    },
    
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
  })

export default i18n