import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function CustomerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="CUSTOMER" />

      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user.name} role={user.role} />

        <div style={{ padding: "20px" }}>
          <h2>Welcome, {user.name}</h2>
          <p>Your pharmacy dashboard</p>

          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            <Card title="Available Medicines" value="124" />
            <Card title="Active Orders" value="2" />
            <Card title="Refill Alerts" value="1" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={{
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
      width: "200px"
    }}>
      <h3>{value}</h3>
      <p>{title}</p>
    </div>
  );
}
