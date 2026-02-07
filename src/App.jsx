import { lazy, Suspense } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import BuySection from './components/BuySection'
import About from './components/About'
import Tokenomics from './components/Tokenomics'
import Roadmap from './components/Roadmap'
import Community from './components/Community'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import './styles/App.scss'

const Docs = lazy(() => import('./components/Docs'))

function App() {
  return (
    <div className="app">
      <div className="overlay"></div>
      <Navigation />
      <Hero />
      <BuySection />
      <About />
      <Tokenomics />
      <Roadmap />
      <Community />
      <ErrorBoundary>
        <Suspense fallback={
          <section className="docs-section">
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
              <div className="loading-spinner" />
            </div>
          </section>
        }>
          <Docs />
        </Suspense>
      </ErrorBoundary>
      <Footer />
    </div>
  )
}

export default App
