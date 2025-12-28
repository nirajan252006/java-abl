import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { FaEye, FaTrash } from "react-icons/fa";
import { formatINR } from "../../utils/currency";

export default function Purchases() {
  const user = JSON.parse(localStorage.getItem("user"));

  const purchases = [
    {
      id: 1,
      supplier: "ABC Pharma Distributors",
      invoice: "INV-1001",
      date: "12-03-2025",
      amount: 15400,
      status: "Received",
    },
    {
      id: 2,
      supplier: "MedLife Suppliers",
      invoice: "INV-1002",
      date: "15-03-2025",
      amount: 9800,
      status: "Pending",
    },
    {
      id: 3,
      supplier: "HealthPlus Agencies",
      invoice: "INV-1003",
      date: "18-03-2025",
      amount: 21250,
      status: "Received",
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
              <h2>Purchases</h2>
              <p style={styles.subtext}>
                Track and manage purchase orders
              </p>
            </div>
            <button style={styles.addBtn}>+ New Purchase</button>
          </div>

          {/* TABLE */}
          <div style={styles.card}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Supplier</th>
                  <th>Invoice No</th>
                  <th>Date</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {purchases.map((p) => (
                  <tr key={p.id}>
                    <td>{p.supplierName}</td>
                    <td>{p.invoiceno}</td>
                    <td>{p.date}</td>
                    <td>{formatINR(p.mount)}</td>
                    <td>
                      <span style={statusBadge(p.status)}>
                        {p.status}
                      </span>
                    </td>
                    <td>
                      <FaEye style={styles.view} />
                      <FaTrash style={styles.delete} />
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

const statusBadge = (status) => ({
  padding: "4px 12px",
  borderRadius: "14px",
  fontSize: "12px",
  fontWeight: "500",
  color: status === "Received" ? "#166534" : "#92400e",
  background: status === "Received" ? "#dcfce7" : "#fef3c7",
});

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
  addBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  card: {
    background: "#fff",
    borderRadius: "10px",
    padding: "10px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  view: {
    color: "#2563eb",
    marginRight: "12px",
    cursor: "pointer",
  },
  delete: {
    color: "#ef4444",
    cursor: "pointer",
  },
};
