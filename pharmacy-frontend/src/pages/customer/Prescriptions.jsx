import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function CustomerOrders() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="CUSTOMER" />

      <div style={{ flex: 1 }}>
        <Navbar name={user.name} role={user.role} />

        <div style={{ padding: "20px" }}>
          <h2>My Orders</h2>

          <table style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#ORD001</td>
                <td>Delivered</td>
                <td>25-12-2025</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
