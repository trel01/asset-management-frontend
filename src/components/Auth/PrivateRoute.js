import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function PrivateRoute() {
  // ตัวอย่างการเช็คว่าล็อกอินหรือยัง
  const isAuthenticated = localStorage.getItem("token");

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export default PrivateRoute;
