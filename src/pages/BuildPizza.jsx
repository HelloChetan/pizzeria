
import { useState } from "react";
import { useRef } from "react";
import ingredients from "../data/ingredients";
import Toast from "../components/Toast";
import { useCart } from "../context/useCart";

function BuildPizza() {
  const { addToCart } = useCart();
  const [toast, setToast] = useState(null);
  const toastCounter = useRef(0);

  const [selectedBase, setSelectedBase] = useState(1);
  const [selectedIngredients, setSelectedIngredients] = useState([4]);

  const toggleIngredient = (id) => {
    setSelectedIngredients((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const base = ingredients.find(
    (item) => item.id === selectedBase
  );

  const selectedItems = ingredients.filter(
    (item) => selectedIngredients.includes(item.id)
  );

  const totalPrice =
    base.price +
    selectedItems.reduce((total, item) => total + item.price, 0);

  const categories = ["Cheese", "Toppings", "Non-Veg"];

  const handleAddToCart = () => {
  toastCounter.current += 1;

  const customPizza = {
    id: `custom-${toastCounter.current}`,
    name: "My Custom Pizza",
    description: "Your personally crafted delicious pizza.",
    price: totalPrice,
    isVeg: !selectedItems.some(
      (item) => item.category === "Non-Veg"
    ),
    ingredients: [
      base.name,
      ...selectedItems.map((item) => item.name)
    ],
    toppings: selectedItems.map((item) => item.name),
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
  };

  addToCart(customPizza);

  setToast({
    id: toastCounter.current,
    message: "Your custom pizza is ready in your shopping cart."
  });
};

  return (
    <main className="build-page">
      <header className="build-heading">
        <p>CREATE YOUR OWN MASTERPIECE</p>
        <h1>Build Your Pizza 🍕</h1>
        <span>Choose your favourite base and toppings.</span>
      </header>

      <div className="build-layout">
        <section className="ingredient-panel">
          <h2>1. Choose Your Base</h2>

          <div className="base-options">
            {ingredients
              .filter((item) => item.category === "Base")
              .map((item) => (
                <label
                  className={`ingredient-option ${
                    selectedBase === item.id ? "selected" : ""
                  }`}
                  key={item.id}
                >
                  <input
                    type="radio"
                    name="base"
                    checked={selectedBase === item.id}
                    onChange={() => setSelectedBase(item.id)}
                  />

                  <span>{item.name}</span>
                  <strong>₹{item.price}</strong>
                </label>
              ))}
          </div>

          <h2>2. Select Your Ingredients</h2>

          {categories.map((category) => (
            <div className="ingredient-category" key={category}>
              <h3>{category}</h3>

              <div className="ingredient-list">
                {ingredients
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <label
                      className="ingredient-option"
                      key={item.id}
                    >
                      <input
                        type="checkbox"
                        checked={selectedIngredients.includes(item.id)}
                        onChange={() => toggleIngredient(item.id)}
                      />

                      <span>{item.name}</span>
                      <strong>₹{item.price}</strong>
                    </label>
                  ))}
              </div>
            </div>
          ))}
        </section>

        <aside className="pizza-preview">
          <h2>Your Pizza</h2>

          <div className="pizza-preview-image">
            🍕
          </div>

          <h3>{base.name}</h3>

          <div className="selected-list">
            <h4>Selected Ingredients</h4>

            {selectedItems.length === 0 ? (
              <p>No extra ingredients selected.</p>
            ) : (
              selectedItems.map((item) => (
                <div className="selected-item" key={item.id}>
                  <span>{item.name}</span>
                  <strong>₹{item.price}</strong>
                </div>
              ))
            )}
          </div>

          <div className="build-total">
            <span>Total Price</span>
            <strong>₹{totalPrice.toFixed(2)}</strong>
          </div>

          <button
            className="build-button"
            onClick={handleAddToCart}
          >
            Add Custom Pizza to Cart
          </button>
        </aside>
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

export default BuildPizza;
