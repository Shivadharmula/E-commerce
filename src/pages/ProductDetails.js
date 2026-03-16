import React from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";

export default function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Product Not Found</h2>;
  }

  return (
    <div style={{ padding: "40px", display: "flex", gap: "40px" }}>
      <img
        src={product.img}
        alt={product.name}
        style={{
          width: "380px",
          height: "380px",
          borderRadius: "15px",
          objectFit: "cover",
        }}
      />

      <div>
        <h2 style={{ fontSize: "32px" }}>{product.name}</h2>
        <p style={{ fontSize: "24px", color: "#007bff" }}>₹{product.price}</p>

        <button
          onClick={() => addToCart(product)}
          style={{
            marginTop: "20px",
            width: "220px",
            padding: "12px",
            fontSize: "18px",
            background: "#007bff",
            border: "none",
            color: "white",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
