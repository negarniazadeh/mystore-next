"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type ShoppingCartContextProviderProps = {
  children: React.ReactNode;
};

type CartItems = {
  id: number;
  qty: number;
};

type TShoppingCartContext = {
  cartItems: CartItems[];
  addToCart: (id: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: (id: number) => void;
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
  console.log(cartItems);

  function addToCart(id: number) {
    setCartItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === id);

      if (existing) {
        return currentItems.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item,
        );
      } else {
        return [...currentItems, { id, qty: 1 }];
      }
    });
  }

  function removeFromCart(id: number) {
    setCartItems((currentItems) =>
      currentItems
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty >= 0),
    );
  }

  function clearCart(id: number) {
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
