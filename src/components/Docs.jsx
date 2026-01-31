import { useState } from 'react'
import '../styles/Docs.scss'

export default function Docs({ language, t }) {
  const [activeTab, setActiveTab] = useState('litepaper')
  const [litepaperContent, setLitepaperContent] = useState(null)
  const [loading, setLoading] = useState(false)

  const loadLitepaper = async () => {
    if (litepaperContent) return

    setLoading(true)
    try {
      const response = await fetch('/docs/AEON_Litepaper_v1.1_EN.md')
      const text = await response.text()
      setLitepaperContent(text)
    } catch (error) {
      console.error('Error loading litepaper:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab === 'litepaper') {
      loadLitepaper()
    }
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
        <h2>{t.docs_title || 'Documentation'}</h2>

        <div className="docs-tabs">
          <button
            className={`tab-btn ${activeTab === 'litepaper' ? 'active' : ''}`}
            onClick={() => handleTabChange('litepaper')}
          >
            {t.btn_litepaper || 'Litepaper'}
          </button>
          <button
            className={`tab-btn ${activeTab === 'whitepaper' ? 'active' : ''}`}
            onClick={() => handleTabChange('whitepaper')}
          >
            {t.btn_whitepaper || 'Whitepaper'}
          </button>
        </div>

        <div className="docs-content">
          {activeTab === 'litepaper' && (
            <div className="litepaper-container">
              {loading ? (
                <div className="loading">Loading litepaper...</div>
              ) : litepaperContent ? (
                <div className="markdown-content">
                  <div className="download-btn-container">
                    <button className="btn-primary" onClick={downloadLitepaper}>
                      📥 {t.btn_download || 'Download'}
                    </button>
                  </div>
                  <div className="markdown-body">
                    {litepaperContent.split('\n').map((line, idx) => {
                      if (line.startsWith('# ')) {
                        return <h1 key={idx}>{line.slice(2)}</h1>
                      } else if (line.startsWith('## ')) {
                        return <h2 key={idx}>{line.slice(3)}</h2>
                      } else if (line.startsWith('### ')) {
                        return <h3 key={idx}>{line.slice(4)}</h3>
                      } else if (line.startsWith('- ')) {
                        return <li key={idx}>{line.slice(2)}</li>
                      } else if (line.trim() === '') {
                        return <br key={idx} />
                      } else {
                        return <p key={idx}>{line}</p>
                      }
                    })}
                  </div>
                </div>
              ) : (
                <button className="btn-primary" onClick={loadLitepaper}>
                  {t.btn_load_litepaper || 'Load Litepaper'}
                </button>
              )}
            </div>
          )}

          {activeTab === 'whitepaper' && (
            <div className="whitepaper-container">
              <p className="coming-soon">
                {t.whitepaper_coming_soon || 'Whitepaper coming soon...'}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
