import './Testimonials.css'

const testimonials = [
  {
    id: 1,
    title: 'Amazing Services!',
    rating: 5,
    text: '"I like the quick response from everyone and the streaming also looked good!"',
    userName: 'Outcazt',
    rank: 'Radiant : 1201',
    avatar: '/assets/AvatarSample_1.png',
  },
  {
    id: 2,
    title: 'Best of the best!',
    rating: 5,
    text: '"Great website providing wide range of boosting services, chat function with booster is helpful to have."',
    userName: 'Outcazt',
    rank: 'Radiant : 1201',
    avatar: '/assets/AvatarSample_1.png',
  },
  {
    id: 3,
    title: 'Just Awesome!',
    rating: 5,
    text: '"Great website providing wide range of boosting services, chat function with booster is helpful to have."',
    userName: 'Outcazt',
    rank: 'Radiant : 1201',
    avatar: '/assets/AvatarSample_1.png',
  },
]

const StarIcon = () => (
  <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
    <path
      d="M9.5 0L11.6329 7.17494H19.1064L13.2368 11.6001L15.3697 18.7751L9.5 14.3499L3.63034 18.7751L5.76323 11.6001L-0.106429 7.17494H7.36709L9.5 0Z"
      fill="#FFC700"
    />
  </svg>
)

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2 className="testimonials-title animate-on-scroll">
        Meet Our Top<br />Boosters
      </h2>

      <div className="testimonials-grid-wrapper">
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card animate-on-scroll">
              <h3 className="testimonial-title">{t.title}</h3>
              <div className="testimonial-stars">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-divider"></div>
              <div className="testimonial-user">
                <img
                  src={t.avatar}
                  alt={t.userName}
                  className="testimonial-avatar"
                  loading="lazy"
                />
                <div className="testimonial-user-info">
                  <span className="testimonial-user-name">{t.userName}</span>
                  <span className="testimonial-user-rank">{t.rank}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonials-fade"></div>
      </div>

      <div className="load-more-wrapper animate-on-scroll">
        <button className="load-more-btn">Load More</button>
      </div>
    </section>
  )
}

export default Testimonials
