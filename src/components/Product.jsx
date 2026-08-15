import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import "./Product.css";

function Product() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const { wishlist, dispatch } = useCart();

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=12")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((error) => console.log(error));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    dispatch({
      type: "ADD_TO_CART",
      product: {
        ...product,
        price: Math.round(product.price * 280),
      },
    });
  };

  const toggleWishlist = (product) => {
    dispatch({
      type: "TOGGLE_WISHLIST",
      product,
    });
  };

  const isWishlisted = (id) => {
    return wishlist.some((item) => item.id === id);
  };

  return (
    <section className="products-section">

      <div className="section-heading">
        <span>OUR COLLECTION</span>
        <h2>Featured Products</h2>
        <p>Find exactly what you are looking for.</p>
      </div>

      <div className="product-search">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="products-grid">

        {filteredProducts.map((product) => (

          <div className="product-card" key={product.id}>

            <div className="product-image">

              <Link to={`/products/${product.id}`}>
                <img
                  src={product.thumbnail}
                  alt={product.title}
                />
              </Link>

              {product.discountPercentage > 10 && (
                <span className="sale-badge">
                  SALE
                </span>
              )}

              <button
                className="wishlist-btn"
                onClick={() => toggleWishlist(product)}
                title="Add to Wishlist"
              >
                {isWishlisted(product.id) ? "❤️" : "🤍"}
              </button>

            </div>

            <div className="product-info">

              <span className="product-category">
                {product.category}
              </span>

              <h3>
                <Link
                  to={`/products/${product.id}`}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  {product.title}
                </Link>
              </h3>

              <div className="rating">
                ⭐ {product.rating.toFixed(1)}
              </div>

              <div className="product-bottom">

                <strong>
                  Rs.{" "}
                  {Math.round(
                    product.price * 280
                  ).toLocaleString()}
                </strong>

                <button
                  onClick={() => addToCart(product)}
                >
                  🛒 Add
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      {filteredProducts.length === 0 && (
        <p className="no-products">
          No products found.
        </p>
      )}

    </section>
  );
}

export default Product;