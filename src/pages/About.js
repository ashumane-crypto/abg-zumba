import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import instructorImg from "../assets/zumba_instuctor.jpg"; // Replace with your actual image

function About() {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      {/* HERO SECTION */}
      <header className="about-hero">
        <div className="about-hero-inner">
          <h1>Meet Our Zumba Instructor</h1>
          <p className="lead">
            Energy, rhythm, and joy — all come alive with our certified trainer <strong>Ashwini Gavade</strong>.
          </p>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="about-main">
        {/* Instructor Section */}
        <section className="profile-section">
          <div className="profile-image-wrapper">
            <img
              src={instructorImg}
              alt="Ashwini Gavade - Zumba Instructor"
              className="profile-image"
            />
            <div className="badge">Lead Instructor</div>
          </div>

          <div className="profile-text">
            <h2 className="name">Ashwini Gavade</h2>
            <p className="bio">
              Hello! I’m Ashwini, a passionate and certified Zumba instructor
              with over 8 years of experience transforming fitness into fun.
              My goal is to make every session full of energy, confidence, and positivity.
            </p>
            <p className="bio">
              Each class I design blends dynamic dance movements, cardio training,
              and a splash of creativity — perfect for anyone who wants to
              improve fitness while enjoying every beat.
            </p>
            <p className="bio">
              Join me to experience the rhythm of movement and the magic of dance fitness
              that not only shapes your body but also refreshes your mind and spirit.
            </p>

            <div className="cta-row">
              <button
                className="primary-cta"
                onClick={() => navigate("/JoinNow")}
              >
                Book a Class
              </button>
              <button
                className="ghost-cta"
                onClick={() => navigate("/schedule")}
              >
                View Schedule
              </button>
            </div>
          </div>
        </section>

        {/* What Makes Us Special */}
        <section className="why-choose-section">
          <h2>Why Choose Zumba at ABG Classes?</h2>
          <div className="choose-grid">
            <div className="choose-item">
              <h3>💃 Fun & Energetic Workouts</h3>
              <p>
                Every class is a party! Dance to lively beats that keep you motivated and smiling.
              </p>
            </div>
            <div className="choose-item">
              <h3>🏋️ Personalized Guidance</h3>
              <p>
                Get one-on-one attention and customized routines to match your comfort level and goals.
              </p>
            </div>
            <div className="choose-item">
              <h3>🎵 Music That Moves You</h3>
              <p>
                Groove to an international playlist — from Latin to Bollywood, fitness never felt this exciting.
              </p>
            </div>
            <div className="choose-item">
              <h3>💪 Health Benefits</h3>
              <p>
                Improve flexibility, burn calories, enhance mood, and boost overall stamina — all in one session.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="stats-section">
          <div className="stat">
            <h4>500+</h4>
            <p>Happy Members</p>
          </div>
          <div className="stat">
            <h4>50+</h4>
            <p>Weekly Classes</p>
          </div>
          <div className="stat">
            <h4>10+</h4>
            <p>Expert Trainers</p>
          </div>
          <div className="stat">
            <h4>100%</h4>
            <p>Positive Energy</p>
          </div>
        </section>
      </main>

      {/* INTERNAL CSS */}
      <style>{`
        :root {
          --pink: #d63384;
          --purple: #8a2be2;
          --dark: #0b0b22;
          --muted: #555;
          --bg-light: #faf6ff;
        }

        * { box-sizing: border-box; }
        body, html, .about-page { margin: 0; padding: 0; font-family: 'Poppins', sans-serif; color: #111; }

        /* HERO */
        .about-hero {
          background: linear-gradient(90deg, var(--pink), var(--purple));
          color: #fff;
          padding: 70px 30px;
          text-align: center;
          animation: fadeIn 1.2s ease both;
        }

        .about-hero-inner {
          max-width: 1000px;
          margin: 0 auto;
        }

        .about-hero h1 {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .about-hero .lead {
          font-size: 18px;
          opacity: 0.9;
        }

        /* MAIN */
        .about-main {
          max-width: 1200px;
          margin: 60px auto;
          padding: 0 20px;
        }

        /* PROFILE SECTION */
        .profile-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
        }

        .profile-image-wrapper {
          position: relative;
          text-align: center;
          animation: slideUp 1s ease both;
        }

        .profile-image {
          width: 100%;
          max-width: 480px;
          border-radius: 24px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.1);
        }

        .badge {
          position: absolute;
          top: 16px;
          right: 16px;
          background: rgba(255,255,255,0.95);
          color: var(--pink);
          padding: 8px 16px;
          border-radius: 30px;
          font-weight: 600;
          box-shadow: 0 6px 16px rgba(0,0,0,0.08);
        }

        .profile-text {
          animation: fadeIn 1.2s ease both;
        }

        .name {
          font-size: 36px;
          color: var(--dark);
          margin-bottom: 10px;
        }

        .bio {
          color: var(--muted);
          line-height: 1.7;
          font-size: 16px;
          margin-bottom: 14px;
        }

        .cta-row {
          display: flex;
          gap: 16px;
          margin-top: 20px;
          flex-wrap: wrap;
        }

        .primary-cta {
          background: linear-gradient(90deg, var(--pink), var(--purple));
          color: #fff;
          border: none;
          padding: 12px 24px;
          border-radius: 30px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
          box-shadow: 0 10px 25px rgba(138,43,226,0.2);
        }

        .primary-cta:hover {
          transform: translateY(-3px);
        }

        .ghost-cta {
          background: transparent;
          border: 2px solid var(--pink);
          color: var(--pink);
          padding: 12px 22px;
          border-radius: 30px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        .ghost-cta:hover {
          background: var(--pink);
          color: #fff;
        }

        /* WHY CHOOSE SECTION */
        .why-choose-section {
          margin-top: 70px;
          text-align: center;
          background: var(--bg-light);
          padding: 60px 20px;
          border-radius: 20px;
          animation: fadeIn 1.4s ease both;
        }

        .why-choose-section h2 {
          font-size: 32px;
          color: var(--dark);
          margin-bottom: 40px;
        }

        .choose-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .choose-item {
          background: #fff;
          border-radius: 14px;
          padding: 24px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .choose-item:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.08);
        }

        .choose-item h3 {
          color: var(--pink);
          margin-bottom: 10px;
          font-size: 18px;
        }

        .choose-item p {
          color: var(--muted);
          line-height: 1.6;
        }

        /* STATS SECTION */
        .stats-section {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 20px;
          margin-top: 50px;
        }

        .stat {
          flex: 1;
          background: linear-gradient(180deg, rgba(155,0,255,0.06), rgba(214,51,132,0.04));
          border-radius: 14px;
          padding: 20px;
          text-align: center;
          box-shadow: 0 6px 16px rgba(0,0,0,0.05);
        }

        .stat h4 {
          font-size: 28px;
          color: var(--purple);
          margin: 0;
        }

        .stat p {
          color: var(--muted);
          font-size: 14px;
          margin-top: 6px;
        }

        /* ANIMATIONS */
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        /* RESPONSIVE */
        @media (max-width: 960px) {
          .profile-section {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .profile-image { max-width: 400px; }
          .stats-section { flex-direction: column; align-items: center; }
        }

        @media (max-width: 480px) {
          .about-hero h1 { font-size: 30px; }
          .about-hero .lead { font-size: 15px; }
          .name { font-size: 26px; }
          .bio { font-size: 14px; }
        }
      `}</style>
      
    </div>
  );
}

export default About;

