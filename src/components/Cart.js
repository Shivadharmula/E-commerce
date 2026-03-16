import React from "react";
import { useNavigate } from "react-router-dom";
import { AiOutlineDelete } from "react-icons/ai"; // Delete icon

export default function Cart({ cartItems, increaseQty, decreaseQty, removeItem }) {
  const navigate = useNavigate();
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>Your Cart</h2>

      {cartItems.length === 0 ? (
        <h3 style={{ textAlign: "center", marginTop: "50px", color: "#555" }}>
          Your cart is empty
        </h3>
      ) : (
        <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
          {/* Cart Items */}
          <div style={{ flex: 2 }}>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "15px",
                  marginBottom: "15px",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                  borderRadius: "10px",
                  backgroundColor: "#fff",
                  transition: "transform 0.2s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "10px" }}
                  />
                  <div>
                    <h3 style={{ margin: "0 0 5px 0" }}>{item.name}</h3>
                    <p style={{ margin: "0 0 10px 0", fontWeight: "bold" }}>₹{item.price.toLocaleString()}</p>

                    {/* Quantity Controls */}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <button onClick={() => decreaseQty(item.id)} style={qtyBtn}>-</button>
                      <span style={{ fontSize: "18px", fontWeight: "bold" }}>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.id)} style={qtyBtn}>+</button>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <AiOutlineDelete
                  onClick={() => removeItem(item.id)}
                  style={{ fontSize: "24px", color: "red", cursor: "pointer" }}
                />
              </div>
            ))}
          </div>

          {/* Summary Section */}
          {cartItems.length > 0 && (
            <div style={{ flex: 1, minWidth: "250px", height: "fit-content", position: "sticky", top: "20px" }}>
              <div style={{ padding: "20px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", borderRadius: "10px", background: "#fff" }}>
                <h3 style={{ marginBottom: "20px" }}>Order Summary</h3>
                <p style={{ fontSize: "18px", marginBottom: "10px" }}>
                  Total Items: <strong>{cartItems.reduce((sum, i) => sum + i.quantity, 0)}</strong>
                </p>
                <p style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px" }}>
                  Total: ₹{totalAmount.toLocaleString()}
                </p>

                <button onClick={() => navigate("/checkout")} style={checkoutBtn}>
                  Buy Now
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const qtyBtn = {
  padding: "6px 14px",
  fontSize: "16px",
  cursor: "pointer",
  borderRadius: "6px",
  background: "#007bff",
  color: "white",
  border: "none",
  transition: "all 0.2s",
};

const checkoutBtn = {
  padding: "12px",
  width: "100%",
  background: "#28a745",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "18px",
  cursor: "pointer",
  transition: "all 0.2s",
};

