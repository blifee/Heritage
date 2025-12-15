import React, { useState } from 'react';
import { Facebook, Instagram, Youtube, ArrowUp, MessageCircle } from 'lucide-react';

const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
  }

  .footer-section {
    background: #f3f4f6;
    padding: 4rem 1rem 2rem 1rem;
  }

  .footer-container {
    max-width: 1400px;
    margin: 0 auto;
  }

  .footer-main {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1fr 2fr;
    gap: 3rem;
    margin-bottom: 3rem;
  }

  .footer-column {
    display: flex;
    flex-direction: column;
  }

  .footer-logo {
    width: 180px;
    margin-bottom: 1.5rem;
  }

  .footer-tagline {
    font-size: 0.875rem;
    color: #6b7280;
    font-style: italic;
    margin-top: -1rem;
    margin-bottom: 2rem;
  }

  .social-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 1rem;
  }

  .social-icons {
    display: flex;
    gap: 0.75rem;
  }

  .social-icon {
    width: 2.5rem;
    height: 2.5rem;
    border: 2px solid #9ca3af;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #6b7280;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .social-icon:hover {
    border-color: #2563eb;
    color: #2563eb;
    transform: translateY(-2px);
  }

  .footer-column-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 1.5rem;
  }

  .footer-links {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .footer-link {
    color: #6b7280;
    text-decoration: none;
    font-size: 0.938rem;
    transition: color 0.3s ease;
    cursor: pointer;
  }

  .footer-link:hover {
    color: #2563eb;
  }

  .subscribe-text {
    font-size: 0.938rem;
    color: #6b7280;
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }

  .email-container {
    display: flex;
    gap: 0.5rem;
  }

  .email-input {
    flex: 1;
    padding: 0.875rem 1rem;
    border: 1px solid #d1d5db;
    border-radius: 0.5rem;
    font-size: 0.938rem;
    outline: none;
    transition: border-color 0.3s ease;
  }

  .email-input:focus {
    border-color: #2563eb;
  }

  .send-button {
    padding: 0.875rem 2rem;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 0.5rem;
    font-size: 0.938rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .send-button:hover {
    background: #1d4ed8;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
  }

  .footer-divider {
    height: 1px;
    background: #d1d5db;
    margin-bottom: 2rem;
  }

  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .copyright {
    font-size: 0.875rem;
    color: #6b7280;
  }

  .payment-section {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .payment-text {
    font-size: 0.875rem;
    color: #6b7280;
    font-weight: 500;
  }

  .payment-icons {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .payment-icon {
    height: 28px;
    width: auto;
    object-fit: contain;
  }

  .scroll-to-top {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 3.5rem;
    height: 3.5rem;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
    z-index: 100;
  }

  .scroll-to-top:hover {
    background: #1d4ed8;
    transform: translateY(-4px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  }

  .scroll-text {
    font-size: 0.625rem;
    margin-top: 0.125rem;
    text-align: center;
    line-height: 1;
  }

  .whatsapp-button {
    position: fixed;
    bottom: 7rem;
    right: 2rem;
    width: 3.5rem;
    height: 3.5rem;
    background: #25d366;
    color: white;
    border: none;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
    z-index: 100;
  }

  .whatsapp-button:hover {
    background: #20ba5a;
    transform: scale(1.1);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 1024px) {
    .footer-main {
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }

    .footer-column:first-child {
      grid-column: 1 / -1;
    }

    .footer-column:last-child {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 768px) {
    .footer-main {
      grid-template-columns: 1fr;
    }

    .footer-bottom {
      flex-direction: column;
      gap: 1.5rem;
      text-align: center;
    }

    .payment-section {
      flex-direction: column;
      gap: 0.75rem;
    }

    .email-container {
      flex-direction: column;
    }

    .scroll-to-top,
    .whatsapp-button {
      right: 1rem;
    }

    .whatsapp-button {
      bottom: 6rem;
    }
  }
`;

const Footer = () => {
  const [email, setEmail] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/1234567890', '_blank');
  };

  const handleSubmit = () => {
    if (email) {
      console.log('Email submitted:', email);
      alert('Thank you for subscribing!');
      setEmail('');
    }
  };

  return (
    <>
      <style>{styles}</style>
      <footer className="footer-section">
        <div className="footer-container">
          <div className="footer-main">
            {/* Brand Column */}
            <div className="footer-column">
              <svg className="footer-logo" viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#84cc16', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#22c55e', stopOpacity: 1}} />
                  </linearGradient>
                </defs>
                <path d="M 10 10 L 190 10 L 180 50 L 20 50 Z" fill="url(#logoGradient)" />
                <text x="50" y="38" fill="#1f2937" fontFamily="Arial, sans-serif" fontSize="24" fontWeight="bold">Symphony</text>
              </svg>
              <div className="footer-tagline">Thinking of Tomorrow</div>
              
              <div className="social-title">Follow us</div>
              <div className="social-icons">
                <div className="social-icon">
                  <Facebook size={20} />
                </div>
                <div className="social-icon">
                  <Instagram size={20} />
                </div>
                <div className="social-icon">
                  <Youtube size={20} />
                </div>
                <div className="social-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </div>
                <div className="social-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" stroke="white" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
                <div className="social-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Explore Column */}
            <div className="footer-column">
              <h3 className="footer-column-title">Explore</h3>
              <div className="footer-links">
                <a href="#" className="footer-link">Track Your Order</a>
                <a href="#" className="footer-link">Home</a>
                <a href="#" className="footer-link">Help Centre</a>
                <a href="#" className="footer-link">About Us</a>
                <a href="#" className="footer-link">Consumer Complaint Details</a>
                <a href="#" className="footer-link">Blogs</a>
                <a href="#" className="footer-link">Contact Us</a>
              </div>
            </div>

            {/* Shop Column */}
            <div className="footer-column">
              <h3 className="footer-column-title">Shop</h3>
              <div className="footer-links">
                <a href="#" className="footer-link">Spot Coolers</a>
                <a href="#" className="footer-link">Personal Coolers</a>
                <a href="#" className="footer-link">Tower Coolers</a>
                <a href="#" className="footer-link">Tower Fans</a>
                <a href="#" className="footer-link">Desert Coolers</a>
                <a href="#" className="footer-link">Smart Coolers</a>
                <a href="#" className="footer-link">Industrial Coolers</a>
                <a href="#" className="footer-link">Silent Coolers</a>
                <a href="#" className="footer-link">Water Heaters</a>
              </div>
            </div>

            {/* Policies Column */}
            <div className="footer-column">
              <h3 className="footer-column-title">Policies</h3>
              <div className="footer-links">
                <a href="#" className="footer-link">Terms of Use</a>
                <a href="#" className="footer-link">Warranty Terms</a>
                <a href="#" className="footer-link">Delivery & Shipping Policy</a>
                <a href="#" className="footer-link">Privacy Policy</a>
                <a href="#" className="footer-link">Cancellation, Return & Refund Policy</a>
                <a href="#" className="footer-link">Payment Policy</a>
              </div>
            </div>

            {/* Subscribe Column */}
            <div className="footer-column">
              <h3 className="footer-column-title">Subscribe To Us</h3>
              <p className="subscribe-text">
                Enter your email below to be the first to know about new products.
              </p>
              <div className="email-container">
                <input 
                  type="email" 
                  className="email-input" 
                  placeholder="Type your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="send-button" onClick={handleSubmit}>SEND</button>
              </div>
            </div>
          </div>

          <div className="footer-divider"></div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <div className="copyright">
              Copyright © 2025 Symphony Limited.
            </div>
            
            <div className="payment-section">
              <span className="payment-text">Pay securely with Ease</span>
              <div className="payment-icons">
                <svg className="payment-icon" viewBox="0 0 40 28" fill="none">
                  <rect width="40" height="28" rx="4" fill="#016FD0"/>
                  <text x="20" y="18" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">AMEX</text>
                </svg>
                <svg className="payment-icon" viewBox="0 0 40 28" fill="none">
                  <rect width="40" height="28" rx="4" fill="#1A1F71"/>
                  <text x="20" y="18" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">VISA</text>
                </svg>
                <svg className="payment-icon" viewBox="0 0 40 28" fill="none">
                  <rect width="40" height="28" rx="4" fill="#FF6000"/>
                  <text x="20" y="18" fill="white" fontSize="8" fontWeight="bold" textAnchor="middle">RuPay</text>
                </svg>
                <svg className="payment-icon" viewBox="0 0 40 28" fill="none">
                  <rect width="40" height="28" rx="4" fill="#EB001B"/>
                  <circle cx="14" cy="14" r="8" fill="#F79E1B" opacity="0.8"/>
                  <circle cx="26" cy="14" r="8" fill="#EB001B"/>
                </svg>
                <svg className="payment-icon" viewBox="0 0 40 28" fill="none">
                  <rect width="40" height="28" rx="4" fill="#5F259F"/>
                  <text x="20" y="18" fill="white" fontSize="9" fontWeight="bold" textAnchor="middle">PhonePe</text>
                </svg>
                <svg className="payment-icon" viewBox="0 0 40 28" fill="none">
                  <rect width="40" height="28" rx="4" fill="#097BED"/>
                  <text x="20" y="18" fill="white" fontSize="7" fontWeight="bold" textAnchor="middle">Google Pay</text>
                </svg>
                <svg className="payment-icon" viewBox="0 0 40 28" fill="none">
                  <rect width="40" height="28" rx="4" fill="#002970"/>
                  <text x="20" y="18" fill="white" fontSize="9" fontWeight="bold" textAnchor="middle">BHIM</text>
                </svg>
                <svg className="payment-icon" viewBox="0 0 40 28" fill="none">
                  <rect width="40" height="28" rx="4" fill="#002970"/>
                  <text x="20" y="18" fill="#00BAF2" fontSize="8" fontWeight="bold" textAnchor="middle">Paytm</text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        {/* <button className="scroll-to-top" onClick={scrollToTop}>
          <ArrowUp size={20} />
          <span className="scroll-text">Scroll to Top</span>
        </button> */}

        {/* WhatsApp Button */}
        <button className="whatsapp-button" onClick={handleWhatsApp}>
          <MessageCircle size={24} />
        </button>
      </footer>
    </>
  );
};

export default Footer;