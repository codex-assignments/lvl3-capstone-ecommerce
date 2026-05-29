import React, { useState } from "react";
import { supabase } from "../../utils/supabase";
import { useNavigate } from "react-router";

function CartPage({ cart, clearCart, removeFromCart }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="container">
      <h2 style={{ fontSize: "28px", fontWeight: "900", marginBottom: "24px" }}>
        Order Review
      </h2>

      <div className="checkout-layout">
        <div className="checkout-card">
          <h3 className="checkout-card-title">Package Summary</h3>
          {cart.length === 0 ? (
            <p style={{ color: "#64748b", fontSize: "14px" }}>
              Your basket is completely empty.
            </p>
          ) : (
            <div>
              {cart.map((item) => (
                <div key={item.id} className="cart-row">
                  <div className="cart-item-info">
                    <img src={item.thumbnail} alt="" className="cart-img" />
                    <div>
                      <h4 className="cart-item-title">{item.title}</h4>
                      <p className="cart-item-qty">
                        Qty: {item.quantity} × ${item.price}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                    }}
                  >
                    <span className="cart-item-price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="btn-danger"
                      style={{ padding: "6px 10px", fontSize: "14px" }}
                      title="Remove from cart"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
              <div className="invoice-summary">
                <div className="invoice-line-bold">
                  <span>Final Total:</span>
                  <span className="total-accent">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="checkout-card">
          <h3 className="checkout-card-title">Delivery Details</h3>
          <form >
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                required
                disabled={cart.length === 0}
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="form-input"
                placeholder="John Doe"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                required
                disabled={cart.length === 0}
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="form-input"
                placeholder="john@example.com"
              />
            </div>
            <button
              type="submit"
              disabled={cart.length === 0 || isSubmitting}
              className="btn-primary w-full"
              style={{ marginTop: "16px", padding: "12px" }}
            >

            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
