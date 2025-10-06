import React from "react";

const Sidebar = ({ tab, setTab }) => (
  <aside className="w-64 bg-white rounded-lg shadow p-4">
    <h2 className="text-xl font-semibold mb-4">ระบบจัดการครุภัณฑ์</h2>
    <nav className="flex flex-col gap-2">
      <button onClick={() => setTab("dashboard")} className={`text-left p-2 rounded ${tab === "dashboard" ? "bg-blue-50 font-medium" : "hover:bg-gray-100"}`}>📊 Dashboard</button>
      <button onClick={() => setTab("categories")} className={`text-left p-2 rounded ${tab === "categories" ? "bg-blue-50 font-medium" : "hover:bg-gray-100"}`}>📦 หมวดหมู่</button>
      <button onClick={() => setTab("suppliers")} className={`text-left p-2 rounded ${tab === "suppliers" ? "bg-blue-50 font-medium" : "hover:bg-gray-100"}`}>🚚 ผู้จัดส่ง</button>
      <button onClick={() => setTab("assets")} className={`text-left p-2 rounded ${tab === "assets" ? "bg-blue-50 font-medium" : "hover:bg-gray-100"}`}>🛠 ครุภัณฑ์</button>
    </nav>
  </aside>
);

export default Sidebar;
