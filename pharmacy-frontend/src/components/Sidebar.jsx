import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaPills,
  FaShoppingCart,
  FaUsers,
  FaBell,
  FaClipboardList,
  FaFileAlt,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Sidebar({ role }) {
  const navigate = useNavigate();
  const base = `/${role.toLowerCase()}`;

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>PharmaCare</h2>

      {/* DASHBOARD */}
      <NavLink to={`${base}/dashboard`} style={navStyle}>
        <FaTachometerAlt /> Dashboard
      </NavLink>

      {/* MEDICINES */}
      <NavLink to={`${base}/medicines`} style={navStyle}>
        <FaPills /> Medicines
      </NavLink>

      {/* CUSTOMER ONLY */}
      {role === "CUSTOMER" && (
        <>
          <NavLink to="/customer/cart" style={navStyle}>
            <FaShoppingCart /> My Cart
          </NavLink>

          <NavLink to="/customer/orders" style={navStyle}>
            <FaClipboardList /> Orders
          </NavLink>
        </>
      )}

      {/* PHARMACIST & STAFF */}
      {(role === "PHARMACIST" || role === "STAFF") && (
        <>
          <NavLink to={`${base}/sales`} style={navStyle}>
            <FaShoppingCart /> Sales / POS
          </NavLink>

          <NavLink to={`${base}/customers`} style={navStyle}>
            <FaUsers /> Customers
          </NavLink>
        </>
      )}

      {/* ADMIN ONLY */}
      {role === "ADMIN" && (
        <>
          <NavLink to="/admin/categories" style={navStyle}>
            <FaClipboardList /> Categories
          </NavLink>

          <NavLink to="/admin/suppliers" style={navStyle}>
            <FaUsers /> Suppliers
          </NavLink>

          <NavLink to="/admin/purchases" style={navStyle}>
            <FaFileAlt /> Purchases
          </NavLink>

          <NavLink to="/admin/reports" style={navStyle}>
            <FaFileAlt /> Reports
          </NavLink>
        </>
      )}

      {/* NOTIFICATIONS */}
      <NavLink to={`${base}/notifications`} style={navStyle}>
        <FaBell /> Notifications
      </NavLink>

      <div style={styles.divider} />

      {/* LOGOUT */}
      <button
        style={styles.logout}
        onClick={() => {
          localStorage.clear();
          navigate("/login");
        }}
      >
        <FaSignOutAlt /> Logout
      </button>
    </div>
  );
}

/* ---------- ACTIVE STYLE ---------- */
const navStyle = ({ isActive }) => ({
  ...styles.link,
  background: isActive ? "#eff6ff" : "transparent",
  color: isActive ? "#2563eb" : "#111827",
  borderLeft: isActive ? "4px solid #2563eb" : "4px solid transparent",
});

/* ---------- STYLES ---------- */
const styles = {
  sidebar: {
    width: "230px",
    minHeight: "100vh",
    background: "#ffffff",
    borderRight: "1px solid #e5e7eb",
    padding: "20px",
  },
  logo: {
    color: "#2563eb",
    marginBottom: "24px",
    fontWeight: "700",
  },
  link: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 14px",
    textDecoration: "none",
    borderRadius: "10px",
    marginBottom: "6px",
    fontSize: "14px",
    transition: "all 0.2s ease",
  },
  divider: {
    margin: "18px 0",
    height: "1px",
    background: "#e5e7eb",
  },
  logout: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 14px",
    width: "100%",
    border: "none",
    background: "transparent",
    color: "#dc2626",
    cursor: "pointer",
    fontSize: "14px",
  },
};
