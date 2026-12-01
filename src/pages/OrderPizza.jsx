
import pizzas from "../data/pizzas";
import { useCart } from "../context/useCart.js";
import { useRef } from "react";
import { useState } from "react";
import Toast from "../components/Toast";

function OrderPizza() {
  const toastCounter = useRef(0);
  const { addToCart } = useCart();
  const [toast, setToast] = useState(null);
  const handleAddToCart = (pizza) => {
  addToCart(pizza);

  toastCounter.current += 1;

setToast({
  id: toastCounter.current,
  message: `${pizza.name} has been added to your shopping cart.`
});
};

  return (
    <main className="menu-page">
      <div className="menu-heading">
        <p>MADE FRESH, JUST FOR YOU</p>
        <h1>Our Pizza Menu</h1>
        <span>Discover your favourite pizza.</span>
      </div>

      <div className="pizza-grid">
        {pizzas.map((pizza) => (
          <article className="pizza-card" key={pizza.id}>
            <img src={pizza.image} alt={pizza.name} />

            <div className="pizza-info">
              <div className="pizza-title">
                <h2>{pizza.name}</h2>
                <span className={pizza.isVeg ? "veg" : "non-veg"}>
                  {pizza.isVeg ? "🟢 Veg" : "🔴 Non-Veg"}
                </span>
              </div>

              <p className="pizza-description">
                {pizza.description}
              </p>

              <p>
                <strong>Ingredients:</strong>{" "}
                {pizza.ingredients.join(", ")}
              </p>

              <p>
                <strong>Toppings:</strong>{" "}
                {pizza.toppings.join(", ")}
              </p>

              <div className="pizza-bottom">
                <h3>₹{pizza.price.toFixed(2)}</h3>

                <button onClick={() => handleAddToCart(pizza)}>
  Add to Cart
</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {toast && (
  <Toast
    key={toast.id}
    message={toast.message}
    onClose={() => setToast(null)}
  />
)}
    </main>
  );
}

export default OrderPizza;
