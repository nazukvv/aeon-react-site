import '../styles/Footer.scss'

export default function Footer({ t }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>AEON</h3>
            <p>{t.hero_subtitle}</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">{t.nav_about}</a></li>
              <li><a href="#tokenomics">{t.nav_tokenomics}</a></li>
              <li><a href="#roadmap">{t.nav_roadmap}</a></li>
              <li><a href="#community">{t.nav_community}</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><a href="#">{t.btn_litepaper}</a></li>
              <li><a href="#">{t.btn_whitepaper}</a></li>
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Security</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} AEON. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
