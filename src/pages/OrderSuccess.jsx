
import { Link, useLocation } from "react-router-dom";

function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="cart-empty">
        <h1>No order information found.</h1>
        <p>Please place an order first.</p>
        <Link to="/order" className="primary-button">
          Order Pizza
        </Link>
      </div>
    );
  }

  return (
    <main className="success-page">

      <div className="success-card">

        <div className="success-icon">✓</div>

        <p className="success-label">THANK YOU FOR ORDERING!</p>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Your delicious pizza is getting ready.
          We appreciate your order!
        </p>

        <div className="order-id">
          <span>Order ID</span>
          <strong>{order.id}</strong>
        </div>

        <div className="success-details">

          <h2>Order Details</h2>

          <div className="success-info-row">
            <span>Customer</span>
            <strong>{order.customer.fullName}</strong>
          </div>

          <div className="success-info-row">
            <span>Email</span>
            <strong>{order.customer.email}</strong>
          </div>

          <div className="success-info-row">
            <span>Phone</span>
            <strong>{order.customer.phone}</strong>
          </div>

          <div className="success-info-row">
            <span>Delivery Address</span>
            <strong>
              {order.customer.address}, {order.customer.city} - {order.customer.pincode}
            </strong>
          </div>

          <div className="success-info-row">
            <span>Payment Method</span>
            <strong>
              {order.paymentMethod === "cod"
                ? "Cash on Delivery"
                : "Online Payment (Demo)"}
            </strong>
          </div>

          <div className="success-info-row">
            <span>Payment Status</span>
            <strong>{order.paymentStatus}</strong>
          </div>

          <div className="success-info-row">
            <span>Order Status</span>
            <strong className="success-status">
              {order.orderStatus}
            </strong>
          </div>

          <div className="success-info-row">
            <span>Order Date</span>
            <strong>{order.orderDate}</strong>
          </div>

          <div className="success-info-row success-total">
            <strong>Total Paid / Due</strong>
            <strong>₹{order.total.toFixed(2)}</strong>
          </div>

        </div>

        <h3 className="ordered-items-heading">Your Pizzas</h3>

        {order.items.map((item) => (
          <div className="success-product" key={item.id}>
            <span>
              {item.name} × {item.quantity}
            </span>

            <strong>
              ₹{(item.price * item.quantity).toFixed(2)}
            </strong>
          </div>
        ))}

        <Link to="/" className="home-button">
          Back to Home
        </Link>

      </div>

    </main>
  );
}

export default OrderSuccess;
