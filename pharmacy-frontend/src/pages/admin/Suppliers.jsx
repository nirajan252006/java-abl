import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function Suppliers() {
  const user = JSON.parse(localStorage.getItem("user"));

  const suppliers = [
    {
      id: 1,
      name: "ABC Pharma Distributors",
      contact: "+91 9876543210",
      email: "abcpharma@gmail.com",
      location: "Bengaluru",
    },
    {
      id: 2,
      name: "MedLife Suppliers",
      contact: "+91 9123456780",
      email: "medlife@gmail.com",
      location: "Chennai",
    },
    {
      id: 3,
      name: "HealthPlus Agencies",
      contact: "+91 9988776655",
      email: "healthplus@gmail.com",
      location: "Hyderabad",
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
              <h2>Suppliers</h2>
              <p style={styles.subtext}>
                Manage medicine suppliers
              </p>
            </div>
            <button style={styles.addBtn}>+ Add Supplier</button>
          </div>

          {/* TABLE */}
          <div style={styles.card}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Supplier Name</th>
                  <th>Contact</th>
                  <th>Email</th>
                  <th>Location</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {suppliers.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.contact}</td>
                    <td>{s.email}</td>
                    <td>{s.location}</td>
                    <td>
                      <FaEdit style={styles.edit} />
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
  edit: {
    color: "#2563eb",
    marginRight: "12px",
    cursor: "pointer",
  },
  delete: {
    color: "#ef4444",
    cursor: "pointer",
  },
};
