import API from "./api"; // Targets port 9080

// 1. Fetch all purchase records
export const getPurchases = async () => {
    const res = await API.get("/purchases");
    return res.data;
};

// 2. Unified Save function (Fixes the 'savePurchase' not found error)
export const savePurchase = async (data, id = null) => {
    if (id) {
        // UPDATE: PUT request to /api/purchases/{id}
        const res = await API.put(`/purchases/${id}`, data);
        return res.data;
    } else {
        // ADD: POST request to /api/purchases
        const res = await API.post("/purchases", data);
        return res.data;
    }
};

// 3. Delete a record
export const deletePurchase = async (id) => {
    await API.delete(`/purchases/${id}`);
    return true;
};

// Keep existing order functions if needed for the customer side
export const checkout = async (order) => {
  const res = await API.post("/orders", order);
  return res.data;
};

export const getCustomerOrders = async (customerId) => {
  const res = await API.get(`/orders/customer/${customerId}`);
  return res.data;
};