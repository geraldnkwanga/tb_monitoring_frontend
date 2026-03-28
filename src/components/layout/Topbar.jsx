import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Topbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="topbar">
      <div className="user-info">
        <span>{user?.username}</span>
        <span className="role">{user?.role}</span>
      </div>

      <button onClick={logout} className="logout-btn">
        Logout
      </button>
    </header>
  );
}
