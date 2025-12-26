import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { formatINR } from "../../utils/currency";

import { getCustomerOrders } from "../../services/purchaseService";

export default function Orders() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const data = await getCustomerOrders(user.id);
    setOrders(data);
  };


  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="CUSTOMER" />

      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user.name} role={user.role} />

        <div style={styles.page}>
          <h2>Your Orders</h2>
          <p style={styles.subtitle}>Track your past and current orders</p>

          {orders.length === 0 ? (
            <p>No orders found</p>
          ) : (
            <div style={styles.list}>
              {orders.map((order) => (
                <div key={order.id} style={styles.card}>
                  <div style={styles.header}>
                    <div>
                      <b>Order ID:</b> {order.id}
                      <p style={styles.date}>{order.date}</p>
                    </div>

                    <span
                      style={{
                        ...styles.status,
                        background:
                          order.status === "Delivered"
                            ? "#dcfce7"
                            : "#fef3c7",
                        color:
                          order.status === "Delivered"
                            ? "#166534"
                            : "#92400e",
                      }}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div style={styles.items}>
                    {order.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </div>

                  <div style={styles.footer}>
                    <b>Total:</b> {formatINR(order.total)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  page: {
    padding: "20px",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: "14px",
    marginBottom: "20px",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  card: {
    background: "#fff",
    padding: "16px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },
  date: {
    fontSize: "12px",
    color: "#6b7280",
  },
  status: {
    padding: "6px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "600",
  },
  items: {
    paddingLeft: "18px",
    marginBottom: "10px",
  },
  footer: {
    borderTop: "1px solid #e5e7eb",
    paddingTop: "10px",
    textAlign: "right",
  },
};
