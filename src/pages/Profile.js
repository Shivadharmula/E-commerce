import React from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile({ setIsLoggedIn }) {
  const navigate = useNavigate();

  // demo user data (later load from backend)
  const user = {
    name: "Shiva Dharmula",
    email: "shiva@gmail.com",
    address: "Hyderabad, Telangana, India - 500001"
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <div className="profile-container">
      <h2 className="profile-title">Your Account</h2>

      <div className="profile-grid">
        {/* Profile Card */}
        <div className="profile-card">
          <h3>Profile</h3>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Address:</strong> {user.address}</p>
        </div>

        {/* Orders */}
        <div
          className="profile-card clickable"
          onClick={() => navigate("/orders")}
        >
          <h3>Your Orders</h3>
          <p>Track, return or buy things again</p>
        </div>

        {/* Address */}
        <div className="profile-card">
          <h3>Saved Address</h3>
          <p>{user.address}</p>
        </div>

        {/* Logout */}
        <div className="profile-card logout" onClick={handleLogout}>
          <h3>Logout</h3>
          <p>Sign out from your account</p>
        </div>
      </div>
    </div>
  );
}
