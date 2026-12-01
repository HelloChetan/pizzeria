
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart.js";

function Checkout() {
  const { cart, setCart } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const delivery = 0;
  const total = subtotal + delivery;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      return;
    }

    // This is a DEMO payment simulation.
    // No actual payment is collected.
    const order = {
      id: `PIZ-${new Date().getTime()}`,
      customer: { ...formData },
      items: cart.map((item) => ({ ...item })),
      subtotal,
      delivery,
      total,
      paymentMethod,
      paymentStatus:
        paymentMethod === "cod"
          ? "Pay on Delivery"
          : "Demo Payment Successful",
      orderStatus: "Order Confirmed",
      orderDate: new Date().toLocaleString()
    };

    // Clear cart after creating the order.
    setCart([]);

    navigate("/order-success", {
      state: { order }
    });
  };

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h1>Your cart is empty 🍕</h1>
        <p>Add some delicious pizzas before checkout.</p>
        <Link to="/order" className="primary-button">
          Explore Pizzas
        </Link>
      </div>
    );
  }

  return (
    <main className="checkout-page">

      <div className="checkout-heading">
        <p>ALMOST THERE!</p>
        <h1>Complete Your Order 🍕</h1>
        <span>Fresh pizza is just a few steps away.</span>
      </div>

      <form
        className="checkout-layout"
        onSubmit={handlePlaceOrder}
      >

        {/* CUSTOMER INFORMATION */}

        <section className="checkout-form-card">

          <h2>Delivery Information</h2>
          <p className="checkout-description">
            Tell us where we should deliver your pizza.
          </p>

          <div className="checkout-fields">

            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                minLength={3}
                maxLength={60}
                pattern="[A-Za-z ]+"
                title="Please enter a valid name using letters and spaces."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Mobile Number</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                title="Enter a valid 10-digit Indian mobile number."
                required
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="address">Delivery Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="House number, street, area..."
                value={formData.address}
                onChange={handleChange}
                minLength={10}
                maxLength={200}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                id="city"
                type="text"
                name="city"
                placeholder="Enter city"
                value={formData.city}
                onChange={handleChange}
                minLength={2}
                maxLength={50}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="pincode">PIN Code</label>
              <input
                id="pincode"
                type="text"
                name="pincode"
                placeholder="6-digit PIN code"
                value={formData.pincode}
                onChange={handleChange}
                pattern="[0-9]{6}"
                maxLength={6}
                required
              />
            </div>

          </div>

          {/* PAYMENT METHOD */}

          <div className="payment-section">

            <h2>Payment Method</h2>

            <label
              className={`payment-option ${
                paymentMethod === "cod" ? "active" : ""
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
              />

              <span className="payment-icon">💵</span>

              <span className="payment-text">
                <strong>Cash on Delivery</strong>
                <small>Pay when your pizza arrives.</small>
              </span>
            </label>

            <label
              className={`payment-option ${
                paymentMethod === "online" ? "active" : ""
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="online"
                checked={paymentMethod === "online"}
                onChange={() => setPaymentMethod("online")}
              />

              <span className="payment-icon">💳</span>

              <span className="payment-text">
                <strong>Online Payment (Demo)</strong>
                <small>
                  Simulated payment. No real money will be charged.
                </small>
              </span>
            </label>

          </div>

          <Link to="/cart" className="back-to-cart">
            ← Back to Shopping Cart
          </Link>

        </section>

        {/* ORDER SUMMARY */}

        <aside className="checkout-summary">

          <h2>Your Order</h2>

          <div className="checkout-products">

            {cart.map((item) => (
              <div className="checkout-product" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="checkout-product-info">
                  <strong>{item.name}</strong>
                  <small>Quantity: {item.quantity}</small>
                </div>

                <strong>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </strong>

              </div>
            ))}

          </div>

          <div className="checkout-price-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="checkout-price-row">
            <span>Delivery Charges</span>
            <strong className="free-delivery">FREE</strong>
          </div>

          <div className="checkout-price-row checkout-final-total">
            <strong>Total Amount</strong>
            <strong>₹{total.toFixed(2)}</strong>
          </div>

          <button
            type="submit"
            className="place-order-button"
          >
            {paymentMethod === "cod"
              ? "Place Order"
              : "Pay Now (Demo)"}
            →
          </button>

          <p className="secure-checkout">
            🔒 Demo checkout – no actual payment processing.
          </p>

        </aside>

      </form>
    </main>
  );
}

export default Checkout;
