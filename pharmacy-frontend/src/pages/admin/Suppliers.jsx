import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { FaEdit, FaTrash } from "react-icons/fa";
import { getSuppliers, deleteSupplier, saveSupplier } from "../../services/supplierService";

export default function Suppliers() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [suppliers, setSuppliers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: "", contact: "", email: "", location: "" });

  useEffect(() => { loadSuppliers(); }, []);

  const loadSuppliers = async () => {
    const data = await getSuppliers();
    setSuppliers(data);
  };

const handleSave = async () => {
    try {
      // Logic for saveSupplier correctly handles both new and edited entries
      await saveSupplier(form, editId); 
      setShowModal(false);
      setEditId(null);
      setForm({ name: "", contact: "", email: "", location: "" });
      loadSuppliers(); // Refresh the table with new data
    } catch (error) {
      console.error("Connection Error:", error);
      alert("Action failed: Ensure backend is running on port 9080");
    }
};

  const handleDelete = async (id) => {
    if (window.confirm("Delete this supplier?")) {
      await deleteSupplier(id);
      setSuppliers(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleEdit = (s) => {
    setEditId(s.id);
    setForm({ name: s.name, contact: s.contact, email: s.email, location: s.location });
    setShowModal(true);
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="ADMIN" />
      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user?.name} role={user?.role} />
        <div style={styles.page}>
          <div style={styles.header}>
            <h2>Suppliers</h2>
            <button style={styles.addBtn} onClick={() => { setEditId(null); setShowModal(true); }}>
              + Add Supplier
            </button>
          </div>
          <div style={styles.card}>
            <table style={styles.table}>
              <thead>
                <tr><th>Name</th><th>Contact</th><th>Email</th><th>Location</th><th>Action</th></tr>
              </thead>
              <tbody>
                {suppliers.map(s => (
                  <tr key={s.id}>
                    <td>{s.name}</td><td>{s.contact}</td><td>{s.email}</td><td>{s.location}</td>
                    <td>
                      <FaEdit style={styles.edit} onClick={() => handleEdit(s)} />
                      <FaTrash style={styles.delete} onClick={() => handleDelete(s.id)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showModal && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.box}>
            <h3>{editId ? "Edit" : "Add"} Supplier</h3>
            <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <input placeholder="Contact" value={form.contact} onChange={e => setForm({...form, contact: e.target.value})} />
            <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            <input placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
            <button style={styles.addBtn} onClick={handleSave}>Save</button>
            <button onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: "20px" },
  header: { display: "flex", justifyContent: "space-between", marginBottom: "15px" },
  addBtn: { background: "#2563eb", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer" },
  card: { background: "#fff", borderRadius: "10px", padding: "10px" },
  table: { width: "100%", borderCollapse: "collapse" },
  edit: { color: "#2563eb", marginRight: "12px", cursor: "pointer" },
  delete: { color: "#ef4444", cursor: "pointer" }
};

const modalStyles = {
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center" },
  box: { background: "#fff", padding: "20px", borderRadius: "8px", display: "flex", flexDirection: "column", gap: "10px", width: "300px" }
};