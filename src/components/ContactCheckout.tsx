"use client";

import React, { useState } from "react";
import { Phone, MapPin, Clock, MessageSquare, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

export const ContactCheckout: React.FC = () => {
  const { cart, cartTotal, loyaltyPoints, triggerCheckout } = useCart();
  
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [orderType, setOrderType] = useState<"Delivery" | "Takeaway">("Delivery");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerName || !phone) {
      alert("Please fill in your Name and Contact Phone Number.");
      return;
    }
    if (orderType === "Delivery" && !address) {
      alert("Please provide a delivery address.");
      return;
    }

    setIsSubmitting(true);
    triggerCheckout(customerName, phone, address, orderType);
    
    // reset form
    setCustomerName("");
    setPhone("");
    setAddress("");
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 bg-cream-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact info & Google Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-saffron tracking-[0.2em] uppercase block">
                Find Our Shop
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-cacao">
                Contact & Location
              </h2>
              <div className="w-16 h-1 bg-saffron rounded-full" />
              <p className="text-sm text-cacao-light leading-relaxed">
                Stop by our Bhim Chawk shop to enjoy piping hot Jalebis, or write to us for large catering quotes.
              </p>
            </div>

            {/* Quick Cards */}
            <div className="space-y-4">
              <div className="flex items-start space-x-4 bg-white dark:bg-cream p-4.5 rounded-2xl border border-cream shadow-xs">
                <MapPin className="w-6 h-6 text-saffron shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm font-bold text-cacao">Store Address</h4>
                  <p className="text-xs text-cacao-light mt-1 leading-relaxed">
                    Bhim Chawk, Jagannath Mandir Road, Midnapore, West Bengal 721101
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start space-x-4 bg-white dark:bg-cream p-4.5 rounded-2xl border border-cream shadow-xs">
                  <Phone className="w-6 h-6 text-saffron shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-sm font-bold text-cacao">Call Us</h4>
                    <p className="text-xs text-cacao-light mt-1 leading-relaxed font-sans">
                      +91 96096 70003
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 bg-white dark:bg-cream p-4.5 rounded-2xl border border-cream shadow-xs">
                  <Clock className="w-6 h-6 text-saffron shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-sm font-bold text-cacao">Hours</h4>
                    <p className="text-xs text-cacao-light mt-1 leading-relaxed">
                      Mon - Sun <br />
                      7:00 AM - 10:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Iframe */}
            <div className="h-64 sm:h-80 w-full rounded-3xl overflow-hidden border-4 border-white dark:border-[#1A1613] shadow-md relative bg-cream">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.026367503957!2d87.32325981426462!3d22.4136032!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d5b67392fd767%3A0xfad3e00958acdad9!2sShakti%20sweets!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Shakti Sweets Midnapore Location Map"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Checkout & Order Form */}
          <div id="whatsapp-checkout" className="lg:col-span-7 bg-white dark:bg-cream p-6 sm:p-10 rounded-3xl border border-cream shadow-lg">
            
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-3 bg-pastel-pink dark:bg-[#251B1D] rounded-2xl text-saffron">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-cacao">WhatsApp Checkout</h3>
                <p className="text-xs text-cacao-light mt-0.5">Complete your details to submit your basket order</p>
              </div>
            </div>

            {cart.length === 0 ? (
              // Empty cart prompt
              <div className="py-16 text-center space-y-4">
                <p className="text-sm font-semibold text-cacao-light max-w-sm mx-auto leading-relaxed">
                  Your shopping basket is currently empty. Scroll up to browse our signature sweets or hot fast foods and add them to basket.
                </p>
                <a
                  href="#sweets"
                  className="inline-block bg-cream hover:bg-saffron text-cacao hover:text-white font-sans text-xs font-bold px-6 py-3 rounded-full transition-colors border border-cream cursor-pointer"
                >
                  Browse Signature Sweets
                </a>
              </div>
            ) : (
              // Checkout form
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Cart summary preview inside form */}
                <div className="bg-cream/50 dark:bg-cream-light/50 border border-cream rounded-2xl p-5 space-y-3">
                  <p className="text-xs font-bold text-cacao uppercase tracking-wider">Order Summary</p>
                  
                  <div className="max-h-36 overflow-y-auto space-y-2 pr-2">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-xs text-cacao-light">
                        <span className="font-medium">
                          {item.quantity}x {item.name}
                        </span>
                        <span className="font-bold text-cacao">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-cream pt-3 flex items-center justify-between text-cacao">
                    <span className="text-xs font-medium">Subtotal</span>
                    <span className="font-serif text-base font-black">₹{cartTotal}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-saffron-dark font-bold">
                    <span>Loyalty Points to Earn</span>
                    <span>+{loyaltyPoints} pts 🪙</span>
                  </div>
                </div>

                {/* Form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="client-name" className="text-xs font-bold text-cacao uppercase tracking-wider block">
                      Your Name *
                    </label>
                    <div className="relative">
                      <input
                        id="client-name"
                        type="text"
                        placeholder="e.g. John Doe"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                        className="w-full bg-[#FCFBF7] dark:bg-cream-light text-cacao placeholder-[#9E8E81] dark:placeholder-[#A89F95] border border-cream focus:border-saffron focus:outline-none pl-10 pr-4 py-3 rounded-xl text-xs font-semibold shadow-xs"
                      />
                      <User className="w-4 h-4 text-[#9E8E81] dark:text-[#A89F95] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="client-phone" className="text-xs font-bold text-cacao uppercase tracking-wider block">
                      Phone Number (WhatsApp) *
                    </label>
                    <div className="relative">
                      <input
                        id="client-phone"
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full bg-[#FCFBF7] dark:bg-cream-light text-cacao placeholder-[#9E8E81] dark:placeholder-[#A89F95] border border-cream focus:border-saffron focus:outline-none pl-10 pr-4 py-3 rounded-xl text-xs font-semibold shadow-xs"
                      />
                      <Phone className="w-4 h-4 text-[#9E8E81] dark:text-[#A89F95] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                </div>

                {/* Order Type Selector */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-cacao uppercase tracking-wider block">
                    Fulfilment Type
                  </span>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setOrderType("Delivery")}
                      className={`py-3.5 rounded-xl border text-center font-sans font-bold text-xs cursor-pointer transition-all ${
                        orderType === "Delivery"
                          ? "bg-[#2C2520] dark:bg-white border-[#2C2520] dark:border-white text-white dark:text-[#12100E]"
                          : "bg-[#FCFBF7] dark:bg-cream-light border border-cream text-cacao-light hover:bg-cream"
                      }`}
                    >
                      Doorstep Delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType("Takeaway")}
                      className={`py-3.5 rounded-xl border text-center font-sans font-bold text-xs cursor-pointer transition-all ${
                        orderType === "Takeaway"
                          ? "bg-[#2C2520] dark:bg-white border-[#2C2520] dark:border-white text-white dark:text-[#12100E]"
                          : "bg-[#FCFBF7] dark:bg-cream-light border border-cream text-cacao-light hover:bg-cream"
                      }`}
                    >
                      Store Takeaway
                    </button>
                  </div>
                </div>

                {/* Address Field (Conditional) */}
                {orderType === "Delivery" && (
                  <div className="space-y-2">
                    <label htmlFor="client-address" className="text-xs font-bold text-cacao uppercase tracking-wider block">
                      Delivery Address in Midnapore *
                    </label>
                    <textarea
                      id="client-address"
                      placeholder="e.g. House No 12, Bhim Chawk, Midnapore"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required={orderType === "Delivery"}
                      className="w-full bg-[#FCFBF7] dark:bg-cream-light text-cacao placeholder-[#9E8E81] dark:placeholder-[#A89F95] border border-cream focus:border-saffron focus:outline-none rounded-xl p-4.5 text-xs font-semibold leading-relaxed shadow-xs min-h-[90px]"
                    />
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-sans font-bold py-4 px-6 rounded-full flex items-center justify-center space-x-2 transition-all duration-300 shadow-md cursor-pointer group"
                >
                  <MessageSquare className="w-5 h-5 fill-white text-emerald-500 group-hover:scale-105 transition-transform" />
                  <span>{isSubmitting ? "Opening WhatsApp..." : "Send Order to WhatsApp"}</span>
                </button>

                <p className="text-[10px] text-cacao-light text-center leading-relaxed font-sans">
                  By clicking, your web browser will open a direct WhatsApp chat window with Shakti Sweets support. You can review your cart message before hitting send. Order confirmation and payments are finalized inside the chat.
                </p>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
