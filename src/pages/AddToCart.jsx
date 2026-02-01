import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, clearCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  const discount = totalPrice > 1000 ? totalPrice * 0.1 : 0;

  const finalAmount = totalPrice - discount;

  const handleBuyNow = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty 🛒");
      return;
    }

    alert("✅ Order placed successfully!\nPayment Mode: Cash on Delivery");
    clearCart();
  };

  return (
    <div className="cart-container">

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty 🛒</p>
      ) : (
        <div className="cart-wrapper">
          {/* LEFT */}
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />

                <div className="cart-details">
                  <h4>{item.title}</h4>
                  <p>₹ {item.price}</p>
                  <div className="qty-controls">
                    <button onClick={() => decreaseQty(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>
              </div>
            ))}
          </div>


          <div className="cart-summary">
            <h3>Order Summary</h3>
            <p>Total Items: {cartItems.length}</p>
            <p>Subtotal: ₹ {totalPrice.toFixed(2)}</p>
            {discount > 0 && (
              <p className="discount">
                Discount: − ₹ {discount.toFixed(2)}
              </p>
            )}
            <h2>Total: ₹ {finalAmount.toFixed(2)}</h2>
            <button className="checkout-btn" onClick={handleBuyNow}>
              Buy Now
            </button>

            <p className="cod-text">💵 Cash on Delivery only</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
