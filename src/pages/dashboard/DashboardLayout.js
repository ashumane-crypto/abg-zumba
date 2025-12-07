// src/pages/dashboard/DashboardLayout.js
import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";

export default function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (e) {
      console.error("Sign out error", e);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Poppins, sans-serif" }}>
      <aside style={{
        width: 260,
        background: "#1f1030",
        color: "#fff",
        padding: 20,
        boxShadow: "2px 0 14px rgba(0,0,0,0.12)"
      }}>
        <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
          ABG <span style={{ color: "#ff66b3" }}>Zumba</span>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Link to="/dashboard/home" style={linkStyle}>Dashboard Home</Link>
          <Link to="/dashboard/contacts" style={linkStyle}>Contact Requests</Link>
          <Link to="/dashboard/joins" style={linkStyle}>Join Requests</Link>
          <Link to="/dashboard/schedule" style={linkStyle}>Schedule</Link>
          <Link to="/dashboard/pricing" style={linkStyle}>Pricing</Link>
          <Link to="/dashboard/gallery" style={linkStyle}>Gallery</Link>
          <Link to="/dashboard/testimonials" style={linkStyle}>Testimonials</Link>
        </nav>

        <div style={{ marginTop: 20 }}>
          <button onClick={handleLogout} style={{ padding: "10px 12px", borderRadius: 8, background: "#ff4fa5", border: "none", color: "#fff", cursor: "pointer" }}>
            Logout
          </button>
        </div>
      </aside>

      <main style={{ flex: 1, padding: 26, background: "#f6f4fb" }}>
        <div style={{ marginBottom: 18 }}>
          <h1 style={{ margin: 0, color: "#2b0b3a" }}>Admin Dashboard</h1>
          <p style={{ color: "#6b6b7a", marginTop: 6 }}>Manage registrations, contact requests and site content</p>
        </div>

        <div style={{ background: "#fff", borderRadius: 12, padding: 18, minHeight: 520 }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  padding: "8px 10px",
  borderRadius: 8,
  display: "inline-block",
  fontWeight: 600
};
