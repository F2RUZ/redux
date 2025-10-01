import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getPost = createAsyncThunk("get/post", async () => {
  const response = await axios.get("https://fakestoreapi.com/products");
  return response.data; // bu yerda data qaytadi: { posts: [ ... ], total: 150, ... }
});

export const deletePost = createAsyncThunk("delete/post", async (id) => {
  const response = await axios.delete(
    `https://fakestoreapi.com/products/${id}`
  );
  return response.data;
});

export const updatePost = createAsyncThunk(
  "update/post",
  async (updatedData) => {
    const response = await axios.put(
      `https://fakestoreapi.com/products/${updatedData.id}`,
      { title: updatedData.title }
    );
    return response.data;
  }
);

export const addPost = createAsyncThunk("add /post", async (formData) => {
  const response = await axios.post(
    `https://fakestoreapi.com/products`,
    formData
  );
  return response.data;
});
const postSlice = createSlice({
  name: "post",
  initialState: {
    post: [], // asosiy postlar saqlanadi
    isLoading: false,
    isError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // getPost
    builder
      .addCase(getPost.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getPost.fulfilled, (state, action) => {
        state.post = action.payload; // posts arrayni olish to‘g‘ri
        state.isLoading = false;
        state.isError = null;
      })
      .addCase(getPost.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.error.message || "Occured some error";
      });

    // deletePost

    builder
      .addCase(deletePost.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        // ✅ To'g'ri: action.meta.arg thunkga yuborilgan ID ni beradi
        const deletedId = action.meta.arg;
        state.post = state.post.filter((item) => item.id !== deletedId);

        state.isLoading = false;
        state.isError = null;
      })
      .addCase(deletePost.rejected, (state) => {
        state.isLoading = false;
        state.isError = "Occured some error";
      });

    // update Post

    builder
      .addCase(updatePost.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        const updatedPost = action.payload;

        state.post = state.post.map((post) =>
          post.id === updatedPost.id ? updatedPost : post
        );

        state.isLoading = false;
        state.isError = null;
      })
      .addCase(updatePost.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = "Occured some error";
      });

    //addPost

    builder
      .addCase(addPost.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.post.push(action.payload);
        state.isLoading = false;
        state.isError = null;
      })
      .addCase(addPost.rejected, (state) => {
        state.isLoading = false;
        state.isError = "Occur some error";
      });
  },
});

export default postSlice.reducer;
