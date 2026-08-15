import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "./Cart.css";

function Cart() {
  const { cart, total, dispatch } = useCart();

  if (cart.length === 0) {
    return (
      <section className="cart-page">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>

        <Link to="/products" className="continue-btn">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-items">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img
              src={item.thumbnail}
              alt={item.title}
            />

            <div className="cart-info">
              <h3>{item.title}</h3>

              <p>
                Rs. {Number(item.price).toLocaleString()}
              </p>

              <div className="quantity">
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: "DECREASE",
                      id: item.id,
                    })
                  }
                >
                  −
                </button>

                <span>{item.quantity}</span>

                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: "INCREASE",
                      id: item.id,
                    })
                  }
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="remove-btn"
                onClick={() =>
                  dispatch({
                    type: "REMOVE_FROM_CART",
                    id: item.id,
                  })
                }
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>
          Total: Rs. {total.toLocaleString()}
        </h2>

        <Link
          to="/checkout"
          className="checkout-btn"
        >
          Proceed to Checkout
        </Link>

        <Link
          to="/products"
          className="continue-btn"
        >
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}

export default Cart;