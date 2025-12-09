// src/pages/Contact.js
import React, { useState } from "react";
import Footer from "../components/Footer";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      alert("Please fill in your name, email, and message.");
      return;
    }
    alert(`Thanks, ${form.name}! Your message has been sent successfully.`);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  // WhatsApp setup
  const whatsappNumber = "918432508785";
  const defaultMsg = encodeURIComponent("Hello! I have a question about ABG Zumba Classes.");
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${defaultMsg}`;

  const instaLink = "https://www.instagram.com/aeshh_zumba_fitness_?igsh=bDY3cHpzNzduM2Fp";
  const youtubeLink = "https://youtu.be/O9Mum4zDXuk?si=TD5cG-rom6s-uDby";

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <header className="contact-hero">
        <div className="contact-hero-inner">
          <h1>Contact Us</h1>
          <p>
            Have any questions or want to join our Zumba sessions? Reach out to us — we’d love to hear from you!
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="contact-main">
        {/* grid with aligned/stretching columns */}
        <div className="contact-grid">
          {/* Left - Contact Form (flex column so it can stretch) */}
          <div className="contact-form-card">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <label>
                Full Name *
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </label>

              <label>
                Email Address *
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="84325 08785"
                />
              </label>

              <label>
                Message *
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  rows="6"
                  required
                />
              </label>

              <div className="form-actions">
                <button type="submit" className="send-btn">
                  Send Message
                </button>
                <a
                  className="whatsapp-quick"
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp /> Chat on WhatsApp
                </a>
              </div>
            </form>
          </div>

          {/* Right - Info & Socials (flex column; map grows to match left height) */}
          <div className="contact-info-card">
            <div className="info-grid">
              <div className="info-item">
                <div className="icon"><FaPhoneAlt /></div>
                <div>
                  <h4>Call Us</h4>
                  <p>+91 84325 08785</p>
                  <small>Mon–Sat, 9 AM–7 PM</small>
                </div>
              </div>

              <div className="info-item">
                <div className="icon"><FaEnvelope /></div>
                <div>
                  <h4>Email Us</h4>
                  <p>ash.gavade23@gmail.com</p>
                  <small>We reply within 24 hours</small>
                </div>
              </div>

              <div className="info-item">
                <div className="icon"><FaMapMarkerAlt /></div>
                <div>
                  <h4>Visit Us</h4>
                  <p>Ultimate Fitness Gym<br />Narendra Nagar, Vasud Road, Sangola</p>
                </div>
              </div>

              <div className="info-item">
                <div className="icon">⏰</div>
                <div>
                  <h4>Class Hours</h4>
                  <p>Mon–Sat</p>
                  <small>6 AM – 9 PM</small>
                </div>
              </div>
            </div>

            {/* Map - set to flex:1 so it grows to match form height */}
            <div className="map-wrap">
              <iframe
                title="ABG Zumba Location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  "Ultimate Fitness Gym Narendra Nagar Vasud Road Sangola"
                )}&output=embed`}
                loading="lazy"
                allowFullScreen
              ></iframe>
            </div>

            <div className="chat-card">
              <div>
                <h4>Chat with us on WhatsApp</h4>
                <p>Get instant replies to your questions!</p>
              </div>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="start-chat">
                <FaWhatsapp /> Start Chat
              </a>
            </div>

            <div className="follow-card">
              <h4>Follow Us on Social Media</h4>
              <p>Stay updated with our latest classes, events, and tips!</p>

              <div className="social-row">
                <a href="#" title="Facebook"><FaFacebookF /></a>
                <a href={instaLink} target="_blank" rel="noreferrer" title="Instagram"><FaInstagram /></a>
                <a href={youtubeLink} target="_blank" rel="noreferrer" title="YouTube"><FaYoutube /></a>
                <a href="#" title="Twitter"><FaTwitter /></a>
              </div>

              <div className="social-handles">
                <p><strong>Instagram:</strong> @aeshh_zumba_fitness_</p>
                <p><strong>YouTube:</strong> ABG Zumba Classes</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Internal CSS */}
      <style>{`
        :root {
          --pink: #d63384;
          --purple: #9b00ff;
          --muted: #6b7280;
        }

        body, html, .contact-page {
          margin: 0;
          padding: 0;
          font-family: 'Poppins', sans-serif;
          background: #fff;
        }

        .contact-hero {
          background: linear-gradient(90deg, var(--pink), var(--purple));
          color: white;
          text-align: center;
          padding: 70px 20px;
          animation: fadeIn 0.9s ease-in;
        }

        .contact-hero h1 {
          font-size: 44px;
          margin-bottom: 10px;
          font-weight: 700;
        }

        .contact-main {
          max-width: 1200px;
          margin: 40px auto;
          padding: 0 20px 60px;
        }

        /* GRID: ensure both columns stretch to same height */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          align-items: stretch; /* <-- important: makes both columns equal height */
        }

        /* LEFT: form card - make it a column flex so the form can expand */
        .contact-form-card {
          background: #fff;
          padding: 26px;
          border-radius: 14px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.06);
          display: flex;
          flex-direction: column;
        }

        .contact-form-card h2 {
          color: var(--purple);
          margin-bottom: 16px;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1; /* <-- allows form area to grow and match right column */
        }

        .contact-form label {
          display: block;
          font-weight: 500;
          font-size: 14px;
        }

        .contact-form input,
        .contact-form textarea {
          width: 100%;
          padding: 12px 14px;
          border: 1px solid #e6e6ee;
          border-radius: 10px;
          background: #fbfbff;
          font-size: 14px;
          outline: none;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border-color: var(--purple);
          box-shadow: 0 6px 18px rgba(155,0,255,0.06);
        }

        .form-actions {
          display: flex;
          gap: 12px;
          margin-top: 10px;
          align-items: center;
          flex-wrap: wrap;
        }

        .send-btn {
          background: linear-gradient(90deg, var(--pink), var(--purple));
          color: #fff;
          border: none;
          padding: 12px 18px;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 600;
        }

        .whatsapp-quick {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #25d366;
          color: white;
          padding: 12px 16px;
          border-radius: 25px;
          text-decoration: none;
          font-weight: 600;
        }

        /* RIGHT: info column layout - column flex so map can grow */
        .contact-info-card {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          background: #fff;
          border-radius: 12px;
          padding: 14px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
        }

        .info-item {
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }

        .info-item .icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: linear-gradient(90deg, rgba(214,51,132,0.06), rgba(155,0,255,0.04));
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--pink);
          font-size: 18px;
        }

        .info-item h4 { margin: 0 0 6px; font-size: 15px; }
        .info-item p { margin: 0; color: var(--muted); font-size: 14px; }
        .info-item small { display:block; margin-top:6px; color:#9aa0b0; }

        /* map grows (flex:1) so right column matches left height */
        .map-wrap {
          border-radius: 12px;
          overflow: hidden;
          height: 220px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          flex: 1; /* <-- this makes map expand if needed to match left column */
        }

        .map-wrap iframe { width: 100%; height: 100%; border: 0; }

        .chat-card {
          background: #fff;
          border-radius: 12px;
          padding: 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
        }

        .start-chat {
          background: #25d366;
          color: white;
          padding: 10px 14px;
          border-radius: 20px;
          text-decoration: none;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .follow-card {
          background: #fff;
          border-radius: 12px;
          padding: 18px;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
        }

        .social-row {
          display: flex;
          justify-content: center;
          gap: 18px;
          margin: 12px 0;
        }

        .social-row a {
          font-size: 20px;
          color: var(--purple);
          text-decoration: none;
        }

        .social-handles p {
          margin: 6px 0;
          color: var(--muted);
          font-size: 14px;
        }

        /* Animations */
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:none} }

        /* Responsive adjustments */
        @media (max-width: 980px) {
          .contact-grid { grid-template-columns: 1fr; }
          .map-wrap { height: 200px; flex: none; } /* make map natural height on narrow screens */
        }

        @media (max-width: 520px) {
          .contact-hero h1 { font-size: 28px; }
          .contact-form textarea { min-height: 120px; }
        }
      `}</style>
      

    </div>
  );
}

export default Contact;


