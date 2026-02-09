import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Sparkles,
  Trophy,
  Star,
  BookOpen,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import TikTokHero from './tiktok/TikTokHero'
import RewardCard from './tiktok/RewardCard'
import HowItWorksStep from './tiktok/HowItWorksStep'
import ContentIdeasSlider from './tiktok/ContentIdeasSlider'
import FAQ from './tiktok/FAQ'
import CTAButton from './tiktok/CTAButton'
import { AEON_TIKTOK_FORM_URL, AEON_TIKTOK_CANONICAL_URL } from '../utils/constants'
import '../styles/TikTokBounty.scss'

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const staggerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const splitSentences = (text) =>
  text
    .split('. ')
    .map((item, index, arr) => {
      const trimmed = item.trim()
      if (!trimmed) return null
      if (index < arr.length - 1 && !trimmed.endsWith('.')) {
        return `${trimmed}.`
      }
      return trimmed
    })
    .filter(Boolean)

export default function TikTokBounty() {
  const { t } = useLanguage()
  const content = t.tiktokBounty
  const [formStatus, setFormStatus] = useState('')

  const rewards = useMemo(
    () => ([
      {
        title: content.rewards.beginner.title,
        icon: '🌱',
        rewards: [content.rewards.beginner.views1, content.rewards.beginner.views2]
      },
      {
        title: content.rewards.growing.title,
        icon: '🚀',
        rewards: [content.rewards.growing.views1, content.rewards.growing.views2],
        highlight: true
      },
      {
        title: content.rewards.viral.title,
        icon: '🔥',
        rewards: [content.rewards.viral.views]
      }
    ]),
    [content]
  )

  const bonusRewards = useMemo(
    () => ([
      { icon: '🎨', title: content.bonuses.creative },
      { icon: '🔥', title: content.bonuses.viral },
      { icon: '💬', title: content.bonuses.engagement },
      { icon: '🎓', title: content.bonuses.educational }
    ]),
    [content]
  )

  const monthlyPrizes = useMemo(
    () => ([
      { icon: <Trophy size={30} />, title: content.monthly.bestVideo },
      { icon: <Star size={30} />, title: content.monthly.bestMeme },
      { icon: <BookOpen size={30} />, title: content.monthly.bestTutorial }
    ]),
    [content]
  )

  const steps = useMemo(
    () => ([
      {
        title: content.howItWorks.step1.title,
        items: splitSentences(content.howItWorks.step1.desc)
      },
      {
        title: content.howItWorks.step2.title,
        items: splitSentences(content.howItWorks.step2.desc)
      },
      {
        title: content.howItWorks.step3.title,
        items: splitSentences(content.howItWorks.step3.desc)
      },
      {
        title: content.howItWorks.step4.title,
        items: splitSentences(content.howItWorks.step4.desc)
      }
    ]),
    [content]
  )

  const faqItems = useMemo(
    () =>
      content.faq.questions.map((item) => ({
        question: item.q,
        answer: item.a
      })),
    [content]
  )

  useEffect(() => {
    const metaTags = [
      { name: 'description', content: content.hero.subtitle },
      { property: 'og:title', content: content.hero.title },
      { property: 'og:description', content: content.hero.subtitle },
      { property: 'og:image', content: 'https://aeoncrypto.org/favicon.png' },
      { property: 'og:url', content: AEON_TIKTOK_CANONICAL_URL },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: content.hero.title },
      { name: 'twitter:description', content: content.hero.subtitle },
      { name: 'twitter:image', content: 'https://aeoncrypto.org/favicon.png' }
    ]

    document.title = 'AEON TikTok Bounty'

    metaTags.forEach((tag) => {
      const selector = tag.name ? `meta[name="${tag.name}"]` : `meta[property="${tag.property}"]`
      let element = document.head.querySelector(selector)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute('data-bounty', 'true')
        document.head.appendChild(element)
      }
      Object.entries(tag).forEach(([key, value]) => element.setAttribute(key, value))
    })

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      canonical.setAttribute('data-bounty', 'true')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', AEON_TIKTOK_CANONICAL_URL)

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: content.hero.title,
      description: content.hero.subtitle,
      url: AEON_TIKTOK_CANONICAL_URL
    }

    let structured = document.getElementById('tiktok-bounty-jsonld')
    if (!structured) {
      structured = document.createElement('script')
      structured.id = 'tiktok-bounty-jsonld'
      structured.type = 'application/ld+json'
      structured.setAttribute('data-bounty', 'true')
      document.head.appendChild(structured)
    }
    structured.textContent = JSON.stringify(jsonLd)

    return () => {
      document.querySelectorAll('[data-bounty="true"]').forEach((node) => node.remove())
    }
  }, [content])

  const handleSubmit = useCallback(() => {
    setFormStatus(content.cta.note)
  }, [content.cta.note])

  return (
    <div className="tiktok-bounty">
      <TikTokHero
        ctaHref={AEON_TIKTOK_FORM_URL}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        ctaLabel={content.hero.cta}
        tagline={content.hero.tagline}
        description={content.hero.description}
        trust={content.hero.trust}
      />

      <motion.section id="rewards" className="section rewards-section" variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="container">
          <h2 className="section-title">{content.rewards.title}</h2>
          <motion.div className="rewards-grid" variants={staggerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            {rewards.map((reward) => (
              <motion.div key={reward.title} variants={itemVariants}>
                <RewardCard {...reward} tooltip={content.rewards.tooltip} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="section bonus-section" variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="container">
          <h2 className="section-title">{content.bonuses.title}</h2>
          <motion.div className="bonus-grid" variants={staggerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            {bonusRewards.map((bonus) => (
              <motion.div key={bonus.title} className="bonus-card" variants={itemVariants}>
                <span className="bonus-icon">{bonus.icon}</span>
                <h3>{bonus.title}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="section monthly-section" variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="container">
          <h2 className="section-title">{content.monthly.title}</h2>
          <motion.div className="monthly-grid" variants={staggerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            {monthlyPrizes.map((prize) => (
              <motion.div key={prize.title} className="monthly-card" variants={itemVariants}>
                <div className="monthly-icon">{prize.icon}</div>
                <h3>{prize.title}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section id="how-it-works" className="section how-section" variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="container">
          <h2 className="section-title">{content.howItWorks.title}</h2>
          <div className="how-progress" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <motion.div className="how-grid" variants={staggerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            {steps.map((step, index) => (
              <motion.div key={step.title} variants={itemVariants}>
                <HowItWorksStep step={`0${index + 1}`} {...step} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="section ideas-section" variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{content.contentIdeas.title}</h2>
            <div className="section-badge">
              <Sparkles size={18} />
              {content.contentIdeas.badge}
            </div>
          </div>
          <ContentIdeasSlider ideas={content.contentIdeas.ideas} />
        </div>
      </motion.section>

      <motion.section id="rules" className="section rules-section" variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="container">
          <h2 className="section-title">{content.rules.title}</h2>
          <p className="rules-note">{content.rules.note}</p>
          <div className="rules-grid">
            <div className="rules-card allowed">
              <div className="rules-header">
                <CheckCircle size={22} />
                <h3>{content.rules.allowed.title}</h3>
              </div>
              <ul>
                {content.rules.allowed.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rules-card banned">
              <div className="rules-header">
                <XCircle size={22} />
                <h3>{content.rules.forbidden.title}</h3>
              </div>
              <ul>
                {content.rules.forbidden.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section id="faq" className="section faq-section" variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="container">
          <h2 className="section-title">{content.faq.title}</h2>
          <FAQ items={faqItems} />
        </div>
      </motion.section>

      <motion.section id="cta" className="section cta-section" variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="container">
          <div className="cta-card">
            <div className="cta-copy">
              <h2>{content.hero.title}</h2>
              <p>{content.hero.subtitle}</p>
              <div className="cta-actions">
                <CTAButton label={content.cta.submit} href={AEON_TIKTOK_FORM_URL} onClick={handleSubmit} />
                <a className="cta-link" href="#faq">{content.cta.learnMore}</a>
                {formStatus && <span className="cta-note">{formStatus}</span>}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <footer className="tiktok-footer">
        <div className="container">
          <div className="footer-links">
            <a href="https://twitter.com/AeonCryptoOff" target="_blank" rel="noreferrer">{content.footer.twitter}</a>
            <a href="https://aeoncrypto.org" target="_blank" rel="noreferrer">{content.footer.website}</a>
            <a href="/#docs">{content.footer.litepaper}</a>
            <a href="#rules">{content.footer.terms}</a>
          </div>
          <div className="footer-note">
            {content.footer.note}
          </div>
        </div>
      </footer>
    </div>
  )
}
