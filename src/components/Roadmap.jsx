import { useLanguage } from '../contexts/LanguageContext'
import '../styles/Roadmap.scss'

export default function Roadmap() {
  const { t } = useLanguage()

  const roadmapItems = [
    { quarter: '2026 Q1', description: t.road_q1_26 },
    { quarter: '2026 Q2-Q3', description: t.road_q2_26 },
    { quarter: '2026 Q3', description: t.road_q3_26 },
    { quarter: '2026 Q4', description: t.road_q4_26 },
    { quarter: '2027 Q1+', description: t.road_q1_27 },
  ]

  return (
    <section id="roadmap" className="roadmap reveal">
      <div className="container">
        <h2 className="section-title">{t.roadmap_title}</h2>
        
        <div className="roadmap-timeline">
          {roadmapItems.map((item, index) => (
            <div key={index} className={`roadmap-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="roadmap-dot"></div>
              <div className="roadmap-content">
                <h3>{item.quarter}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
