import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="nav-logo">
          <img src="/assets/logo.svg" alt="Boostrify" className="nav-logo-img" />
        </Link>

        <ul className="nav-links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/game-listing">Game Listing</NavLink></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#faq">FAQ&apos;s</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="nav-right">
          <a href="#booster" className="nav-for-booster">For Booster</a>
          <a href="#signup" className="nav-signup">Sign Up</a>
        </div>

        <button className="nav-hamburger" onClick={() => setMenuOpen(true)} aria-label="Open Menu">
          <img src="/assets/fi_12314153.svg" alt="" className="nav-hamburger-icon" />
        </button>
      </nav>

      {/* Full-screen mobile menu overlay */}
      <div className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <Link to="/" className="mobile-menu-logo" onClick={() => setMenuOpen(false)}>
            <img src="/assets/logo.svg" alt="Boostrify" />
          </Link>
          <button className="mobile-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="mobile-menu-links">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <Link to="/game-listing" onClick={() => setMenuOpen(false)}>Game Listing</Link>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ&apos;s</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a href="#privacy" onClick={() => setMenuOpen(false)}>Privacy policies</a>
          <a href="#terms" onClick={() => setMenuOpen(false)}>Terms &amp; Conditions</a>
        </div>

        <div className="mobile-menu-footer">
          <img src="/assets/14.svg" alt="" className="mobile-menu-decorative" />
        </div>
      </div>
    </>
  )
}

export default Navbar
