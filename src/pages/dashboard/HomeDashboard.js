// src/pages/dashboard/HomeDashboard.js
import React, { useEffect, useState } from "react";
import { ref, onValue, push, remove, update } from "firebase/database";
import { rtdb } from "../../firebase";

export default function HomeDashboard() {
  const [content, setContent] = useState([]);
  const [formData, setFormData] = useState({ title: "", description: "" });
  const [editId, setEditId] = useState(null);

  // Fetch data from Firebase
  useEffect(() => {
    const contentRef = ref(rtdb, "homeContent");
    onValue(contentRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const items = Object.entries(data).map(([id, value]) => ({ id, ...value }));
        setContent(items);
      } else {
        setContent([]);
      }
    });
  }, []);

  // Handle form submit (Add or Update)
  const handleSubmit = (e) => {
    e.preventDefault();
    const contentRef = ref(rtdb, "homeContent");

    if (editId) {
      const updateRef = ref(rtdb, `homeContent/${editId}`);
      update(updateRef, formData);
      setEditId(null);
    } else {
      push(contentRef, formData);
    }

    setFormData({ title: "", description: "" });
  };

  // Delete content
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      remove(ref(rtdb, `homeContent/${id}`));
    }
  };

  // Edit content
  const handleEdit = (item) => {
    setFormData({ title: item.title, description: item.description });
    setEditId(item.id);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>🏠 Manage Home Page Content</h2>

      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Enter title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          style={styles.input}
        />
        <textarea
          placeholder="Enter description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
          style={styles.textarea}
        />
        <button type="submit" style={styles.addBtn}>
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* Display Added Content */}
      <div style={styles.cardContainer}>
        {content.length === 0 ? (
          <p>No content added yet.</p>
        ) : (
          content.map((item) => (
            <div key={item.id} style={styles.card}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div style={styles.actions}>
                <button style={styles.editBtn} onClick={() => handleEdit(item)}>
                  ✏️ Edit
                </button>
                <button style={styles.deleteBtn} onClick={() => handleDelete(item.id)}>
                  🗑 Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "30px" },
  header: { color: "#9b00ff", marginBottom: 20 },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "500px",
    marginBottom: "30px",
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
  textarea: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    minHeight: "80px",
  },
  addBtn: {
    background: "#9b00ff",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#faf5ff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },
  editBtn: {
    background: "#ffc107",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#dc3545",
    border: "none",
    padding: "6px 10px",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

