import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import heroImg from "../assets/zumba_instuctor.jpg";
import danceImg from "../assets/gallery4.png";
import energyImg from "../assets/gallery2.png";
import smileImg from "../assets/galler1.png";

// Import all pages you want to show inside Home
import About from "./About";
import Schedule from "./Schedule";
import Pricing from "./Pricing";
import GalleryPage from "./Gallery";
import Testimonials from "./Testimonials";
import Contact from "./Contact";

function Home() {
  const navigate = useNavigate();

  // open YouTube video in a new tab
  const handleWatchVideo = () => {
    window.open("https://youtu.be/O9Mum4zDXuk?si=TD5cG-rom6s-uDby", "_blank");
  };

  // public join form
  const handleJoinNow = () => {
    navigate("/joinnow");
  };

  // admin login
  const handleLoginNow = () => {
    navigate("/login");
  };

  // ========== SCROLL ACTIVE NAVBAR HIGHLIGHT ==========
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: "home-section", name: "Home" },
        { id: "about-section", name: "About" },
        { id: "schedule-section", name: "Schedule" },
        { id: "pricing-section", name: "Pricing" },
        { id: "gallerypage-section", name: "Gallery" },
        { id: "testimonials-section", name: "Testimonials" },
        { id: "contact-section", name: "Contact" },
        // { id: "cta-section", name: "Login" },
      ];

      let scrollPos = window.scrollY + 200;

      sections.forEach((sec) => {
        const element = document.getElementById(sec.id);
        const navItem = document.querySelector(
          `.nav-link[data-name="${sec.name}"]`
        );

        if (element && navItem) {
          if (
            scrollPos >= element.offsetTop &&
            scrollPos < element.offsetTop + element.offsetHeight
          ) {
            document
              .querySelectorAll(".nav-link")
              .forEach((a) => a.classList.remove("active"));
            navItem.classList.add("active");
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // =====================================================

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section id="home-section" className="hero">
        <div className="hero-text">
          <p className="tagline">💃 Let's Groove, Sweat & Shine!</p>
          <h1>
            Welcome to <span>ABG Zumba Classes</span>
          </h1>
          <p className="subtext">
            Experience fitness in the most exciting way possible!
            ABG Zumba combines rhythm, movement, and fun to keep you healthy and happy.
            Join us today and be part of our energetic community!
          </p>

          <ul className="benefits-list">
            <li>🔥 Burn up to 600 calories per session</li>
            <li>🎶 Dance to energetic Latin and Bollywood beats</li>
            <li>🧘‍♀️ Boost mood & confidence</li>
            <li>💪 Improve flexibility and stamina</li>
          </ul>

          <div className="cta-buttons">
            <button className="book-btn" onClick={handleJoinNow}>
              Join Now
            </button>
            <button className="video-btn" onClick={handleWatchVideo}>
              ▶ Watch Our Dance
            </button>
          </div>
        </div>

        <div className="hero-img">
          <img src={heroImg} alt="Zumba Instructor" />
          <div className="floating-card">
            <h4>Start Today</h4>
            <p>Begin Your Fitness journey </p>
          </div>
        </div>
      </section>

      {/* ===== GALLERY SECTION ===== */}
      <section id="gallery-section" className="gallery">
        <h2>✨ Feel the Energy ✨</h2>
        <div className="gallery-grid">
          <div className="gallery-item">
            <img src={danceImg} alt="Zumba Dance" />
            <h3>Dynamic Dance Sessions</h3>
            <p>Join high-energy routines that make every class feel like a party!</p>
          </div>
          <div className="gallery-item">
            <img src={energyImg} alt="Zumba Energy" />
            <h3>Unstoppable Energy</h3>
            <p>Our instructors bring passion and power that keeps you moving till the end.</p>
          </div>
          <div className="gallery-item">
            <img src={smileImg} alt="Zumba Smiles" />
            <h3>Smiles & Sweat</h3>
            <p>Leave every session with a smile — fitness has never been this fun!</p>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section id="choose-section" className="choose-us">
        <h2>💪 Why Choose ABG Zumba?</h2>
        <div className="choose-grid">
          <div className="card">
            <h3>🏋️ Certified Instructors</h3>
            <p>
              Learn from experienced trainers who bring passion, music, and energy into every move.
            </p>
          </div>
          <div className="card">
            <h3>🎧 Music That Moves You</h3>
            <p>
              Enjoy curated playlists with Latin, Hip-hop, and Bollywood beats that keep you grooving.
            </p>
          </div>
          <div className="card">
            <h3>👫 Supportive Community</h3>
            <p>
              Train with positive people who motivate, inspire, and celebrate your fitness journey.
            </p>
          </div>
          <div className="card">
            <h3>🌈 Flexible Timings</h3>
            <p>
              Morning or evening — choose classes that fit your lifestyle and comfort.
            </p>
          </div>
        </div>
      </section>

      {/* ===== CTA LOGIN ===== */}
      <section id="cta-section" className="cta">
        <h2>🔥 Ready to Dance Your Way to Fitness?</h2>
        <p>
          If you're the admin, please login to manage requests and view the dashboard.
        </p>
        <button className="join-btn" onClick={handleLoginNow}>
          Login Now
        </button>
      </section>

      {/* =============================
           ALL OTHER PAGES CALLED HERE
        ============================== */}

      <div id="about-section">
        <About />
      </div>

      <div id="schedule-section">
        <Schedule />
      </div>

      <div id="pricing-section">
        <Pricing />
      </div>

      {/* 🔥 FIXED: duplicate ID replaced */}
      <div id="gallerypage-section">
        <GalleryPage />
      </div>

      <div id="testimonials-section">
        <Testimonials />
      </div>

      <div id="contact-section">
        <Contact />
      </div>

      {/* ===== INTERNAL CSS (UNCHANGED) ===== */}
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        body {
          background: #fff;
          color: #333;
          overflow-x: hidden;
        }

        /* HERO */
        .hero {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 100px 80px;
          background: linear-gradient(135deg, #fff0f5, #f7f3ff);
          flex-wrap: wrap;
          animation: fadeIn 1.5s ease;
        }

        .hero-text {
          flex: 1;
          min-width: 300px;
          max-width: 50%;
          animation: slideInLeft 1s ease;
        }

        .tagline {
          background: #ffe3f2;
          display: inline-block;
          padding: 6px 14px;
          border-radius: 15px;
          color: #d63384;
          font-weight: 500;
          margin-bottom: 20px;
        }

        .hero-text h1 {
          font-size: 50px;
          color: #111;
          line-height: 1.2;
        }

        .hero-text h1 span {
          color: #9b00ff;
        }

        .subtext {
          margin-top: 15px;
          font-size: 17px;
          color: #555;
          line-height: 1.6;
        }

        .benefits-list {
          margin-top: 20px;
          list-style: none;
        }

        .benefits-list li {
          margin-bottom: 8px;
          font-size: 16px;
          color: #444;
          position: relative;
          padding-left: 25px;
        }

        .benefits-list li::before {
          content: "✨";
          position: absolute;
          left: 0;
        }

        .cta-buttons {
          margin-top: 30px;
          display: flex;
          gap: 20px;
        }

        .book-btn {
          background: #d63384;
          color: #fff;
          border: none;
          padding: 12px 25px;
          border-radius: 30px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
        }

        .book-btn:hover {
          background: #ff4fa5;
        }

        .video-btn {
          background: transparent;
          border: 2px solid #d63384;
          color: #d63384;
          padding: 12px 25px;
          border-radius: 30px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
        }

        .video-btn:hover {
          background: #d63384;
          color: #fff;
        }

        .hero-img {
          flex: 1;
          display: flex;
          justify-content: center;
          position: relative;
          min-width: 300px;
          animation: slideInRight 1s ease;
        }

        .hero-img img {
          width: 80%;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .floating-card {
          position: absolute;
          bottom: 20px;
          left: 40px;
          background: #fff;
          padding: 15px 25px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          text-align: center;
          animation: floatUp 3s ease-in-out infinite;
        }

        /* GALLERY */
        .gallery {
          text-align: center;
          padding: 70px 30px;
          background: #fef9ff;
        }

        .gallery h2 {
          font-size: 36px;
          margin-bottom: 30px;
          color: #9b00ff;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
        }

        .gallery-item {
          background: #fff;
          border-radius: 15px;
          padding: 15px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease;
        }

        .gallery-item:hover {
          transform: translateY(-5px);
        }

        .gallery-item img {
          width: 100%;
          border-radius: 15px;
          margin-bottom: 10px;
        }

        .gallery-item h3 {
          color: #d63384;
          margin-bottom: 5px;
        }

        /* CHOOSE US */
        .choose-us {
          text-align: center;
          padding: 80px 50px;
        }

        .choose-us h2 {
          font-size: 38px;
          margin-bottom: 40px;
          color: #d63384;
        }

        .choose-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .card {
          background: #fff0f5;
          padding: 25px;
          border-radius: 15px;
          transition: transform 0.3s, box-shadow 0.3s;
          cursor: pointer;
        }

        .card:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .card h3 {
          color: #9b00ff;
          margin-bottom: 10px;
        }

        /* CTA */
        .cta {
          text-align: center;
          padding: 80px 40px;
          background: linear-gradient(135deg, #ffe3f2, #f3e5f5);
        }

        .cta h2 {
          font-size: 34px;
          color: #111;
        }

        .cta p {
          margin: 15px 0 30px;
          font-size: 17px;
          color: #444;
        }

        .join-btn {
          background: #9b00ff;
          color: #fff;
          padding: 12px 30px;
          border-radius: 30px;
          font-size: 16px;
          border: none;
          cursor: pointer;
          transition: 0.3s;
        }

        .join-btn:hover {
          background: #b94fff;
        }

        /* ANIMATIONS */
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }

        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes floatUp {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .hero {
            flex-direction: column;
            text-align: center;
            padding: 60px 20px;
          }
          .hero-text, .hero-img {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

export default Home;
