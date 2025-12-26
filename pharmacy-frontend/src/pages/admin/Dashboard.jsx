import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import StatCard from "../../components/StatCard";
import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/adminService";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

/* STATIC CHART DATA (can be backend later) */
const salesData = [
  { month: "Jan", sales: 4500, purchases: 2200 },
  { month: "Feb", sales: 3000, purchases: 1500 },
  { month: "Mar", sales: 5000, purchases: 3800 },
  { month: "Apr", sales: 4500, purchases: 4000 },
  { month: "May", sales: 6000, purchases: 4800 },
  { month: "Jun", sales: 5500, purchases: 4200 },
];

const categoryData = [
  { name: "Antibiotics", value: 29 },
  { name: "Pain Relief", value: 22 },
  { name: "Vitamins", value: 15 },
  { name: "Cardiac", value: 20 },
  { name: "Others", value: 14 },
];

const stockData = [
  { day: "Mon", qty: 40 },
  { day: "Tue", qty: 35 },
  { day: "Wed", qty: 55 },
  { day: "Thu", qty: 48 },
  { day: "Fri", qty: 62 },
  { day: "Sat", qty: 45 },
  { day: "Sun", qty: 38 },
];

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error("Dashboard stats error", err);
    }
  };

  useEffect(() => {
    fetchStats();

    // 🔄 REAL-TIME REFRESH (every 5 sec)
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!stats) return <p style={{ padding: 20 }}>Loading dashboard...</p>;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="ADMIN" />

      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user.name} role={user.role} />

        <div style={{ padding: "20px" }}>
          <h2>Dashboard</h2>
          <p>Overview of your pharmacy operations</p>

          {/* ✅ REAL BACKEND STATS */}
          <div style={styles.cardRow}>
            <StatCard
              title="Total Medicines"
              value={stats.totalMedicines}
              change="+12% from last week"
              color="green"
            />
            <StatCard
              title="Low Stock Items"
              value={stats.lowStock}
              change="+5 from last week"
              color="green"
            />
            <StatCard
              title="Sales Today"
              value={`₹${stats.salesToday}`}
              change="+18% from last week"
              color="green"
            />
            <StatCard
              title="Expiring Soon"
              value={stats.expiringSoon}
              change="-3 from last week"
              color="red"
            />
          </div>

          {/* CHARTS */}
          <div style={styles.chartRow}>
            <div style={styles.chartBox}>
              <h4>Sales vs Purchases Trend</h4>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={salesData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="purchases" stroke="#10b981" />
                  <Line dataKey="sales" stroke="#3b82f6" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div style={styles.chartBox}>
              <h4>Medicine Categories Distribution</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={categoryData} dataKey="value" outerRadius={80}>
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* STOCK + ALERTS */}
          <div style={styles.chartRow}>
            <div style={styles.chartBox}>
              <h4>Weekly Stock Usage</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={stockData}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="qty" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={styles.chartBox}>
              <h4>Recent Alerts</h4>
              <ul style={styles.alerts}>
                <li style={{ background: "#fff7ed" }}>
                  ⚠ Low Stock – Paracetamol 500mg
                </li>
                <li style={{ background: "#fef2f2" }}>
                  ⏰ Expiring Soon – Amoxicillin 250mg
                </li>
                <li style={{ background: "#fef2f2" }}>
                  ❌ Out of Stock – Ibuprofen 400mg
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* STYLES */
const styles = {
  cardRow: {
    display: "flex",
    justifyContent: "space-between",
    margin: "20px 0",
    gap: "20px",
  },
  chartRow: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
  },
  chartBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    flex: 1,
  },
  alerts: {
    listStyle: "none",
    padding: 0,
  },
};
