import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        ABG <span>Zumba</span>
      </div>

      {/* Toggle Button */}
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        <div className={`bar bar1 ${menuOpen ? "open" : ""}`}></div>
        <div className={`bar bar2 ${menuOpen ? "open" : ""}`}></div>
        <div className={`bar bar3 ${menuOpen ? "open" : ""}`}></div>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li>
          <a
            href="#home-section"
            className="nav-link"
            data-name="Home"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>
        </li>

        <li>
          <a
            href="#about-section"
            className="nav-link"
            data-name="About"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>
        </li>

        <li>
          <a
            href="#schedule-section"
            className="nav-link"
            data-name="Schedule"
            onClick={() => setMenuOpen(false)}
          >
            Schedule
          </a>
        </li>

        <li>
          <a
            href="#pricing-section"
            className="nav-link"
            data-name="Pricing"
            onClick={() => setMenuOpen(false)}
          >
            Pricing
          </a>
        </li>

        <li>
          <a
            href="#gallery-section"
            className="nav-link"
            data-name="Gallery"
            onClick={() => setMenuOpen(false)}
          >
            Gallery
          </a>
        </li>

        <li>
          <a
            href="#testimonials-section"
            className="nav-link"
            data-name="Testimonials"
            onClick={() => setMenuOpen(false)}
          >
            Testimonials
          </a>
        </li>

        <li>
          <a
            href="#contact-section"
            className="nav-link"
            data-name="Contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
        </li>

      </ul>

      {/* Join Button */}
      <Link to="/joinnow" onClick={() => setMenuOpen(false)}>
        <button className="join-btn">Join Now</button>
      </Link>

      <style>{`
        .navbar {
          width: 100%;
          position: sticky;
          top: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 70px;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(14px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          border-bottom: 1px solid rgba(255,255,255,0.3);
          z-index: 1000;
          transition: all 0.3s ease-in-out;
        }

        .logo {
          font-size: 26px;
          font-weight: 800;
          color: #000;
          letter-spacing: 1px;
        }
        .logo span {
          color: #d63384;
          font-weight: 900;
        }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 28px;
          transition: all 0.4s ease;
        }

        .nav-links a {
          text-decoration: none;
          color: #333;
          font-weight: 600;
          font-size: 15px;
          transition: 0.3s;
          position: relative;
        }

        .nav-links a.active::after {
          width: 100%;
        }

        .nav-links a::after {
          content: "";
          position: absolute;
          width: 0%;
          height: 2px;
          background: #d63384;
          bottom: -4px;
          left: 0;
          transition: width 0.3s;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .join-btn {
          background: #d63384;
          color: #fff;
          border: none;
          padding: 10px 30px;
          border-radius: 40px;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(214, 51, 132, 0.5);
        }

        /* MOBILE */
        .menu-toggle {
          display: none;
          flex-direction: column;
          cursor: pointer;
          width: 30px;
          height: 25px;
          justify-content: space-between;
        }

        /* Added Toggle Animation (ONLY THIS NEW PART) */
        .bar {
          width: 100%;
          height: 3px;
          background: #333;
          transition: 0.4s;
          border-radius: 2px;
        }
        .bar1.open {
          transform: translateY(8px) rotate(45deg);
        }
        .bar2.open {
          opacity: 0;
        }
        .bar3.open {
          transform: translateY(-8px) rotate(-45deg);
        }

        @media (max-width: 900px) {
          .menu-toggle {
            display: flex;
          }
          .nav-links {
            position: absolute;
            top: 70px;
            right: 0;
            width: 100%;
            background: rgba(255,255,255,0.9);
            flex-direction: column;
            gap: 20px;
            padding: 25px 0;
            border-radius: 0 0 20px 20px;
            transform: translateY(-200%);
            opacity: 0;
            pointer-events: none;
          }
          .nav-links.active {
            transform: translateY(0);
            opacity: 1;
            pointer-events: auto;
          }
          .join-btn {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}

export default Navbar;
