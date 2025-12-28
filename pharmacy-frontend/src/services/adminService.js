import API from "./api";

/**
 * Fetches real-time dashboard statistics from the Spring Boot backend.
 * Endpoint: GET http://localhost:9080/api/admin/dashboard
 */
export const getDashboardStats = async () => {
  try {
    const res = await API.get("/admin/dashboard");
    return res.data; // Returns: { totalMedicines, lowStock, salesToday, expiringSoon }
  } catch (error) {
    console.error("Dashboard fetch error:", error);
    throw error;
  }
};