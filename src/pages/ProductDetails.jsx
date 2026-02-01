import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart, cartItems } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  /* 🔹 Skeleton Loader */
  if (loading) {
    return (
      <div className="details-skeleton">
        <div className="skeleton-img"></div>
        <div className="skeleton-title"></div>
        <div className="skeleton-text"></div>
        <div className="skeleton-text short"></div>
        <div className="skeleton-price"></div>
        <div className="skeleton-btn"></div>
      </div>
    );
  }

  const isAdded = cartItems.some(item => item.id === product.id);

  return (
    <div className="product-details">
      {/* IMAGE */}
      <img src={product.image} alt={product.title} />

      {/* DETAILS */}
      <div className="product-detail-text">
        <h2>{product.title}</h2>

        <p>{product.description}</p>

        <h3>₹ {product.price}</h3>

        <button
          onClick={() => addToCart(product)}
          disabled={isAdded}
        >
          {isAdded ? "Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
