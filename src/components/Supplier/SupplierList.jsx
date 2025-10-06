import React, { useState, useEffect } from "react";
import axios from "axios";
import "./SupplierList.css";

const SupplierList = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [formData, setFormData] = useState({ name: "", contact: "", address: "" });
  const [role, setRole] = useState("user"); // default

  const token = localStorage.getItem("token");

  // ดึง role ของ user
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
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/supplier", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuppliers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const openModal = (supplier = null) => {
    if (role !== "admin") return alert("สิทธิ์ไม่เพียงพอ");
    setEditingSupplier(supplier);
    if (supplier) setFormData({ name: supplier.name, contact: supplier.contact, address: supplier.address });
    else setFormData({ name: "", contact: "", address: "" });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingSupplier(null);
  };

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSave = async () => {
    if (role !== "admin") return alert("สิทธิ์ไม่เพียงพอ");
    try {
      if (editingSupplier) {
        await axios.put(`http://localhost:5000/api/supplier/${editingSupplier.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post("http://localhost:5000/api/supplier", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      fetchSuppliers();
      closeModal();
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาดในการบันทึก");
    }
  };

  const handleDelete = async id => {
    if (role !== "admin") return alert("สิทธิ์ไม่เพียงพอ");
    if (!window.confirm("คุณแน่ใจว่าจะลบผู้จัดส่งนี้?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/supplier/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchSuppliers();
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาดในการลบ");
    }
  };

  return (
    <div className="supplier-container">
      <div className="supplier-header">
        <h2>จัดการผู้จัดส่ง</h2>
        {role === "admin" && <button className="add-btn" onClick={() => openModal()}>+ เพิ่มผู้จัดส่ง</button>}
      </div>

      <table className="supplier-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>ชื่อผู้จัดส่ง</th>
            <th>ผู้ติดต่อ</th>
            <th>ที่อยู่</th>
            {role === "admin" && <th>จัดการ</th>}
          </tr>
        </thead>
        <tbody>
          {suppliers.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.contact}</td>
              <td>{s.address}</td>
              {role === "admin" && (
                <td>
                  <button className="edit-btn" onClick={() => openModal(s)}>แก้ไข</button>
                  <button className="delete-btn" onClick={() => handleDelete(s.id)}>ลบ</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {modalOpen && role === "admin" && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingSupplier ? "แก้ไขผู้จัดส่ง" : "เพิ่มผู้จัดส่ง"}</h3>
            <label>ชื่อผู้จัดส่ง
              <input name="name" value={formData.name} onChange={handleChange} />
            </label>
            <label>ผู้ติดต่อ
              <input name="contact" value={formData.contact} onChange={handleChange} />
            </label>
            <label>ที่อยู่
              <input name="address" value={formData.address} onChange={handleChange} />
            </label>
            <div className="modal-buttons">
              <button className="cancel-btn" onClick={closeModal}>ยกเลิก</button>
              <button className="save-btn" onClick={handleSave}>บันทึก</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupplierList;
