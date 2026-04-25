import { Link, Outlet, useNavigate } from "react-router-dom";

export default function DashboardLayout() {
    const navigate = useNavigate();

    const logout = () => {
      localStorage.removeItem("token");
      navigate("/login", { replace: true });
    };
  return (
    <div style={{ display: "flex", height: "100vh" }}>    
      {/* Sidebar */}
      <div style={{ width: "200px", background: "#222", color: "white", padding: "20px" }}>
        <h3>Dashboard</h3>
        <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link to="/dashboard">Home</Link>
          <Link to="/dashboard/profile">Profile</Link>
          <Link to="/dashboard/settings">Settings</Link>
          <Link to="/dashboard/users">Users</Link>
        </nav>
          <button onClick={logout}>Logout</button>
      </div>
      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </div>

    </div>
  );
}