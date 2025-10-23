'use client'

import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'next/navigation'

export default function Navigation() {
  const { t } = useTranslation()
  const searchParams = useSearchParams()
  
  const createLink = (path: string) => {
    const params = searchParams.toString()
    return params ? `${path}?${params}` : path
  }

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-links">
          <Link href={createLink('/')} className="nav-link">
            {t('nav.home')}
          </Link>
          <Link href={createLink('/about')} className="nav-link">
            {t('nav.about')}
          </Link>
        </div>
      </div>
      
      <style jsx>{`
        .navigation {
          background: #2c3e50;
          color: white;
          padding: 1rem 0;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        
        .nav-link {
          color: white;
          text-decoration: none;
          padding: 0.5rem 1rem;
          border-radius: 4px;
          transition: background-color 0.2s;
        }
        
        .nav-link:hover {
          background: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </nav>
  )
}