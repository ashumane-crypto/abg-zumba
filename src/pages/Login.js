import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  // Admin email (for dashboard access)
  const ADMIN_EMAIL = "ash.gavade23@gmail.com";

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState(location.state?.info || "");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!form.email || !form.password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const userCred = await signInWithEmailAndPassword(auth, form.email, form.password);
      const user = userCred.user;

      if (user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
        setInfo("Welcome admin! Redirecting to dashboard...");
        setTimeout(() => navigate("/dashboard"), 800);
      } else {
        setInfo("Login successful! Redirecting to home...");
        setTimeout(() => navigate("/"), 800);
      }
    } catch (err) {
      console.error("Login error:", err);
      if (err.code === "auth/user-not-found") {
        setError("No account found for this email. Please sign up first.");
      } else if (err.code === "auth/wrong-password") {
        setError("Incorrect password. Please try again.");
      } else if (err.code === "auth/invalid-email") {
        setError("Invalid email format.");
      } else {
        setError("Login failed. " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="title">Welcome Back!</h2>
        <p className="subtitle">Sign in to your Zumba Classes account</p>

        <form onSubmit={handleSubmit} className="login-form" autoComplete="on">
          <label>
            Email *
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              type="email"
              required
            />
          </label>

          <label>
            Password *
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              type="password"
              required
            />
          </label>

          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>

          {error && <div className="msg error">{error}</div>}
          {info && <div className="msg info">{info}</div>}
        </form>

        <div className="extra">
          <p>Don’t have an account?</p>
          <Link to="/signup" className="link-register">Create Account</Link>
        </div>
      </div>

      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          background: linear-gradient(180deg, #fff7fb 0%, #f4ecff 100%);
          font-family: 'Poppins', sans-serif;
        }

        .login-card {
          width: 100%;
          max-width: 420px;
          background: white;
          border-radius: 14px;
          padding: 28px;
          box-shadow: 0 14px 40px rgba(16,16,40,0.08);
          text-align: left;
        }

        .title { margin: 0 0 6px; font-size: 22px; color: #9b00ff; }
        .subtitle { margin: 0 0 18px; color: #666; font-size: 14px; }

        .login-form label { display: block; margin-bottom: 12px; font-weight: 600; color: #333; font-size: 14px;}
        .login-form input {
          width: 100%;
          padding: 11px 12px;
          border-radius: 10px;
          border: 1px solid #eee;
          margin-top: 6px;
          font-size: 14px;
          background: #fbfbff;
          outline: none;
          transition: box-shadow 0.12s ease, transform 0.12s ease;
        }
        .login-form input:focus {
          box-shadow: 0 8px 26px rgba(155,0,255,0.06);
          border-color: #d63384;
          transform: translateY(-1px);
        }

        .submit-btn {
          width: 100%;
          margin-top: 10px;
          padding: 12px;
          background: linear-gradient(90deg,#d63384,#9b00ff);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 700;
          cursor: pointer;
          font-size: 15px;
        }
        .submit-btn[disabled] { opacity: 0.7; cursor: not-allowed; }

        .msg { margin-top: 12px; padding: 10px 12px; border-radius: 10px; font-size: 14px; }
        .msg.error { background: #fff0f0; color: #b00020; border: 1px solid rgba(176,0,32,0.08); }
        .msg.info { background: #f0fff6; color: #046b39; border: 1px solid rgba(4,107,57,0.08); }

        .extra { margin-top: 18px; display: flex; gap: 8px; align-items: center; font-size: 14px;}
        .link-register { color: #9b00ff; font-weight: 700; text-decoration: none; }
        .link-register:hover { text-decoration: underline; }

        @media (max-width: 520px) {
          .login-card { padding: 20px; border-radius: 12px; }
          .title { font-size: 20px; }
        }
      `}</style>
    </div>
  );
}

export default Login;



