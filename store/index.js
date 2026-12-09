import { configureStore, createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [{ id: 3, name: "LCD Monitor", price: 650, emoji: "🖥️", qty: 1 }, { id: 1, name: "H1 Gamepad", price: 550, emoji: "🎮", qty: 2 }], coupon: "" },
  reducers: {
    addToCart(s, { payload }) {
      const f = s.items.find((i) => i.id === payload.id);
      if (f) f.qty += payload.qty || 1; else s.items.push({ ...payload, qty: payload.qty || 1 });
    },
    removeFromCart(s, { payload }) { s.items = s.items.filter((i) => i.id !== payload); },
    setQty(s, { payload: { id, qty } }) { const f = s.items.find((i) => i.id === id); if (f) f.qty = Math.max(1, qty); },
    applyCoupon(s, { payload }) { s.coupon = payload; },
  },
});

const wishSlice = createSlice({
  name: "wishlist",
  initialState: { items: [] },
  reducers: {
    toggleWish(s, { payload }) {
      const i = s.items.findIndex((p) => p.id === payload.id);
      if (i >= 0) s.items.splice(i, 1); else s.items.push(payload);
    },
    removeWish(s, { payload }) { s.items = s.items.filter((p) => p.id !== payload); },
    clearWish(s) { s.items = []; },
  },
});

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null },
  reducers: {
    login(s, { payload }) { s.user = payload; },
    logout(s) { s.user = null; },
    updateUser(s, { payload }) { s.user = { ...s.user, ...payload }; },
  },
});

export const { addToCart, removeFromCart, setQty, applyCoupon } = cartSlice.actions;
export const { toggleWish, removeWish, clearWish } = wishSlice.actions;
export const { login, logout, updateUser } = authSlice.actions;

export const store = configureStore({
  reducer: { cart: cartSlice.reducer, wishlist: wishSlice.reducer, auth: authSlice.reducer },
});
