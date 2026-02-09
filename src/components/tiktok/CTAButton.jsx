import { useState } from 'react'
import confetti from 'canvas-confetti'

export default function CTAButton({ label, href, onClick, variant = 'primary', type = 'button' }) {
  const [isBursting, setIsBursting] = useState(false)

  const handleClick = (event) => {
    setIsBursting(true)
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#8B5CF6', '#F59E0B', '#10B981', '#F8FAFC']
    })
    window.setTimeout(() => setIsBursting(false), 800)

    if (onClick) {
      onClick(event)
    }
  }

  const className = `cta-button ${variant} ${isBursting ? 'bursting' : ''}`

  if (href) {
    return (
      <a className={className} href={href} onClick={handleClick} target="_blank" rel="noreferrer">
        {label}
      </a>
    )
  }

  return (
    <button className={className} type={type} onClick={handleClick}>
      {label}
    </button>
  )
}
