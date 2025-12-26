import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { FaBell } from "react-icons/fa";

export default function Notifications() {
  const user = JSON.parse(localStorage.getItem("user"));

  const notifications = [
    {
      id: 1,
      type: "LOW_STOCK",
      message: "Paracetamol 500mg stock is low (15 units left)",
      time: "10 mins ago",
    },
    {
      id: 2,
      type: "EXPIRY",
      message: "Ibuprofen 400mg is expiring on 22-08-2024",
      time: "1 hour ago",
    },
    {
      id: 3,
      type: "PURCHASE",
      message: "Purchase INV-1003 has been received successfully",
      time: "Yesterday",
    },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role={user.role} />

      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user.name} role={user.role} />

        <div style={styles.page}>
          {/* HEADER */}
          <div style={styles.header}>
            <div>
              <h2>Notifications</h2>
              <p style={styles.subtext}>
                System alerts and updates
              </p>
            </div>
            <button style={styles.markBtn}>Mark all as read</button>
          </div>

          {/* NOTIFICATION LIST */}
          <div style={styles.card}>
            {notifications.map((n) => (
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

const styles = {
  page: {
    padding: "20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },
  subtext: {
    margin: 0,
    fontSize: "13px",
    color: "#6b7280",
  },
  markBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  card: {
    background: "#fff",
    borderRadius: "10px",
    padding: "10px",
  },
  notification: {
    display: "flex",
    gap: "12px",
    padding: "12px",
    borderBottom: "1px solid #e5e7eb",
  },
  icon: {
    color: "#2563eb",
    fontSize: "18px",
    marginTop: "4px",
  },
  content: {
    flex: 1,
  },
  message: {
    margin: 0,
    fontWeight: "500",
  },
  time: {
    color: "#6b7280",
    fontSize: "12px",
  },
};
