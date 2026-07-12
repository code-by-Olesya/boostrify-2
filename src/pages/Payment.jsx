import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './Payment.css'

const Payment = () => {
    return (
        <main className="checkout-wrapper">
            <Navbar />
            <h1 className="checkout-title">CHECKOUT</h1>
            <div className="bg-stripe"></div>

            <div className="checkout-grid">
                <section className="billing-section">
                    <h2 className="section-title">BILLING DETAILS</h2>
                    <form id="checkout-form">
                        <div className="input-group">
                            <input type="text" placeholder="First Name" />
                            <input type="text" placeholder="Last Name" />
                        </div>
                        <div className="input-group">
                            <select defaultValue="germany">
                                <option value="germany">🇩🇪 Germany</option>
                            </select>
                            <input type="text" placeholder="City" />
                        </div>
                        <div className="input-group full-width">
                            <input type="text" placeholder="Zip Code" />
                            <input type="text" placeholder="Address" />
                        </div>

                        <h2 className="section-title payment-title">PAYMENT METHOD</h2>
                        <div className="payment-methods">
                            <label className="payment-option active">
                                <input type="radio" name="payment" defaultChecked />
                                <span className="radio-custom"></span>
                                <span className="label-text">Credit/Debit Card</span>
                                <div className="payment-logos">
                                    <img src="public/assets/Mastercard.png" alt="Mastercard" />
                                    <img src="public/assets/Group 1073715861.png" alt="Visa" />
                                    <img src="public/assets/Vector-6.png" alt="Amex" />
                                    <img src="public/assets/Group 1073715862.png" alt="Discover" />
                                </div>
                            </label>

                            <label className="payment-option">
                                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                    <input type="radio" name="payment" />
                                    <span className="radio-custom"></span>
                                    <span className="label-text">PayPal</span>
                                </div>
                                <img src="public/assets/Group 1073716063.png" alt="PayPal" className="single-logo" />
                            </label>

                            <label className="payment-option">
                                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                    <input type="radio" name="payment" />
                                    <span className="radio-custom"></span>
                                    <span className="label-text">Apple Pay</span>
                                </div>
                                <img src="public/assets/XMLID_34_.png" alt="Apple Pay" className="single-logo" />
                            </label>

                            <label className="payment-option">
                                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                    <input type="radio" name="payment" />
                                    <span className="radio-custom"></span>
                                    <span className="label-text">Google Pay</span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'row' }}>
                                    <img src="public/assets/G.png" alt="Google Pay" className="single-logo" />
                                    <p>Pay</p>
                                </div>
                            </label>
                        </div>

                        <div className="terms-checkbox">
                            <input type="checkbox" id="terms" />
                            <label htmlFor="terms">
                                I confirm that all the entered information is accurate and I agree to your Terms of Use.
                            </label>
                        </div>

                        <button type="submit" className="checkout-btn">Check Out</button>
                    </form>
                </section>

                <aside className="summary-section">
                    <h2 className="section-title">ORDER SUMMARY</h2>
                    <p className="summary-subtitle">Please check complete order</p>
          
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

                    <div className="discount-block">
                        <input type="text" placeholder="Discount Code" />
                    </div>

                    <div className="price-details">
                        <div className="price-row">
                            <span>Base price:</span>
                            <span>$20.54</span>
                        </div>
                        <div className="price-row">
                            <span>Service fee (VAT incl.):</span>
                            <span>$0.54</span>
                        </div>
                    </div>

                    <div className="total-row">
                        <span>TOTAL : </span>
                        <span className="total-amount"> $45</span>
                    </div>
                </aside>
            </div>
            <Footer />
        </main>
    );
};

export default Payment;