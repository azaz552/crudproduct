import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchProductsAPI,
  addProductAPI,
  editProductAPI,
  deleteProductAPI
} from "../services/ProductApi";

/* ********************THUNKS *************/
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await fetchProductsAPI();
    return res.data;
  }
);

export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (product) => {
    const res = await addProductAPI(product);
    return res.data;
  }
);

export const editProduct = createAsyncThunk(
  "products/editProduct",
  async (product) => {
    const res = await editProductAPI(product);
    return res.data;
  }
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id) => {
    await deleteProductAPI(id);
    return id;
  }
);

/* ******************SLICE******************** */
const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    search: "",
    category: "",
    status: "idle"
  },
  reducers: {
    searchByName: (state, action) => {
      state.search = action.payload;
    },
    filterByCategory: (state, action) => {
      state.category = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.products = action.payload;
        state.status = "success";
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        const index = state.products.findIndex(
          (p) => p.id === action.payload.id
        );
        state.products[index] = action.payload;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter(
          (p) => p.id !== action.payload
        );
      });
  }
});

export const { searchByName, filterByCategory } = productSlice.actions;
export default productSlice.reducer;
