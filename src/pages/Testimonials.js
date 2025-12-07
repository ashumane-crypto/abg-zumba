// src/pages/Testimonials.js
import React from "react";

// Import images from assets folder
import T1 from "../assets/T1.png";
import T2 from "../assets/T2.png";
import T3 from "../assets/T7.png";
import T4 from "../assets/T4.png";
import T5 from "../assets/T5.png";
import T6 from "../assets/T6.png";

function Testimonials() {
  const styles = {
    container: {
      textAlign: "center",
      padding: "80px 20px",
      background: "linear-gradient(135deg, #fff0f6, #ffe3ec)",
      minHeight: "100vh",
    },
    title: {
      fontSize: "2.8rem",
      color: "#ff007f",
      fontWeight: "800",
      marginBottom: "10px",
      textTransform: "uppercase",
      letterSpacing: "1px",
    },
    subtitle: {
      color: "#444",
      fontSize: "1.1rem",
      marginBottom: "50px",
    },
    testimonialsContainer: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "30px",
      padding: "0 10%",
    },
    box: {
      background: "#fff",
      borderRadius: "20px",
      padding: "30px",
      boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
      transition: "transform 0.4s ease, box-shadow 0.4s ease",
      position: "relative",
      overflow: "hidden",
    },
    image: {
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      objectFit: "cover",
      marginBottom: "15px",
      border: "3px solid #ff007f",
    },
    name: {
      fontWeight: "bold",
      color: "#ff007f",
      marginTop: "10px",
      fontSize: "1.1rem",
    },
    text: {
      fontStyle: "italic",
      color: "#333",
      lineHeight: "1.6",
    },
    stars: {
      marginTop: "10px",
      fontSize: "1.3rem",
      letterSpacing: "4px",
      color: "#FFD700",
      transition: "transform 0.3s ease",
      textShadow: "0 0 8px rgba(255, 215, 0, 0.6)",
    },
    cta: {
      marginTop: "60px",
      background: "#ff007f",
      color: "#fff",
      padding: "18px 30px",
      borderRadius: "30px",
      display: "inline-block",
      fontWeight: "bold",
      textDecoration: "none",
      boxShadow: "0 6px 15px rgba(255,0,127,0.3)",
      transition: "transform 0.3s ease, background 0.3s ease",
    },
  };

  const testimonials = [
    {
      name: "Ritika Gosavi",
      text: "“I lost 10 kgs in 3 months! Zumba at this studio is full of energy and happiness.”",
      image: T1,
      stars: 5,
    },
    {
      name: "Aaravi Patel",
      text: "“Every class feels like a party! The instructors are amazing and motivating.”",
      image: T2,
      stars: 4,
    },
    {
      name: "Sneha Patil",
      text: "“The energy here is contagious! I’ve become more confident and fit than ever.”",
      image: T3,
      stars: 5,
    },
    {
      name: "Roshani Desai",
      text: "“Joining this studio was the best decision! It’s fun, fitness, and family all in one.”",
      image: T4,
      stars: 3,
    },
    {
      name: "Priya Kadam",
      text: "“Zumba made me fall in love with fitness again. The vibe and music are unbeatable!”",
      image: T5,
      stars: 4,
    },
    {
      name: "Kiran Shinde",
      text: "“I’ve met amazing people and built confidence through every class. Truly life-changing!”",
      image: T6,
      stars: 5,
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌟 Success Stories 🌟</h1>
      <p style={styles.subtitle}>
        Hear what our amazing Zumba family says about their journey to fitness, fun, and joy!
      </p>

      <div style={styles.testimonialsContainer}>
        {testimonials.map((t, index) => (
          <div
            key={index}
            style={styles.box}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 12px 25px rgba(255,0,127,0.3)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.1)";
            }}
          >
            <img src={t.image} alt={t.name} style={styles.image} />
            <p style={styles.text}>{t.text}</p>
            <p style={styles.name}>— {t.name}</p>

            <p
              style={styles.stars}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.2) rotate(5deg)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1) rotate(0deg)")}
            >
              {"★".repeat(t.stars)}{"☆".repeat(5 - t.stars)}
            </p>
          </div>
        ))}
      </div>

      <a
        href="/contact"
        style={styles.cta}
        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        💃 Join the Zumba Movement Today!
      </a>
    </div>
  );
}

export default Testimonials;

