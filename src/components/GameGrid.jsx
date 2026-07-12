import { useState } from 'react'
import './GameGrid.css'

const games = [
  // Row 1 (based on Figma: Valorant, LoL, Apex, Fortnite, Minecraft)
  {
    id: 1,
    name: 'Valorant',
    character: '/assets/Jett_Artwork_Full_1.svg',
    gradient: 'linear-gradient(360deg, #FB405C 0%, rgba(255, 0, 38, 0) 82.34%)',
    logo: '/assets/Group_1.svg',
    logoType: 'image',
    active: true,
    vLogo: '/assets/Group-1.svg',
  },
  {
    id: 2,
    name: 'League of Legends',
    fullCard: '/assets/Group_1410127214.svg',
  },
  {
    id: 3,
    name: 'Apex Legends',
    character: '/assets/apex-character.png',
    gradient: 'linear-gradient(360deg, #06EA80 0%, rgba(0, 120, 32, 0) 82.34%)',
    logo: '/assets/apex-legends-logo-white_1.svg',
    logoType: 'image',
  },
  {
    id: 4,
    name: 'Fortnite',
    character: '/assets/fneco-36-30-august-crew-web-cosmetics-carousel-1080x1088-79b57115e32d_1.svg',
    gradient: 'linear-gradient(360deg, #A954FF 0%, rgba(96, 42, 151, 0) 82.34%)',
    logoType: 'text',
    logoText: 'FORTNITE',
  },
  {
    id: 5,
    name: 'Minecraft',
    character: '/assets/minecraft-character.png',
    fullCard: '/assets/Group_1410127215.svg',
  },
  // Row 2 (based on Figma: Roblox, CoD, LoL, Apex, Fortnite)
  {
    id: 6,
    name: 'Roblox',
    character: '/assets/roblox-character.png',
    gradient: 'linear-gradient(360deg, #FB7240 0%, rgba(255, 77, 0, 0) 82.34%)',
    logo: '/assets/Group_1410127219.svg',
    logoType: 'image',
    logoLarge: true,
  },
  {
    id: 7,
    name: 'Call of Duty',
    character: '/assets/cod-character.png',
    gradient: 'linear-gradient(360deg, #3706EA 0%, rgba(8, 0, 120, 0) 82.34%)',
    logo: '/assets/Group_1410127216.svg',
    logoType: 'image',
  },
  {
    id: 8,
    name: 'League of Legends',
    fullCard: '/assets/Group_1410127214.svg',
  },
  {
    id: 9,
    name: 'Apex Legends',
    character: '/assets/apex-legends-coming-to-unexpect-platform-game-rant_2.svg',
    gradient: 'linear-gradient(360deg, #06EA80 0%, rgba(0, 120, 32, 0) 82.34%)',
    logo: '/assets/apex-legends-logo-white_2.svg',
    logoType: 'image',
  },
  {
    id: 10,
    name: 'Fortnite',
    character: '/assets/fneco-36-30-august-crew-web-cosmetics-carousel-1080x1088-79b57115e32d_2.svg',
    gradient: 'linear-gradient(360deg, #A954FF 0%, rgba(96, 42, 151, 0) 82.34%)',
    logoType: 'text',
    logoText: 'FORTNITE',
  },
]

const GameGrid = () => {
  const [activeId, setActiveId] = useState(1)

  return (
    <section className="game-grid-section" id="games">
      <div className="game-grid-glow"></div>
      <div className="game-grid">
        {games.map((game) => {
          const isActive = activeId === game.id
          const isDimmed = !isActive

          // Full pre-composed card image
          if (game.fullCard) {
            return (
              <div
                key={game.id}
                className={`game-card ${isActive ? 'active' : ''}`} // Убираем безусловный 'dimmed'
                onMouseEnter={() => setActiveId(game.id)}
                onMouseLeave={() => setActiveId(1)}
              >
                <img
                  src={game.fullCard}
                  alt={game.name}
                  className="game-card-full"
                  loading="lazy"
                />
                {isDimmed && (
                  <img
                    src="/assets/Mask_group-3.svg"
                    alt="Coming Soon"
                    className="game-card-coming-soon"
                  />
                )}
              </div>
            )
          }

          // Composed card with layers
          return (
            <div
              key={game.id}
              className={`game-card ${isActive ? 'active' : 'dimmed'}`}
            >
              <div className="game-card-bg" />
              <div
                className="game-card-gradient"
                style={{ background: game.gradient }}
              />
              {/* Valorant V watermark behind character */}
              {game.vLogo && (
                <img
                  className="game-card-v-logo"
                  src={game.vLogo}
                  alt=""
                />
              )}
              {game.character && (
                <img
                  className="game-card-character"
                  src={game.character}
                  alt={game.name}
                  loading="lazy"
                />
              )}
              {game.logoType === 'image' && game.logo && (
                <img
                  className={`game-card-logo ${game.logoLarge ? 'game-card-logo-large' : ''}`}
                  src={game.logo}
                  alt={`${game.name} logo`}
                />
              )}
              {game.logoType === 'text' && game.logoText && (
                <div className="game-card-logo-text">
                  {game.logoText}
                </div>
              )}
              {isDimmed && (
                <img
                  src="/assets/Mask_group-3.svg"
                  alt="Coming Soon"
                  className="game-card-coming-soon"
                />
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default GameGrid
