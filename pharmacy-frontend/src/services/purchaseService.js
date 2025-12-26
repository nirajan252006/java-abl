import API from "./api";

export const checkout = async (order) => {
  const res = await API.post("/orders", order);
  return res.data;
};

export const getCustomerOrders = async (customerId) => {
  const res = await API.get(`/orders/customer/${customerId}`);
  return res.data;
};
