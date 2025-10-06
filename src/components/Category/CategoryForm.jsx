import { useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";
import "./CategoryForm.css"; // แยกไฟล์ CSS

const CategoryForm = ({ onSuccess }) => {
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/category", { name });
      setName("");
      toast.success("Category added successfully!");
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add category");
    }
  };

  return (
    <div className="category-form-card">
      <h3 className="form-title">Add New Category</h3>
      <form onSubmit={handleSubmit} className="category-form">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Category Name"
          required
          className="category-input"
        />
        <button type="submit" className="category-btn">Add Category</button>
      </form>
    </div>
  );
};

export default CategoryForm;
