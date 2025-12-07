// src/pages/dashboard/AdminDashboard.js
import React, { useEffect, useState } from "react";
import { getDatabase, ref, onValue, remove } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import app from "../../firebase";

export default function AdminDashboard() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState(null);

  // ADMIN LOGIN CHECK
  useEffect(() => {
    const auth = getAuth(app);
    onAuthStateChanged(auth, (currentUser) => {
      if (currentUser?.email === "ash.gavade23@gmail.com") {
        setAdmin(currentUser);
      } else {
        alert("Access Denied! Admin Only.");
        window.location.href = "/login";
      }
    });
  }, []);

  // FETCH MEMBERS FROM FIREBASE
  useEffect(() => {
    const db = getDatabase(app);
    const dbRef = ref(db, "zumbaMembers");

    onValue(dbRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();

        const results = Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
        }));

        setMembers(results);
      }
      setLoading(false);
    });
  }, []);

  // DELETE ENTRY
  const deleteEntry = (id) => {
    const db = getDatabase(app);
    remove(ref(db, "zumbaMembers/" + id));
    alert("Entry Deleted!");
  };

  if (!admin) {
    return (
      <div style={{ textAlign: "center", padding: "80px" }}>
        <h2>Checking admin access...</h2>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <h1 className="admin-title">📋 ABG Zumba – Admin Dashboard</h1>
      <p className="admin-subtitle">Manage all registered Zumba Members</p>

      {loading ? (
        <p className="loading">Loading data...</p>
      ) : members.length === 0 ? (
        <p className="loading">No registrations found.</p>
      ) : (
        <div className="grid-container">
          {members.map((m) => (
            <div key={m.id} className="card">
              <h3 className="member-name">{m.fullName}</h3>

              <p><strong>Email:</strong> {m.email}</p>
              <p><strong>Phone:</strong> {m.phone}</p>
              <p><strong>Age:</strong> {m.age}</p>
              <p><strong>Gender:</strong> {m.gender}</p>
              <p><strong>Schedule:</strong> {m.schedule}</p>
              <p><strong>Payment Method:</strong> {m.paymentMethod}</p>

              {/* PAYMENT SCREENSHOT BASE64 */}
              <div className="image-box">
                {m.paymentScreenshot ? (
                  <img
                    src={m.paymentScreenshot}
                    className="screenshot-img"
                    alt="Payment Screenshot"
                  />
                ) : (
                  <p className="no-img">No Screenshot</p>
                )}
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteEntry(m.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {/* INTERNAL CSS */}
      <style>{`
        .admin-container {
          max-width: 1200px;
          margin: 40px auto;
          padding: 20px;
          font-family: 'Poppins', sans-serif;
        }

        .admin-title {
          text-align:center;
          font-size: 40px;
          color: #9b00ff;
          margin-bottom: 5px;
        }

        .admin-subtitle {
          text-align:center;
          font-size: 18px;
          color: #444;
          margin-bottom: 30px;
        }

        .loading {
          text-align:center;
          font-size: 20px;
          color: #555;
        }

        /* GRID LAYOUT */
        .grid-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        /* CARD STYLE */
        .card {
          background: #fff;
          padding: 20px;
          border-radius: 15px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
          animation: fadeIn 0.6s ease;
        }

        .member-name {
          font-size: 22px;
          font-weight: bold;
          color: #9b00ff;
          margin-bottom: 10px;
        }

        .image-box {
          margin-top: 15px;
          text-align:center;
        }

        .screenshot-img {
          width: 100%;
          max-height: 260px;
          object-fit: contain;
          border-radius: 12px;
          border: 1px solid #ddd;
          background: #fafafa;
        }

        .no-img {
          color: #999;
          font-style: italic;
          padding: 20px 0;
        }

        .delete-btn {
          width: 100%;
          margin-top: 15px;
          padding: 10px;
          border: none;
          border-radius: 10px;
          background: #e63946;
          color: #fff;
          font-size: 16px;
          cursor:pointer;
        }

        .delete-btn:hover {
          background: #b81f24;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
