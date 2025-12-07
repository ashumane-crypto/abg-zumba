// src/pages/Schedule.js
import React, { useState } from "react";
import Navbar from "../components/Navbar";

function Schedule() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [result, setResult] = useState("");

  const scheduleData = [
    {
      day: "Monday",
      sessions: [
        { time: "5:30 AM - 6:45 AM", type: "Morning Batch 🌅" },
        { time: "5:00 PM - 6:00 PM", type: "Evening Batch 💃" },
      ],
    },
    {
      day: "Tuesday",
      sessions: [
        { time: "5:30 AM - 6:45 AM", type: "Morning Batch 🌅" },
        { time: "5:00 PM - 6:00 PM", type: "Evening Batch 💃" },
      ],
    },
    {
      day: "Wednesday",
      sessions: [
        { time: "5:30 AM - 6:45 AM", type: "Morning Batch 🌅" },
        { time: "7:00 PM - 8:00 PM", type: "General Batch 🩰" },
      ],
    },
    {
      day: "Thursday",
      sessions: [
        { time: "5:30 AM - 6:45 AM", type: "Morning Batch 🌅" },
        { time: "5:00 PM - 6:00 PM", type: "Evening Batch 💃" },
      ],
    },
    {
      day: "Friday",
      sessions: [
        { time: "5:30 AM - 6:45 AM", type: "Morning Batch 🌅" },
        { time: "7:00 PM - 8:00 PM", type: "General Batch 🩰" },
      ],
    },
    {
      day: "Saturday",
      sessions: [
        { time: "10:30 AM - 12:30 PM", type: "Gym 🏋️‍♀️ & Happy Session" },
      ],
    },
  ];

  const infoPoints = [
    "💡 Sunday is a rest day — no classes are scheduled.",
    "🎉 Monthly Zumba Party is held on the last Friday of every month!",
    "💪 Personal training slots available on request (limited).",
    "🧘 Warm-up and cool-down included in every session.",
    "💧 Please bring your water bottle and towel for every class.",
  ];

  // BMI Calculator Function
  const calculateBMI = () => {
    if (!height || !weight) return;

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    setBmi(bmiValue);

    if (bmiValue < 18.5) setResult("Underweight 😕");
    else if (bmiValue < 24.9) setResult("Healthy Weight 😊");
    else if (bmiValue < 29.9) setResult("Overweight 😐");
    else setResult("Obese 😟");
  };

  return (
    <div className="schedule-root">
    

      {/* Hero Section */}
      <header className="schedule-hero">
        <h1 className="schedule-title">Weekly Schedule 💖</h1>
        <p className="schedule-subtitle">
          Pick a batch that suits you — morning, evening or weekend blast. Move,
          groove & repeat!
        </p>
      </header>

      {/* Schedule Grid */}
      <div className="schedule-grid">
        {scheduleData.map((day, index) => (
          <div className="schedule-card" key={index}>
            <h2>{day.day}</h2>
            {day.sessions.map((session, i) => (
              <div className="session" key={i}>
                <p className="time">🕒 {session.time}</p>
                <p className="type">{session.type}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Important Information */}
      <section className="info-section">
        <h2>Important Information 📝</h2>
        <ul>
          {infoPoints.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </section>

      {/* BMI Calculator Section */}
      <section className="bmi-section">
        <h2 className="bmi-title">BMI Calculator ⚖️</h2>
        <p className="bmi-subtitle">Check your Body Mass Index instantly</p>

        <div className="bmi-box">
          <input
            type="number"
            placeholder="Enter Height (in cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />

          <input
            type="number"
            placeholder="Enter Weight (in kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          <button onClick={calculateBMI}>Calculate BMI</button>

          {bmi && (
            <div className="bmi-result">
              <h3>Your BMI: {bmi}</h3>
              <p>{result}</p>
            </div>
          )}
        </div>
      </section>

      {/* Internal CSS */}
      <style>{`
        :root {
          --pink: #ff007f;
          --lightPink: #ffe0ef;
          --purple: #9b00ff;
          --muted: #555;
        }

        .schedule-root {
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(180deg, #fff7fb, #f6ecff);
          min-height: 100vh;
          text-align: center;
          padding-bottom: 80px;
        }

        /* Hero Section */
        .schedule-hero {
          padding: 100px 20px 60px;
          background: linear-gradient(90deg, var(--pink), var(--purple));
          color: #fff;
          border-radius: 0 0 25px 25px;
          box-shadow: 0 8px 25px rgba(155, 0, 255, 0.15);
        }

        .schedule-title {
          font-size: 2.8rem;
          font-weight: 800;
          margin-bottom: 10px;
        }

        .schedule-subtitle {
          font-size: 1.1rem;
          opacity: 0.9;
        }

        /* Schedule Grid */
        .schedule-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 30px;
          max-width: 1100px;
          margin: 60px auto;
          padding: 0 20px;
        }

        .schedule-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 8px 25px rgba(255, 0, 128, 0.12);
          padding: 25px;
          border-top: 6px solid #ff66b3;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .schedule-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(255, 0, 128, 0.25);
        }

        .schedule-card h2 {
          color: var(--pink);
          font-size: 1.6rem;
          margin-bottom: 15px;
        }

        .session {
          background: var(--lightPink);
          border-radius: 12px;
          padding: 12px 10px;
          margin: 10px 0;
        }

        .time {
          color: #333;
          font-weight: 600;
        }

        .type {
          color: var(--pink);
          font-size: 0.95rem;
        }

        /* Info Section */
        .info-section {
          background: white;
          border-radius: 20px;
          max-width: 900px;
          margin: 40px auto 0;
          padding: 40px 25px;
          text-align: left;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }

        .info-section h2 {
          color: var(--pink);
          font-size: 1.8rem;
          text-align: center;
          margin-bottom: 20px;
        }

        .info-section li {
          background: var(--lightPink);
          margin: 10px 0;
          padding: 12px 16px;
          border-radius: 10px;
          font-size: 1rem;
          color: var(--muted);
          transition: transform 0.3s ease;
        }

        .info-section li:hover {
          transform: translateX(6px);
        }

        /* BMI Section */
        .bmi-section {
          margin-top: 50px;
          background: white;
          padding: 40px 25px;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(255, 0, 128, 0.12);
        }

        .bmi-title {
          font-size: 2rem;
          color: var(--pink);
          margin-bottom: 10px;
        }

        .bmi-subtitle {
          color: #666;
          margin-bottom: 25px;
        }

        .bmi-box {
          display: flex;
          flex-direction: column;
          gap: 15px;
          align-items: center;
        }

        .bmi-box input {
          width: 80%;
          padding: 12px;
          border: 2px solid #ffc1dd;
          border-radius: 10px;
          font-size: 16px;
        }

        .bmi-box button {
          background: linear-gradient(90deg, var(--pink), var(--purple));
          color: white;
          padding: 12px 25px;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          font-size: 18px;
          font-weight: bold;
        }

        .bmi-result {
          background: var(--lightPink);
          padding: 20px;
          margin-top: 15px;
          border-radius: 12px;
          width: 80%;
          text-align: center;
          font-size: 1.2rem;
        }

        /* Responsive */
        @media (max-width: 500px) {
          .bmi-box input,
          .bmi-result {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

export default Schedule;


