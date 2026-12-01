
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          Pizzeria 🍕
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/order">Order Pizza</Link>
          <Link to="/build">Build Your Pizza</Link>
        </div>

        <Link to="/cart" className="cart-button">
          🛒 Cart ({cartCount})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
