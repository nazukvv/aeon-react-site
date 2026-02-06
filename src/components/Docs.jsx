import { useState, useCallback } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useLanguage } from '../contexts/LanguageContext'
import '../styles/Docs.scss'

export default function Docs() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState('litepaper')
  const [litepaperContent, setLitepaperContent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const loadLitepaper = useCallback(async () => {
    if (litepaperContent) return

    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/docs/AEON_Litepaper_v1.1_EN.md')
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      const text = await response.text()
      setLitepaperContent(text)
    } catch (err) {
      console.error('Error loading litepaper:', err)
      setError(t.error_load_litepaper)
    } finally {
      setLoading(false)
    }
  }, [litepaperContent, t.error_load_litepaper])

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab === 'litepaper') {
      loadLitepaper()
    }
  }

  const handleRetry = () => {
    setLitepaperContent(null)
    setError(null)
    loadLitepaper()
  }

  const downloadLitepaper = () => {
    const link = document.createElement('a')
    link.href = '/docs/AEON_Litepaper_v1.1_EN.md'
    link.download = 'AEON_Litepaper_v1.1_EN.md'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="docs" className="docs-section">
      <div className="container">
        <h2>{t.docs_title}</h2>

        <div className="docs-tabs">
          <button
            className={`tab-btn ${activeTab === 'litepaper' ? 'active' : ''}`}
            onClick={() => handleTabChange('litepaper')}
          >
            {t.btn_litepaper}
          </button>
          <button
            className={`tab-btn ${activeTab === 'whitepaper' ? 'active' : ''}`}
            onClick={() => handleTabChange('whitepaper')}
          >
            {t.btn_whitepaper}
          </button>
        </div>

        <div className="docs-content">
          {activeTab === 'litepaper' && (
            <div className="litepaper-container">
              {loading ? (
                <div className="loading">{t.loading_litepaper}</div>
              ) : error ? (
                <div className="error-state">
                  <p className="error-message">{error}</p>
                  <button className="btn-primary" onClick={handleRetry}>
                    {t.btn_retry}
                  </button>
                </div>
              ) : litepaperContent ? (
                <div className="markdown-content">
                  <div className="download-btn-container">
                    <button className="btn-primary" onClick={downloadLitepaper}>
                      📥 {t.btn_download}
                    </button>
                  </div>
                  <div className="markdown-body">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {litepaperContent}
                    </ReactMarkdown>
                  </div>
                </div>
              ) : (
                <button className="btn-primary" onClick={loadLitepaper}>
                  {t.btn_load_litepaper}
                </button>
              )}
            </div>
          )}

          {activeTab === 'whitepaper' && (
            <div className="whitepaper-container">
              <p className="coming-soon">
                {t.whitepaper_coming_soon}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
