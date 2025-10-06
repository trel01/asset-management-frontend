import React from "react";
import "./Navbar.css"; // เพิ่มไฟล์ CSS แยก

const Navbar = () => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar">
      <h2 className="navbar-title">Asset Management</h2>
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
