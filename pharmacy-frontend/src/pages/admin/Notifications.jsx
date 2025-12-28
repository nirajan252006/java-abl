import React, { useEffect, useState } from "react";
// FIXED: Added missing imports
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { FaBell } from "react-icons/fa";

export default function Notifications() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [alerts, setAlerts] = useState([
    { id: 1, message: "Paracetamol 500mg stock is low (15 units left)", time: "10 mins ago" },
    { id: 2, message: "Ibuprofen 400mg is expiring on 22-08-2024", time: "1 hour ago" }
  ]);

  useEffect(() => {
    // Real-time monitoring connection
    const eventSource = new EventSource("http://localhost:9080/api/notifications/stream");

    eventSource.onmessage = (event) => {
      const newAlert = {
        id: Date.now(),
        message: event.data,
        time: "Just now"
      };
      setAlerts(prev => [newAlert, ...prev]);
    };

    return () => eventSource.close();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role={user?.role || "ADMIN"} />

      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user?.name || "Admin"} role={user?.role || "ADMIN"} />

        <div style={styles.page}>
          <div style={styles.header}>
            <div>
              <h2 style={styles.title}>Notifications</h2>
              <p style={styles.subtext}>System alerts and updates</p>
            </div>
            <button style={styles.markBtn}>Mark all as read</button>
          </div>

          <div style={styles.card}>
            {alerts.map((n) => (
              <div key={n.id} style={styles.notification}>
                <div style={styles.icon}>
                  <FaBell />
                </div>
                <div style={styles.content}>
                  <p style={styles.message}>{n.message}</p>
                  <small style={styles.time}>{n.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// FIXED: Defined the missing 'styles' object
const styles = {
  page: { padding: "20px" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },
  title: { margin: 0 },
  subtext: { margin: 0, fontSize: "13px", color: "#6b7280" },
  markBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  card: { background: "#fff", borderRadius: "10px", padding: "10px" },
  notification: {
    display: "flex",
    gap: "12px",
    padding: "12px",
    borderBottom: "1px solid #e5e7eb",
  },
  icon: { color: "#2563eb", fontSize: "18px", marginTop: "4px" },
  content: { flex: 1 },
  message: { margin: 0, fontWeight: "500" },
  time: { color: "#6b7280", fontSize: "12px" },
};