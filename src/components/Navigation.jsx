import { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { SUPPORTED_LANGUAGES } from '../utils/constants'
import '../styles/Navigation.scss'

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (mobileMenuOpen) {
      const scrollY = window.scrollY
      document.body.style.top = `-${scrollY}px`
      document.body.classList.add('no-scroll')
    } else {
      const scrollY = document.body.style.top
      document.body.classList.remove('no-scroll')
      document.body.style.top = ''
      window.scrollTo(0, parseInt(scrollY || '0', 10) * -1)
    }
    return () => {
      const scrollY = document.body.style.top
      document.body.classList.remove('no-scroll')
      document.body.style.top = ''
      window.scrollTo(0, parseInt(scrollY || '0', 10) * -1)
    }
  }, [mobileMenuOpen])

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="container-nav">
        <div className="logo">AEON</div>

        {/* Hamburger Menu Button */}
        <button 
          className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          <a href="#about">{t.nav_about}</a>
          <a href="#buy">{t.nav_buy}</a>
          <a href="#tokenomics">{t.nav_tokenomics}</a>
          <a href="#roadmap">{t.nav_roadmap}</a>
          <a href="#community">{t.nav_community}</a>
          <a href="#docs">{t.nav_docs}</a>
        </div>

        {/* Language Selector */}
        <div className="lang-selector" role="group" aria-label="Language selector">
          {SUPPORTED_LANGUAGES.map(lang => (
            <button
              key={lang}
              className={`lang-btn ${language === lang ? 'active' : ''}`}
              onClick={() => setLanguage(lang)}
              aria-label={`Switch to ${lang.toUpperCase()}`}
              aria-pressed={language === lang}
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
          <div className="mobile-menu" role="dialog" aria-label="Mobile navigation">
            <div className="mobile-menu-header">
              <span className="mobile-menu-title">AEON</span>
              <button 
                className="mobile-menu-close"
                onClick={closeMobileMenu}
                aria-label="Close menu"
              >
                &times;
              </button>
            </div>
            <nav className="mobile-menu-nav">
              <a href="#about" onClick={closeMobileMenu}>{t.nav_about}</a>
              <a href="#buy" onClick={closeMobileMenu}>{t.nav_buy}</a>
              <a href="#tokenomics" onClick={closeMobileMenu}>{t.nav_tokenomics}</a>
              <a href="#roadmap" onClick={closeMobileMenu}>{t.nav_roadmap}</a>
              <a href="#community" onClick={closeMobileMenu}>{t.nav_community}</a>
              <a href="#docs" onClick={closeMobileMenu}>{t.nav_docs}</a>
            </nav>
            <div className="mobile-menu-footer">
              <div className="mobile-menu-langs">
                {SUPPORTED_LANGUAGES.map(lang => (
                  <button
                    key={lang}
                    className={`mobile-lang-btn ${language === lang ? 'active' : ''}`}
                    onClick={() => {
                      setLanguage(lang)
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
