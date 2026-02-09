import { useLanguage } from '../contexts/LanguageContext'
import '../styles/Community.scss'

export default function Community() {
  const { t } = useLanguage()

  const socialLinks = [
    { name: 'Twitter', icon: '𝕏', url: 'https://twitter.com/AeonCryptoOff' },
    { name: 'Telegram', icon: '✈️', url: 'https://t.me/Aeoncryptotg' },
  ]

  return (
    <section id="community" className="community reveal">
      <div className="container">
        <h2 className="section-title">{t.nav_community}</h2>
        
        <div className="community-content">
          <p className="community-description">
            {t.community_description}
          </p>
          
          <div className="social-links">
            {socialLinks.map((link, index) => (
              <a key={index} href={link.url} className="social-link" title={link.name} target="_blank" rel="noopener noreferrer">
                <span className="social-icon">{link.icon}</span>
                <span className="social-name">{link.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
