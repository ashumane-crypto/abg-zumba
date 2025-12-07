// src/pages/JoinNow.js
import React, { useState, useEffect } from "react";
import { getDatabase, ref, push, get } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import app from "../firebase";
import qrImage from "../assets/phone_qr.jpg";

function JoinNow() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "male",
    paymentMethod: "online",
    schedule: "morning",
    paymentScreenshot: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const offlineDetails = {
    addressLine1: "Narendra Nagar, Vasud Road, Sangola",
    centerName: "ABG Zumba",
    recipientName: "Ashwini Gavade",
    note: "For offline payment, please visit the center and pay in-person.",
  };

  // Auth check
  useEffect(() => {
    const auth = getAuth(app);
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setFormData((prev) => ({ ...prev, email: currentUser.email }));
      } else {
        alert("Please create an account before joining!");
        navigate("/signup");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Convert file to Base64
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () =>
      setFormData((prev) => ({ ...prev, paymentScreenshot: reader.result }));
    reader.readAsDataURL(file);
  };

  const checkDuplicateEmail = async (email) => {
    const db = getDatabase(app);
    const joinRef = ref(db, "zumbaMembers");
    const snapshot = await get(joinRef);
    if (!snapshot.exists()) return false;

    const entries = Object.values(snapshot.val());
    return entries.some((item) => item.email === email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!formData.fullName.trim() || !formData.email.trim() ||
        !formData.phone.trim() || !formData.age) {
      setMessage("Please fill all required fields.");
      return;
    }

    if (formData.paymentMethod === "online" && !formData.paymentScreenshot) {
      setMessage("Please upload your payment screenshot.");
      return;
    }

    setLoading(true);

    try {
      const exists = await checkDuplicateEmail(formData.email);
      if (exists) {
        setMessage("❌ You have already submitted the form once.");
        setLoading(false);
        return;
      }

      const db = getDatabase(app);
      await push(ref(db, "zumbaMembers"), {
        ...formData,
        userId: user?.uid || "anonymous",
        createdAt: new Date().toISOString(),
      });

      setMessage("✅ Your registration has been submitted successfully!");
      setFormData({
        fullName: "",
        email: user?.email || "",
        phone: "",
        age: "",
        gender: "male",
        paymentMethod: "online",
        schedule: "morning",
        paymentScreenshot: "",
      });
    } catch (err) {
      console.error(err);
      setMessage("❌ Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard?.writeText(text);
    alert("Copied!");
  };

  if (!user) {
    return (
      <div style={{ textAlign: "center", padding: "100px 20px" }}>
        <h2>Checking your account...</h2>
      </div>
    );
  }

  return (
    <div className="join-container">
      <h1 className="join-title">💃 Join ABG Zumba 💪</h1>
      <p className="join-subtitle">Fill in your details to join our energetic sessions.</p>

      <div className="join-form">
        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input type="text" name="fullName" value={formData.fullName}
            onChange={handleChange} required />

          <label>Email</label>
          <input type="email" name="email" value={formData.email} disabled />

          <label>Phone Number</label>
          <input type="tel" name="phone" value={formData.phone}
            onChange={handleChange} required />

          <label>Age</label>
          <input type="number" name="age" value={formData.age}
            onChange={handleChange} min="10" required />

          <label>Gender</label>
          <div className="gender-row">
            {["male", "female", "other"].map((g) => (
              <label key={g} className="radio">
                <input type="radio" name="gender" value={g}
                  checked={formData.gender === g} onChange={handleChange} />
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </label>
            ))}
          </div>

          <label>Preferred Schedule Time</label>
          <select name="schedule" value={formData.schedule} onChange={handleChange}>
            <option value="morning">🌅 Morning (6–8 AM)</option>
            <option value="afternoon">🌞 Afternoon (2–4 PM)</option>
            <option value="evening">🌆 Evening (6–8 PM)</option>
          </select>

          <label>Select Payment Method</label>
          <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
            <option value="online">Online (scan QR)</option>
            <option value="offline">Offline (pay at center)</option>
          </select>

          <div className="payment-box">
            {formData.paymentMethod === "online" ? (
              <>
                <h3 className="payment-heading">📱 Scan & Pay (Online)</h3>
                <p className="payment-info">Scan using PhonePe / Google Pay / Paytm.</p>
                <div className="qr-container">
                  <img src={qrImage} className="qr-code" alt="QR" />
                </div>

                <p style={{ marginTop: "15px", fontWeight: "bold" }}>
                  Upload payment screenshot:
                </p>
                <input type="file" accept="image/*" onChange={handleFileChange} />
              </>
            ) : (
              <>
                <h3 className="payment-heading">🏠 Offline Payment</h3>
                <p className="payment-info">{offlineDetails.note}</p>

                <div className="offline-block">
                  <p><strong>Center:</strong> {offlineDetails.centerName}</p>

                  <p>
                    <strong>Address:</strong> {offlineDetails.addressLine1}
                    <button onClick={() => copyToClipboard(offlineDetails.addressLine1)}
                      className="copy-btn" type="button">Copy</button>
                  </p>

                  <p><strong>Payee:</strong> {offlineDetails.recipientName}</p>
                </div>
              </>
            )}
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>

          {message && <p className="success-message">{message}</p>}
        </form>
      </div>

      {/** -------------- SCROLL TARGET SECTIONS ----------------- **/}

      <div id="about-section" style={{ paddingTop: "80px" }}></div>
      <div id="schedule-section" style={{ paddingTop: "80px" }}></div>
      <div id="pricing-section" style={{ paddingTop: "80px" }}></div>
      <div id="contact-section" style={{ paddingTop: "80px" }}></div>

      {/** ---------------- INTERNAL CSS ---------------- **/}
      <style>{`
        .join-container {
          max-width: 700px;
          margin: 60px auto;
          padding: 30px;
          background: #fff;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          border-radius: 20px;
          font-family: 'Poppins', sans-serif;
          animation: fadeIn 0.8s ease-in-out;
        }
        .join-title { text-align:center; color:#d63384; font-size:38px; margin-bottom:10px; }
        .join-subtitle { text-align:center; color:#444; margin-bottom:25px; }
        form { display:flex; flex-direction:column; gap:15px; }
        input, select { padding:10px; border:1.5px solid #ccc; border-radius:8px; font-size:15px; }
        .gender-row { display:flex; gap:20px; }
        .payment-box { border:2px dashed #d63384; padding:15px; border-radius:15px; background:#fff5fa; }
        .qr-code { width:180px; border-radius:12px; }
        .submit-btn { background:linear-gradient(90deg,#d63384,#9b00ff); color:#fff; padding:12px; border:none; border-radius:10px; cursor:pointer; }
        .success-message { text-align:center; color:green; margin-top:12px; }
        .copy-btn { padding:5px 10px; margin-left:5px; border-radius:5px; border:none; background:#d63384; color:white; cursor:pointer; }

        /* Fade animation */
        @keyframes fadeIn {
          from {opacity:0; transform:translateY(20px);}
          to {opacity:1; transform:translateY(0);}
        }
      `}</style>
    </div>
  );
}

export default JoinNow;
