import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deletePost,
  getPost,
  updatePost,
  addPost,
} from "../features/postSlice";

const Post = () => {
  const { isLoading, isError, post } = useSelector((state) => state.post);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    title: "",
    price: 0,
    category: "unknown",
    image:
      "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Fphoto-image-art&psig=AOvVaw1mCjmzuyYuk9Jezv7TVpO_&ust=1759213200451000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCPCD7YCq_Y8DFQAAAAAdAAAAABAE", // Kichik test rasm URL
    description: "",
  });

  useEffect(() => {
    dispatch(getPost());
  }, [dispatch]);

  // --- Formani Boshqarish Funksiyalari ---
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    const newValue = type === "number" ? parseFloat(value) : value;
    setFormData((prevData) => ({
      ...prevData,
      [name]: newValue,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addPost(formData))
      .unwrap()
      .then(() => {
        setFormData({
          title: "",
          price: 0,
          category: "unknown",
          image:
            "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Fphoto-image-art&psig=AOvVaw1mCjmzuyYuk9Jezv7TVpO_&ust=1759213200451000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCPCD7YCq_Y8DFQAAAAAdAAAAABAE",
          description: "",
        });
      })
      .catch((err) => {
        console.error("Qo'shishda xato: ", err);
      });
  };

  // --- Postlar ustidagi Amallar Funksiyalari ---
  if (isLoading)
    return (
      <h1 style={{ color: "#007bff", textAlign: "center" }}>
        Yuklanmoqda... ⏳
      </h1>
    );
  if (isError)
    return (
      <h1 style={{ color: "#dc3545", textAlign: "center" }}>
        Xatolik sodir bo'ldi: {isError} 🛑
      </h1>
    );

  const handleDelete = (id) => {
    if (window.confirm("Haqiqatan ham bu postni o'chirmoqchimisiz?")) {
      dispatch(deletePost(id));
    }
  };

  const handleUpdate = (item) => {
    const newTitle = window.prompt("Yangi sarlavhani kiriting:", item.title);
    if (newTitle && newTitle.trim() !== "") {
      const updatedData = {
        ...item,
        title: newTitle,
      };
      dispatch(updatePost(updatedData));
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* 🚀 ADD POST FORMASI */}
      <div style={formContainerStyle}>
        <h2 style={formTitleStyle}>Yangi Mahsulot Qo'shish</h2>
        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            type="text"
            placeholder="Sarlavha (Title)"
            required
            style={inputStyle}
          />
          <input
            name="category"
            value={formData.category}
            onChange={handleChange}
            type="text"
            placeholder="Kategoriya (Category)"
            required
            style={inputStyle}
          />
          <input
            name="price"
            value={formData.price}
            onChange={handleChange}
            type="number"
            placeholder="Narxi (Price)"
            required
            style={inputStyle}
          />
          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            type="files"
            placeholder="Rasm URL"
            style={inputStyle}
          />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Tavsif (Description)"
            rows="3"
            required
            style={{ ...inputStyle, gridColumn: "1 / span 2" }}
          />

          <button type="submit" style={submitButtonStyle}>
            Qo'shish (Add)
          </button>
        </form>
      </div>

      {/* --- Mahsulotlar Ro'yxati --- */}
      <h1 style={listTitleStyle}>
        Mahsulotlar Ro'yxati ({Array.isArray(post) ? post.length : 0})
      </h1>

      {Array.isArray(post) && post.length > 0 ? (
        post.map((item) => (
          <div key={item.id} style={cardStyle}>
            {/* 🖼️ Rasm joyi */}
            <img src={item.image} alt={item.title} style={imageStyle} />

            {/* Kontent joyi */}
            <div style={{ flexGrow: 1, paddingRight: "20px" }}>
              <p style={titleStyle}>{item.title}</p>
              <p style={priceStyle}>${item.price}</p>
              <p style={categoryStyle}>Kategoriya: {item.category}</p>
            </div>

            {/* Tugmalar joyi */}
            <div style={actionsContainerStyle}>
              <button
                onClick={() => handleDelete(item.id)}
                style={deleteButtonStyle}
              >
                Delete
              </button>
              <button
                onClick={() => handleUpdate(item)}
                style={editButtonStyle}
              >
                Edit
              </button>
            </div>
          </div>
        ))
      ) : (
        <h2 style={{ textAlign: "center", color: "#6c757d" }}>
          Hozircha mahsulotlar mavjud emas.
        </h2>
      )}
    </div>
  );
};

// --- Stillar Obyektlari ---
const inputStyle = {
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
  width: "100%",
  boxSizing: "border-box",
};
const submitButtonStyle = {
  backgroundColor: "#28a745",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "600",
  gridColumn: "1 / span 2",
};

const formContainerStyle = {
  marginBottom: "30px",
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
};
const formTitleStyle = {
  color: "#007bff",
  borderBottom: "1px dotted #ccc",
  paddingBottom: "10px",
};
const formStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "15px",
};
const listTitleStyle = {
  color: "#333333",
  borderBottom: "2px solid #007bff",
  paddingBottom: "10px",
};

// 💥 Yirtib Yuboradigan Card Stili
const cardStyle = {
  background: "#ffffff",
  border: "1px solid #e0e0e0",
  borderRadius: "12px",
  padding: "15px",
  margin: "15px 0",
  boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)", // Kuchliroq soya
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  transition: "transform 0.3s ease-in-out",
  ":hover": { transform: "translateY(-3px)" },
};

// 🖼️ Rasm Stili
const imageStyle = {
  width: "100px",
  height: "100px",
  objectFit: "contain",
  borderRadius: "8px",
  border: "1px solid #ddd",
  marginRight: "15px",
};

// Kontent Stili
const titleStyle = {
  fontWeight: "700",
  fontSize: "1.1rem",
  color: "#333333",
  margin: "0 0 5px 0",
};
const priceStyle = {
  color: "#28a745",
  fontWeight: "bold",
  fontSize: "1.2rem",
  margin: "0",
};
const categoryStyle = {
  color: "#6c757d",
  fontSize: "0.9rem",
  margin: "5px 0 0 0",
};
const actionsContainerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const deleteButtonStyle = {
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
  transition: "background-color 0.2s",
};
const editButtonStyle = {
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
  transition: "background-color 0.2s",
};

export default Post;
