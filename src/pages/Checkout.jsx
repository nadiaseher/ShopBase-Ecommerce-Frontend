import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "./Checkout.css";

function Checkout() {
  const { cart, total, dispatch } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setOrderPlaced(true);

    dispatch({
      type: "CLEAR_CART",
    });
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <section className="checkout-page empty-checkout">
        <h1>Your Cart is Empty</h1>
        <p>Add some products before checkout.</p>

        <Link to="/products" className="continue-btn">
          Continue Shopping
        </Link>
      </section>
    );
  }

  if (orderPlaced) {
    return (
      <section className="checkout-page order-success">
        <div className="success-card">
          <div className="success-icon">✓</div>

          <h1>Order Confirmed!</h1>

          <p>
            Thank you, {form.name}. Your order has been placed
            successfully.
          </p>

          <p className="order-total">
            Order Total: Rs. {total.toLocaleString()}
          </p>

          <button onClick={() => navigate("/products")}>
            Continue Shopping
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <div className="checkout-heading">
        <span>SECURE CHECKOUT</span>
        <h1>Complete Your Order</h1>
        <p>Enter your details to place your order.</p>
      </div>

      <div className="checkout-container">

        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Customer Information</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <label>Address</label>
          <textarea
            name="address"
            placeholder="Enter your complete address"
            rows="4"
            value={form.address}
            onChange={handleChange}
            required
          />

          <label>City</label>
          <input
            type="text"
            name="city"
            placeholder="Enter your city"
            value={form.city}
            onChange={handleChange}
            required
          />

          <button type="submit" className="place-order-btn">
            Place Order
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="summary-item" key={item.id}>
              <div>
                <strong>{item.title}</strong>
                <span>
                  Qty: {item.quantity}
                </span>
              </div>

              <strong>
                Rs.{" "}
                {(
                  Number(item.price) * item.quantity
                ).toLocaleString()}
              </strong>
            </div>
          ))}

          <div className="summary-total">
            <span>Total</span>
            <strong>
              Rs. {total.toLocaleString()}
            </strong>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Checkout;