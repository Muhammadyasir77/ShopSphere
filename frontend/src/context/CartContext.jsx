import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();

  // Each user gets a separate cart key
  const cartKey = user?.id ? String(user.id) : "guest";

  // Store all carts separately in one localStorage object
  const [carts, setCarts] = useState(() => {
    try {
      const savedCarts = localStorage.getItem("shopsphere-carts");

      if (savedCarts) {
        return JSON.parse(savedCarts);
      }

      // Migrate the old shared cart to the guest cart
      const oldCart = localStorage.getItem("shopsphere-cart");

      return {
        guest: oldCart ? JSON.parse(oldCart) : [],
      };
    } catch {
      return { guest: [] };
    }
  });

  // Persist all user carts
  useEffect(() => {
    localStorage.setItem(
      "shopsphere-carts",
      JSON.stringify(carts)
    );
  }, [carts]);

  // Get the current user's cart
  const cartItems = carts[cartKey] || [];

  // Update only the current user's cart
  const updateCart = (callback) => {
    setCarts((previousCarts) => ({
      ...previousCarts,
      [cartKey]: callback(previousCarts[cartKey] || []),
    }));
  };

  
  const addToCart = (product) => {
    updateCart((items) => {
      const existingItem = items.find(
        (item) => item._id === product._id
      );

      if (existingItem) {
        return items.map((item) =>
          item._id === product._id
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + 1,
                  item.stock
                ),
              }
            : item
        );
      }

      return [
        ...items,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    updateCart((items) =>
      items.filter((item) => item._id !== productId)
    );
  };

  
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;

    updateCart((items) =>
      items.map((item) =>
        item._id === productId
          ? {
              ...item,
              quantity: Math.min(quantity, item.stock),
            }
          : item
      )
    );
  };

  // Clear current user's cart only
  const clearCart = () => {
    updateCart(() => []);
  };

  
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};
