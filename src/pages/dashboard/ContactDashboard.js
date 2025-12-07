// src/pages/dashboard/ContactDashboard.js
import React, { useEffect, useState } from "react";
import { ref, onValue, remove } from "firebase/database";
import { rtdb } from "../../firebase";

export default function ContactDashboard() {
  const [messages, setMessages] = useState({});

  useEffect(() => {
    const contactRef = ref(rtdb, "contactRequests");
    return onValue(contactRef, (snapshot) => {
      setMessages(snapshot.val() || {});
    });
  }, []);

  const handleDelete = (key) => {
    if (!window.confirm("Delete this message?")) return;
    remove(ref(rtdb, `contactRequests/${key}`));
  };

  return (
    <div>
      <h2>Contact Requests</h2>
      <p style={{ color: "#666" }}>Messages sent via contact form.</p>

      <div style={{ marginTop: 12 }}>
        {Object.keys(messages).length === 0 && <div>No messages yet.</div>}
        {Object.entries(messages).map(([key, item]) => (
          <div key={key} style={{ background: "#fff", padding: 12, borderRadius: 8, marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontWeight: 700 }}>{item.name || "—"}</div>
              <div style={{ color: "#666" }}>{item.email} • {item.phone}</div>
              <div style={{ marginTop: 8 }}>{item.message}</div>
            </div>
            <div>
              <button onClick={() => handleDelete(key)} style={{ background: "#ff4fa5", color: "#fff", border: "none", padding: "8px 10px", borderRadius: 8 }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
