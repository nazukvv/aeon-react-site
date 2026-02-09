import { useState } from 'react'
import { Copy } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import '../styles/Tokenomics.scss'

export default function Tokenomics() {
  const { t } = useLanguage()
  const [copiedKey, setCopiedKey] = useState(null)

  const tokenDistribution = [
    { label: t.token_public, percentage: 30, color: '#06b6d4' },
    { label: t.token_marketing, percentage: 20, color: '#f59e0b' },
    { label: t.token_liquidity, percentage: 20, color: '#10b981' },
    { label: t.token_team, percentage: 10, color: '#ef4444' },
    { label: t.token_staking, percentage: 12, color: '#8b5cf6' },
    { label: t.token_partners, percentage: 5, color: '#ec4899' },
    { label: t.token_reserve, percentage: 3, color: '#6366f1' },
  ]

  const walletAddresses = [
    { key: 'team', label: t.wallet_team, address: 'EDejUWyr1A4Yd2ievr1oUdnZfCMdtAbxQTiwhbDE5ZrN' },
    { key: 'reserve', label: t.wallet_reserve, address: 'CVSfxzzkPnNJGxjEhXBWXqESBKdCKmdAbfy1xJFxR15K' },
    { key: 'public', label: t.wallet_public_sale, address: '3o3VqGDQo7jTpZKchgtK3re8c5ijX5mMoZve4L1Y7hss' },
    { key: 'marketing', label: t.wallet_marketing, address: '7d9Jt5Mqs3orh8p4G1XXxJAingJPWcFH6QSGaTHN4ZrD' },
    { key: 'partners', label: t.wallet_partners, address: '8SdmhWRn2UmzL1TsWNF1VS448Qri9i4uirTqmqQwJcTp' },
    { key: 'liquidity', label: t.wallet_liquidity, address: 'Dc9it1ZNZz7zZrKi44jYmMkHyaQ4sUr5nfaXyTatnuCA' },
    { key: 'staking', label: t.wallet_staking, address: '796FK6LCyhTakqvDNEyT6k21g1tJoFVt4LXTegGdvsZD' }
  ]

  const copyAddress = async (address, key) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(address)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = address
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'absolute'
        textarea.style.left = '-9999px'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 2000)
    } catch (error) {
      console.error('Failed to copy address:', error)
    }
  }

  const shortenAddress = (address) => `${address.slice(0, 4)}...${address.slice(-4)}`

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

        <div className="wallet-table">
          <div className="wallet-table-header">
            <h3>{t.wallet_addresses_title}</h3>
            <p>{t.wallet_addresses_hint}</p>
          </div>
          <div className="wallet-table-grid">
            <div className="wallet-row wallet-head">
              <span>{t.wallet_column_label}</span>
              <span>{t.wallet_column_address}</span>
              <span className="wallet-actions">{t.wallet_column_action}</span>
            </div>
            {walletAddresses.map((wallet) => (
              <div className="wallet-row" key={wallet.key}>
                <span className="wallet-name">{wallet.label}</span>
                <a
                  className="wallet-address"
                  href={`https://solscan.io/account/${wallet.address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="address-full">{wallet.address}</span>
                  <span className="address-short">{shortenAddress(wallet.address)}</span>
                </a>
                <button
                  className={`wallet-copy ${copiedKey === wallet.key ? 'copied' : ''}`}
                  onClick={() => copyAddress(wallet.address, wallet.key)}
                  aria-label={`${t.btn_copy_address}: ${wallet.label}`}
                >
                  <Copy size={16} />
                  <span>{copiedKey === wallet.key ? t.copy_success : t.wallet_copy}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
