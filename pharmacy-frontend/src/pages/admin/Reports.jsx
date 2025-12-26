import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { formatINR } from "../../utils/currency";

export default function Reports() {
  const user = JSON.parse(localStorage.getItem("user"));

  const salesReport = [
    { id: 1, date: "10-03-2025", invoice: "INV-101", amount: 4500 },
    { id: 2, date: "11-03-2025", invoice: "INV-102", amount: 7200 },
    { id: 3, date: "12-03-2025", invoice: "INV-103", amount: 3100 },
  ];

  const stockReport = [
    { id: 1, name: "Paracetamol 500mg", stock: 120 },
    { id: 2, name: "Amoxicillin 250mg", stock: 18 },
    { id: 3, name: "Ibuprofen 400mg", stock: 0 },
  ];

  const expiryReport = [
    { id: 1, name: "Ibuprofen 400mg", expiry: "22-08-2024" },
    { id: 2, name: "Cetirizine 10mg", expiry: "15-09-2024" },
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
              <h2>Reports</h2>
              <p style={styles.subtext}>
                View sales, stock, and expiry reports
              </p>
            </div>
            <div>
              <button style={styles.exportBtn}>Export PDF</button>
              <button style={styles.exportBtn}>Export Excel</button>
            </div>
          </div>

          {/* SUMMARY CARDS */}
          <div style={styles.cards}>
            <div style={styles.card}>
              <h4>Total Sales</h4>
              <h2>{formatINR(14800)}</h2>
            </div>
            <div style={styles.card}>
              <h4>Total Stock Items</h4>
              <h2>138</h2>
            </div>
            <div style={styles.card}>
              <h4>Expiring Soon</h4>
              <h2>2</h2>
            </div>
          </div>

          {/* SALES REPORT */}
          <div style={styles.section}>
            <h3>Sales Report</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Invoice No</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {salesReport.map((s) => (
                  <tr key={s.id}>
                    <td>{s.date}</td>
                    <td>{s.invoice}</td>
                    <td>{formatINR(s.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* STOCK REPORT */}
          <div style={styles.section}>
            <h3>Stock Report</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Medicine Name</th>
                  <th>Available Stock</th>
                </tr>
              </thead>
              <tbody>
                {stockReport.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* EXPIRY REPORT */}
          <div style={styles.section}>
            <h3>Expiry Report</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Medicine Name</th>
                  <th>Expiry Date</th>
                </tr>
              </thead>
              <tbody>
                {expiryReport.map((e) => (
                  <tr key={e.id}>
                    <td>{e.name}</td>
                    <td style={{ color: "#dc2626" }}>{e.expiry}</td>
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

const styles = {
  page: {
    padding: "20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  subtext: {
    margin: 0,
    fontSize: "13px",
    color: "#6b7280",
  },
  exportBtn: {
    marginLeft: "10px",
    padding: "6px 14px",
    borderRadius: "6px",
    border: "1px solid #2563eb",
    background: "#fff",
    color: "#2563eb",
    cursor: "pointer",
  },
  cards: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    flex: 1,
  },
  section: {
    background: "#fff",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};
