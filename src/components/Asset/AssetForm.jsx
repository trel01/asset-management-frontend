import { useState } from "react";
import API from "../../api/axios";

const AssetForm = ({ onSuccess }) => {
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/asset", { name });
      setName("");
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Asset Name" required />
      <button type="submit">Add Asset</button>
    </form>
  );
};

export default AssetForm;
