import { useLanguage } from '../contexts/LanguageContext'
import '../styles/Footer.scss'

export default function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h4>{t.footer_product_title}</h4>
            <ul>
              <li><a href="#tokenomics">{t.nav_tokenomics}</a></li>
              <li><a href="#roadmap">{t.nav_roadmap}</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>{t.footer_resources_title}</h4>
            <ul>
              <li><a href="/docs/AEON_Litepaper_v1.1_EN.md" target="_blank" rel="noopener noreferrer">{t.btn_litepaper}</a></li>
              <li><a href="/tiktok-bounty">{t.nav_bounty}</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>{t.footer_contact_title}</h4>
            <ul>
              <li>
                <a href="mailto:hello@aeoncrypto.org" className="footer-email">
                  📧 hello@aeoncrypto.org
                </a>
              </li>
              <li>
                <a href="https://twitter.com/AeonCryptoOff" target="_blank" rel="noopener noreferrer">
                  🐦 Twitter
                </a>
              </li>
              <li>
                <a href="https://t.me/Aeoncryptotg" target="_blank" rel="noopener noreferrer">
                  💬 Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} AEON. {t.footer_tagline}</p>
          <div className="footer-bottom-links">
            <a href="#terms">{t.footer_terms}</a>
            <a href="#privacy">{t.footer_privacy}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
