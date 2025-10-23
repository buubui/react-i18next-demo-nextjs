import './globals.css'
import type { Metadata } from 'next'
import { Suspense } from 'react'
import { detectLocale } from '@/lib/locale-detection'
import { getStaticTranslations } from '@/lib/translations'
import Navigation from '@/components/Navigation'
import ClientProviders from '@/components/ClientProviders'

export const metadata: Metadata = {
  title: 'React i18next Demo',
  description: 'URL Parameter-based Locale Detection with react-i18next',
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default async function RootLayout({
  children,
}: RootLayoutProps) {
  const locale = await detectLocale()
  const { t } = await getStaticTranslations(locale)

  return (
    <html lang={locale}>
      <body>
        <Suspense fallback={<div>Loading...</div>}>
          <ClientProviders initialLocale={locale}>
            <div className="app">
              <Navigation />
              <main className="main">
                {children}
              </main>
            </div>
          </ClientProviders>
        </Suspense>
      </body>
    </html>
  )
}