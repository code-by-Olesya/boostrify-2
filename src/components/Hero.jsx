import './Hero.css'

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="hero-content">
        <div className="hero-badge">
          <img src="/assets/Vector-3.png" alt="" className="hero-badge-icon" />
          <span>Powered by <strong>Boostrify</strong></span>
        </div>
        <h1 className="hero-title">
          Boost Your Rank<br />with Boostrify
        </h1>
        <p className="hero-subtitle">
          Take your skills to the next level with our professional boosting
          service, designed to help you reach your goals quickly and safely.
        </p>
        <div className="hero-buttons">
          <a href="#get-started" className="btn-primary">Get Started</a>
          <a href="#how-it-works" className="btn-secondary">How it Works</a>
        </div>
        <div className="hero-game-icons">
          <button className="game-icon-btn active-icon">ALL</button>
          <button className="game-icon-btn"><img src="/assets/Vector.svg" alt="Valorant" /></button>
          <button className="game-icon-btn"><img src="/assets/Vector2.svg" alt="LoL" /></button>
          <button className="game-icon-btn"><img src="/assets/Vector3.svg" alt="CS2" /></button>
          <button className="game-icon-btn">
            <div className="game-icon-stacked">
              <img src="/assets/Vector4.png" alt="Apex" />
              <img src="/assets/Vector5.png" alt="Apex" />
            </div>
          </button>
          <button className="game-icon-btn"><img src="/assets/Vector6.png" alt="Fortnite" /></button>
        </div>
      </div>
    </section>
  )
}

export default Hero
