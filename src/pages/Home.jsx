import { lazy, Suspense } from 'react'
import Hero from '../components/Hero'
import BuySection from '../components/BuySection'
import About from '../components/About'
import Tokenomics from '../components/Tokenomics'
import Roadmap from '../components/Roadmap'
import Community from '../components/Community'
import ErrorBoundary from '../components/ErrorBoundary'

const Docs = lazy(() => import('../components/Docs'))

export default function Home() {
  return (
    <>
      <Hero />
      <BuySection />
      <About />
      <Tokenomics />
      <Roadmap />
      <Community />
      <ErrorBoundary>
        <Suspense
          fallback={
            <section className="docs-section">
              <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div className="loading-spinner" />
              </div>
            </section>
          }
        >
          <Docs />
        </Suspense>
      </ErrorBoundary>
    </>
  )
}
