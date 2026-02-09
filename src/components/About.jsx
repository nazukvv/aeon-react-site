import { useLanguage } from '../contexts/LanguageContext'
import '../styles/About.scss'

export default function About() {
  const { t } = useLanguage()

  const features = [
    {
      title: t.about_privacy_title,
      description: t.about_privacy_desc
    },
    {
      title: t.about_fast_title,
      description: t.about_fast_desc
    },
    {
      title: t.about_eco_title,
      description: t.about_eco_desc
    }
  ]

  return (
    <section id="about" className="about reveal">
      <div className="container">
        <h2 className="section-title">{t.about_title}</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {index === 0 && '🔐'}
                {index === 1 && '⚡'}
                {index === 2 && '🌐'}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
