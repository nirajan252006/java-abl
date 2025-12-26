export default function StatCard({ title, value, change, color }) {
  return (
    <div style={styles.card}>
      <h4>{title}</h4>
      <h2>{value}</h2>
      <p style={{ color }}>{change}</p>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "23%",
    boxShadow: "0 1px 5px rgba(0,0,0,0.08)",
  },
};
