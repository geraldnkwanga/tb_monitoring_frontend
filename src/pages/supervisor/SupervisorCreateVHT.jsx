// File: src/pages/supervisor/SupervisorCreateVHT.jsx

import { useState } from "react";
import api from "../../api/axios";

export default function SupervisorCreateVHT() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("access_token");

      await api.post("/api/v1/supervisor/vht", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage("VHT created successfully!");
      setForm({ name: "", phone: "", password: "" });

    }
    catch (err) {
  console.error("Create VHT error:", err.response?.data || err);

  let msg = "Failed to create VHT";

  if (err.response?.data) {
    const data = err.response.data;

    if (typeof data === "string") {
      msg = data;
    } else if (Array.isArray(data.detail)) {
      msg = data.detail[0].msg;
    } else if (data.detail) {
      msg = data.detail;
    } else {
      msg = JSON.stringify(data);
    }
  }

  setMessage(msg);
  }finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "500px" }}>
      <h2>Create VHT</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "20px",
          background: "#fafafa",
          marginTop: "20px",
        }}
      >
        <label>Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label>Phone Number</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label>Password</label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#007bff",
            color: "white",
            padding: "10px 16px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginTop: "10px",
            width: "100%",
          }}
        >
          {loading ? "Creating..." : "Create VHT"}
        </button>

        {message && (
          <p
            style={{
              marginTop: "15px",
              color: message.includes("success") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  marginBottom: "15px",
};
