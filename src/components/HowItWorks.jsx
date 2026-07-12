import './HowItWorks.css'

const steps = [
  {
    num: '01',
    title: <>CHOOSE<br />YOUR RANK</>,
    desc: 'Select your current and target rank, and instantly see the price for your boost. We believe in keeping things straightforward and transparent.',
  },
  {
    num: '02',
    title: <>COMPLETE<br />SECURE PAYMENT</>,
    desc: 'Pay securely via Stripe. All transactions are processed with the latest encryption to protect your financial data.',
  },
  {
    num: '03',
    title: <>TRACK YOUR<br />PROGRESS</>,
    desc: 'Once your order is in progress, track every step through our live status tracker. See real-time updates on your boost, including the estimated completion time.',
  },
]

const HowItWorks = () => {
  return (
    <section className="how-works-section" id="how-it-works">
      <div className="how-works-card">
        <h2 className="how-works-title">HOW IT WORKS</h2>
        <p className="how-works-subtitle">
          At Boostrify, we don&apos;t limit ourselves to just one title — our services cover all
          major platforms and games. From competitive shooters to MOBAs and MMOs,
          our expert boosters rank among the top in every discipline. Whatever game
          you play, we provide high-level performance, reliable progress, and secure
          service tailored to your goals.
        </p>

        <div className="steps-container">
          {steps.map((step, i) => (
            <div key={i} className="step-wrapper">
              {i > 0 && <div className="step-arrow">→</div>}
              <div className="step-item">
                <div className="step-circle">
                  <span>{step.num}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <a href="#get-started" className="how-works-btn">Get Started</a>
      </div>
    </section>
  )
}

export default HowItWorks
