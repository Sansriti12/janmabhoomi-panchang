"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface CartItem {
  id: string;
  serviceSlug: string;
  serviceCode: string;
  titleGu: string;
  titleEn: string;
  subtitleGu: string;
  subtitleEn: string;
  priceInr: number;
  deliveryMode: "digital" | "print_india" | "print_intl";
  applicantName: string;
  detailsSummary: string;
  formData: Record<string, string>;
}

interface CartOrdersContextValue {
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, "id">) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

const CartOrdersContext = createContext<CartOrdersContextValue>({
  cart: [],
  cartOpen: false,
  setCartOpen: () => {},
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
});

export function CartOrdersProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("jbp_panchang_cart");
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch {}
  }, []);

  const persistCart = (next: CartItem[]) => {
    setCart(next);
    try {
      localStorage.setItem("jbp_panchang_cart", JSON.stringify(next));
    } catch {}
  };

  const addToCart = (item: Omit<CartItem, "id">) => {
    const id = `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    persistCart([...cart, { ...item, id }]);
    setCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    persistCart(cart.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    persistCart([]);
  };

  return (
    <CartOrdersContext.Provider
      value={{
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartOrdersContext.Provider>
  );
}

export function useCartOrders() {
  return useContext(CartOrdersContext);
}
