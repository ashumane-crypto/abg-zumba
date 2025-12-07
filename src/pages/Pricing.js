import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Pricing() {
  const [billing, setBilling] = useState("monthly");
  const navigate = useNavigate();

  return (
    <div className="pricing-page">
      {/* Hero Section */}
      <section className="pricing-hero">
        <h1>Pricing & Packages</h1>
        <p>Choose the perfect plan that fits your fitness goals and budget</p>
      </section>

      {/* Offer Banner */}
      <div className="offer-banner">
        <span>🎁 Limited Time Offer: Get 20% OFF on Quarterly Plans! Use code:</span>
        <span className="offer-code">ZUMBA20</span>
      </div>

      {/* Toggle Billing */}
      <div className="billing-toggle">
        <span
          className={billing === "monthly" ? "active" : ""}
          onClick={() => setBilling("monthly")}
        >
          Monthly
        </span>
        <div
          className="switch"
          onClick={() =>
            setBilling(billing === "monthly" ? "quarterly" : "monthly")
          }
        >
          <div className={`circle ${billing}`}></div>
        </div>
        <span
          className={billing === "quarterly" ? "active" : ""}
          onClick={() => setBilling("quarterly")}
        >
          Quarterly
        </span>
        {billing === "quarterly" && (
          <span className="save-text">Save up to 20%</span>
        )}
      </div>

      {/* Pricing Cards */}
      <section className="pricing-cards">
        {[
          {
            title: "Basic Plan",
            price: billing === "monthly" ? "₹999/mo" : "₹2399/3mo",
            desc: "Perfect for beginners to start their Zumba journey.",
            features: [
              "3 Classes per week",
              "Access to community",
              "Flexible timings",
            ],
          },
          {
            title: "Standard Plan",
            price: billing === "monthly" ? "₹1499/mo" : "₹3599/3mo",
            desc: "Ideal for regular dancers who love weekly energy boosts.",
            features: [
              "5 Classes per week",
              "All Basic benefits",
              "Exclusive fitness tips",
            ],
            popular: true,
          },
          {
            title: "Premium Plan",
            price: billing === "monthly" ? "₹1999/mo" : "₹4799/3mo",
            desc: "For those who want the full Zumba experience & results!",
            features: [
              "Unlimited Classes",
              "Priority booking",
              "Personal trainer access",
            ],
          },
        ].map((plan, i) => (
          <div
            key={i}
            className={`plan-card ${plan.popular ? "popular" : ""}`}
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            {plan.popular && <div className="ribbon">MOST POPULAR</div>}
            <h3>{plan.title}</h3>
            <p className="price">{plan.price}</p>
            <p className="desc">{plan.desc}</p>
            <ul>
              {plan.features.map((f, idx) => (
                <li key={idx}>✅ {f}</li>
              ))}
            </ul>
            <button className="join-btn" onClick={() => navigate("/joinnow")}>
              Join Now
            </button>
          </div>
        ))}
      </section>

      {/* CSS Styling */}
      <style>{`
        :root {
          --pink: #d63384;
          --purple: #9b00ff;
          --orange: #ff8c00;
          --dark: #111;
        }

        body, html {
          margin: 0;
          font-family: "Poppins", sans-serif;
          background: #fff;
        }

        .pricing-hero {
          text-align: center;
          padding: 70px 20px;
          color: #fff;
          background: linear-gradient(90deg, var(--pink), var(--purple));
          animation: fadeIn 1s ease;
        }

        .pricing-hero h1 {
          font-size: 48px;
          margin-bottom: 10px;
          font-weight: 600;
        }

        .pricing-hero p {
          font-size: 18px;
          opacity: 0.95;
        }

        .offer-banner {
          background: linear-gradient(90deg, #ffb700, var(--orange));
          color: #fff;
          font-weight: 600;
          text-align: center;
          padding: 12px;
        }

        .offer-code {
          background: #fff;
          color: var(--orange);
          padding: 4px 10px;
          margin-left: 8px;
          border-radius: 6px;
          font-weight: 700;
        }

        .billing-toggle {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 14px;
          margin: 30px 0;
          font-weight: 600;
        }

        .billing-toggle span {
          cursor: pointer;
          transition: color 0.3s;
        }

        .billing-toggle span.active {
          color: var(--pink);
        }

        .billing-toggle .switch {
          background: #eee;
          width: 60px;
          height: 28px;
          border-radius: 50px;
          position: relative;
          cursor: pointer;
        }

        .billing-toggle .circle {
          width: 24px;
          height: 24px;
          background: var(--pink);
          border-radius: 50%;
          position: absolute;
          top: 2px;
          left: 3px;
          transition: all 0.3s ease;
        }

        .billing-toggle .circle.quarterly {
          left: 33px;
          background: var(--purple);
        }

        .save-text {
          color: green;
          background: rgba(0, 255, 0, 0.1);
          padding: 4px 8px;
          border-radius: 8px;
          font-size: 13px;
        }

        .pricing-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
          max-width: 1100px;
          margin: 40px auto 80px;
          padding: 0 20px;
        }

        .plan-card {
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 12px 30px rgba(16,16,40,0.08);
          padding: 24px;
          text-align: center;
          position: relative;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .plan-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 40px rgba(16,16,40,0.12);
        }

        .ribbon {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--purple);
          color: #fff;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .plan-card h3 {
          font-size: 22px;
          margin-bottom: 10px;
        }

        .plan-card .price {
          font-size: 28px;
          font-weight: 700;
          color: var(--pink);
          margin: 10px 0;
        }

        .plan-card .desc {
          color: #555;
          font-size: 14px;
          margin-bottom: 14px;
        }

        .plan-card ul {
          list-style: none;
          padding: 0;
          margin: 0 0 18px;
          color: #444;
          text-align: left;
        }

        .plan-card li {
          padding: 4px 0;
        }

        .join-btn {
          background: linear-gradient(90deg, var(--pink), var(--purple));
          color: #fff;
          border: none;
          padding: 12px 20px;
          border-radius: 25px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .join-btn:hover {
          transform: scale(1.05);
        }

        @media (max-width: 768px) {
          .pricing-hero h1 { font-size: 32px; }
          .pricing-hero p { font-size: 15px; }
        }
      `}</style>
    </div>
  );
}

export default Pricing;

