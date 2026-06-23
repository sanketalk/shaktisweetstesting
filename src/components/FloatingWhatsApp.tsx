"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hello Shakti Sweets! I'd like to ask about today's fresh menu and sweet availability.");
    window.open(`https://api.whatsapp.com/send?phone=919609670003&text=${message}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-2 pointer-events-none">
      {/* Welcome Banner */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white dark:bg-cream-light p-3 rounded-2xl shadow-lg border border-cream max-w-[240px] pointer-events-auto flex items-start space-x-2 relative"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-1.5 right-1.5 p-0.5 rounded-full hover:bg-cream text-cacao-light hover:text-cacao transition-colors"
              aria-label="Close notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="text-xl shrink-0 mt-0.5">👋</div>
            <div className="pr-3">
              <p className="text-[11px] font-bold text-saffron uppercase tracking-wide">Shakti Sweets</p>
              <p className="text-xs text-cacao-light mt-0.5 leading-relaxed">
                Order directly on WhatsApp for fresh sweet delivery!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={handleWhatsAppClick}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto p-4 rounded-full bg-emerald-500 text-white shadow-xl hover:bg-emerald-600 transition-colors flex items-center justify-center cursor-pointer animate-bounce duration-1000"
        aria-label="Contact via WhatsApp"
      >
        <MessageCircle className="w-6.5 h-6.5 fill-white text-emerald-500" />
      </motion.button>
    </div>
  );
};
