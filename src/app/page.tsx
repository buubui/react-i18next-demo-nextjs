import { detectLocale } from '@/lib/locale-detection'
import { getStaticTranslations } from '@/lib/translations'
import HomePageClient from '@/components/HomePageClient'

interface HomePageProps {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const searchParamsResolved = await searchParams
  const urlParams = new URLSearchParams()
  if (searchParamsResolved) {
    Object.entries(searchParamsResolved).forEach(([key, value]) => {
      if (typeof value === 'string') {
        urlParams.set(key, value)
      } else if (Array.isArray(value)) {
        urlParams.set(key, value[0])
      }
    })
  }

  const locale = await detectLocale(urlParams)
  const { t } = await getStaticTranslations(locale)

  return (
    <HomePageClient locale={locale}>
      <h1>{t('home.title')}</h1>
      <p className="subtitle">{t('home.subtitle')}</p>
      <p className="description">{t('home.description')}</p>
      
      <div className="info-section">
        <h2>{t('home.features.title')}</h2>
        <ul className="features-list">
          <li>{t('home.features.urlParams')}</li>
          <li>{t('home.features.context')}</li>
          <li>{t('home.features.persistence')}</li>
          <li>{t('home.features.mockApi')}</li>
          <li>{t('home.features.fallback')}</li>
        </ul>
      </div>

      <div className="locale-info">
        <div className="info-card">
          <h3>{t('home.currentLocale')}</h3>
        </div>
        <div className="info-card">
          <h3>{t('home.detectionSource')}</h3>
        </div>
      </div>

      <div className="demo-section">
        <h2>{t('language.switcher')}</h2>
      </div>

      <div className="pluralization-demo">
        <h3>Pluralization Demo</h3>
      </div>
    </HomePageClient>
  )
}