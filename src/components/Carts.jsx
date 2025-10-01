import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
// getCarts thunkingizni ushlab qoldik
import { deleteCart, editCart, getCarts } from "../features/cartSlice";

const Carts = () => {
  const { cart, isError, isLoading } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCarts());
  }, [dispatch]);

  // Tugmalarni bosganda ishlaydigan funksiyalar (Hozircha faqat alert beradi)
  const handleDelete = (cartId) => {
    alert(`Are shure deleted it mother mukcer`);

    dispatch(deleteCart(cartId));
  };

  const handleEdit = (editItem) => {
    const newTitle = prompt("Are Shure edit it", editItem?.userId);

    console.log(editItem);

    const newProduct = {
      id: editItem?.id,
      products: newTitle,
    };

    if (newTitle?.length > 0) {
      dispatch(editCart(newProduct));
    }
  };

  // --- UI Holatlari ---
  if (isLoading)
    return (
      <div style={styles.status}>
        <h1>Savatingiz yuklanmoqda... 🚀</h1>
      </div>
    );

  if (isError)
    return (
      <div style={styles.status}>
        <h1 style={{ color: "#E91E63" }}>Xatolik yuz berdi ❌</h1>
      </div>
    );

  if (!Array.isArray(cart) || cart.length === 0) {
    return (
      <div style={styles.status}>
        <h1>Savatchalar hali bo'sh.</h1>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>🛒 Sizning Savatchalaringiz</h1>

      {/* Savatlarning asosiy massivini map qilish */}
      {cart.map((singleCart) => (
        <div key={singleCart.id} style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.idBadge}>ID: {singleCart.id}</span>
            <span style={styles.userBadge}>
              Foydalanuvchi: {singleCart.userId}
            </span>
          </div>

          <p style={styles.dateText}>
            Sana:{" "}
            <strong>
              {new Date(singleCart.date).toLocaleDateString("uz-UZ", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </strong>
          </p>

          <hr style={styles.divider} />

          <h4 style={styles.productsTitle}>
            Mahsulotlar ({singleCart.products.length} ta):
          </h4>

          {/* Mahsulotlar massivini map qilish */}
          <div style={styles.productList}>
            {singleCart.products &&
              singleCart.products.map((item) => (
                <div key={item.productId} style={styles.productItem}>
                  <span>📦 Mahsulot ID: {item.productId}</span>
                  <span style={styles.quantity}>Miqdor: x{item.quantity}</span>
                </div>
              ))}
          </div>

          {/* Tahrirlash va O'chirish Tugmalari */}
          <div style={styles.actions}>
            <button
              onClick={() => handleEdit(singleCart)}
              style={{ ...styles.button, ...styles.editButton }}
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => handleDelete(singleCart.id)}
              style={{ ...styles.button, ...styles.deleteButton }}
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

// --- CSS Styles (Zamonaviy Disne) ---
const styles = {
  container: {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f7f6", // Yengil fon
  },
  status: {
    textAlign: "center",
    padding: "50px 0",
  },
  header: {
    textAlign: "center",
    color: "#007bff", // Asosiy rang
    marginBottom: "30px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    marginBottom: "25px",
    padding: "20px",
    transition: "transform 0.2s",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  idBadge: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "5px 10px",
    borderRadius: "5px",
    fontWeight: "bold",
  },
  userBadge: {
    backgroundColor: "#28a745",
    color: "white",
    padding: "5px 10px",
    borderRadius: "5px",
    fontWeight: "bold",
  },
  dateText: {
    color: "#6c757d",
    fontSize: "0.9em",
    marginTop: "15px",
  },
  divider: {
    border: "0",
    borderTop: "1px solid #eee",
    margin: "15px 0",
  },
  productsTitle: {
    color: "#343a40",
    marginBottom: "10px",
  },
  productList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  productItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 10px",
    backgroundColor: "#f8f9fa",
    borderRadius: "5px",
    borderLeft: "4px solid #ffc107", // Sariq chiziq
  },
  quantity: {
    fontWeight: "bold",
    color: "#dc3545",
  },
  actions: {
    marginTop: "20px",
    borderTop: "1px solid #eee",
    paddingTop: "15px",
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },
  button: {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.2s",
  },
  editButton: {
    backgroundColor: "#ffc107", // Sariq
    color: "#343a40",
  },
  deleteButton: {
    backgroundColor: "#dc3545", // Qizil
    color: "white",
  },
};

export default Carts;
