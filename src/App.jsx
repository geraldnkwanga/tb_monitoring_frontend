import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/protected/ProtectedRoute";

// Auth
import LoginPage from "./pages/LoginPage";

// Supervisor Layout + Pages
import SupervisorLayout from "./components/layout/SupervisorLayout";
import SupervisorDashboard from "./pages/supervisor/SupervisorDashboard";
import SupervisorVHTList from "./pages/supervisor/SupervisorVHTList";
import SupervisorCreateVHT from "./pages/supervisor/SupervisorCreateVHT";
import SupervisorScreenings from "./pages/supervisor/SupervisorScreenings";
import SupervisorScreeningDetails from "./pages/supervisor/SupervisorScreeningDetails";
import SupervisorReferrals from "./pages/supervisor/SupervisorReferrals";
import SupervisorReferralDetails from "./pages/supervisor/SupervisorReferralDetails";
import SupervisorPendingReferrals from "./pages/supervisor/SupervisorPendingReferrals";
import SupervisorFollowups from "./pages/supervisor/SupervisorFollowups";
import SupervisorPerformance from "./pages/supervisor/SupervisorPerformance";
import SupervisorSync from "./pages/supervisor/SupervisorSync";

// VHT Layout + Pages
import VHTLayout from "./components/layout/VHTLayout";
import VHTDashboard from "./pages/vht/VHTDashboard";
import VHTStartScreening from "./pages/vht/VHTStartScreening";
import VHTMyScreenings from "./pages/vht/VHTMyScreenings";
import VHTMyReferrals from "./pages/vht/VHTMyReferrals";
import VHTMyFollowUps from "./pages/vht/VHTMyFollowUps";
import VHTStartReferral from "./pages/vht/VHTStartReferral";
import VHTReferralDetails from "./pages/vht/VHTReferralDetails";
import VHTStartFollowup from "./pages/vht/VHTStartFollowup";

export default function App() {
  return (
    <Routes>
      {/* ---------------- PUBLIC ROUTES ---------------- */}
      <Route path="/login" element={<LoginPage />} />

      {/* ---------------- SUPERVISOR ROUTES ---------------- */}
      <Route
        path="/supervisor"
        element={
          <ProtectedRoute role="SUPERVISOR">
            <SupervisorLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<SupervisorDashboard />} />
        <Route path="vhts" element={<SupervisorVHTList />} />
        <Route path="create-vht" element={<SupervisorCreateVHT />} />

        {/* Screenings */}
        <Route path="screenings" element={<SupervisorScreenings />} />
        <Route path="screenings/:id" element={<SupervisorScreeningDetails />} />

        {/* Referrals */}
        <Route path="referrals" element={<SupervisorReferrals />} />
        <Route path="referrals/:id" element={<SupervisorReferralDetails />} />
        <Route path="pending-referrals" element={<SupervisorPendingReferrals />} />

        {/* Follow-ups */}
        <Route path="followups" element={<SupervisorFollowups />} />

        {/* Performance */}
        <Route path="performance" element={<SupervisorPerformance />} />

        {/* Sync */}
        <Route path="sync" element={<SupervisorSync />} />
      </Route>

      {/* ---------------- VHT ROUTES ---------------- */}
      <Route
        path="/vht"
        element={
          <ProtectedRoute role="VHT">
            <VHTLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<VHTDashboard />} />
        <Route path="screening" element={<VHTStartScreening />} />
        <Route path="my-screenings" element={<VHTMyScreenings />} />
        <Route path="my-referrals" element={<VHTMyReferrals />} />
        <Route path="my-followups" element={<VHTMyFollowUps />} />

        <Route path="referral/:screeningId" element={<VHTStartReferral />} />
        <Route path="referrals/:id" element={<VHTReferralDetails />} />

        <Route path="followups/start/:referralId" element={<VHTStartFollowup />} />
      </Route>
    </Routes>
  );
}
