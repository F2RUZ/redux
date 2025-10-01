import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addUser,
  deleteUser,
  getUser,
  updateUser,
} from "../features/userSlice";

const User = () => {
  const { user, isLoading, isError } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    id: 0,
    email: "",
  });

  // handleChange
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    const newValue = type === "number" ? parseFloat(value) : value;

    setFormData((prevData) => ({
      ...prevData,
      [name]: newValue,
    }));
  };

  // handleSubmit
  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addUser(formData))
      .unwrap()
      .then(() => {
        setFormData({ username: "", password: "", id: 0, email: "" });
      })
      .catch((err) => {
        console.error("Qo'shishda xato: ", err);
      });
  };

  // handleDeleteuser
  const handleDeleteuser = (id) => {
    if (window.confirm("Haqiqatan ham bu foydalanuvchini o'chirmoqchimisiz?")) {
      dispatch(deleteUser(id));
    }
  };

  // handleUpdatedUser

  const handleUpdatedUser = (id, username) => {
    const newUser = window.prompt("Are shure updated it ", username);
    if (newUser?.trim()?.length > 0) {
      const updatedData = {
        username: newUser,
        id: id,
      };
      dispatch(updateUser(updatedData));
    }
  };

  // --- Holatni ko'rsatish stillari ---
  if (isLoading) return <h1 style={loadingStyle}>Yuklanmoqda... ⏳</h1>;
  if (isError)
    return <h1 style={errorStyle}>Yuklashda qanaqadir xatolik yuz berdi 🛑</h1>;

  return (
    <div style={containerStyle}>
      {/* 🚀 FORM QISMI */}
      <div style={formContainerStyle}>
        <h2 style={formTitleStyle}>Yangi Foydalanuvchi Qo'shish</h2>
        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            type="text"
            placeholder="Username"
            style={inputStyle}
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            placeholder="Email"
            style={inputStyle}
          />
          <input
            name="password"
            onChange={handleChange}
            value={formData.password}
            type="password"
            placeholder="Password"
            style={inputStyle}
          />
          <input
            onChange={handleChange}
            name="id"
            value={formData.id || ""}
            type="number"
            placeholder="ID (Faqat test uchun)"
            style={inputStyle}
          />
          <input type="submit" value={"Qo'shish"} style={submitButtonStyle} />
        </form>
      </div>

      {/* --- Foydalanuvchilar Ro'yxati --- */}
      <h1 style={titleStyle}>Foydalanuvchilar Ro'yxati</h1>

      {Array.isArray(user) && user.length > 0 ? (
        user.map(({ username, email, id }) => (
          <div key={id} style={cardStyle}>
            <div style={contentStyle}>
              <p style={usernameStyle}>👤 {username}</p>
              <p style={emailStyle}>📧 {email}</p>
              <p style={idStyle}>ID: {id}</p>
            </div>

            <div style={actionsStyle}>
              <button
                onClick={() => handleDeleteuser(id)}
                style={deleteButtonStyle}
              >
                O'chirish
              </button>
              <button
                onClick={() => {
                  handleUpdatedUser(id, username);
                }}
                style={editButtonStyle}
              >
                Tahrirlash
              </button>
            </div>
          </div>
        ))
      ) : (
        <h2 style={noDataStyle}>Hozircha foydalanuvchilar mavjud emas.</h2>
      )}
    </div>
  );
};

// --- 🌑 DARK MODE UCHUN YIRTIB YUBORADIGAN STILLAR ---

const ACCENT_COLOR = "#03dac6"; // Yorqin firuza
const DELETE_COLOR = "#cf6679"; // Yumshoq qizil

const containerStyle = {
  backgroundColor: "#121212",
  minHeight: "100vh",
  padding: "30px",
  maxWidth: "900px",
  margin: "0 auto",
  fontFamily: "Roboto, sans-serif",
};

const titleStyle = {
  color: ACCENT_COLOR,
  borderBottom: `3px solid ${ACCENT_COLOR}`,
  paddingBottom: "15px",
  marginBottom: "30px",
  textAlign: "center",
};

// --- FORM STILlari ---
const formContainerStyle = {
  background: "#1f1f1f",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "30px",
  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5)",
};

const formTitleStyle = {
  color: ACCENT_COLOR,
  borderBottom: "1px solid #333333",
  paddingBottom: "10px",
  marginBottom: "20px",
};

const formStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "15px",
};

const inputStyle = {
  padding: "12px",
  border: "1px solid #444444",
  borderRadius: "5px",
  backgroundColor: "#2e2e2e", // Input ichki foni
  color: "#ffffff", // Input matn rangi
  boxSizing: "border-box",
  width: "100%",
};

const submitButtonStyle = {
  padding: "12px 18px",
  borderRadius: "5px",
  border: "none",
  cursor: "pointer",
  fontWeight: "700",
  backgroundColor: ACCENT_COLOR,
  color: "#121212", // To'q matn
  gridColumn: "1 / span 2",
  transition: "background-color 0.2s",
};

// --- CARD STILlari ---

const cardStyle = {
  background: "#1f1f1f",
  border: "1px solid #333333",
  borderRadius: "10px",
  padding: "20px",
  margin: "15px 0",
  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5)",
  transition: "all 0.3s ease-in-out",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  cursor: "default",
};

const contentStyle = { flexGrow: 1 };
const usernameStyle = {
  fontWeight: "800",
  fontSize: "1.4rem",
  color: "#ffffff",
  margin: "0 0 5px 0",
};
const emailStyle = { fontSize: "1rem", color: "#bbbbbb", margin: "5px 0" };
const idStyle = { fontSize: "0.9rem", color: "#777777", margin: "5px 0 0 0" };
const actionsStyle = { display: "flex", alignItems: "center", gap: "10px" };

const buttonBaseStyle = {
  padding: "10px 18px",
  borderRadius: "5px",
  border: "none",
  cursor: "pointer",
  fontWeight: "700",
  transition: "background-color 0.2s, transform 0.1s",
};

const deleteButtonStyle = {
  ...buttonBaseStyle,
  backgroundColor: DELETE_COLOR,
  color: "#121212",
};

const editButtonStyle = {
  ...buttonBaseStyle,
  backgroundColor: ACCENT_COLOR,
  color: "#121212",
};

const loadingStyle = {
  color: ACCENT_COLOR,
  textAlign: "center",
  marginTop: "50px",
};
const errorStyle = {
  color: DELETE_COLOR,
  textAlign: "center",
  marginTop: "50px",
};
const noDataStyle = {
  color: "#999999",
  textAlign: "center",
  marginTop: "50px",
};

export default User;
