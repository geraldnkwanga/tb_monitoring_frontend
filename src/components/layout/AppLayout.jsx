import Topbar from "./Topbar";
import "./layout.css";

export default function AppLayout({ children }) {
  return (
    <div className="app-container">      
      <div className="main-content">
        <Topbar />
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}
