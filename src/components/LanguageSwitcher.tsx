'use client'

import { useTranslation } from 'react-i18next'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { SUPPORTED_LOCALES, LOCALE_PARAM, type Locale } from '@/lib/i18n-server'

const LOCALE_LABELS = {
  en: 'English',
  ja: '日本語'
}

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const currentLocale = i18n.language as Locale

  const handleLocaleChange = (newLocale: Locale) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set(LOCALE_PARAM, newLocale)
    
    const newUrl = `${pathname}?${params.toString()}`
    router.push(newUrl)
  }

  return (
    <div className="language-switcher">
      <label className="switcher-label">
        {t('language.switcher')}:
      </label>
      <div className="switcher-buttons">
        {Object.entries(LOCALE_LABELS).map(([code, label]) => (
          <button
            key={code}
            onClick={() => handleLocaleChange(code as Locale)}
            className={`switcher-button ${currentLocale === code ? 'active' : ''}`}
            disabled={currentLocale === code}
          >
            {label}
            {currentLocale === code && (
              <span className="current-indicator"> ({t('language.current')})</span>
            )}
          </button>
        ))}
      </div>
      
      <style jsx>{`
        .language-switcher {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: 1rem;
          background: #f5f5f5;
          border-radius: 8px;
          border: 1px solid #ddd;
        }
        
        .switcher-label {
          font-weight: bold;
          font-size: 0.9rem;
          color: #333;
        }
        
        .switcher-buttons {
          display: flex;
          gap: 0.5rem;
        }
        
        .switcher-button {
          padding: 0.5rem 1rem;
          border: 1px solid #ccc;
          background: white;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .switcher-button:hover:not(:disabled) {
          background: #e9e9e9;
          border-color: #999;
        }
        
        .switcher-button.active {
          background: #007bff;
          color: white;
          border-color: #0056b3;
          cursor: default;
        }
        
        .current-indicator {
          font-size: 0.8rem;
          opacity: 0.8;
        }
      `}</style>
    </div>
  )
}