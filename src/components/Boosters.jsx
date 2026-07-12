import './Boosters.css'

const boosters = [
  { id: 1, name: 'Outcazt', rank: 'Radiant : 1201', avatar: '/assets/person4.png', desc: 'A top-ranked player with over 5,000 hours of gameplay. Specializes in efficient and secure rank boosts.' },
  { id: 2, name: 'Outcazt', rank: 'Radiant : 1201', avatar: '/assets/person4.png', desc: 'A top-ranked player with over 5,000 hours of gameplay. Specializes in efficient and secure rank boosts.' },
  { id: 3, name: 'Outcazt', rank: 'Radiant : 1201', avatar: '/assets/person4.png', desc: 'A top-ranked player with over 5,000 hours of gameplay. Specializes in efficient and secure rank boosts.' },
  { id: 4, name: 'Outcazt', rank: 'Radiant : 1201', avatar: '/assets/person4.png', desc: 'A top-ranked player with over 5,000 hours of gameplay. Specializes in efficient and secure rank boosts.' },
]

const Boosters = () => {
  return (
    <section className="boosters-section">
      <h2 className="boosters-title animate-on-scroll">
        Meet Our Top<br />Boosters
      </h2>
      <p className="boosters-subtitle animate-on-scroll">
        Our boosters are highly skilled players who undergo a rigorous vetting process to
        ensure they meet our standards for professionalism, performance, and integrity.
      </p>
      <div className="boosters-grid">
        {boosters.map((b) => (
          <div key={b.id} className="booster-card animate-on-scroll">
            <div className="booster-card-header">
              <img src={b.avatar} alt={b.name} className="booster-avatar" />
              <div className="booster-info">
                <h4>{b.name}</h4>
                <p>{b.rank}</p>
              </div>
            </div>
            <p className="booster-desc">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Boosters
