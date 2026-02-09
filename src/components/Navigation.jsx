import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { SUPPORTED_LANGUAGES } from '../utils/constants'
import '../styles/Navigation.scss'

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return

    const sectionIds = ['about', 'buy', 'tokenomics', 'roadmap', 'community', 'docs']
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.2, rootMargin: '-30% 0px -50% 0px' }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [isHome])

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="container-nav">
        <Link className="logo" to="/">AEON</Link>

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
          {isHome ? (
            <>
              <a href="#about" className={activeSection === 'about' ? 'active' : ''}>{t.nav_about}</a>
              <a href="#buy" className={activeSection === 'buy' ? 'active' : ''}>{t.nav_buy}</a>
              <a href="#tokenomics" className={activeSection === 'tokenomics' ? 'active' : ''}>{t.nav_tokenomics}</a>
              <a href="#roadmap" className={activeSection === 'roadmap' ? 'active' : ''}>{t.nav_roadmap}</a>
              <a href="#community" className={activeSection === 'community' ? 'active' : ''}>{t.nav_community}</a>
              <a href="#docs" className={activeSection === 'docs' ? 'active' : ''}>{t.nav_docs}</a>
              <Link to="/tiktok-bounty">{t.nav_bounty}</Link>
            </>
          ) : (
            <>
              <Link to="/">{t.nav_home}</Link>
              <a href="#rewards">{t.nav_rewards}</a>
              <a href="#how-it-works">{t.nav_how}</a>
              <a href="#faq">{t.nav_faq}</a>
              <a href="#cta">{t.nav_submit}</a>
            </>
          )}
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
              {isHome ? (
                <>
                  <a href="#about" onClick={closeMobileMenu}>{t.nav_about}</a>
                  <a href="#buy" onClick={closeMobileMenu}>{t.nav_buy}</a>
                  <a href="#tokenomics" onClick={closeMobileMenu}>{t.nav_tokenomics}</a>
                  <a href="#roadmap" onClick={closeMobileMenu}>{t.nav_roadmap}</a>
                  <a href="#community" onClick={closeMobileMenu}>{t.nav_community}</a>
                  <a href="#docs" onClick={closeMobileMenu}>{t.nav_docs}</a>
                  <Link to="/tiktok-bounty" onClick={closeMobileMenu}>{t.nav_bounty}</Link>
                </>
              ) : (
                <>
                  <Link to="/" onClick={closeMobileMenu}>{t.nav_home}</Link>
                  <a href="#rewards" onClick={closeMobileMenu}>{t.nav_rewards}</a>
                  <a href="#how-it-works" onClick={closeMobileMenu}>{t.nav_how}</a>
                  <a href="#faq" onClick={closeMobileMenu}>{t.nav_faq}</a>
                  <a href="#cta" onClick={closeMobileMenu}>{t.nav_submit}</a>
                </>
              )}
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
