import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { formatINR } from "../../utils/currency";
import { checkout } from "../../services/purchaseService";

export default function CustomerCart() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate(); // 2. Initialize navigate hook
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleCheckout = async () => {
    try {
      const order = {
        customerId: user?.id,
        items: cart.map((i) => ({
          medicineId: i.id,
          medicineName: i.name,
          quantity: i.qty,
          price: i.price,
        })),
        totalAmount: total,
        status: "Pending", // Ensure status is sent to backend
        date: new Date().toLocaleDateString(), // Optional: local date
      };

      // 3. POST to /api/orders on port 9080
      await checkout(order);

      localStorage.removeItem("cart");
      setCart([]);
      
      alert("✅ Order placed successfully"); //
      
      // 4. Redirect to Orders page
      navigate("/customer/orders"); 
    } catch (err) {
      alert("❌ Checkout failed: Ensure backend is running on port 9080");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="CUSTOMER" />

      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user?.name} role={user?.role} />

        <div style={{ padding: "20px" }}>
          <h2 style={{ marginBottom: "20px" }}>Your Cart</h2>

          {cart.length === 0 ? (
            <p style={{ color: "#6b7280" }}>No items in cart</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} style={styles.item}>
                  <div style={{ textAlign: "left" }}>
                    <b>{item.name}</b>
                    <p style={{ margin: 0, color: "#6b7280" }}>{formatINR(item.price)}</p>
                  </div>
                  <span style={{ fontWeight: "600" }}>Qty: {item.qty}</span>
                </div>
              ))}

              <hr style={{ border: "0.5px solid #e5e7eb", margin: "20px 0" }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 style={{ margin: 0 }}>Total: {formatINR(total)}</h3>
                <button style={styles.checkoutBtn} onClick={handleCheckout}>
                  Proceed to Checkout →
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  checkoutBtn: {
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