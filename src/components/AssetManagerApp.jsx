import React, { useState, useEffect } from "react";
import DashboardLayout from "./Layout/DashboardLayout"; // Layout รวม Navbar + Sidebar

export default function AssetManagerApp() {
  // sample data (คุณสามารถเชื่อม API แทนได้)
  const sampleCategories = [
    { id: 1, name: "เครื่องใช้ไฟฟ้า", description: "คอมพิวเตอร์, พัดลม" },
    { id: 2, name: "เฟอร์นิเจอร์", description: "โต๊ะ, เก้าอี้" },
  ];
  const sampleSuppliers = [
    { id: 1, name: "บริษัท ABC จำกัด", contact: "นายสมชาย", phone: "089-123-4567", email: "abc@example.com" },
    { id: 2, name: "หจก. ดีดีซัพพลาย", contact: "นายดำรง", phone: "081-555-4444", email: "dd@example.com" },
  ];
  const sampleAssets = [
    { id: 1, name: "คอมพิวเตอร์ Dell", categoryId: 1, supplierId: 1, status: "ปกติ", receivedDate: "2012-07-19", unit: "เครื่อง", funding: "21101:บกศ", location: "สาขาวิศวกรรมคอมพิวเตอร์" },
    { id: 2, name: "โต๊ะไม้", categoryId: 2, supplierId: 2, status: "ชำรุด", receivedDate: "2013-02-10", unit: "ชิ้น", funding: "DTL", location: "ห้อง 302" },
  ];

  // State
  const [tab, setTab] = useState("dashboard");
  const [categories, setCategories] = useState(sampleCategories);
  const [suppliers, setSuppliers] = useState(sampleSuppliers);
  const [assets, setAssets] = useState(sampleAssets);

  const [editingCategory, setEditingCategory] = useState(null);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [editingAsset, setEditingAsset] = useState(null);

  // Helpers
  const nextId = (arr) => (arr.length ? Math.max(...arr.map((i) => i.id)) + 1 : 1);

  // CRUD ตัวอย่าง Category
  const saveCategory = (cat) => {
    if (!cat.name) return;
    if (cat.id) {
      setCategories((s) => s.map((c) => (c.id === cat.id ? cat : c)));
    } else {
      cat.id = nextId(categories);
      setCategories((s) => [...s, cat]);
    }
    setEditingCategory(null);
  };

  const deleteCategory = (id) => {
    if (!confirm("ลบหมวดหมู่นี้?")) return;
    setCategories((s) => s.filter((c) => c.id !== id));
  };

  // CRUD Supplier
  const saveSupplier = (sup) => {
    if (!sup.name) return;
    if (sup.id) {
      setSuppliers((s) => s.map((x) => (x.id === sup.id ? sup : x)));
    } else {
      sup.id = nextId(suppliers);
      setSuppliers((s) => [...s, sup]);
    }
    setEditingSupplier(null);
  };

  const deleteSupplier = (id) => {
    if (!confirm("ลบผู้จัดส่งนี้?")) return;
    setSuppliers((s) => s.filter((x) => x.id !== id));
  };

  // CRUD Asset
  const saveAsset = (a) => {
    if (!a.name) return;
    if (a.id) {
      setAssets((s) => s.map((x) => (x.id === a.id ? a : x)));
    } else {
      a.id = nextId(assets);
      setAssets((s) => [...s, a]);
    }
    setEditingAsset(null);
  };

  const deleteAsset = (id) => {
    if (!confirm("ลบครุภัณฑ์นี้?")) return;
    setAssets((s) => s.filter((x) => x.id !== id));
  };

  return (
    <DashboardLayout tab={tab} setTab={setTab}>
      {/* Content ของ Dashboard */}
      {tab === "dashboard" && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Dashboard</h2>
          <div>ครุภัณฑ์ทั้งหมด: {assets.length}</div>
        </div>
      )}

      {/* Categories */}
      {tab === "categories" && (
        <div>
          <h2 className="text-xl font-semibold mb-4">จัดการหมวดหมู่</h2>
          <button onClick={() => setEditingCategory({ name: "", description: "" })} className="bg-blue-600 text-white px-3 py-1 rounded mb-2">+ เพิ่มหมวดหมู่</button>
          <table className="w-full border">
            <thead>
              <tr>
                <th>ID</th>
                <th>ชื่อหมวดหมู่</th>
                <th>รายละเอียด</th>
                <th>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id} className="border-t">
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>{c.description}</td>
                  <td>
                    <button onClick={() => setEditingCategory(c)} className="px-2 py-1 bg-yellow-200 rounded mr-1">แก้ไข</button>
                    <button onClick={() => deleteCategory(c.id)} className="px-2 py-1 bg-red-200 rounded">ลบ</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Suppliers */}
      {tab === "suppliers" && (
        <div>
          <h2 className="text-xl font-semibold mb-4">จัดการผู้จัดส่ง</h2>
          <button onClick={() => setEditingSupplier({ name: "" })} className="bg-blue-600 text-white px-3 py-1 rounded mb-2">+ เพิ่มผู้จัดส่ง</button>
          <table className="w-full border">
            <thead>
              <tr>
                <th>ID</th>
                <th>ชื่อ</th>
                <th>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((s) => (
                <tr key={s.id} className="border-t">
                  <td>{s.id}</td>
                  <td>{s.name}</td>
                  <td>
                    <button onClick={() => setEditingSupplier(s)} className="px-2 py-1 bg-yellow-200 rounded mr-1">แก้ไข</button>
                    <button onClick={() => deleteSupplier(s.id)} className="px-2 py-1 bg-red-200 rounded">ลบ</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Assets */}
      {tab === "assets" && (
        <div>
          <h2 className="text-xl font-semibold mb-4">จัดการครุภัณฑ์</h2>
          <button onClick={() => setEditingAsset({ name: "" })} className="bg-blue-600 text-white px-3 py-1 rounded mb-2">+ เพิ่มครุภัณฑ์</button>
          <table className="w-full border">
            <thead>
              <tr>
                <th>ID</th>
                <th>ชื่อ</th>
                <th>หมวด</th>
                <th>ผู้จัดส่ง</th>
                <th>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((a) => (
                <tr key={a.id} className="border-t">
                  <td>{a.id}</td>
                  <td>{a.name}</td>
                  <td>{categories.find((c) => c.id === a.categoryId)?.name || "-"}</td>
                  <td>{suppliers.find((s) => s.id === a.supplierId)?.name || "-"}</td>
                  <td>
                    <button onClick={() => setEditingAsset(a)} className="px-2 py-1 bg-yellow-200 rounded mr-1">แก้ไข</button>
                    <button onClick={() => deleteAsset(a.id)} className="px-2 py-1 bg-red-200 rounded">ลบ</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
