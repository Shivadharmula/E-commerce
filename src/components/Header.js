import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header({ cartItems, isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  const totalItems = (cartItems || []).reduce((sum, item) => sum + (item.quantity || 1), 0);

  const logout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 50px",
        backgroundColor: "#11c483",
        color: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      {/* Left - Navigation */}
      <nav style={{ display: "flex", gap: "20px" }}>
        <Link
          to="/"
          style={{
            color: "#fff",
            textDecoration: "none",
            fontSize: "18px",
            fontWeight: "500",
            transition: "0.3s",
          }}
        >
          Home
        </Link>
      </nav>

      {/* Middle - Logo */}
      <h2 style={{ margin: 0, fontSize: "24px", fontWeight: "700" }}>
        <Link
          to="/"
          style={{
            color: "#fff",
            textDecoration: "none",
          }}
        >
          E-Commerce
        </Link>
      </h2>

      {/* Right - Auth & Cart */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        {!isLoggedIn ? (
          <>
            <Link
              to="/login"
              style={{
                color: "#fff",
                textDecoration: "none",
                fontSize: "16px",
                fontWeight: "500",
                padding: "6px 12px",
                borderRadius: "4px",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#0ea06a")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
            >
              Login
            </Link>

            <Link
              to="/signup"
              style={{
                color: "#fff",
                textDecoration: "none",
                fontSize: "16px",
                fontWeight: "500",
                padding: "6px 12px",
                borderRadius: "4px",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#0ea06a")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
            >
              Signup
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/profile"
              style={{
                color: "#fff",
                textDecoration: "none",
                fontSize: "16px",
                fontWeight: "500",
                padding: "6px 12px",
                borderRadius: "4px",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#0ea06a")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
            >
              Profile
            </Link>

            <button
              onClick={logout}
              style={{
                color: "#fff",
                fontSize: "16px",
                fontWeight: "500",
                padding: "6px 12px",
                borderRadius: "4px",
                border: "none",
                cursor: "pointer",
                backgroundColor: "transparent",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#0ea06a")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
            >
              Logout
            </button>
          </>
        )}

        <Link
          to="/cart"
          style={{
            color: "#fff",
            textDecoration: "none",
            fontSize: "16px",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            position: "relative",
          }}
        >
          🛒 Cart
          <span
            style={{
              background: "yellow",
              color: "#000",
              padding: "2px 7px",
              borderRadius: "50%",
              fontWeight: "bold",
              fontSize: "14px",
              position: "absolute",
              top: "-8px",
              right: "-10px",
            }}
          >
            {totalItems}
          </span>
        </Link>
      </div>
    </header>
  );
}
