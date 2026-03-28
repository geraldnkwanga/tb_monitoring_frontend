import { NavLink, Outlet } from "react-router-dom";
import {
  FiHome,
  FiPlusCircle,
  FiClipboard,
  FiSend,
  FiRepeat,
  FiRefreshCw
} from "react-icons/fi";

export default function VHTLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* Sidebar */}
      <aside
        style={{
          width: "240px",
          background: "#f5f5f5",
          padding: "20px",
          borderRight: "1px solid #ddd"
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>VHT Panel</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          
          <NavLink to="/vht/dashboard" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FiHome /> Dashboard
          </NavLink>

          <NavLink to="/vht/screening" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FiPlusCircle /> Start Screening
          </NavLink>

          <NavLink to="/vht/my-screenings" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FiClipboard /> My Screenings
          </NavLink>

          <NavLink to="/vht/my-referrals" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FiSend /> My Referrals
          </NavLink>

          <NavLink to="/vht/my-followups" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FiRepeat /> My Follow-Ups
          </NavLink>

          <NavLink to="/vht/sync" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FiRefreshCw /> Sync
          </NavLink>

        </nav>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
}

