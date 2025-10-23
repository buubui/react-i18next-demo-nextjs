'use client'

import { ReactNode } from 'react'
import LanguageSwitcher from './LanguageSwitcher'

interface HomePageClientProps {
  children: ReactNode
  locale: string
}

export default function HomePageClient({ children, locale }: HomePageClientProps) {
  return (
    <div className="page">
      <div className="hero">
        {children}
      </div>

      <div className="content">
        <div className="info-section">
          <div className="locale-info">
            <div className="info-card">
              <p className="locale-value">{locale.toUpperCase()}</p>
            </div>
            <div className="info-card">
              <p className="source-value">URL Parameter</p>
            </div>
          </div>
        </div>

        <div className="demo-section">
          <LanguageSwitcher />
        </div>

        <div className="pluralization-demo">
          <div className="pluralization-examples">
            <p>1 item</p>
            <p>5 items</p>
            <p>0 items</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .page {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .hero {
          text-align: center;
          margin-bottom: 3rem;
        }

        .hero h1 {
          font-size: 2.5rem;
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .hero .subtitle {
          font-size: 1.3rem;
          color: #34495e;
          margin-bottom: 1rem;
        }

        .hero .description {
          font-size: 1.1rem;
          color: #666;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .content {
          display: grid;
          gap: 2rem;
        }

        .info-section h2 {
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .features-list {
          list-style: none;
          padding: 0;
        }

        .features-list li {
          padding: 0.5rem 0;
          border-bottom: 1px solid #eee;
          position: relative;
          padding-left: 1.5rem;
        }

        .features-list li:before {
          content: "✓";
          color: #27ae60;
          font-weight: bold;
          position: absolute;
          left: 0;
        }

        .locale-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .info-card {
          background: #f8f9fa;
          padding: 1.5rem;
          border-radius: 8px;
          border: 1px solid #dee2e6;
          text-align: center;
        }

        .info-card h3 {
          margin: 0 0 1rem 0;
          color: #495057;
          font-size: 1rem;
        }

        .locale-value {
          font-size: 2rem;
          font-weight: bold;
          color: #007bff;
          margin: 0;
        }

        .source-value {
          font-size: 1.2rem;
          font-weight: 600;
          color: #28a745;
          margin: 0;
        }

        .demo-section h2 {
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .pluralization-demo {
          background: #f8f9fa;
          padding: 1.5rem;
          border-radius: 8px;
          border: 1px solid #dee2e6;
        }

        .pluralization-demo h3 {
          margin: 0 0 1rem 0;
          color: #495057;
        }

        .pluralization-examples {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .pluralization-examples p {
          margin: 0;
          padding: 0.5rem;
          background: white;
          border-radius: 4px;
          border: 1px solid #dee2e6;
        }

        @media (max-width: 768px) {
          .locale-info {
            grid-template-columns: 1fr;
          }
          
          .hero h1 {
            font-size: 2rem;
          }
          
          .page {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  )
}