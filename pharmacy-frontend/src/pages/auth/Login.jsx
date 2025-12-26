import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const user = await loginUser(email, password);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else if (user.role === "PHARMACIST") {
        navigate("/pharmacist/dashboard");
      } else if (user.role === "CUSTOMER") {
        navigate("/customer/dashboard");
      } else {
        navigate("/staff/dashboard");
      }
    } catch (error) {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>PharmaCare</h2>
        <p style={styles.subtitle}>Sign in to your account</p>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleLogin} style={styles.button}>
          Sign In
        </button>

        <div style={styles.divider}>
          <span style={styles.dividerText}>Demo Credentials</span>
        </div>

        <div style={styles.demoBox}>
          <div style={styles.demoRow}><strong>Admin:</strong> admin@pharmacy.com</div>
          <div style={styles.demoRow}><strong>Staff:</strong> staff@pharmacy.com</div>
          <div style={styles.demoRow}><strong>Customer:</strong> customer@test.com</div>
          <div style={styles.passRow}><strong>Password:</strong> (admin123 / staff123 / 123456)</div>
        </div>
      </div>
    </div>
  );
}

/* UPDATED MODERN STYLES */
const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)", // Rich Blue to Purple
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', Roboto, sans-serif",
  },
  card: {
    background: "#ffffff",
    padding: "40px",
    width: "380px",
    borderRadius: "20px", // Rounded modern corners
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: {
    margin: "0 0 5px 0",
    color: "#1e293b",
    fontSize: "26px",
    fontWeight: "bold",
  },
  subtitle: {
    color: "#64748b",
    fontSize: "14px",
    marginBottom: "25px",
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    margin: "8px 0",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box", // Prevents input from overflowing
  },
  button: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.3s",
  },
  divider: {
    margin: "30px 0 15px",
    borderTop: "1px solid #e2e8f0",
    position: "relative",
  },
  dividerText: {
    position: "absolute",
    top: "-10px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#fff",
    padding: "0 10px",
    fontSize: "12px",
    color: "#94a3b8",
  },
  demoBox: {
    textAlign: "left",
    background: "#f8fafc",
    padding: "15px",
    borderRadius: "10px",
    fontSize: "12px",
    color: "#475569",
  },
  demoRow: {
    marginBottom: "4px",
  },
  passRow: {
    marginTop: "8px",
    paddingTop: "8px",
    borderTop: "1px dashed #cbd5e1",
    color: "#2563eb",
  },
};