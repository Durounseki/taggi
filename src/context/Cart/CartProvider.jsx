import { useState, useEffect } from "react";
import { CartContext } from "./context";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("taggi_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("taggi_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity, orderType = "STANDARD") => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.orderType === orderType
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.orderType === orderType
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, orderType }];
    });
  };

  const removeFromCart = (productId, orderType) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.orderType === orderType)
      )
    );
  };

  const updateQuantity = (productId, orderType, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.orderType === orderType
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
