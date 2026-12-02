"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type ShoppingCartContextProviderProps = {
  children: React.ReactNode;
};

type CartItems = {
  id: string;
  qty: number;
};

type TShoppingCartContext = {
  cartItems: CartItems[];
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: (id: string) => void;
  totalItemCart: () => number;
};

const ShoppingCartContext = createContext<TShoppingCartContext | null>(null);

export const useShoppingCartContext = () => {
  const context = useContext(ShoppingCartContext);

  if (!context) {
    throw new Error(
      "useShoppingCartContext must be used within ShoppingCartContextProvider",
    );
  }

  return context;
};

function ShoppingCartContextProvider({
  children,
}: ShoppingCartContextProviderProps) {
  const [cartItems, setCartItems] = useState<CartItems[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  function addToCart(id: string) {
    setCartItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === id);

      if (existing) {
        return currentItems.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [...currentItems, { id, qty: 1 }];
    });
  }

  function removeFromCart(id: string) {
    setCartItems((currentItems) =>
      currentItems
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0),
    );
  }

  function clearCart(id: string) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== id),
    );
  }

  function totalItemCart() {
    return cartItems.reduce((accu, curr) => {
      return curr.qty + accu;
    }, 0);
  }

  useEffect(() => {
    const storedCartItems = localStorage.getItem("cartItems");

    if (storedCartItems) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCartItems(JSON.parse(storedCartItems));
    }

    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (!isInitialized) return;

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems, isInitialized]);

  return (
    <ShoppingCartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart, totalItemCart }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
}

export default ShoppingCartContextProvider;
