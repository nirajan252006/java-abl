import API from "./api";

export const getSuppliers = async () => {
    const res = await API.get("/suppliers");
    return res.data;
};

export const saveSupplier = async (data, id = null) => {
    // If id exists, it's an update (PUT), otherwise it's a new entry (POST)
    if (id) {
        const res = await API.put(`/suppliers/${id}`, data);
        return res.data;
    } else {
        const res = await API.post("/suppliers", data);
        return res.data;
    }
};

export const deleteSupplier = async (id) => {
    await API.delete(`/suppliers/${id}`);
    return true;
};