import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { formatINR } from "../../utils/currency";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const salesData = [
    { day: "Mon", sales: 2200 },
    { day: "Tue", sales: 3100 },
    { day: "Wed", sales: 2800 },
    { day: "Thu", sales: 3600 },
    { day: "Fri", sales: 4100 },
    { day: "Sat", sales: 5200 },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role={user.role} />

      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user.name} role={user.role} />

        <div style={styles.page}>
          {/* HEADER */}
          <h2>Staff Dashboard</h2>
          <p style={styles.subtext}>
            Sales performance and daily activity overview
          </p>

          {/* SUMMARY CARDS */}
          <div style={styles.cards}>
            <div style={styles.card}>
              <h4>Sales Today</h4>
              <h2>{formatINR(5200)}</h2>
            </div>
            <div style={styles.card}>
              <h4>Customers Served</h4>
              <h2>18</h2>
            </div>
            <div style={styles.card}>
              <h4>Medicines Sold</h4>
              <h2>64</h2>
            </div>
            <div style={styles.card}>
              <h4>Pending Alerts</h4>
              <h2>3</h2>
            </div>
          </div>

          {/* SALES CHART */}
          <div style={styles.chartBox}>
            <h4>Weekly Sales</h4>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={salesData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#16a34a"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* ALERTS */}
          <div style={styles.alerts}>
            <h4>Recent Alerts</h4>
            <ul>
              <li>⚠ Low stock: Cetirizine 10mg</li>
              <li>⏰ Expiring soon: Ibuprofen 400mg</li>
              <li>📦 New stock received today</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const styles = {
  page: {
    padding: "20px",
  },
  subtext: {
    marginTop: "4px",
    color: "#6b7280",
    fontSize: "13px",
  },
  cards: {
    display: "flex",
    gap: "20px",
    margin: "20px 0",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    flex: 1,
  },
  chartBox: {
    background: "#fff",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "20px",
  },
  alerts: {
    background: "#fff",
    borderRadius: "10px",
    padding: "15px",
  },
};
