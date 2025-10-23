import { detectLocale } from '@/lib/locale-detection'
import { getStaticTranslations } from '@/lib/translations'
import AboutPageClient from '@/components/AboutPageClient'

interface AboutPageProps {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function AboutPage({ searchParams }: AboutPageProps) {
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
    <AboutPageClient>
      <h1>{t('about.title')}</h1>
      <p className="description">{t('about.description')}</p>

      <section className="approach-section">
        <h2>{t('about.approach.title')}</h2>
        <div className="approach-grid">
          <div className="approach-card">
            <h3>URL Parameters</h3>
            <p>{t('about.approach.parameters')}</p>
          </div>
          <div className="approach-card">
            <h3>React Context</h3>
            <p>{t('about.approach.context')}</p>
          </div>
          <div className="approach-card">
            <h3>Local Storage</h3>
            <p>{t('about.approach.storage')}</p>
          </div>
          <div className="approach-card">
            <h3>API Integration</h3>
            <p>{t('about.approach.api')}</p>
          </div>
        </div>
      </section>

      <section className="examples-section">
        <h2>{t('about.examples.title')}</h2>
        <div className="examples-list">
          <div className="example-item">
            <h4>No Locale Specified</h4>
            <p className="example-description">{t('about.examples.withoutLocale')}</p>
            <code>/page → API detection → use detected locale</code>
          </div>
          <div className="example-item">
            <h4>Locale Parameter Present</h4>
            <p className="example-description">{t('about.examples.withLocale')}</p>
            <code>/page?wv_locale=en → use 'en'</code>
          </div>
          <div className="example-item">
            <h4>Unsupported Locale</h4>
            <p className="example-description">{t('about.examples.unsupported')}</p>
            <code>/page?wv_locale=es → API fallback → use supported locale</code>
          </div>
        </div>
      </section>
    </AboutPageClient>
  )
}