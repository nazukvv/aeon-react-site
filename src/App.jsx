import { Routes, Route, useLocation } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import TikTokBounty from './components/TikTokBounty'
import './styles/App.scss'

function App() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="app">
      <div className="overlay"></div>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tiktok-bounty" element={<TikTokBounty />} />
      </Routes>
      {isHome ? <Footer /> : null}
    </div>
  )
}

export default App
