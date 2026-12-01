
import { useCart } from "../context/useCart.js";
import { Link } from "react-router-dom";

function ShoppingCart() {
  const { cart, setCart } = useCart();

  const updateQuantity = (id, change) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const delivery = 0;
  const total = subtotal + delivery;

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h1>Your cart is empty 🍕</h1>
        <p>Looks like you haven't added any pizzas yet.</p>

        <Link to="/order" className="primary-button">
          Explore Pizzas
        </Link>
      </div>
    );
  }

  return (
    <main className="cart-page">
      <h1>Your Shopping Cart</h1>
      <p>Review your delicious selections.</p>

      <div className="cart-layout">

        {/* LEFT SIDE - CART ITEMS */}
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <h3>{item.name}</h3>

                <p>₹{item.price.toFixed(2)} each</p>

                <div className="quantity-controls">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    aria-label={`Increase ${item.name} quantity`}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="cart-item-right">
                <strong>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </strong>

                <button
                  className="remove-button"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>

            </div>
          ))}

          <button className="clear-cart-button" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        {/* RIGHT SIDE - STICKY ORDER SUMMARY */}
        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Items ({cart.reduce(
              (count, item) => count + item.quantity, 0
            )})</span>

            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Delivery Charges</span>
            <span className="free-delivery">FREE</span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row total">
            <strong>Total Amount</strong>
            <strong>₹{total.toFixed(2)}</strong>
          </div>

          <Link to="/checkout" className="checkout-button">
            Proceed to Checkout →
        </Link>

          <Link to="/order" className="continue-shopping">
            ← Continue Shopping
          </Link>
        </aside>

      </div>
    </main>
  );
}

export default ShoppingCart;
