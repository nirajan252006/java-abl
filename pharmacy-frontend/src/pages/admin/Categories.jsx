import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { FaEdit, FaTrash } from "react-icons/fa";
import { formatINR } from "../../utils/currency";

import {
  getMedicines,
  deleteMedicine,
  createMedicine,
  updateMedicine,
} from "../../services/medicineService";

export default function Medicines() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    expiryDate: "",
  });

  /* ---------------- LOAD MEDICINES ---------------- */
  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    const data = await getMedicines();
    setMedicines(data);
  };

  /* ---------------- SAVE (ADD / UPDATE) ---------------- */
  const handleSave = async () => {
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        expiryDate: form.expiryDate || null,
      };

      if (editId) {
        await updateMedicine(editId, payload);
      } else {
        await createMedicine(payload);
      }

      resetForm();
      loadMedicines();
    } catch {
      alert("Save failed");
    }
  };

  /* ---------------- DELETE ---------------- */
  const handleDelete = async (id) => {
    if (!id) return;

    if (window.confirm("Delete this medicine?")) {
      await deleteMedicine(id);
      setMedicines((prev) => prev.filter((m) => m.id !== id));
    }
  };

  /* ---------------- EDIT ---------------- */
  const handleEdit = (m) => {
    setEditId(m.id);
    setForm({
      name: m.name,
      category: m.category,
      price: m.price,
      stock: m.stock,
      expiryDate: formatDate(m.expiryDate),
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setShowModal(false);
    setEditId(null);
    setForm({
      name: "",
      category: "",
      price: "",
      stock: "",
      expiryDate: "",
    });
  };

  /* ---------------- HELPERS ---------------- */
  const getStatus = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock < 20) return "Low Stock";
    return "In Stock";
  };

  const filteredMedicines = medicines.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    if (!date) return "";
    const d = new Date(date);
    if (isNaN(d.getTime())) return "";
    return d.toISOString().split("T")[0];
  };

  /* ---------------- UI ---------------- */
  return (
    <div style={styles.wrapper}>
      <Sidebar role="ADMIN" />

      <div style={styles.content}>
        <Navbar name={user.name} role={user.role} />

        <div style={styles.page}>
          <div style={styles.header}>
            <div>
              <h2 style={styles.title}>Medicines</h2>
              <p style={styles.subtitle}>
                Manage and monitor all medicines
              </p>
            </div>
            <button
              style={styles.addBtn}
              onClick={() => setShowModal(true)}
            >
              + Add Medicine
            </button>
          </div>

          <input
            type="text"
            placeholder="Search medicines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.search}
          />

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
                {filteredMedicines.map((m) => (
                  <tr key={m.id}>
                    <td>{m.name}</td>
                    <td>{m.category}</td>
                    <td>{formatINR(m.price)}</td>
                    <td>{m.stock}</td>
                    <td>{formatDate(m.expiryDate) || "-"}</td>
                    <td>
                      <span style={badgeStyle(getStatus(m.stock))}>
                        {getStatus(m.stock)}
                      </span>
                    </td>
                    <td>
                      <FaEdit
                        style={styles.editIcon}
                        onClick={() => handleEdit(m)}
                      />
                      <FaTrash
                        style={styles.deleteIcon}
                        onClick={() => handleDelete(m.id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ---------------- MODAL ---------------- */}
      {showModal && (
        <div style={modal.overlay}>
          <div style={modal.box}>
            <h3>{editId ? "Edit Medicine" : "Add Medicine"}</h3>

            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
            <input
              placeholder="Category"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Stock"
              value={form.stock}
              onChange={(e) =>
                setForm({ ...form, stock: e.target.value })
              }
            />
            <input
              type="date"
              value={form.expiryDate}
              onChange={(e) =>
                setForm({ ...form, expiryDate: e.target.value })
              }
            />

            <button onClick={handleSave}>
              {editId ? "Update" : "Save"}
            </button>
            <button onClick={resetForm}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- STYLES ---------------- */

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
  wrapper: { display: "flex" },
  content: { flex: 1, background: "#f9fafb", minHeight: "100vh" },
  page: { padding: "20px" },
  header: { display: "flex", justifyContent: "space-between" },
  title: { margin: 0 },
  subtitle: { margin: 0, fontSize: "13px", color: "#6b7280" },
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
  },
  tableBox: {
    background: "#fff",
    borderRadius: "10px",
    overflow: "hidden",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  editIcon: { color: "#2563eb", marginRight: "12px", cursor: "pointer" },
  deleteIcon: { color: "#ef4444", cursor: "pointer" },
};

const modal = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  box: {
    background: "#fff",
    padding: "20px",
    width: "300px",
    borderRadius: "8px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
};
