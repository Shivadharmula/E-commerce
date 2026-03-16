import React from "react";
import { useNavigate } from "react-router-dom";
import "./product.css";

export default function ProductCard({
  product,
  addToCart,
  cartItems,
  increaseQty,
  decreaseQty,
}) {
  const navigate = useNavigate();

  // Check if item already in cart
  const itemInCart = cartItems.find((item) => item.id === product.id);

  // Buy Now handler
  const handleBuyNow = () => {
    if (!itemInCart) {
      addToCart(product); // add if not already
    }
    navigate("/checkout"); // go to payment page
  };

  return (
    <div className="product-card">
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="product-img"
        onClick={() => navigate(`/product/${product.id}`)}
      />

      {/* Product Info */}
      <h3 className="product-title">{product.name}</h3>
      <p className="product-price">₹ {product.price}</p>

      {/* Buttons Section */}
      <div className="product-actions">
        {/* View Details */}
        <button
          className="details-btn"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          Details
        </button>

        {/* Cart Handling */}
        {itemInCart ? (
          <div className="qty-box">
            <button onClick={() => decreaseQty(product.id)}>-</button>
            <span>{itemInCart.quantity}</span>
            <button onClick={() => increaseQty(product.id)}>+</button>
          </div>
        ) : (
          <button
            className="cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        )}

        {/* Buy Now */}
        <button className="buy-now-btn" onClick={handleBuyNow}>
          Buy Now
        </button>
      </div>
    </div>
  );
}
