import { useState } from "react";
import api from "../../api/axios";

export default function CreateVHT() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await api.post(
        "/api/v1/supervisor/vht",
        {
          name,
          phone,
          password,
          role: "VHT" // backend overrides anyway
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("VHT created successfully!");
      setName("");
      setPhone("");
      setPassword("");
    } catch (err) {
      console.error("Create VHT error:", err.response?.data || err);
      setMessage("Error creating VHT");
    }
  };

  return (
    <div>
      <h1>Create VHT</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="VHT Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          placeholder="Temporary Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Create</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}
