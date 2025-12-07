import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      await createUserWithEmailAndPassword(auth, form.email, form.password);
      setMsg("Account created successfully!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      console.error(err);
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input type="password" name="password" value={form.password} onChange={handleChange} required />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Sign Up"}
          </button>
          {msg && <p className="message">{msg}</p>}
        </form>
        <p>Already have an account? <Link to="/login">Login here</Link></p>
      </div>

      <style>{`
        .signup-page {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: linear-gradient(180deg, #fff7fb 0%, #f4ecff 100%);
          font-family: 'Poppins', sans-serif;
        }
        .signup-card {
          background: #fff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.1);
          width: 100%;
          max-width: 400px;
        }
        h2 {
          color: #9b00ff;
          margin-bottom: 20px;
          text-align: center;
        }
        label {
          display: block;
          margin-bottom: 15px;
          font-weight: 500;
        }
        input {
          width: 100%;
          padding: 10px;
          margin-top: 5px;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 14px;
        }
        button {
          width: 100%;
          background: linear-gradient(90deg,#d63384,#9b00ff);
          color: white;
          border: none;
          border-radius: 10px;
          padding: 10px;
          font-weight: 600;
          cursor: pointer;
        }
        .message { margin-top: 10px; color: #333; text-align: center; }
        p { text-align: center; margin-top: 15px; }
        a { color: #9b00ff; font-weight: 600; text-decoration: none; }
      `}</style>
    </div>
  );
}

export default Signup;


