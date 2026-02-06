import { useLanguage } from '../contexts/LanguageContext'
import '../styles/Footer.scss'

export default function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>AEON</h3>
            <p>{t.hero_subtitle}</p>
          </div>
          
          <div className="footer-section">
            <h4>{t.footer_quick_links}</h4>
            <ul>
              <li><a href="#about">{t.nav_about}</a></li>
              <li><a href="#tokenomics">{t.nav_tokenomics}</a></li>
              <li><a href="#roadmap">{t.nav_roadmap}</a></li>
              <li><a href="#community">{t.nav_community}</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>{t.footer_resources}</h4>
            <ul>
              <li><a href="#docs">{t.btn_litepaper}</a></li>
              <li><a href="#docs">{t.btn_whitepaper}</a></li>
              <li><a href="#docs">{t.footer_documentation}</a></li>
              <li><a href="#docs">{t.footer_security}</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>{t.footer_legal}</h4>
            <ul>
              <li><a href="#">{t.footer_terms}</a></li>
              <li><a href="#">{t.footer_privacy}</a></li>
              <li><a href="#">{t.footer_cookies}</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} AEON. {t.footer_rights}</p>
        </div>
      </div>
    </footer>
  )
}
