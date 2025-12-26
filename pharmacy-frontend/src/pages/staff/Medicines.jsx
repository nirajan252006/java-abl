import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { FaEdit, FaTrash } from "react-icons/fa";
import { formatINR } from "../../utils/currency";

export default function Medicines() {
  const user = JSON.parse(localStorage.getItem("user"));

  const medicines = [
    {
      id: 1,
      name: "Paracetamol 500mg",
      category: "Pain Relief",
      price: 25,
      stock: 120,
      expiry: "15-12-2025",
      status: "In Stock",
    },
    {
      id: 2,
      name: "Amoxicillin 250mg",
      category: "Antibiotics",
      price: 85,
      stock: 18,
      expiry: "10-09-2025",
      status: "Low Stock",
    },
    {
      id: 3,
      name: "Ibuprofen 400mg",
      category: "Pain Relief",
      price: 60,
      stock: 0,
      expiry: "22-08-2024",
      status: "Out of Stock",
    },
  ];

  return (
    <div style={styles.wrapper}>
      <Sidebar role="STAFF" />



      <div style={styles.content}>
        <Navbar name={user.name} role={user.role} />

        <div style={styles.page}>
          {/* HEADER */}
          <div style={styles.header}>
            <div>
              <h2 style={styles.title}>Medicines</h2>
              <p style={styles.subtitle}>Manage and monitor all medicines</p>
            </div>
            <button style={styles.addBtn}>+ Add Medicine</button>
          </div>

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search medicines..."
            style={styles.search}
          />

          {/* TABLE */}
          <div style={styles.tableBox}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Expiry Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {medicines.map((m) => (
                  <tr key={m.id}>
                    <td>{m.name}</td>
                    <td>{m.category}</td>
                    <td>{formatINR(m.price)}</td>
                    <td>{m.stock}</td>
                    <td>{m.expiry}</td>
                    <td>
                      <span style={badgeStyle(m.status)}>
                        {m.status}
                      </span>
                    </td>
                    <td>
                      <FaEdit style={styles.editIcon} />
                      <FaTrash style={styles.deleteIcon} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const badgeStyle = (status) => ({
  padding: "4px 12px",
  borderRadius: "14px",
  fontSize: "12px",
  fontWeight: "500",
  color:
    status === "In Stock"
      ? "#166534"
      : status === "Low Stock"
      ? "#92400e"
      : "#991b1b",
  background:
    status === "In Stock"
      ? "#dcfce7"
      : status === "Low Stock"
      ? "#fef3c7"
      : "#fee2e2",
});

const styles = {
  wrapper: {
    display: "flex",
  },
  content: {
    flex: 1,
    background: "#f9fafb",
    minHeight: "100vh",
  },
  page: {
    padding: "20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },
  title: {
    margin: 0,
    fontSize: "22px",
  },
  subtitle: {
    margin: 0,
    fontSize: "13px",
    color: "#6b7280",
  },
  addBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  search: {
    width: "260px",
    padding: "8px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
  },
  tableBox: {
    background: "#ffffff",
    borderRadius: "10px",
    overflow: "hidden",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  editIcon: {
    color: "#2563eb",
    marginRight: "12px",
    cursor: "pointer",
  },
  deleteIcon: {
    color: "#ef4444",
    cursor: "pointer",
  },
};
