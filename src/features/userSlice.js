import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE_URL = `https://fakestoreapi.com/users`;

// GET
export const getUser = createAsyncThunk("get/user", async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
});

// DELETE
export const deleteUser = createAsyncThunk("delete/user", async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/${id}`);
  return response.data;
});

// ADD
export const addUser = createAsyncThunk("add/user", async (user) => {
  const response = await axios.post(API_BASE_URL, user);
  return response.data;
});

// update

export const updateUser = createAsyncThunk(
  "update/user",
  async ({ id, username }) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/${id}`, {
        username: username,
      });
      return response;
    } catch (error) {
      throw new Error("error", error);
    }
  }
);
const userSlice = createSlice({
  name: "user",
  initialState: {
    user: [],
    isLoading: false,
    isError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // --- getUser ---
    builder
      .addCase(getUser.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
        state.isError = null;
      })
      .addCase(getUser.rejected, (state) => {
        state.isLoading = false;
        state.isError = "Ma'lumotlarni olishda xato yuz berdi";
      });

    // --- deleteUser ---
    builder
      .addCase(deleteUser.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        // ✅ TUZATILDI: Thunkga yuborilgan ID (action.meta.arg) ishlatildi
        const deletedId = action.meta.arg;
        state.user = state.user.filter((item) => item.id !== deletedId);

        state.isLoading = false;
        state.isError = null;
      })
      .addCase(deleteUser.rejected, (state) => {
        state.isLoading = false;
        state.isError = "O'chirishda xato yuz berdi";
      });

    // --- addUser ---
    builder
      .addCase(addUser.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user.push(action.payload); // To'g'ri ishlangan (Immer tufayli)
        state.isError = null;
      })
      .addCase(addUser.rejected, (state) => {
        state.isLoading = false;
        state.isError = "Qo'shishda xato yuz berdi";
      });

    // updateData

    builder
      .addCase(updateUser.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const updatedUser = action?.payload;

        state.user = state.user.map((item) =>
          item?.id === updatedUser?.id ? updateUser : item
        );

        state.isLoading = false;
        state.isError = null;
      })
      .addCase(updateUser.rejected, (state) => {
        state.isLoading = false;
        state.isError = 'Some error occured'
      });
  },
});

export default userSlice.reducer;
