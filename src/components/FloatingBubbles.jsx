import { useMemo } from 'react'
import '../styles/FloatingBubbles.scss'

export default function FloatingBubbles() {
  const bubbles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => ({
        id: index,
        size: Math.random() * 100 + 40,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 6,
        duration: Math.random() * 10 + 12,
        opacity: Math.random() * 0.15 + 0.1
      })),
    []
  )

  return (
    <div className="floating-bubbles">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="bubble"
          style={{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            left: `${bubble.left}%`,
            top: `${bubble.top}%`,
            animationDelay: `${bubble.delay}s`,
            animationDuration: `${bubble.duration}s`,
            opacity: bubble.opacity
          }}
        />
      ))}
    </div>
  )
}
