import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        {/* ===== MAP SECTION ===== */}
        <div className="footer-map">
          <h3>Find Us</h3>
          <iframe
            title="Zumba Map"
            src="https://www.google.com/maps?q=Ultimate+Fitness+Gym,+Narendra+Nagar,+Vasud+Road,+Sangola&output=embed"
            loading="lazy"
          ></iframe>

          <p className="map-address">
            📍 Ultimate Fitness Gym, Narendra Nagar, Vasud Road, Sangola <br />
            📞 84325 08785
          </p>
        </div>

        {/* ===== BRAND SECTION ===== */}
        <div className="footer-brand">
          <h2>
            ABG <span>Zumba Classes</span>
          </h2>
          <p>
            Transform your life through dance and fitness.  
            Join our vibrant Zumba community and move with joy!
          </p>

          <div className="social-icons">
            <a href="https://www.facebook.com/share/1PrEVHvED5/" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/aeshh_zumba_fitness_?igsh=bDY3cHpzNzduM2Fp" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://youtu.be/O9Mum4zDXuk?si=TD5cG-rom6s-uDby" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* ===== QUICK LINKS ===== */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/schedule">Class Schedule</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
          </ul>
        </div>

        {/* ===== CLASS TYPES ===== */}
        <div className="footer-classes">
          <h3>Our Classes</h3>
          <ul>
            <li>Zumba Fitness</li>
            <li>Zumba Gold (Seniors)</li>
            <li>Zumba Kids</li>
            <li>Online Classes</li>
            <li>Private Sessions</li>
            <li>Corporate Programs</li>
          </ul>
        </div>

      </div>

      {/* ===== BOTTOM AREA ===== */}
      <div className="footer-bottom">
        <p>© 2025 ABG Zumba Classes. All rights reserved.</p>
        <p>
          Made with ❤️ for fitness lovers |  
          <a href="#"> Privacy Policy </a> |  
          <a href="#"> Terms of Service </a> |  
          <a href="#"> Refund Policy </a>
        </p>
      </div>

      <style>{`
        .footer {
          background: #0b0b22;
          color: #ccc;
          padding-top: 50px;
          font-family: 'Poppins', sans-serif;
        }

        /* GRID LAYOUT */
        .footer-top {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 40px;
          padding: 0 60px 50px;
        }

        /* MAP STYLING */
        .footer-map h3 {
          color: #fff;
          margin-bottom: 15px;
          font-size: 20px;
        }

        .footer-map iframe {
          width: 100%;
          height: 180px;
          border: none;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        }

        .map-address {
          margin-top: 12px;
          font-size: 14px;
          color: #bbb;
          line-height: 1.6;
        }

        /* BRAND STYLING */
        .footer-brand h2 {
          color: #fff;
          font-size: 26px;
          margin-bottom: 10px;
        }
        .footer-brand span {
          color: #d63384;
        }

        .footer-brand p {
          color: #bbb;
          font-size: 15px;
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .social-icons a {
          color: #fff;
          font-size: 18px;
          margin-right: 15px;
          transition: 0.3s;
        }
        .social-icons a:hover {
          color: #d63384;
        }

        /* COLUMN HEADINGS */
        .footer-links h3,
        .footer-classes h3 {
          color: #fff;
          margin-bottom: 15px;
          font-size: 18px;
        }

        /* LISTS */
        .footer-links ul,
        .footer-classes ul {
          padding: 0;
          list-style: none;
        }

        .footer-links li,
        .footer-classes li {
          margin-bottom: 10px;
          font-size: 14px;
          color: #bbb;
        }

        .footer-links a {
          color: #bbb;
          text-decoration: none;
          transition: 0.3s;
        }
        .footer-links a:hover {
          color: #d63384;
        }

        /* BOTTOM FOOTER */
        .footer-bottom {
          text-align: center;
          padding: 18px;
          background: #09091a;
          border-top: 1px solid #222;
          font-size: 14px;
          color: #aaa;
        }

        .footer-bottom a {
          color: #d63384;
          margin: 0 5px;
          text-decoration: none;
        }
        .footer-bottom a:hover {
          color: #ff4fa5;
        }

        /* MOBILE FRIENDLY */
        @media (max-width: 768px) {
          .footer-top {
            padding: 0 25px 40px;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
