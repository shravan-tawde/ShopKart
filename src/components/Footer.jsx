import React from 'react'
import "./Footer.css"


export default function Footer() {
    return (
        <footer className='site-footer'>

            <div className='footer-main'>

                {/* First Div */}
                <div className="footer-brand">

                <div className="footer-logo">
                    Shop <span>Kart</span>
                </div>

                <p>
                    Your One-stop destination for quality <br />
                    Products at the best prices
                </p>

                <div className='footer-socials'>
                    <a href="#" aria-label="Facebook">f</a>
                    <a href="#" aria-label="Instagram">◎</a>
                    <a href="#" aria-label="Twitter">♥️</a>
                    <a href="#" aria-label="YouTube">▶️</a>
                </div>

            </div>

            {/* Second Div */}
            <div className="footer-column">
                <h3>Shop</h3>
                <a href="/products">All Products</a>
                <a href="/products">Categories</a>
                <a href="/products">New Arrivals</a>
                <a href="/products">Best Sellers</a>
                <a href="/products">Deals of the Day</a>
            </div>

            {/* Third Div */}
            <div className="footer-column">
                <h3>Customer Service</h3>
                <a href="/contact">Contact Us</a>
                <a href="#">FAQs</a>
                <a href="#">Shipping Policy</a>
                <a href="#">Returns & Refunds</a>
                <a href="#">Track Order</a>
            </div>

            {/* Fourth Div */}
            <div className="footer-column">
                <h3>Company</h3>
                <a href="/about">About Us</a>
                <a href="#">Careers</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms & Conditions</a>
                <a href="#">Sell on ShopKart</a>
            </div>

            {/* Fifth Div */}
            <div className="footer-payments">
                <h3>We Accept</h3>

                <div className="payment-methods">
                    <span className="payment">
                        <img src="/images/visa.png" alt="Visa" />
                    </span>

                    <span className="payment">
                        <img src="/images/mastercard.png" alt="Mastercard" />
                    </span>

                    <span className="payment">
                        <img src="/images/upi.png" alt="UPI" />
                    </span>

                    <span className="payment">
                        <img src="/images/paytm.png" alt="Paytm" />
                    </span>
                </div>

                <div className="secure-payment">
                    <span className="lock-icon">
                        <img src="/images/footer-secure.png" alt="Secure payment" />
                    </span>

                    <span>100% Secure Payments</span>
                </div>

            </div>
            </div>

            <div className="footer-bottom">
                © 2026 ShopKart. All Rights Reserved.
            </div>

        </footer>
    )
}