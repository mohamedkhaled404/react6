import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const emptyProduct = {
  name: "",
  price: "",
  quantity: "",
  category: "",
  freeShipping: false,
};

const initialState = {
  products: [],
  productForm: emptyProduct,
  searchTerm: "",
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setProductField: (state, action) => {
      const { name, value } = action.payload;
      state.productForm[name] = value;
    },
    setProductForm: (state, action) => {
      state.productForm = action.payload;
    },
    clearProductForm: (state) => {
      state.productForm = emptyProduct;
    },
  },
});

export const {
  setProducts,
  setSearchTerm,
  setProductField,
  setProductForm,
  clearProductForm,
} = productsSlice.actions;

export const fetchProducts = () => async (dispatch) => {
  const res = await axios.get("http://localhost:3000/products");
  dispatch(setProducts(res.data));
};

export const saveProduct = (product) => async (dispatch) => {
  if (product.id) {
    await axios.put(
      `http://localhost:3000/products/${product.id}`,
      product
    );
  } else {
    await axios.post("http://localhost:3000/products", product);
  }

  dispatch(clearProductForm());
  dispatch(fetchProducts());
};

export const removeProduct = (id) => async (dispatch) => {
  await axios.delete(`http://localhost:3000/products/${id}`);
  dispatch(fetchProducts());
};

export default productsSlice.reducer;