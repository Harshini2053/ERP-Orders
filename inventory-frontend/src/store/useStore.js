import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:8000/api/inventory/";

export const useStore = create((set, get) => ({
  token: null,
  refresh: null,
  user: { role: "admin" }, 
  products: [],
  suppliers: [],
  orders: [],

  setToken: (access, refresh) => set({ token: access, refresh }),
  logout: () => set({ access: null, refresh: null }),

  fetchProducts: async () => {
    const { token } = get();
    if (!token) throw new Error("No token available");
    const res = await axios.get(API_URL + "products/", {
      headers: { Authorization: `Bearer ${token}` }
    });
    set({ products: res.data });
  },
  fetchSuppliers: async () => {
    const res = await axios.get(API_URL + "suppliers/");
    set({ suppliers: res.data });
  },
    fetchOrders: async () => {
    const { token } = get();
    if (!token) throw new Error("No token available");
    const res = await axios.get(API_URL + "orders/", {
      headers: { Authorization: `Bearer ${token}` }
    });
    set({ orders: res.data });
  },
  // same for fetchProducts if backend also requires auth
  addProduct: async (product) => {
    const { token } = get();
    const res = await axios.post(API_URL + "products/", product, {
      headers: { Authorization: `Bearer ${token}` }
    });
    set({ products: [...get().products, res.data] });
  },
  deleteProduct: async (id) => {
    const { token } = get();
    await axios.delete(API_URL + `products/${id}/`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    set({ products: get().products.filter(p => p.id !== id) });
  }
}));
