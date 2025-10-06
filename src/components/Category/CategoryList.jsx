import React, { useEffect, useState } from "react";
import axios from "axios";
import "./CategoryList.css";

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null); // null = add, object = edit
  const [categoryForm, setCategoryForm] = useState({ name: "", description: "" });
  const [role, setRole] = useState("user"); // default user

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

  // Fetch categories
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/category", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setCategoryForm({ name: "", description: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (category) => {
    setEditingCategory(category);
    setCategoryForm({ name: category.name, description: category.description });
    setModalOpen(true);
  };

  const handleCloseModal = () => setModalOpen(false);

  const handleSave = async () => {
    try {
      if (role !== "admin") return alert("สิทธิ์ไม่เพียงพอ");
      if (!token) return;
      if (editingCategory) {
        const res = await axios.put(
          `http://localhost:5000/api/category/${editingCategory.id}`,
          categoryForm,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCategories(categories.map(c => c.id === res.data.id ? res.data : c));
      } else {
        const res = await axios.post(
          "http://localhost:5000/api/category",
          categoryForm,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCategories([...categories, res.data]);
      }
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาดในการบันทึก");
    }
  };

  const handleDelete = async (id) => {
    if (role !== "admin") return alert("สิทธิ์ไม่เพียงพอ");
    if (!window.confirm("คุณต้องการลบหมวดหมู่นี้ใช่หรือไม่?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/category/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(categories.filter(c => c.id !== id));
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาดในการลบ");
    }
  };

  if (loading) return <p className="loading">⏳ กำลังโหลดหมวดหมู่...</p>;

  return (
    <div className="category-container">
      <div className="category-header">
        <h2>จัดการหมวดหมู่</h2>
        {role === "admin" && <button className="add-btn" onClick={handleOpenAdd}>+ เพิ่มหมวดหมู่</button>}
      </div>

      <table className="category-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>ชื่อหมวดหมู่</th>
            <th>รายละเอียด</th>
            {role === "admin" && <th>จัดการ</th>}
          </tr>
        </thead>
        <tbody>
          {categories.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.description}</td>
              {role === "admin" && (
                <td>
                  <button className="edit-btn" onClick={() => handleOpenEdit(c)}>แก้ไข</button>
                  <button className="delete-btn" onClick={() => handleDelete(c.id)}>ลบ</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {modalOpen && role === "admin" && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingCategory ? "แก้ไขหมวดหมู่" : "เพิ่มหมวดหมู่"}</h3>
            <label>
              ชื่อหมวดหมู่
              <input
                type="text"
                value={categoryForm.name}
                onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
              />
            </label>
            <label>
              รายละเอียด
              <textarea
                value={categoryForm.description}
                onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
              ></textarea>
            </label>
            <div className="modal-buttons">
              <button className="cancel-btn" onClick={handleCloseModal}>ยกเลิก</button>
              <button className="save-btn" onClick={handleSave}>บันทึก</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryList;
