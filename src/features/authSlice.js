import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Thunk: Foydalanuvchini tizimga kiritish
export const loginUser = createAsyncThunk(
  "login/user",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`https://fakestoreapi.com/auth/login`, {
        username,
        password,
      });

      // Muvaffaqiyatli bo'lsa, faqat token stringini qaytaramiz
      return response.data.token;
    } catch (error) {
      // Xatolikni maxsus xabar bilan qaytarish
      const errorMessage =
        error.response?.data?.error || "Noto'g'ri login yoki parol kiritildi.";
      return rejectWithValue(errorMessage);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: localStorage.getItem("token") || null,
    isLoading: false, // Xato to'g'rilandi: isLaoding -> isLoading
    error: null,
  },

  reducers: {
    // Reducer: Tizimdan chiqish
    logout: (state) => {
      state.token = null;
      localStorage.removeItem("token");
      state.isLoading = false;
      state.error = null;
    },
  },

  extraReducers: (builders) => {
    builders
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload;
        localStorage.setItem("token", action.payload); // Tokenni brauzerga saqlash
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload; // Xato xabarini ko'rsatish
        state.token = null;
      });
  },
});

export default authSlice.reducer;
export const { logout } = authSlice.actions;
