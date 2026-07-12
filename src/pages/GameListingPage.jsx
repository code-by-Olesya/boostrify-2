import GameGrid from '../components/GameGrid'
import Testimonials from '../components/Testimonials'
import CTASection from '../components/CTASection'
import './GameListingPage.css'

const GameListingPage = () => {
  return (
    <div className="game-listing-page">
      <section className="gl-hero" id="games">
        <div className="gl-hero-glow"></div>
        <h1 className="gl-hero-title">
          Level Up Your<br />
          Gaming Experience
        </h1>
      </section>

      <GameGrid />
      <Testimonials />
      <CTASection variant="listing" />
    </div>
  )
}

export default GameListingPage
