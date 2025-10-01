// Kichik tuzatish: 'Reduser' o'rniga 'Reducer' deb yozish tavsiya etiladi.
// Chunki bular odatda 'cartSlice.reducer' kabi eksport qilinadi.
import postReducer from "../features/postSlice";
import userReducer from "../features/userSlice";
import cartReducer from "../features/cartSlice";
import loginReducer from "../features/authSlice";
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    post: postReducer, // Shu yerda ham nomini o'zgartirdik
    user: userReducer,
    cart: cartReducer,
    auth: loginReducer,
  },
});

export default store;
