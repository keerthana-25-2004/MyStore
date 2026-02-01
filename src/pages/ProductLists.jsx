import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { SearchContext } from "../context/SearchContext";

function ProductLists() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart, cartItems } = useContext(CartContext);
  const { search } = useContext(SearchContext);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);   // ✅ array
        setLoading(false);
      });
  }, []); // ✅ no id dependency

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {loading && (
        <div className="product-grid">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="product-card skeleton">
              <div className="skeleton-img"></div>
              <div className="skeleton-text"></div>
              <div className="skeleton-text small"></div>
            </div>
          ))}
        </div>
      )}

      {!loading && (
        <div className="product-grid">
          {filteredProducts.map(product => {
            const isAdded = cartItems.some(
              item => item.id === product.id
            );

            return (
              <div key={product.id} className="product-card">
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.title} />
                  <h4>{product.title}</h4>
                </Link>

                <p>₹ {product.price}</p>

                <button
                  onClick={() => addToCart(product)}
                  disabled={isAdded}
                >
                  {isAdded ? "Added" : "Add to Cart"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

export default ProductLists;
