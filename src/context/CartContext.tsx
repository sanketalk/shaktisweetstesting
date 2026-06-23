"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  type: "sweet" | "fastfood" | "giftbox";
  details?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  loyaltyPoints: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  triggerCheckout: (customerName: string, phone: string, address: string, orderType: "Delivery" | "Takeaway") => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("shakti_sweets_cart");
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        setTimeout(() => {
          setCart(parsed);
        }, 0);
      } catch (e) {
        console.error("Error loading cart", e);
      }
    }
  }, []);

  // Save cart to localStorage when changed
  useEffect(() => {
    localStorage.setItem("shakti_sweets_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (newItem: Omit<CartItem, "quantity"> & { quantity?: number }) => {
    const quantityToAdd = newItem.quantity || 1;
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === newItem.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === newItem.id
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      }
      return [...prevCart, { ...newItem, quantity: quantityToAdd }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  
  // Rule: ₹10 spent = 1 point
  const loyaltyPoints = Math.floor(cartTotal / 10);

  const triggerCheckout = (
    customerName: string,
    phone: string,
    address: string,
    orderType: "Delivery" | "Takeaway"
  ) => {
    if (cart.length === 0) return;

    let message = `*Shakti Sweets New Order Request* 🌟\n`;
    message += `--------------------------------------\n`;
    message += `*Customer:* ${customerName}\n`;
    message += `*Phone:* ${phone}\n`;
    message += `*Address:* ${orderType === "Delivery" ? address : "Takeaway (Bhim Chawk Store)"}\n`;
    message += `*Type:* ${orderType}\n`;
    message += `--------------------------------------\n`;
    message += `*Items Ordered:*\n`;

    cart.forEach((item) => {
      message += `• ${item.quantity}x ${item.name} - ₹${item.price * item.quantity}\n`;
      if (item.details) {
        message += `  _(${item.details})_\n`;
      }
    });

    message += `--------------------------------------\n`;
    message += `*Subtotal:* ₹${cartTotal}\n`;
    message += `*Loyalty Points Earned:* ${loyaltyPoints} pts 🪙\n`;
    message += `--------------------------------------\n`;
    message += `Thank you for ordering with Shakti Sweets! Please confirm our order and prepare it.`;

    const encodedMessage = encodeURIComponent(message);
    // WhatsApp number for Shakti Sweets
    const whatsappNumber = "919609670003"; 
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;
    
    // Open in new tab
    window.open(whatsappUrl, "_blank");
    clearCart();
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        loyaltyPoints,
        isCartOpen,
        setIsCartOpen,
        triggerCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
