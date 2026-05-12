"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Toaster, toast } from "sonner";
import type { Product } from "@/data/products";

type CartItem = { product: Product; quantity: number };

type CartContextValue = {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  total: number;
  formatCurrency: (n: number) => string;
  checkout: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      if (typeof window === "undefined") return [];
      const raw = localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const subtotal = cart.reduce((s, it) => s + it.product.price * it.quantity, 0);
  const total = subtotal; // placeholder for taxes/shipping if needed

  const formatCurrency = (n: number) => `₦${n.toLocaleString()}`;

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { product, quantity }];
    });
    toast.success("Product added to bag");
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
    toast.success("Removed from bag");
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => prev.map((i) => i.product.id === productId ? { ...i, quantity } : i));
  };

  const clearCart = () => setCart([]);

  const checkout = async () => {
    const id = toast.loading("Starting checkout...");
    // Placeholder for payment gateway integration (Paystack / Flutterwave)
    await new Promise((res) => setTimeout(res, 1200));
    toast.success("Checkout placeholder — integrate gateway", { id });
    clearCart();
  };

  const value = useMemo(() => ({ cart, addToCart, removeFromCart, updateQuantity, clearCart, subtotal, total, formatCurrency, checkout }), [cart, subtotal, total]);

  return (
    <CartContext.Provider value={value}>
      <Toaster position="bottom-right" richColors />
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
};
