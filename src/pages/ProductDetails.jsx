import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function ProductDetails() {
  const { id } = useParams();
  const { dispatch } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div style={{ padding: "80px", textAlign: "center" }}>Loading...</div>;
  }

  if (!product) {
    return <div style={{ padding: "80px", textAlign: "center" }}>Product not found.</div>;
  }

  const price = Math.round(product.price * 280);

  const addToCart = () => {
    dispatch({
      type: "ADD_TO_CART",
      product: {
        ...product,
        price,
      },
    });
  };

  return (
    <section style={{ padding: "70px 8%" }}>
      <Link to="/products">← Back to Products</Link>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "50px",
          alignItems: "center",
          marginTop: "35px",
        }}
      >
        <div>
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{
              width: "100%",
              maxHeight: "450px",
              objectFit: "contain",
            }}
          />
        </div>

        <div>
          <span>{product.category}</span>

          <h1>{product.title}</h1>

          <p>⭐ {product.rating.toFixed(1)}</p>

          <h2>Rs. {price.toLocaleString()}</h2>

          <p>{product.description}</p>

          <p>
            <strong>Stock:</strong> {product.stock}
          </p>

          <button
            onClick={addToCart}
            style={{
              padding: "14px 25px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;