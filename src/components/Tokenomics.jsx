import { useLanguage } from '../contexts/LanguageContext'
import '../styles/Tokenomics.scss'

export default function Tokenomics() {
  const { t } = useLanguage()

  const tokenDistribution = [
    { label: t.token_public, percentage: 30, color: '#06b6d4' },
    { label: t.token_marketing, percentage: 20, color: '#f59e0b' },
    { label: t.token_liquidity, percentage: 20, color: '#10b981' },
    { label: t.token_team, percentage: 10, color: '#ef4444' },
    { label: t.token_staking, percentage: 12, color: '#8b5cf6' },
    { label: t.token_partners, percentage: 5, color: '#ec4899' },
    { label: t.token_reserve, percentage: 3, color: '#6366f1' },
  ]

  return (
    <section id="tokenomics" className="tokenomics reveal">
      <div className="container">
        <h2 className="section-title">{t.token_title}</h2>
        <p style={{ textAlign: 'center', color: '#a8adc7', marginBottom: '2rem' }}>{t.token_supply}</p>
        
        <div className="tokenomics-content">
          <div className="tokenomics-chart">
            <div className="pie-chart">
              {tokenDistribution.map((item, index) => (
                <div
                  key={index}
                  className="chart-segment"
                  style={{
                    backgroundColor: item.color,
                    width: `${item.percentage}%`,
                  }}
                  title={`${item.label}: ${item.percentage}%`}
                ></div>
              ))}
            </div>
          </div>

          <div className="tokenomics-details">
            <div className="distribution-list">
              {tokenDistribution.map((item, index) => (
                <div key={index} className="distribution-item">
                  <div className="distribution-color" style={{ backgroundColor: item.color }}></div>
                  <span className="distribution-label">{item.label}</span>
                  <span className="distribution-percentage">{item.percentage}%</span>
                </div>
              ))}
            </div>
            <p className="tokenomics-note">{t.token_note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
