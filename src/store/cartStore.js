import { create } from "zustand";
import { useAuthStore } from "./authStore";

const BASE_URL = "http://localhost:8080/cart";

export const useCartStore = create((set, get) => ({
  cart: null,
  loading: false,

  // THE MISSING FUNCTION: Fetches the user's cart from Spring Boot
  fetchCart: async () => {
    const token = useAuthStore.getState().token;
    if (!token) return;

    set({ loading: true });
    try {
      const res = await fetch(BASE_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        set({ cart: data, loading: false });
      }
    } catch (err) {
      console.error("Fetch Cart Error:", err);
      set({ loading: false });
    }
  },

  addToCart: async (productId, quantity = 1) => {
    const token = useAuthStore.getState().token;
    if (!token) return { success: false, message: "Please login first!" };

    try {
      const res = await fetch(`${BASE_URL}/add/${productId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quantity: parseInt(quantity) }),
      });

      if (res.ok) {
        const data = await res.json();
        set({ cart: data });
        return { success: true, message: "Added to cart!" };
      }
    } catch (err) {
      console.error(err);
    }
    return { success: false, message: "Error adding to cart" };
  },

  // DELETE /cart/remove/{id}
  removeFromCart: async (productId) => {
    const token = useAuthStore.getState().token;
    try {
      const res = await fetch(`${BASE_URL}/remove/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        set({ cart: data });
      }
    } catch (err) {
      console.error(err);
    }
  },

  itemCount: () =>
    get().cart?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0,

  placeOrder: async () => {
    const token = useAuthStore.getState().token;
    if (!token)
      return { success: false, message: "Please login to place order" };

    try {
      const res = await fetch("http://localhost:8080/orders/place", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        // Clear the local cart state since the order is placed
        set({ cart: null });
        return { success: true, message: "Order placed successfully!" };
      }

      const errorData = await res.json();
      return {
        success: false,
        message: errorData.message || "Failed to place order",
      };
    } catch (err) {
      console.error("Order Error:", err);
      return { success: false, message: "Network error. Try again later." };
    }
  },
}));
