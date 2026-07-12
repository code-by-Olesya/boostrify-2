import './Features.css'

const Features = () => {
  return (
    <section className="features-section">
      <div className="features-card">
        <div className="features-left">
          <h2 className="features-title">
            Reach your<br />dream division<br />with a Boostrify
          </h2>
          <p className="features-desc">
            Trusted By Thousands of Gamers Worldwide
            Over 100,000 gamers already use our Valorant boosting services
          </p>
          <div className="features-reviews-badge">
            <div className="features-avatars">
              <img src="/assets/person3.png" alt="" />
              <img src="/assets/person2.png" alt="" />
              <img src="/assets/person1.png" alt="" />
            </div>
            <div className="features-rating">
              <div className="features-stars">
                {[...Array(5)].map((_, i) => (
                  <img key={i} src="/assets/star.png" alt="★" />
                ))}
              </div>
              <span>10,000+ Customer Reviews</span>
            </div>
          </div>
        </div>

        <div className="features-right">
          <div className="feature-item">
            <div className="feature-item-text">
              <h3>THE SAFEST</h3>
              <p>We understand the trust you place in us when sharing your account, and we don&apos;t take it lightly.</p>
            </div>
            <img src="/assets/icon3.svg" alt="" className="feature-item-icon" />
          </div>
          <div className="feature-item">
            <h3>TRUSTWORTHY</h3>
            <img src="/assets/icon2.svg" alt="" className="feature-item-icon" />
          </div>
          <div className="feature-item">
            <h3>TOP RESULTS</h3>
            <img src="/assets/icon1.svg" alt="" className="feature-item-icon" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features
