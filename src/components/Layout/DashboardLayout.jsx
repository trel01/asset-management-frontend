import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./DashboardLayout.css";

const DashboardLayout = () => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <h1>Asset Management</h1>
        <nav>
          <Link to="/dashboard">📊 Dashboard</Link>
          <Link to="/dashboard/categories">📦 หมวดหมู่</Link>
          <Link to="/dashboard/suppliers">🚚 ผู้จัดส่ง</Link>
          <Link to="/dashboard/assets">🛠 ครุภัณฑ์</Link>
        </nav>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </aside>

      {/* Main content */}
      <div className="dashboard-main">
        <header className="dashboard-navbar">
          <h2>ระบบจัดการครุภัณฑ์</h2>
        </header>

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
