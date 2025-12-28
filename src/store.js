import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./features/productSlice";

export const store = configureStore({
  reducer: {
    products: productReducer, // <--- clé "products"
  }
});

export default store;
