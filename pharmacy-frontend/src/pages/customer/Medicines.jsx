import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { formatINR } from "../../utils/currency";
import { getMedicines } from "../../services/medicineService";
import { addToCart } from "../../utils/cart";

export default function CustomerMedicines() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    const data = await getMedicines();
    setMedicines(data);
  };

  const handleAddToCart = (medicine) => {
    addToCart(medicine);
    alert(`${medicine.name} added to cart`);
  };

  const filteredMedicines = medicines.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (medicine) => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(i => i.id === medicine.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: medicine.id,          // ✅ MongoDB _id
      name: medicine.name,
      price: medicine.price,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
};

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="CUSTOMER" />

      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar name={user.name} role={user.role} />

        <div style={{ padding: "20px" }}>
          <h2>Available Medicines</h2>

          <input
            placeholder="Search medicine..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "8px", width: "250px", marginBottom: "15px" }}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "15px",
            }}
          >
            {filteredMedicines.map((m) => (
              <div
                key={m.id}
                style={{
                  background: "#fff",
                  padding: "15px",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                }}
              >
                <h4>{m.name}</h4>
                <p>{m.category}</p>
                <p>{formatINR(m.price)}</p>

                <span
                  style={{
                    color: m.stock > 0 ? "green" : "red",
                    fontWeight: "bold",
                  }}
                >
                  {m.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>

                <br />

                <button
  disabled={m.stock === 0}
  onClick={() => addToCart(m)}
>
  Add to Cart
</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
