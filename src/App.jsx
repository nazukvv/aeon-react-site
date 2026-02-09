import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import TikTokBounty from './components/TikTokBounty'
import BackgroundEffects from './components/BackgroundEffects'
import './styles/App.scss'

function App() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    const targets = new Set()

    if (prefersReduced) {
      document.querySelectorAll('.reveal').forEach((node) => node.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )

    const observeNewTargets = () => {
      document.querySelectorAll('.reveal').forEach((node) => {
        if (!targets.has(node)) {
          targets.add(node)
          observer.observe(node)
        }
      })
    }

    observeNewTargets()

    const mutationObserver = new MutationObserver(() => {
      observeNewTargets()
    })

    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutationObserver.disconnect()
      observer.disconnect()
    }
  }, [location.pathname])

  return (
    <div className="app">
      <BackgroundEffects />
      <div className="overlay"></div>
      <div className="app-content">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tiktok-bounty" element={<TikTokBounty />} />
        </Routes>
        {isHome ? <Footer /> : null}
      </div>
    </div>
  )
}

export default App
