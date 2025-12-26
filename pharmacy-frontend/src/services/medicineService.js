import API from "./api";

export const getMedicines = async () => {
  const res = await API.get("/medicines");
  return res.data;
};

export const createMedicine = async (data) => {
  return API.post("/medicines", data);
};

export const deleteMedicine = async (id) => {
  return API.delete(`/medicines/${id}`);
};

/* ✅ THIS WAS MISSING / WRONG */
export const updateMedicine = async (id, data) => {
  return API.put(`/medicines/${id}`, data);
};
