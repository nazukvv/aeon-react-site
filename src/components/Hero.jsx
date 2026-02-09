import { useLanguage } from '../contexts/LanguageContext'
import '../styles/Hero.scss'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero reveal">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">{t.hero_tagline}</h1>
          <p className="hero-subtitle">{t.hero_subtitle}</p>
          <div className="hero-buttons">
            <a href="#docs" className="btn-primary btn-large">{t.btn_learn}</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-element element-1"></div>
          <div className="floating-element element-2"></div>
          <div className="floating-element element-3"></div>
        </div>
      </div>
    </section>
  )
}
