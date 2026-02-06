import { useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Tokenomics from './components/Tokenomics'
import Roadmap from './components/Roadmap'
import Community from './components/Community'
import Docs from './components/Docs'
import Footer from './components/Footer'
import { translations } from './utils/translations'
import './styles/App.scss'

function App() {
  const [language, setLanguage] = useState('en')
  
  const t = translations[language]

  return (
    <div className="app">
      <div className="overlay"></div>
      <Navigation language={language} setLanguage={setLanguage} t={t} />
      <Hero t={t} />
      <About t={t} />
      <Tokenomics t={t} />
      <Roadmap t={t} />
      <Community t={t} />
      <Docs language={language} t={t} />
      <Footer t={t} />
    </div>
  )
}

export default App
