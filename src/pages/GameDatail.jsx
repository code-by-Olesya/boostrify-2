import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import Boosters from '../components/Boosters'
import CTASection from '../components/CTASection'
/*import gear from './assets/gear.png'
import arrow from './assets/arrow.png'*/
import './GameDatail.css'
const rank = [
    'Hero-4.png', 'Hero-5.png', 'image-2.png', '6b5ddff2e2504313dcbb5316c0d6ab60973c2992.png', 
    '07c5a4b891fcc1248eece35cd92128f8eefd8c1d.png', '06f9b487957a24456eecbbb42a0a458f36d56ec3.png',
    '416267230ce279a60c54edb571a46c69b5997f7a.png', '780ea877137f192503c5f47ef1d1e02b1fb97c7a.png',
    '9ad6d519f42d46bf17ec60a36f56f54bda499f90.png', 'Hero.png', 'Hero-2.png', 'Hero-3.png',
    '2aab29f350e620269959d62bbae651ca4866eea0.png', '71b52315a74d00b277c84bc13d9a239b2a839ea3.png',
    '477ef3fdda43fde189175b8ec178359383c8bdc8.png', 'aa4a52377410e8fbd9e023b664fc2f20fb4fb16b.png',
    'dc1d13e514521142ff1712f39754a57290b2ea3b.png', 'ff7458bfaef46f92040f74d8d3c568f0f78038f8.png',
    '07c5a4b891fcc1248eece35cd92128f8eefd8c1d.png'
]
const currentRank = [
    '007c9fe318df8d339065b9dae8b8e9919aa7d34b.png', 'de285ccf3a2c7387a6a587d8a96431dfeb9039ef.png'
]
const icon =[
    'icon3.png', 'icon2.png', 'icon1.png'
]
const GameDetail = () => {
    return (
        <div className="game-detail-app">
            <Navbar />
        
            <div className="game-detail-container">
                <header className="header">
                    <div className="logo">VALORANT BOOST</div>
                        <h1>RANK BOOST</h1>
                        <p>Achieve Your Desired Rank with Our Valorant Boosting Services</p>
                </header>

                <div className="main-container">
                    <div className="calculator-grid">
                        {/* CURRENT RANK SECTION */}
                        <section className="card">
                            <h3>CURRENT RANK</h3>
                            <p className="subtitle">Select your current rank and division.</p>
                        
                            <div className="rr-selector">
                                <span>RR Per Win</span>
                                <div className="counter">
                                    <button>-</button>
                                    <span>22</span>
                                    <button>+</button>
                                </div>
                            </div>

                            <select className="dropdown">
                                <option>Current RP: 0-119</option>
                            </select>

                            <div className="rank-group">
                                <label>IRON</label>
                                <div className="rank-icons">
                                    <img src="../assets/Hero-4.png" alt="Iron 1" className="rank-icon" />
                                    <img src="../assets/Hero-5.png" alt="Iron 2" className="rank-icon" />
                                    <img src="../assets/image-2.png" alt="Iron 3" className="rank-icon active" />
                                </div>
                            </div>

                            <div className="rank-group">
                                <label>BRONZE</label>
                                <div className="rank-icons">
                                    <img src="../assets/6b5ddff2e2504313dcbb5316c0d6ab60973c2992.png" alt="Bronze 1" className="rank-icon" />
                                    <img src="../assets/07c5a4b891fcc1248eece35cd92128f8eefd8c1d.png" alt="Bronze 2" className="rank-icon" />
                                    <img src="../assets/06f9b487957a24456eecbbb42a0a458f36d56ec3.png" alt="Bronze 3" className="rank-icon" />
                                </div>
                            </div>

                            <div className="rank-group">
                                <label>SILVER</label>
                                <div className="rank-icons">
                                    <img src="../assets/416267230ce279a60c54edb571a46c69b5997f7a.png" alt="Silver 1" className="rank-icon" />
                                    <img src="../assets/780ea877137f192503c5f47ef1d1e02b1fb97c7a.png" alt="Silver 2" className="rank-icon" />
                                    <img src="../assets/9ad6d519f42d46bf17ec60a36f56f54bda499f90.png" alt="Silver 3" className="rank-icon" />
                                </div>
                            </div>
                        </section>

                        {/* DESIRED RANK SECTION */}
                        <section className="card">
                            <h3>DESIRED RANK</h3>
                            <p className="subtitle">Select your desired rank.</p>

                            <div className="rank-group">
                                <label>DIAMOND</label>
                                <div className="rank-icons">
                                    <img src="../assets/Hero.png" alt="Diamond 1" className="rank-icon" />
                                    <img src="../assets/Hero-2.png" alt="Diamond 2" className="rank-icon" />
                                    <img src="../assets/Hero-3.png" alt="Diamond 3" className="rank-icon" />
                                </div>
                            </div>

                            <div className="rank-group">
                                <label>ASCENDANT</label>
                                <div className="rank-icons">
                                    <div className="rank-icon green"><img src="../assets/2aab29f350e620269959d62bbae651ca4866eea0.png" alt="Ascendant 1" /></div>
                                    <div className="rank-icon green"><img src="../assets/71b52315a74d00b277c84bc13d9a239b2a839ea3.png" alt="Ascendant 2" /></div>
                                    <div className="rank-icon green"><img src="../assets/477ef3fdda43fde189175b8ec178359383c8bdc8.png" alt="Ascendant 3" /></div>
                                </div>
                            </div>

                            <div className="rank-group">
                                <label>IMMORTAL</label>
                                <div className="rank-icons">
                                    <div className="rank-icon red"><img src="../assets/aa4a52377410e8fbd9e023b664fc2f20fb4fb16b.png" alt="Immortal 1" /></div>
                                    <div className="rank-icon red"><img src="../assets/dc1d13e514521142ff1712f39754a57290b2ea3b.png" alt="Immortal 2" /></div>
                                    <div className="rank-icon red"><img src="../assets/ff7458bfaef46f92040f74d8d3c568f0f78038f8.png" alt="Immortal 3" /></div>
                                </div>
                            </div>
                            <div className="rank-group">
                                <label>RADIANT</label>
                                <div className="rank-icons">
                                    <div className="rank-icon radiant"><img src="../assets/07c5a4b891fcc1248eece35cd92128f8eefd8c1d.png" alt="Radiant" /></div>
                                </div>
                            </div>
                        </section>

                        {/* CHECKOUT SECTION */}
                        <section className="card">
                            <h3>CHECKOUT</h3>
                            <p className="subtitle">Choose Extra Options to Enhance Your Boost.</p>

                            <div className="summary-badge">
                                <div className="current-rank">
                                    <img src="../assets/007c9fe318df8d339065b9dae8b8e9919aa7d34b.png" alt="Silver 3" />
                                    <span>Silver III 0-20 LP</span>
                                </div>
                                <span className="arrow">→</span>
                                <div className="current-rank">
                                    <img src="../assets/de285ccf3a2c7387a6a587d8a96431dfeb9039ef.png" alt="Diamond 3" />
                                    <span className="gold-text">Gold I</span>
                                </div>
                            </div>

                            <div className="mode-switch">
                                <button className="active">Solo</button>
                                <button>Duo</button>
                            </div>

                            <ul className="options-list">
                                <div className="option-item">
                                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                        <li>Priority Order <span className="badge free">Free</span></li>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                                <div className="option-item">
                                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                        <li>Live Stream Boost <span className="badge free">Free</span></li>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                                <div className="option-item">
                                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                        <li>VPN Protection <span className="badge free">+15%</span></li>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                                <div className="option-item">
                                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                        <li>Specific Agents/Champions <span className="badge free">Free</span></li>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                            </ul>

                            <input type="text" className="promo-input" placeholder="Discount Code" />
                            
                            <div className="price-section">
                                <p className="promo-text">Rank up and enjoy a $5 discount!</p>
                                <div className="total">TOTAL : <span>$45</span></div>
                            </div>

                            <button className="btn-main">Rank Up Now</button>
                        </section>
                    </div>
                    <img src="../assets/0d3b353dc46d795f15f85dd495ebe136a94e17a0.png" className="agent-bg" alt="Viper" />
                </div>
            </div>

            <section className="how-it-works">
                <div className="decorative-element"><img src="../assets/gear.png" alt="Gear" /></div>
                <div className="container">
                    <h2 className="section-title">HOW IT WORKS</h2>
                    <div className="steps-grid">
                        <div className="step">
                            <div className="step-circle-wrapper">
                                <div className="step-number">01</div>
                            </div>
                            <h3>SELECT YOUR DESIRED RANK & EXTRA OPTIONS</h3>
                        </div>
                        <img src="public/assets/Arrow 6 copy.png" alt="arrow" className="step-arrow" />
                        <div className="step">
                            <div className="step-circle-wrapper">
                                <div className="step-number">02</div>
                            </div>
                            <h3>COMPLETE YOUR PAYMENT</h3>
                        </div>
                        <img src="public/assets/Arrow 6 copy.png" alt="arrow" className="step-arrow" />
                        <div className="step">
                            <div className="step-circle-wrapper">
                                <div className="step-number">03</div>
                            </div>
                            <h3>ACHIEVE YOUR DREAM RANK</h3>
                        </div>
                    </div>
                </div>
            </section>

            <section className="premium-boost-container">
                <div className="inner-content">
                    <div className="promo-text">
                        <h2>PREMIUM VALORANT BOOSTING REACH YOUR DESIRED RANK FAST!</h2>
                        <p>Take your Valorant gameplay to the next level with our Premium Boosting Services.</p>
                    </div>
                    <div className="benefits-list">
                        <div className="benefit-item">
                            <div className="benefit-info">
                                <h4>GUARANTEED SATISFACTION</h4>
                                <p>We understand the trust you place in us when sharing your account.</p>
                            </div>
                            <div className="benefit-icon"><img src="public/images/icon3.svg" alt="Guaranteed Satisfaction" /></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="faq-section">
                <div className="faq-header">
                    <h2>VALORANT RANK <br />BOOST FAQS</h2>
                    <p>Everything you need to know about the product and billing.</p>
                </div>
                <div className="faq-container">
                    <details open>
                        <summary>
                            <span>Can I Play With The Booster In Duo Boosting?</span>
                            <div className="icon"></div>
                        </summary>
                        <div className="content">
                        Yes, unless you want to queue in the same ranking mode as the bought service.
                        </div>
                    </details>
                    <details open>
                        <summary>
                            <span>Can I Choose My Preferred Agents?</span>
                            <div className="icon"></div>
                        </summary>
                        <div className="content">
                            Yes, unless you want to queue in the same ranking mode as the bought service.
                        </div>
                    </details>
                    <details open>
                        <summary>
                            <span>Can I Play While The Order Is Active?</span>
                            <div className="icon"></div>
                        </summary>
                        <div className="content">
                            Yes, unless you want to queue in the same ranking mode as the bought service.
                        </div>
                    </details>
                    <details open>
                        <summary>
                            <span>Can I Play While The Order Is Active?</span>
                            <div className="icon"></div>
                        </summary>
                        <div className="content">
                            Yes, unless you want to queue in the same ranking mode as the bought service.
                        </div>
                    </details>
                    <details open>
                        <summary>
                            <span>Can I Play With The Booster In Duo  Boosting?</span>
                            <div className="icon"></div>
                        </summary>
                        <div className="content">
                            Yes, unless you want to queue in the same ranking mode as the bought service.
                        </div>
                    </details>
                    <details open>
                        <summary>
                            <span>Can I Choose My Preferred Agents?</span>
                            <div className="icon"></div>
                        </summary>
                        <div className="content">
                            Please coordinate with the booster to ensure you don't disconnect each other during competitive matches.
                        </div>
                    </details>
                </div>
            </section>

            <Boosters />
            <CTASection />
            <Footer />
        </div>
    )
}

export default GameDetail