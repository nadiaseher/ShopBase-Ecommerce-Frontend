import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "./Navbar.css";

function Navbar() {
  const { cart, wishlist } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">
          <span className="logo-icon">🛍️</span>
          <span>ShopBase</span>
        </Link>

        <nav className="nav-links">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/categories"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            Categories
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            Contact
          </NavLink>

        </nav>

        <div className="nav-actions">

          <div className="search-box">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search products..."
            />
          </div>

          <Link to="/wishlist" className="cart-btn">
            <span>❤️</span>
            <span>Wishlist</span>
            <span className="cart-count">
              {wishlist.length}
            </span>
          </Link>

          <Link to="/cart" className="cart-btn">
            <span>🛒</span>
            <span>Cart</span>
            <span className="cart-count">
              {cartCount}
            </span>
          </Link>

        </div>

      </div>
    </header>
  );
}

export default Navbar;