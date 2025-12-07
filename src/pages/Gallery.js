import React from "react";

function Gallery() {
  // Import images directly from main assets folder
  const galleryImages = [
    require("../assets/gallery3.png"),
    require("../assets/gallery10.png"),
    require("../assets/gallery4.png"),
    require("../assets/gallery9.png"),
    require("../assets/gallery2.png"),
    require("../assets/gallery5.png"),
    require("../assets/gallery7.png"),
    require("../assets/gallery8.png"),
  ];

  return (
    <div className="gallery-wrapper">
      {/* Header Content */}
      <section className="gallery-head">
        <h1 className="gallery-title">💃 Zumba Moments 💖</h1>
        <p className="gallery-desc">
          Feel the energy, passion, and rhythm from our unforgettable Zumba
          classes! Every picture captures joy, fitness, and powerful vibes.
        </p>
      </section>

      {/* Image Grid */}
      <div className="gallery-grid">
        {galleryImages.map((img, i) => (
          <div className="gallery-card fade-in" key={i}>
            <img src={img} alt={`Zumba ${i + 1}`} />
          </div>
        ))}
      </div>

      {/* Information Section */}
      <section className="gallery-info">
        <h2>✨ What Makes Our Zumba Classes Special?</h2>
        <p>
          Our Zumba sessions are not just workouts—they are energetic dance
          parties filled with fun, rhythm, and community. Whether you're
          experienced or a beginner, you will feel the excitement!
        </p>

        <ul>
          <li>🔥 High-intensity dance workouts</li>
          <li>🎶 Music that keeps you moving</li>
          <li>💪 Full body strength & cardio</li>
          <li>😊 Motivating and friendly coaches</li>
          <li>📸 Weekly fun group photos</li>
        </ul>
      </section>

      <style>{`
        .gallery-wrapper {
          min-height: 100vh;
          background: linear-gradient(135deg, #fff0f6, #ffe3ec);
          padding: 60px 20px 100px;
          text-align: center;
          font-family: "Poppins", sans-serif;
        }

        .gallery-head {
          margin-bottom: 50px;
          animation: fadeDown 1s ease forwards;
        }

        .gallery-title {
          font-size: 2.7rem;
          font-weight: 800;
          color: #ff007f;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .gallery-desc {
          font-size: 1.1rem;
          color: #444;
          max-width: 750px;
          margin: 10px auto;
        }

        /* Image Grid */
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
          max-width: 1200px;
          margin: auto;
          margin-bottom: 60px;
        }

        .gallery-card {
          position: relative;
          overflow: hidden;
          border-radius: 18px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.12);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }

        .gallery-card img {
          width: 100%;
          height: 260px;
          object-fit: cover;
          border-radius: 18px;
          transition: transform 0.5s ease, filter 0.4s ease;
        }

        .gallery-card:hover {
          transform: translateY(-10px) scale(1.03);
          box-shadow: 0 20px 40px rgba(255, 0, 127, 0.3);
        }

        .gallery-card:hover img {
          transform: scale(1.1);
          filter: brightness(1.15) saturate(1.2);
        }

        /* Info Section */
        .gallery-info {
          background: #fff;
          padding: 40px 20px;
          max-width: 900px;
          margin: auto;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          animation: fadeUp 1.2s ease forwards;
        }

        .gallery-info h2 {
          color: #ff007f;
          font-size: 2rem;
          margin-bottom: 15px;
        }

        .gallery-info ul {
          list-style: none;
          padding: 0;
          margin-top: 15px;
        }

        .gallery-info li {
          font-size: 1.1rem;
          padding: 8px 0;
          font-weight: 600;
          color: #333;
        }

        /* Animations */
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .fade-in {
          animation: fadeIn 1s ease forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 600px) {
          .gallery-title { font-size: 2.1rem; }
          .gallery-desc { font-size: 1rem; }
        }
      `}</style>
    </div>
  );
}

export default Gallery;


