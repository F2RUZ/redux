import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const baseUrl = `https://fakestoreapi.com`;

export const getCarts = createAsyncThunk("get/Post", async () => {
  try {
    const response = await axios.get(`${baseUrl}/carts`);
    return response.data;
  } catch (error) {
    throw new Error(error);
  }
});

// deleteCart
export const deleteCart = createAsyncThunk("delete/cart", async (id) => {
  try {
    const response = await axios.delete(`${baseUrl}/carts/${id}`);
    return response?.data;
  } catch (error) {
    throw new Error(error);
  }
});

//editCart

export const editCart = createAsyncThunk("edit/cart", async (updateData) => {
  try {
    const response = await axios.put(`${baseUrl}/carts/${updateData?.id}`);
    return response?.data;
  } catch (error) {
    throw new Error(error);
  }
});

const cartSlice = createSlice({
  name: "cartSlice",
  initialState: {
    cart: [],
    isLoading: false,
    isError: null,
  },

  reducers: {},

  extraReducers: (builders) => [
    builders
      .addCase(getCarts.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getCarts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cart = action.payload;
        state.isError = null;
      })
      .addCase(getCarts.rejected, (state) => {
        state.isLoading = false;
        state.isError = "Some error occured";
      }),

    // deleteCart

    builders
      .addCase(deleteCart.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(deleteCart.fulfilled, (state, action) => {
        const id = action?.meta?.arg;
        state.isLoading = false;
        state.cart = state.cart?.filter((item) => item?.id !== id);
      })
      .addCase(deleteCart.rejected, (state) => {
        state.isLoading = false;
        state.isError = "Some Error occured";
      }),

    //update Cart

    builders
      .addCase(editCart.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(editCart.fulfilled, (state, actions) => {
        const updateCart = actions.payload;
        state.isLoading = false;
        state.cart = state.cart.map((item) => {
          item?.id === updateCart?.id ? updateCart : item;
        });
      })
      .addCase(editCart.rejected, (state) => {
        state.isLoading = false;
        state.isError = null;
      }),
  ],
});

export default cartSlice?.reducer;
