import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import {
  AEON_TOKEN_ADDRESS,
  AEON_JUPITER_SWAP_URL,
  AEON_SOLSCAN_URL,
  AEON_RAYDIUM_SWAP_URL,
  AEON_METEORA_POOL_URL
} from '../utils/constants'
import '../styles/BuySection.scss'

export default function BuySection() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(AEON_TOKEN_ADDRESS)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = AEON_TOKEN_ADDRESS
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'absolute'
        textarea.style.left = '-9999px'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy address:', error)
    }
  }

  return (
    <section id="buy" className="buy-section reveal">
      <div className="container">
        <div className="buy-hero">
          <div className="buy-hero-content">
            <h2 className="section-title">{t.buy_title}</h2>
            <p className="buy-subtitle">{t.buy_subtitle}</p>

            <div className="buy-actions">
              <a
                className="btn-primary btn-large cta"
                href={AEON_JUPITER_SWAP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                🔄 {t.btn_buy_now}
              </a>
              <a
                className="btn-secondary btn-large"
                href={AEON_METEORA_POOL_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                💧 {t.btn_add_liquidity}
              </a>
              <a
                className="btn-secondary btn-small"
                href={AEON_SOLSCAN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.btn_view_solscan}
              </a>
            </div>
          </div>

          <div className="token-address-card">
            <div className="token-address-label">{t.token_address_label}</div>
            <div className="token-address-row">
              <code>{AEON_TOKEN_ADDRESS}</code>
              <button className="btn-secondary btn-copy" onClick={copyAddress}>
                📋 {copied ? t.copy_success : t.btn_copy_address}
              </button>
            </div>
          </div>
        </div>

        <div className="buy-grid">
          <div className="buy-card">
            <h3>{t.where_to_buy_title}</h3>
            <div className="buy-links">
              <a
                href={AEON_JUPITER_SWAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="buy-link"
              >
                {t.buy_link_jupiter}
              </a>
              <a
                href={AEON_RAYDIUM_SWAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="buy-link"
              >
                {t.buy_link_raydium}
              </a>
              <a
                href={AEON_METEORA_POOL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="buy-link"
              >
                {t.buy_link_meteora}
              </a>
            </div>
          </div>

          <div className="buy-card">
            <h3>{t.how_to_buy_title}</h3>
            <ol className="buy-steps">
              <li>{t.how_to_buy_step1}</li>
              <li>{t.how_to_buy_step2}</li>
              <li>{t.how_to_buy_step3}</li>
              <li>
                {t.how_to_buy_step4}
                <span className="token-inline">
                  {AEON_TOKEN_ADDRESS}
                </span>
                <button className="btn-secondary btn-copy-inline" onClick={copyAddress}>
                  📋 {copied ? t.copy_success : t.btn_copy_address}
                </button>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
