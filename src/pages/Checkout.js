import React, { useState } from "react";
import "./Checkout.css";

function Checkout({ cartItems, clearCart }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !address) {
      alert("Please fill all delivery details");
      return;
    }

    if (paymentMethod === "upi" && !upiId) {
      alert("Please enter UPI ID");
      return;
    }

    if (paymentMethod === "card" && (!cardNumber || !expiry || !cvv)) {
      alert("Please enter card details");
      return;
    }

    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="order-success">
        <h2>🎉 Order Placed Successfully!</h2>
        <p>Payment Method: {paymentMethod.toUpperCase()}</p>
        <p>Total Paid: ₹{total}</p>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      {/* LEFT SIDE */}
      <div className="checkout-left">
        <h2>Checkout</h2>

        <form onSubmit={handleSubmit}>
          {/* Address */}
          <div className="checkout-section">
            <h3>Delivery Address</h3>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <textarea
              placeholder="Full Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          {/* Payment */}
          <div className="checkout-section">
            <h3>Payment Method</h3>

            <label className="radio">
              <input
                type="radio"
                value="upi"
                checked={paymentMethod === "upi"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              UPI
            </label>

            <label className="radio">
              <input
                type="radio"
                value="card"
                checked={paymentMethod === "card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Credit / Debit Card
            </label>

            {paymentMethod === "upi" && (
              <input
                type="text"
                placeholder="example@upi"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
              />
            )}

            {paymentMethod === "card" && (
              <>
                <input
                  type="text"
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                />
                <div className="card-row">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                  />
                  <input
                    type="password"
                    placeholder="CVV"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                  />
                </div>
              </>
            )}
          </div>

          <button type="submit" className="place-order-btn">
            Pay ₹{total} & Place Order
          </button>
        </form>
      </div>

      {/* RIGHT SIDE */}
      <div className="checkout-right">
        <h3>Order Summary</h3>

        {cartItems.map((item) => (
          <div key={item.id} className="summary-item">
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}

        <hr />

        <div className="summary-total">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        <p className="secure-text">🔒 Secure Transaction</p>
      </div>
    </div>
  );
}

export default Checkout;
