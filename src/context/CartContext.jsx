
import { useState } from "react";
import { CartContext } from "./CartContext.js";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (pizza) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === pizza.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === pizza.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...pizza, quantity: 1 }];
    });
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ cart, setCart, addToCart, cartCount }}
    >
      {children}
    </CartContext.Provider>
  );
}
