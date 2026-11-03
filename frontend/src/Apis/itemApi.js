import axios from "axios";

// In development, Vite forwards /api to the backend (see vite.config.js).
// For a deployed backend, set VITE_API_URL, e.g. https://my-api.com
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || ""}/api/item`,
});

export const getProducts = async () => (await api.get("/product-list")).data;

export const addProduct = async (product) => (await api.post("/add-new-item", product)).data.product;

export const updateProduct = async (id, product) => (await api.put(`/product/${id}`, product)).data.product;

export const deleteProduct = async (id) => (await api.delete(`/product/${id}`)).data.product;

// Readable message from an axios error.
export const errorMessage = (error) =>
  error.response?.data?.message ||
  (error.request ? "Can not reach the server. Is the backend running?" : error.message);
