// File: src/components/layout/SupervisorLayout.jsx

import { NavLink, Outlet } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiClipboard,
  FiSend,
  FiCheckCircle,
  FiTrendingUp,
  FiRefreshCw
} from "react-icons/fi";

export default function SupervisorLayout() {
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
        <h2 style={{ marginBottom: "20px" }}>Supervisor Panel</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          
          <NavLink
            to="/supervisor/dashboard"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <FiHome /> Dashboard
          </NavLink>

          <NavLink
            to="/supervisor/vhts"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <FiUsers /> VHT Management
          </NavLink>

          <NavLink
            to="/supervisor/screenings"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <FiClipboard /> All Screenings
          </NavLink>

          <NavLink
            to="/supervisor/referrals"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <FiSend /> All Referrals
          </NavLink>

          <NavLink
            to="/supervisor/pending-referrals"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <FiCheckCircle /> Pending Approvals
          </NavLink>

          <NavLink
            to="/supervisor/followups"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <FiTrendingUp /> Follow-Up Oversight
          </NavLink>

          <NavLink
            to="/supervisor/performance"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <FiTrendingUp /> VHT Performance
          </NavLink>

          <NavLink
            to="/supervisor/sync"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <FiRefreshCw /> Sync
          </NavLink>
          <NavLink
          to="/supervisor/create-vht"
          style={{ display: "flex", alignItems: "center", gap: "10px" }}
>
           <FiUsers /> Create VHT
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
