import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { SearchContext } from "../context/SearchContext";


function Header() {
  const { cartItems } = useContext(CartContext);
  const { search, setSearch } = useContext(SearchContext);

  const totalQty = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="navbar">
  <Link to="/" className="logo">MyStore</Link>

  <div className="search-wrapper">
    <input
      className="search-input"
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    {search && (
      <button
        className="clear-btn"
        onClick={() => setSearch("")}
      >
        ❌
      </button>
    )}
  </div>

  <div className="nav-right">
    <Link to="/cart" className="cart-link">
      🛒 Cart
      {totalQty > 0 && <span className="cart-count">{totalQty}</span>}
    </Link>

  </div>
</nav>

  );
}

export default Header;
