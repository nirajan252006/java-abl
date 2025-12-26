import { FaBell, FaUserCircle } from "react-icons/fa";
import { logout } from "../utils/auth";

export default function Navbar({ name, role }) {
  return (
    <div style={styles.navbar}>
      {/* LEFT */}
      <div>
        <h3 style={styles.title}>Welcome back, {name}</h3>
        <p style={styles.date}>{new Date().toDateString()}</p>
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <FaBell style={styles.bell} />

        <div style={styles.profile}>
          <FaUserCircle size={24} />
          <span style={styles.role}>{role}</span>
        </div>

        <button style={styles.logout} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    height: "60px",
    background: "#ffffff",
    borderBottom: "1px solid #e5e7eb",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
  },
  title: {
    margin: 0,
    fontSize: "18px",
    color: "#111827",
  },
  date: {
    margin: 0,
    fontSize: "13px",
    color: "#6b7280",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },
  bell: {
    fontSize: "18px",
    cursor: "pointer",
    color: "#374151",
  },
  profile: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    color: "#111827",
    fontWeight: "500",
  },
  role: {
    fontSize: "14px",
  },
  logout: {
    background: "#ef4444",
    color: "#ffffff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
