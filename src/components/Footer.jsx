import { Link } from 'react-router-dom'
import './Footer.css'

const FacebookIcon = () => (
  <svg viewBox="0 0 10 18" fill="none">
    <path d="M6.39 17.5V9.81H8.92L9.29 6.86H6.39V4.97C6.39 4.12 6.63 3.53 7.84 3.53H9.38V0.9C9.12 0.86 8.19 0.79 7.11 0.79C4.85 0.79 3.32 2.16 3.32 4.69V6.86H0.78V9.81H3.32V17.5H6.39Z" fill="white"/>
  </svg>
)

const InstagramIcon = () => (
  <svg viewBox="0 0 15 15" fill="none">
    <path d="M7.5 1.35C9.49 1.35 9.73 1.36 10.5 1.39C11.21 1.42 11.6 1.54 11.86 1.64C12.2 1.78 12.45 1.94 12.71 2.2C12.97 2.46 13.13 2.71 13.27 3.05C13.37 3.31 13.49 3.7 13.52 4.41C13.55 5.18 13.56 5.42 13.56 7.41C13.56 9.4 13.55 9.64 13.52 10.41C13.49 11.12 13.37 11.51 13.27 11.77C13.13 12.11 12.97 12.36 12.71 12.62C12.45 12.88 12.2 13.04 11.86 13.18C11.6 13.28 11.21 13.4 10.5 13.43C9.73 13.46 9.49 13.47 7.5 13.47C5.51 13.47 5.27 13.46 4.5 13.43C3.79 13.4 3.4 13.28 3.14 13.18C2.8 13.04 2.55 12.88 2.29 12.62C2.03 12.36 1.87 12.11 1.73 11.77C1.63 11.51 1.51 11.12 1.48 10.41C1.45 9.64 1.44 9.4 1.44 7.41C1.44 5.42 1.45 5.18 1.48 4.41C1.51 3.7 1.63 3.31 1.73 3.05C1.87 2.71 2.03 2.46 2.29 2.2C2.55 1.94 2.8 1.78 3.14 1.64C3.4 1.54 3.79 1.42 4.5 1.39C5.27 1.36 5.51 1.35 7.5 1.35ZM7.5 0C5.47 0 5.21 0.01 4.43 0.04C3.66 0.07 3.12 0.2 2.65 0.38C2.16 0.57 1.75 0.82 1.33 1.24C0.91 1.66 0.66 2.07 0.47 2.56C0.29 3.03 0.16 3.57 0.13 4.34C0.1 5.12 0.09 5.38 0.09 7.41C0.09 9.44 0.1 9.7 0.13 10.48C0.16 11.25 0.29 11.79 0.47 12.26C0.66 12.75 0.91 13.16 1.33 13.58C1.75 14 2.16 14.25 2.65 14.44C3.12 14.62 3.66 14.75 4.43 14.78C5.21 14.81 5.47 14.82 7.5 14.82C9.53 14.82 9.79 14.81 10.57 14.78C11.34 14.75 11.88 14.62 12.35 14.44C12.84 14.25 13.25 14 13.67 13.58C14.09 13.16 14.34 12.75 14.53 12.26C14.71 11.79 14.84 11.25 14.87 10.48C14.9 9.7 14.91 9.44 14.91 7.41C14.91 5.38 14.9 5.12 14.87 4.34C14.84 3.57 14.71 3.03 14.53 2.56C14.34 2.07 14.09 1.66 13.67 1.24C13.25 0.82 12.84 0.57 12.35 0.38C11.88 0.2 11.34 0.07 10.57 0.04C9.79 0.01 9.53 0 7.5 0Z" fill="white"/>
    <path d="M7.5 3.6C5.39 3.6 3.69 5.3 3.69 7.41C3.69 9.52 5.39 11.22 7.5 11.22C9.61 11.22 11.31 9.52 11.31 7.41C11.31 5.3 9.61 3.6 7.5 3.6ZM7.5 9.87C6.14 9.87 5.04 8.77 5.04 7.41C5.04 6.05 6.14 4.95 7.5 4.95C8.86 4.95 9.96 6.05 9.96 7.41C9.96 8.77 8.86 9.87 7.5 9.87Z" fill="white"/>
    <circle cx="11.47" cy="3.44" r="0.9" fill="white"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 13 13" fill="none">
    <path d="M2.91 13H0.21V4.32H2.91V13ZM1.56 3.14C0.7 3.14 0 2.43 0 1.57C0 0.7 0.7 0 1.56 0C2.43 0 3.13 0.7 3.13 1.57C3.13 2.43 2.43 3.14 1.56 3.14ZM13 13H10.31V8.78C10.31 7.77 10.29 6.47 8.9 6.47C7.49 6.47 7.27 7.57 7.27 8.71V13H4.58V4.32H7.16V5.5H7.19C7.55 4.82 8.42 4.1 9.73 4.1C12.46 4.1 13 5.89 13 8.21V13Z" fill="white"/>
  </svg>
)

const SendIcon = () => (
  <svg viewBox="0 0 20 20" fill="none">
    <path d="M14.14 2.83L6.68 5.06C1.06 6.73 1.06 9.82 6.68 11.48L8.9 12.15L9.57 14.37C11.23 19.99 14.33 19.99 15.99 14.37L18.23 6.92C19.34 3.34 17.72 1.71 14.14 2.83ZM14.43 7.28L11.07 10.66C10.93 10.8 10.76 10.87 10.59 10.87C10.42 10.87 10.25 10.8 10.11 10.66C9.84 10.39 9.84 9.93 10.11 9.66L13.47 6.29C13.74 6.02 14.2 6.02 14.47 6.29C14.74 6.56 14.7 7.01 14.43 7.28Z" fill="white"/>
  </svg>
)

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <img 
        className="footer-decorative" 
        src="/assets/shape-top.png" 
        alt="" 
        loading="lazy"
      />

      <div className="footer-content animate-on-scroll">
        {/* Logo & Description */}
        <div className="footer-logo-section">
          <a href="#home" className="footer-logo">
            <img src="/assets/logo.svg" alt="Boostrify" className="footer-logo-img" />
          </a>
          <p className="footer-description">
            We are passionate about helping gamers reach their full potential. Whether you&apos;re stuck at one
            of the ranks or just want to test yourself at a higher level of competition, we&apos;re here to help.
          </p>
          <div className="footer-socials">
            <div className="social-btn gradient">
              <FacebookIcon />
            </div>
            <div className="social-btn dark">
              <InstagramIcon />
            </div>
            <div className="social-btn dark">
              <LinkedInIcon />
            </div>
          </div>
        </div>

        {/* Main Links */}
        <div className="footer-links-section">
          <span className="footer-links-title">Main Links</span>
          <div className="footer-links-columns">
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><a href="#about">About Us</a></li>
              <li><Link to="/game-listing">Game Listing</Link></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
            <ul className="footer-links">
              <li><a href="#faq">FAQ&apos;s</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#privacy">Privacy policies</a></li>
              <li><a href="#terms">Terms &amp; Conditions</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3 className="footer-newsletter-title">Signup for Newsletters</h3>
          <p className="footer-newsletter-text">
            Copy these components directly into your favorite&apos;s platforms.
          </p>
          <div className="newsletter-input-group">
            <input
              type="email"
              className="newsletter-input"
              placeholder="Enter your email address"
            />
            <button className="newsletter-submit">
              <SendIcon />
            </button>
          </div>
        </div>
      </div>

      <div className="footer-divider"></div>
      <div className="footer-bottom">
        <p className="footer-copyright">Copyright © 2025, All Rights Reserved</p>
      </div>
    </footer>
  )
}

export default Footer
