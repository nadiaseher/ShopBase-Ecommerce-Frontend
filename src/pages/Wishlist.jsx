import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Wishlist.css";

function Wishlist() {
  const { wishlist, dispatch } = useCart();

  return (
    <section className="wishlist-page">
      <h1>My Wishlist ❤️</h1>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist">
          <p>Your wishlist is empty.</p>
          <Link to="/products">Explore Products</Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div className="wishlist-card" key={product.id}>
              <img src={product.thumbnail} alt={product.title} />

              <h3>{product.title}</h3>

              <p>
                Rs.{" "}
                {Math.round(product.price * 280).toLocaleString()}
              </p>

              <button
                onClick={() =>
                  dispatch({
                    type: "ADD_TO_CART",
                    product: {
                      ...product,
                      price: Math.round(product.price * 280),
                    },
                  })
                }
              >
                🛒 Add to Cart
              </button>

              <button
                onClick={() =>
                  dispatch({
                    type: "TOGGLE_WISHLIST",
                    product,
                  })
                }
              >
                Remove ❤️
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;