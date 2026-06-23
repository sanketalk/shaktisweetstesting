"use client";

import React, { useState, useEffect } from "react";
import { ShoppingBag, Menu, X, Sun, Moon } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar: React.FC = () => {
  const { setIsCartOpen, cartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Sweets", href: "#sweets" },
    { name: "Fast Food", href: "#fast-food" },
    { name: "Secret Ingredients", href: "#secret" },
    { name: "Festive Boxes", href: "#festival" },
    { name: "AI Matchmaker", href: "#ai-quiz" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-background/90 backdrop-blur-md shadow-sm border-b border-cream py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex flex-col">
              <span className="font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-cacao hover:text-saffron transition-colors">
                Shakti Sweets
              </span>
              <span className="text-[10px] sm:text-xs font-sans tracking-[0.2em] uppercase text-saffron font-semibold -mt-1 pl-0.5">
                Bhim Chawk • Midnapore
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-sm font-medium text-cacao-light hover:text-saffron transition-colors relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-saffron transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Theme Toggle, Cart & Mobile Toggle */}
            <div className="flex items-center space-x-4">
              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="p-2.5 rounded-full bg-white dark:bg-cream hover:bg-pastel-pink dark:hover:bg-[#251B1D] text-cacao hover:text-saffron transition-all duration-300 shadow-sm border border-cream group"
                  aria-label="Toggle Theme"
                >
                  {theme === "dark" ? (
                    <Sun className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
                  ) : (
                    <Moon className="w-5 h-5 group-hover:-rotate-12 transition-transform duration-300" />
                  )}
                </button>
              )}

              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-full bg-white dark:bg-cream hover:bg-pastel-pink dark:hover:bg-[#251B1D] text-cacao hover:text-saffron-dark transition-all duration-300 shadow-sm border border-cream group"
                aria-label="Open Cart"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 bg-saffron text-white text-[10px] font-bold w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-cream shadow-sm"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-full bg-white dark:bg-cream text-cacao border border-cream shadow-sm hover:bg-cream transition-colors"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-45 lg:hidden"
            />
            {/* Menu panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
              className="fixed inset-y-0 right-0 w-4/5 max-w-sm bg-background shadow-2xl border-l border-cream p-6 z-50 flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <span className="font-serif text-xl font-bold text-cacao">Shakti Sweets</span>
                    <p className="text-[10px] text-saffron tracking-wider font-semibold uppercase">Since 2005</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {mounted && (
                      <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full bg-cream text-cacao hover:bg-pastel-pink transition-colors"
                        aria-label="Toggle Theme"
                      >
                        {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                      </button>
                    )}
                    <button
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="p-2 rounded-full bg-cream text-cacao"
                      aria-label="Close Menu"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="font-sans text-lg font-medium text-cacao-light hover:text-saffron py-2 border-b border-dashed border-cream transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="border-t border-cream pt-6">
                <p className="text-xs text-cacao-light mb-2 font-semibold">Bhim Chawk, Jagannath Mandir Road, Midnapore</p>
                <p className="text-xs text-saffron-dark font-medium">Call: +91 96096 70003</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
