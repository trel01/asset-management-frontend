import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; // ✅ เพิ่ม Navigate
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import Dashboard from "./pages/Dashboard";
import Categories from "./components/Category/CategoryList";
import Suppliers from "./components/Supplier/SupplierList";
import Assets from "./components/Asset/AssetList";
import NotFound from "./pages/NotFound";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DashboardLayout from "./components/Layout/DashboardLayout";

function App() {
  return (
    <Router> {/* ✅ อย่าลืม wrap Routes ด้วย Router */}
      <Routes>
        {/* redirect / → /dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Dashboard routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Categories />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="assets" element={<Assets />} />
        </Route>

        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Catch all */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* ✅ ใช้งาน ToastContainer จริง ๆ */}
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}

export default App;
