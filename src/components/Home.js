import React, { useState } from "react";
import products from "../data/products";
import "./product.css";

export default function Home({ addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Category Navigation */}
      <div className="category-nav">
        {categories.map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? "active" : ""}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="products-container">
        {filteredProducts.map((item) => (
          <div key={item.id} className="product-card">
            <div className="product-img-container">
              <img src={item.image} alt={item.name} className="product-img" />
            </div>
            <div className="product-details">
              <h3>{item.name}</h3>
              <p className="price">₹{item.price.toLocaleString()}</p>
              <button className="btn" onClick={() => addToCart(item)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      
      
      
    
    </div>
    
  );
}
