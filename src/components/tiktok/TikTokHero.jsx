import { motion } from 'framer-motion'
import { Coins, Music2, Sparkles } from 'lucide-react'
import CTAButton from './CTAButton'

export default function TikTokHero({ ctaHref, title, subtitle, ctaLabel, tagline, description, trust }) {
  return (
    <section className="tiktok-hero" aria-labelledby="tiktok-hero-title">
      <div className="hero-bg">
        <div className="floating-icons">
          <span className="float-icon tiktok"><Music2 size={28} /></span>
          <span className="float-icon solana"><Sparkles size={26} /></span>
          <span className="float-icon aeon"><Coins size={30} /></span>
          <span className="float-icon tiktok small"><Music2 size={20} /></span>
          <span className="float-icon aeon small"><Coins size={22} /></span>
        </div>
        <div className="particle-layer" aria-hidden="true"></div>
      </div>

      <div className="container hero-content">
        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {tagline}
        </motion.p>
        <motion.h1
          id="tiktok-hero-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {subtitle}
        </motion.p>
        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          {description}
        </motion.p>
        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <CTAButton label={ctaLabel} href={ctaHref} />
          <div className="hero-trust">
            {trust?.map((item) => (
              <span className="trust-pill" key={item}>{item}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
