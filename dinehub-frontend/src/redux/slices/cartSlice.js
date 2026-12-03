
import { createSlice } from '@reduxjs/toolkit';

// Load cart data from localStorage
const savedCart = localStorage.getItem('cart');

const initialState = savedCart
  ? JSON.parse(savedCart)
  : {
      items: [],
      total: 0,
    };

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {

    addToCart: (state, action) => {
      const food = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === food.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...food,
          quantity: 1,
        });
      }

      state.total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      localStorage.setItem('cart', JSON.stringify(state));
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );

      state.total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      localStorage.setItem('cart', JSON.stringify(state));
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;

      const item = state.items.find(
        (item) => item.id === id
      );

      if (item && quantity > 0) {
        item.quantity = quantity;
      }

      state.total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      localStorage.setItem('cart', JSON.stringify(state));
    },

    clearCart: (state) => {
      state.items = [];
      state.total = 0;

      localStorage.removeItem('cart');
    },

  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
