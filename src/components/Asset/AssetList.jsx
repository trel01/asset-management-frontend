import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AssetList.css";

const AssetList = () => {
  const [assets, setAssets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [form, setForm] = useState({
    id: null,
    name: "",
    categoryId: "",
    supplierId: "",
    status: "NORMAL",
    receiveDate: "",
    location: "",
    fundSource: "",
    unit: "",
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [role, setRole] = useState("user"); // default

  const token = localStorage.getItem("token");

  // ดึง role จาก current_user
  useEffect(() => {
    const fetchRole = async () => {
      if (!token) return;
      try {
        const res = await axios.get("http://localhost:5000/api/auth/current_user", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRole(res.data.user.role);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRole();
  }, [token]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [assetRes, catRes, supRes] = await Promise.all([
          axios.get("http://localhost:5000/api/asset", { headers: { Authorization: `Bearer ${token}` } }),
          axios.get("http://localhost:5000/api/category", { headers: { Authorization: `Bearer ${token}` } }),
          axios.get("http://localhost:5000/api/supplier", { headers: { Authorization: `Bearer ${token}` } }),
        ]);
        setAssets(assetRes.data);
        setCategories(catRes.data);
        setSuppliers(supRes.data);
      } catch (err) {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการดึงข้อมูล");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, categoryId: Number(form.categoryId), supplierId: Number(form.supplierId) };
    try {
      if (form.id) {
        await axios.put(`http://localhost:5000/api/asset/${form.id}`, payload, { headers: { Authorization: `Bearer ${token}` } });
      } else {
        await axios.post("http://localhost:5000/api/asset", payload, { headers: { Authorization: `Bearer ${token}` } });
      }
      const res = await axios.get("http://localhost:5000/api/asset", { headers: { Authorization: `Bearer ${token}` } });
      setAssets(res.data);
      setForm({ id: null, name: "", categoryId: "", supplierId: "", status: "NORMAL", receiveDate: "", location: "", fundSource: "", unit: "" });
      setFormVisible(false);
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาด: " + (err.response?.data?.message || err.message));
    }
  };

  const handleEdit = (asset) => {
    setForm({
      id: asset.id,
      name: asset.name,
      categoryId: asset.categoryId,
      supplierId: asset.supplierId,
      status: asset.status,
      receiveDate: asset.receiveDate?.split("T")[0] || "",
      location: asset.location,
      fundSource: asset.fundSource,
      unit: asset.unit || "",
    });
    setFormVisible(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("คุณต้องการลบครุภัณฑ์นี้จริงหรือไม่?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/asset/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setAssets(assets.filter(a => a.id !== id));
    } catch (err) {
      console.error(err);
      alert("ลบไม่สำเร็จ");
    }
  };

  const handleExport = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (filterCategory) params.categoryId = filterCategory;
      if (filterStatus) params.status = filterStatus;

      const response = await axios.get("http://localhost:5000/api/asset/export", {
        headers: { Authorization: `Bearer ${token}` },
        responseType: "blob",
        params,
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "assets.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error(err);
      alert("ดาวน์โหลดไฟล์ไม่สำเร็จ");
    }
  };

  if (loading) return <p className="loading">⏳ กำลังโหลดข้อมูล...</p>;

  const filteredAssets = assets
    .filter(a => a.name.toLowerCase().includes(search.toLowerCase()))
    .filter(a => !filterCategory || a.categoryId === Number(filterCategory))
    .filter(a => !filterStatus || a.status === filterStatus);

  return (
    <div className="asset-container">
      <div className="asset-header">
        <h2>จัดการครุภัณฑ์</h2>
        {role === "admin" && (
          <div>
            <button className="add-btn" onClick={() => setFormVisible(!formVisible)}>+ เพิ่มครุภัณฑ์</button>
            <button className="export-btn" onClick={handleExport}>Export Excel</button>
          </div>
        )}
      </div>

      <div className="asset-filters">
        <input type="text" placeholder="ค้นหา..." value={search} onChange={e => setSearch(e.target.value)} />
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="">-- หมวดหมู่ --</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option value="">-- สถานะ --</option>
          <option value="NORMAL">ปกติ</option>
          <option value="DAMAGED">ชำรุด</option>
          <option value="DEPRECIATED">เสื่อมคุณภาพ</option>
          <option value="BROKEN">พัง</option>
          <option value="LOST">สูญหาย</option>
        </select>
        <button className="clear-btn" onClick={() => { setSearch(""); setFilterCategory(""); setFilterStatus(""); }}>ล้าง</button>
      </div>

      {formVisible && role === "admin" && (
        <div className="asset-form">
          <h3>{form.id ? "แก้ไขครุภัณฑ์" : "เพิ่มครุภัณฑ์"}</h3>
          <form onSubmit={handleSubmit} className="form-grid">
            <input type="text" placeholder="ชื่อครุภัณฑ์" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <select value={form.categoryId} onChange={e => setForm({ ...form, categoryId: e.target.value })} required>
              <option value="">-- หมวดหมู่ --</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select value={form.supplierId} onChange={e => setForm({ ...form, supplierId: e.target.value })} required>
              <option value="">-- ผู้จัดส่ง --</option>
              {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              <option value="NORMAL">ปกติ</option>
              <option value="DAMAGED">ชำรุด</option>
              <option value="DEPRECIATED">เสื่อมคุณภาพ</option>
              <option value="BROKEN">พัง</option>
              <option value="LOST">สูญหาย</option>
            </select>
            <input type="date" value={form.receiveDate} onChange={e => setForm({ ...form, receiveDate: e.target.value })} />
            <input type="text" placeholder="สถานที่ตั้ง" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
            <input type="text" placeholder="แหล่งเงิน" value={form.fundSource} onChange={e => setForm({ ...form, fundSource: e.target.value })} />
            <input type="text" placeholder="หน่วยนับ" value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })} />
            <div className="form-buttons">
              <button type="submit" className="submit-btn">{form.id ? "บันทึกการแก้ไข" : "เพิ่มครุภัณฑ์"}</button>
              <button type="button" className="cancel-btn" onClick={() => setFormVisible(false)}>ยกเลิก</button>
            </div>
          </form>
        </div>
      )}

      <div className="asset-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>ชื่อครุภัณฑ์</th>
              <th>หมวด</th>
              <th>ผู้จัดส่ง</th>
              <th>วันที่รับ</th>
              <th>สถานะ</th>
              <th>สถานที่ตั้ง</th>
              <th>แหล่งเงิน</th>
              <th>หน่วยนับ</th>
              {role === "admin" && <th>จัดการ</th>}
            </tr>
          </thead>
          <tbody>
            {filteredAssets.map(a => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.name}</td>
                <td>{a.category?.name || "-"}</td>
                <td>{a.supplier?.name || "-"}</td>
                <td>{a.receiveDate ? new Date(a.receiveDate).toLocaleDateString() : "-"}</td>
                <td className={`status-${a.status.toLowerCase()}`}>
                  {a.status === "NORMAL" ? "ปกติ" :
                   a.status === "DAMAGED" ? "ชำรุด" :
                   a.status === "DEPRECIATED" ? "เสื่อมคุณภาพ" :
                   a.status === "BROKEN" ? "พัง" :
                   "สูญหาย"}
                </td>
                <td>{a.location || "-"}</td>
                <td>{a.fundSource || "-"}</td>
                <td>{a.unit || "-"}</td>
                {role === "admin" && (
                  <td className="action-buttons">
                    <button className="edit-btn" onClick={() => handleEdit(a)}>แก้ไข</button>
                    <button className="delete-btn" onClick={() => handleDelete(a.id)}>ลบ</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssetList;
