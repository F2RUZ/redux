import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loginUser, logout } from "../features/authSlice"; // authSlice.js fayli path'ini to'g'rilang

const Login = () => {
  // Eslatma: Fakestore API uchun test foydalanuvchilari:
  // 1. username: 'johnd', password: 'm3rryg4l'
  // 2. username: 'mor_2314', password: '83r5^_'
  const [username, setUsername] = useState("mor_2314");
  const [password, setPassword] = useState("83r5^_");

  const { token, isLoading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      alert("Iltimos, barcha maydonlarni to'ldiring.");
      return;
    }

    // Login thunkini chaqirish
    dispatch(loginUser({ username, password }));
  };

  // --- UI Holatlari ---

  if (isLoading)
    return (
      <h1 style={{ textAlign: "center", color: "#007bff" }}>Yuklanmoqda...</h1>
    );

  if (error)
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1 style={{ color: "red" }}>Login Xatoligi ❌</h1>
        <p style={{ color: "#333" }}>{error}</p>
      </div>
    );

  // --- Tizimga Kirilgan Holat ---
  if (token) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "50px",
          border: "2px solid #28a745", // Yashil
          maxWidth: "400px",
          margin: "50px auto",
          borderRadius: "10px",
        }}
      >
        <h2>✅ Tizimga Kirdingiz!</h2>
        <p>Tokeningiz: {token.substring(0, 15)}...</p>
        <button
          onClick={() => dispatch(logout())}
          style={{
            padding: "10px 20px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "15px",
          }}
        >
          Chiqish (LOGOUT)
        </button>
      </div>
    );
  }

  // --- Login Forma ---
  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "5px",
      }}
    >
      <h2>👤 Tizimga Kirish</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          style={{
            padding: "10px",
            width: "100%",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {isLoading ? "Yuklanmoqda..." : "LOGIN"}
        </button>
      </form>
    </div>
  );
};

export default Login;
