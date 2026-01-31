import { useState } from 'react'
import '../styles/Navigation.scss'

export default function Navigation({ language, setLanguage, t }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  const handleLanguageChange = (lang) => {
    setLanguage(lang)
  }

  return (
    <nav className="navbar">
      <div className="container-nav">
        <div className="logo">AEON</div>

        {/* Hamburger Menu Button */}
        <button 
          className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          <a href="#about">{t.nav_about}</a>
          <a href="#tokenomics">{t.nav_tokenomics}</a>
          <a href="#roadmap">{t.nav_roadmap}</a>
          <a href="#community">{t.nav_community}</a>
          <a href="#docs">{t.nav_docs}</a>
        </div>

        {/* Language Selector */}
        <div className="lang-selector">
          {['en', 'ru', 'ua', 'zh'].map(lang => (
            <button
              key={lang}
              className={`lang-btn ${language === lang ? 'active' : ''}`}
              onClick={() => handleLanguageChange(lang)}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          <div className="mobile-menu-overlay" onClick={closeMobileMenu}></div>
          <div className="mobile-menu">
            <div className="mobile-menu-header">
              <span className="mobile-menu-title">AEON</span>
              <button 
                className="mobile-menu-close"
                onClick={closeMobileMenu}
              >
                ×
              </button>
            </div>
            <nav className="mobile-menu-nav">
              <a href="#about" onClick={closeMobileMenu}>{t.nav_about}</a>
              <a href="#tokenomics" onClick={closeMobileMenu}>{t.nav_tokenomics}</a>
              <a href="#roadmap" onClick={closeMobileMenu}>{t.nav_roadmap}</a>
              <a href="#community" onClick={closeMobileMenu}>{t.nav_community}</a>
              <a href="#docs" onClick={closeMobileMenu}>{t.nav_docs}</a>
            </nav>
            <div className="mobile-menu-footer">
              <div className="mobile-menu-langs">
                {['en', 'ru', 'ua', 'zh'].map(lang => (
                  <button
                    key={lang}
                    className={`mobile-lang-btn ${language === lang ? 'active' : ''}`}
                    onClick={() => {
                      handleLanguageChange(lang)
                      closeMobileMenu()
                    }}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  )
}
