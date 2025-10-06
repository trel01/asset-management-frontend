import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const [summary, setSummary] = useState({
    total: 0,
    normal: 0,
    damaged: 0,
    depreciated: 0,
    broken: 0,
    lost: 0,
  });
  const [latestAssets, setLatestAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/asset", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const assets = res.data;

        setSummary({
          total: assets.length,
          normal: assets.filter(a => a.status === "NORMAL").length,
          damaged: assets.filter(a => a.status === "DAMAGED").length,
          depreciated: assets.filter(a => a.status === "DEPRECIATED").length,
          broken: assets.filter(a => a.status === "BROKEN").length,
          lost: assets.filter(a => a.status === "LOST").length,
        });

        const sorted = assets.sort(
          (a, b) => new Date(b.receiveDate) - new Date(a.receiveDate)
        );
        setLatestAssets(sorted.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <p className="loading">⏳ กำลังโหลดข้อมูล...</p>;

  const getStatusLabel = (status) => {
    switch (status) {
      case "NORMAL": return "ปกติ";
      case "DAMAGED": return "ชำรุด";
      case "DEPRECIATED": return "เสื่อม";
      case "BROKEN": return "พัง";
      case "LOST": return "สูญหาย";
      default: return "-";
    }
  };

  const getStatusClass = (status) => {
    return status.toLowerCase();
  };

  return (
    <div className="dashboard-container">
      {/* Summary cards */}
      <div className="summary-cards">
        <Card title="ทั้งหมด" value={summary.total} color="#3B82F6" />
        <Card title="ปกติ" value={summary.normal} color="#10B981" />
        <Card title="ชำรุด" value={summary.damaged} color="#F59E0B" />
        <Card title="เสื่อม" value={summary.depreciated} color="#8B5CF6" />
        <Card title="พัง" value={summary.broken} color="#F87171" />
        <Card title="สูญหาย" value={summary.lost} color="#EF4444" />
      </div>

      {/* Latest assets table */}
      <div className="latest-assets">
        <h2>รายการครุภัณฑ์ล่าสุด</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>ชื่อ</th>
              <th>หมวด</th>
              <th>สถานะ</th>
              <th>วันที่รับ</th>
            </tr>
          </thead>
          <tbody>
            {latestAssets.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.name}</td>
                <td>{a.category?.name || "-"}</td>
                <td className={`status ${getStatusClass(a.status)}`}>
                  {getStatusLabel(a.status)}
                </td>
                <td>{a.receiveDate ? new Date(a.receiveDate).toLocaleDateString() : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Card = ({ title, value, color }) => (
  <div className="card" style={{ backgroundColor: color }}>
    <p className="card-title">{title}</p>
    <p className="card-value">{value}</p>
  </div>
);

export default Dashboard;
