'use client'

import { ReactNode } from 'react'
import LanguageSwitcher from './LanguageSwitcher'

interface AboutPageClientProps {
  children: ReactNode
}

export default function AboutPageClient({ children }: AboutPageClientProps) {
  return (
    <div className="page">
      <div className="header">
        {children}
      </div>

      <div className="content">
        <section className="demo-section">
          <h2>Try It Yourself</h2>
          <p>Use the language switcher below to see how the URL parameter changes and how the locale persists across navigation.</p>
          <LanguageSwitcher />
        </section>

        <section className="comparison-section">
          <h2>Comparison with next-intl</h2>
          <div className="comparison-grid">
            <div className="comparison-card react-i18next">
              <h3>react-i18next (This Demo)</h3>
              <ul>
                <li>URL parameters (?wv_locale=en)</li>
                <li>React Context for state management</li>
                <li>Manual locale detection logic</li>
                <li>localStorage persistence</li>
                <li>No URL structure changes</li>
                <li>Compatible with existing webviews</li>
              </ul>
            </div>
            <div className="comparison-card next-intl">
              <h3>next-intl</h3>
              <ul>
                <li>URL paths (/en/page)</li>
                <li>Built-in Next.js integration</li>
                <li>Automatic routing</li>
                <li>Cookie-based persistence</li>
                <li>Changes URL structure</li>
                <li>May require webview updates</li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .page {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .header h1 {
          font-size: 2.5rem;
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .header .description {
          font-size: 1.1rem;
          color: #666;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .content {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        section h2 {
          color: #2c3e50;
          margin-bottom: 1.5rem;
          font-size: 1.8rem;
        }

        .approach-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .approach-card {
          background: #f8f9fa;
          padding: 1.5rem;
          border-radius: 8px;
          border: 1px solid #dee2e6;
        }

        .approach-card h3 {
          color: #495057;
          margin: 0 0 1rem 0;
          font-size: 1.2rem;
        }

        .approach-card p {
          margin: 0;
          color: #666;
          line-height: 1.5;
        }

        .examples-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .example-item {
          background: #f8f9fa;
          padding: 1.5rem;
          border-radius: 8px;
          border: 1px solid #dee2e6;
        }

        .example-item h4 {
          color: #495057;
          margin: 0 0 0.5rem 0;
        }

        .example-description {
          margin: 0 0 1rem 0;
          color: #666;
        }

        .example-item code {
          background: #e9ecef;
          padding: 0.5rem 1rem;
          border-radius: 4px;
          font-family: 'Monaco', 'Menlo', monospace;
          display: block;
          color: #495057;
          border: 1px solid #ced4da;
        }

        .demo-section {
          background: #e3f2fd;
          padding: 2rem;
          border-radius: 8px;
          border: 1px solid #bbdefb;
        }

        .demo-section p {
          margin: 0 0 1.5rem 0;
          color: #1565c0;
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        .comparison-card {
          padding: 1.5rem;
          border-radius: 8px;
          border: 2px solid;
        }

        .comparison-card.react-i18next {
          background: #e8f5e8;
          border-color: #4caf50;
        }

        .comparison-card.next-intl {
          background: #f3e5f5;
          border-color: #9c27b0;
        }

        .comparison-card h3 {
          margin: 0 0 1rem 0;
          color: #333;
        }

        .comparison-card ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .comparison-card li {
          padding: 0.25rem 0;
          position: relative;
          padding-left: 1.5rem;
        }

        .react-i18next li:before {
          content: "✓";
          color: #4caf50;
          font-weight: bold;
          position: absolute;
          left: 0;
        }

        .next-intl li:before {
          content: "•";
          color: #9c27b0;
          font-weight: bold;
          position: absolute;
          left: 0;
        }

        @media (max-width: 768px) {
          .comparison-grid {
            grid-template-columns: 1fr;
          }
          
          .approach-grid {
            grid-template-columns: 1fr;
          }
          
          .header h1 {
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