import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { formatINR } from "../../utils/currency";

const medicineList = [
  { id: 1, name: "Paracetamol 500mg", price: 25, stock: 120 },
  { id: 2, name: "Amoxicillin 250mg", price: 85, stock: 50 },
  { id: 3, name: "Ibuprofen 400mg", price: 60, stock: 0 },
  { id: 4, name: "Vitamin C Tablets", price: 120, stock: 70 },
];

export default function SalesPOS() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [cart, setCart] = useState([]);

  const addToCart = (med) => {
    if (med.stock === 0) return;

    const existing = cart.find((c) => c.id === med.id);
    if (existing) {
      setCart(
        cart.map((c) =>
          c.id === med.id ? { ...c, qty: c.qty + 1 } : c
        )
      );
    } else {
      setCart([...cart, { ...med, qty: 1 }]);
    }
  };

  const changeQty = (id, delta) => {
    setCart(
      cart
        .map((c) =>
          c.id === id ? { ...c, qty: c.qty + delta } : c
        )
        .filter((c) => c.qty > 0)
    );
  };

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="STAFF" />


      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user.name} role={user.role} />

        <div style={styles.page}>
          {/* LEFT - MEDICINES */}
          <div style={styles.left}>
            <h3>Medicines</h3>

            <input
              placeholder="Search medicine..."
              style={styles.search}
            />

            <div style={styles.medicineList}>
              {medicineList.map((m) => (
                <div key={m.id} style={styles.card}>
                  <div>
                    <b>{m.name}</b>
                    <p>{formatINR(m.price)}</p>
                    <small>
                      Stock:{" "}
                      <span style={{ color: m.stock === 0 ? "red" : "green" }}>
                        {m.stock}
                      </span>
                    </small>
                  </div>

                  <button
                    style={{
                      ...styles.addBtn,
                      background: m.stock === 0 ? "#9ca3af" : "#2563eb",
                    }}
                    disabled={m.stock === 0}
                    onClick={() => addToCart(m)}
                  >
                    Add
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT - CART */}
          <div style={styles.right}>
            <h3>Current Sale</h3>

            {cart.length === 0 && <p>No items added</p>}

            {cart.map((c) => (
              <div key={c.id} style={styles.cartItem}>
                <div>
                  <b>{c.name}</b>
                  <p>{formatINR(c.price)}</p>
                </div>

                <div style={styles.qty}>
                  <button onClick={() => changeQty(c.id, -1)}>-</button>
                  <span>{c.qty}</span>
                  <button onClick={() => changeQty(c.id, 1)}>+</button>
                </div>
              </div>
            ))}

            <hr />

            <h3>Total: {formatINR(total)}</h3>

            <button style={styles.checkout}>Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    padding: "20px",
    gap: "20px",
  },
  left: {
    flex: 2,
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
  },
  right: {
    flex: 1,
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
  },
  search: {
    width: "100%",
    padding: "8px",
    marginBottom: "15px",
  },
  medicineList: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "12px",
  },
  card: {
    border: "1px solid #e5e7eb",
    padding: "10px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  addBtn: {
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    cursor: "pointer",
    borderRadius: "5px",
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },
  qty: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
  },
  checkout: {
    width: "100%",
    padding: "10px",
    background: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  },
};
