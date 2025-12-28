import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import StatCard from "../../components/StatCard";
import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/adminService"; // Connects to AdminDashboardController.java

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

// Static data for charts (you can replace these with backend data later)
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

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  
  // State for backend data
  const [stats, setStats] = useState({
    totalMedicines: 0,
    lowStock: 0,
    salesToday: 0,
    expiringSoon: 0
  });

  // Fetch data from backend on mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      }
    };
    fetchStats();
  }, []);

  useEffect(() => {
  const fetchStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  fetchStats(); // Initial fetch

  // Monitor for changes to refresh stats automatically
  const eventSource = new EventSource("http://localhost:9080/api/notifications/stream");
  eventSource.onmessage = () => {
    fetchStats(); // Re-fetch dashboard numbers whenever a system event occurs
  };

  return () => eventSource.close();
}, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="ADMIN" />

      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user.name} role={user.role} />

        <div style={{ padding: "20px" }}>
          <h2>Dashboard</h2>
          <p>Overview of your pharmacy operations</p>

          {/* STAT CARDS - Now connected to backend state */}
          <div style={styles.cardRow}>
            <StatCard 
                title="Total Medicines" 
                value={stats.totalMedicines.toLocaleString()} 
                change="+12% from last week" 
                color="green" 
            />
            <StatCard 
                title="Low Stock Items" 
                value={stats.lowStock} 
                change="+5 from last week" 
                color="red" 
            />
            <StatCard 
                title="Sales Today" 
                value={`₹${stats.salesToday.toLocaleString()}`} 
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
                  <Line type="monotone" dataKey="purchases" stroke="#10b981" />
                  <Line type="monotone" dataKey="sales" stroke="#3b82f6" />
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
                <li style={{ background: "#fff7ed", padding: "10px", borderRadius: "5px", marginBottom: "5px" }}>
                    ⚠ Low Stock Alert triggered by backend
                </li>
                <li style={{ background: "#fef2f2", padding: "10px", borderRadius: "5px", marginBottom: "5px" }}>
                    ⏰ System detected {stats.expiringSoon} items expiring soon
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  cardRow: {
    display: "flex",
    justifyContent: "space-between",
    margin: "20px 0",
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