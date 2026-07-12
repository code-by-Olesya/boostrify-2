import './Support.css'

const features = [
  {
    title: '24/7 AVAILABILITY',
    desc: "We're here whenever you need us.",
  },
  {
    title: 'DIRECT COMMUNICATION',
    desc: 'Connect with us via chat or email for fast responses.',
  },
  {
    title: 'HELPFUL, INFORMED STAFF',
    desc: 'Our team knows the ins and outs of gaming and boosting to answer your questions thoroughly.',
  },
]

const Support = () => {
  return (
    <section className="support-section" id="contact">
      <img src="/assets/image_2.png" className="support-decoration" alt="" loading="lazy" />
      <img src="/assets/shape-bottom.png" className="support-shape-bottom" alt="" loading="lazy" />
      <div className="support-container">
        <div className="support-left">
          <h2 className="support-title">
            Dedicated<br />Customer<br />Support
          </h2>
          <p className="support-description">
            Have questions or need help with your order? Our support team is here 24/7 to assist
            with anything you need, whether it&apos;s about boosting, security, or simply understanding
            the process. Reach out anytime — we&apos;re always happy to help.
          </p>
          <a href="#contact-form" className="support-btn">Contact Us</a>
        </div>
        <div className="support-right">
          {features.map((f, i) => (
            <div key={i} className="support-feature">
              <div className="support-feature-icon">
                <img src="/assets/Vector-4.png" alt="" />
              </div>
              <div className="support-feature-text">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Support
