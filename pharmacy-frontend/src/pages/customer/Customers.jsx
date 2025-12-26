import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { FaEye } from "react-icons/fa";

export default function Customers() {
  const user = JSON.parse(localStorage.getItem("user"));

  const customers = [
    {
      id: 1,
      name: "Ramesh Kumar",
      phone: "+91 9876543210",
      lastVisit: "12-03-2025",
      totalPurchases: 5,
    },
    {
      id: 2,
      name: "Suresh Patel",
      phone: "+91 9123456789",
      lastVisit: "15-03-2025",
      totalPurchases: 3,
    },
    {
      id: 3,
      name: "Anita Sharma",
      phone: "+91 9988776655",
      lastVisit: "18-03-2025",
      totalPurchases: 7,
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
              <h2>Customers</h2>
              <p style={styles.subtext}>
                Manage customer details and history
              </p>
            </div>
            <button style={styles.addBtn}>+ Add Customer</button>
          </div>

          {/* TABLE */}
          <div style={styles.card}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Last Visit</th>
                  <th>Total Purchases</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.phone}</td>
                    <td>{c.lastVisit}</td>
                    <td>{c.totalPurchases}</td>
                    <td>
                      <FaEye style={styles.view} />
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
    cursor: "pointer",
  },
};
