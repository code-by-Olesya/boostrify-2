import './CTASection.css'

const CTASection = ({ variant = 'home' }) => {
  return (
    <section className="cta-section" id="get-started">
      <div className={`cta-banner cta-banner--${variant} animate-on-scroll`}>
        {variant === 'listing' && (
          <>
            <img
              className="cta-bg-image"
              src="/assets/Mask_group.png"
              alt=""
              loading="lazy"
            />
            <div className="cta-bg-overlay"></div>
          </>
        )}
        <div className="cta-content">
          <h2 className="cta-title">
            Ready to<br />
            Reach Your<br />
            Desired Rank?
          </h2>
          <p className="cta-text">
            Don&apos;t let rank barriers slow you down. With Boostrify, achieving your goals is faster,
            safer, and fully professional. Simply pick your desired rank, complete a secure
            payment, and our experienced boosters will take care of the rest. Whether you&apos;re
            chasing the top tiers or just looking to unlock fresh gameplay opportunities, we&apos;re
            here to make it happen effortlessly.
          </p>
          <button className="cta-button">Get Started</button>
        </div>
        {variant === 'home' && (
          <div className="cta-image-wrapper">
            <img
              className="cta-character"
              src="/assets/16c482e23d1e7529731a8a888eaa0a6905425174.png"
              alt="Character"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default CTASection
