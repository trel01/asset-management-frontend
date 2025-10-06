import { useState } from "react";
import API from "../../api/axios";
import "./SupplierForm.css"; // เพิ่มไฟล์ CSS แยก

const SupplierForm = ({ onSuccess }) => {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/supplier", { name });
      setName("");  // ล้าง input หลัง submit
      if (onSuccess) onSuccess();  // แจ้ง parent component ให้ refresh list
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="supplier-form">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Supplier Name"
        required
        className="supplier-input"
      />
      <button type="submit" disabled={loading} className="supplier-btn">
        {loading ? "Adding..." : "Add Supplier"}
      </button>
    </form>
  );
};

export default SupplierForm;
