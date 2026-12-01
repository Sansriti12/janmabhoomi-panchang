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

export type OrderStatus =
  | "confirmed"
  | "calculating"
  | "review"
  | "ready";

export interface TrackedOrder {
  orderId: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  paymentMethod: string;
  totalInr: number;
  status: OrderStatus;
  estimatedDelivery: string;
  items: CartItem[];
}

interface CartOrdersContextValue {
  cart: CartItem[];
  orders: TrackedOrder[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, "id">) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  placeMockOrder: (customer: {
    name: string;
    email: string;
    phone: string;
    paymentMethod: string;
  }) => TrackedOrder;
  findOrder: (orderId: string) => TrackedOrder | undefined;
}

const DEMO_ORDERS: TrackedOrder[] = [
  {
    orderId: "JBP-2083-1042",
    createdAt: "2026-11-26T10:15:00+05:30",
    customerName: "Rameshbhai Patel",
    email: "ramesh.patel@example.com",
    phone: "+91 98201 44510",
    paymentMethod: "UPI",
    totalInr: 885,
    status: "ready",
    estimatedDelivery: "PDF Ready & Dispatched via India Post",
    items: [
      {
        id: "demo-1",
        serviceSlug: "kundli",
        serviceCode: "sm=2",
        titleGu: "કુંડળી — નિરયન ગણિત + ભાવફળ (ભારત)",
        titleEn: "Kundli — Nirayan Ganit + Bhavfal (India)",
        subtitleGu: "ડિજિટલ PDF + પ્રિન્ટ બુકલેટ",
        subtitleEn: "Digital PDF + Printed Booklet",
        priceInr: 885,
        deliveryMode: "print_india",
        applicantName: "Aarav Patel",
        detailsSummary: "DOB: 14-08-2026 • 07:42 AM • Ahmedabad, Gujarat",
        formData: {},
      },
    ],
  },
  {
    orderId: "JBP-2083-1089",
    createdAt: "2026-11-29T16:40:00+05:30",
    customerName: "Meena Shah",
    email: "meena.shah@example.com",
    phone: "+44 7700 900412",
    paymentMethod: "International Card",
    totalInr: 2183,
    status: "calculating",
    estimatedDelivery: "3–5 Business Days (PDF + International Post)",
    items: [
      {
        id: "demo-2",
        serviceSlug: "kundli",
        serviceCode: "sm=14",
        titleGu: "કુંડળી પરદેશ — નિરયન ગણિત + ભાવફળ (વિદેશ)",
        titleEn: "International Kundli — Nirayan Ganit + Bhavfal (Abroad)",
        subtitleGu: "વિદેશમાં જન્મેલા બાળક માટે (D.S.T. સહિત)",
        subtitleEn: "For Birth Outside India (Includes D.S.T. Calculation)",
        priceInr: 2183,
        deliveryMode: "print_intl",
        applicantName: "Diya Shah",
        detailsSummary: "DOB: 02-05-2026 • 09:15 AM (D.S.T.) • London, UK",
        formData: {},
      },
    ],
  },
];

const CartOrdersContext = createContext<CartOrdersContextValue>({
  cart: [],
  orders: DEMO_ORDERS,
  cartOpen: false,
  setCartOpen: () => {},
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  placeMockOrder: () => DEMO_ORDERS[0],
  findOrder: () => undefined,
});

export function CartOrdersProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<TrackedOrder[]>(DEMO_ORDERS);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("jbp_panchang_cart");
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedOrders = localStorage.getItem("jbp_panchang_orders");
      if (savedOrders) {
        const parsed: TrackedOrder[] = JSON.parse(savedOrders);
        // Ensure demo orders are always available for easy testing
        const merged = [...parsed];
        for (const demo of DEMO_ORDERS) {
          if (!merged.some((o) => o.orderId === demo.orderId)) {
            merged.push(demo);
          }
        }
        setOrders(merged);
      }
    } catch {}
  }, []);

  const persistCart = (next: CartItem[]) => {
    setCart(next);
    try {
      localStorage.setItem("jbp_panchang_cart", JSON.stringify(next));
    } catch {}
  };

  const persistOrders = (next: TrackedOrder[]) => {
    setOrders(next);
    try {
      localStorage.setItem("jbp_panchang_orders", JSON.stringify(next));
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

  const placeMockOrder = (customer: {
    name: string;
    email: string;
    phone: string;
    paymentMethod: string;
  }): TrackedOrder => {
    const rand = Math.floor(1100 + Math.random() * 8800);
    const totalInr = cart.reduce((sum, i) => sum + i.priceInr, 0);
    const newOrder: TrackedOrder = {
      orderId: `JBP-2083-${rand}`,
      createdAt: new Date().toISOString(),
      customerName: customer.name,
      email: customer.email,
      phone: customer.phone,
      paymentMethod: customer.paymentMethod,
      totalInr,
      status: "confirmed",
      estimatedDelivery: "3–5 Business Days (Digital PDF & Postal Dispatch)",
      items: [...cart],
    };
    persistOrders([newOrder, ...orders]);
    persistCart([]);
    return newOrder;
  };

  const findOrder = (orderId: string) => {
    const clean = orderId.trim().toUpperCase();
    return orders.find((o) => o.orderId.toUpperCase() === clean);
  };

  return (
    <CartOrdersContext.Provider
      value={{
        cart,
        orders,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        clearCart,
        placeMockOrder,
        findOrder,
      }}
    >
      {children}
    </CartOrdersContext.Provider>
  );
}

export function useCartOrders() {
  return useContext(CartOrdersContext);
}
