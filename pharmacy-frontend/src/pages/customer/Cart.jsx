import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { formatINR } from "../../utils/currency";
import { checkout } from "../../services/purchaseService";

export default function CustomerCart() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleCheckout = async () => {
    try {
      const order = {
        customerId: user.id,
        items: cart.map((i) => ({
          medicineId: i.id,
          medicineName: i.name,
          quantity: i.qty,
          price: i.price,
        })),
        totalAmount: total,
      };

      await checkout(order);

      localStorage.removeItem("cart");
      setCart([]);
      alert("✅ Order placed successfully");
    } catch (err) {
      alert("❌ Checkout failed");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="CUSTOMER" />

      <div style={{ flex: 1 }}>
        <Navbar name={user.name} role={user.role} />

        <div style={{ padding: "20px" }}>
          <h2>Your Cart</h2>

          {cart.length === 0 && <p>No items in cart</p>}

          {cart.map((item) => (
            <div key={item.id} style={styles.item}>
              <div>
                <b>{item.name}</b>
                <p>{formatINR(item.price)}</p>
              </div>
              <span>Qty: {item.qty}</span>
            </div>
          ))}

          <hr />

          <h3>Total: {formatINR(total)}</h3>

          <button style={styles.checkoutBtn} onClick={handleCheckout}>
            Proceed to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  item: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  checkoutBtn: {
    marginTop: "16px",
    padding: "12px 32px",
    fontSize: "16px",
    fontWeight: "600",
    color: "#fff",
    background: "linear-gradient(135deg, #10b981, #0ea5e9)",
    border: "none",
    borderRadius: "14px",
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(16,185,129,0.25)",
  },
};
