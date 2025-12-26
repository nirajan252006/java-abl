import API from "./api";

export const getCategories = async () => {
  const res = await API.get("/categories");
  return res.data;
};

export const createCategory = async (data) => {
  const res = await API.post("/categories", data);
  return res.data;
};

export const deleteCategory = async (id) => {
  await API.delete(`/categories/${id}`);
};