import FloatingBubbles from './FloatingBubbles'
import ParticleField from './ParticleField'
import '../styles/BackgroundEffects.scss'

export default function BackgroundEffects() {
  return (
    <div className="background-effects" aria-hidden="true">
      <ParticleField />
      <FloatingBubbles />
      <div className="glow-orb orb-1" />
      <div className="glow-orb orb-2" />
      <div className="glow-orb orb-3" />
    </div>
  )
}
