"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#FCFBF7] via-[#FFF0F2] to-[#FAF6EE] dark:from-[#12100E] dark:via-[#201518] dark:to-[#1A1613] pt-32 pb-24 md:pt-40 md:pb-36 overflow-hidden">
      {/* Decorative floating items (Using absolute positions and custom float animations) */}
      <div className="absolute top-1/4 left-10 w-12 h-12 bg-white dark:bg-cream rounded-full flex items-center justify-center shadow-md dark:shadow-black/50 animate-float-1 pointer-events-none z-10">
        <span className="text-xl">🥛</span>
      </div>
      <div className="absolute top-1/3 right-12 w-10 h-10 bg-[#FCFBF7] dark:bg-cream rounded-full flex items-center justify-center shadow-md dark:shadow-black/50 animate-float-2 pointer-events-none z-10">
        <span className="text-sm">🌰</span> {/* Almond */}
      </div>
      <div className="absolute bottom-1/4 left-1/3 w-8 h-8 bg-white dark:bg-cream rounded-full flex items-center justify-center shadow-md dark:shadow-black/50 animate-float-3 pointer-events-none z-10">
        <span className="text-xs">🍂</span> {/* Saffron card leaf */}
      </div>
      <div className="absolute bottom-1/3 right-1/4 w-12 h-12 bg-white dark:bg-cream rounded-full flex items-center justify-center shadow-md dark:shadow-black/50 animate-float-4 pointer-events-none z-10">
        <span className="text-lg">✨</span>
      </div>

      {/* Floating saffron strands and nuts drawn as colored SVGs */}
      <svg className="absolute top-20 left-1/4 w-12 h-12 text-saffron/30 animate-float-2 pointer-events-none hidden md:block" viewBox="0 0 100 100">
        <path d="M10,90 Q40,50 80,90 Q90,30 95,10" fill="none" stroke="currentColor" strokeWidth="4" />
      </svg>
      <svg className="absolute bottom-40 right-20 w-16 h-16 text-saffron/20 animate-float-1 pointer-events-none hidden md:block" viewBox="0 0 100 100">
        <path d="M10,10 Q50,40 10,80 Q90,70 95,90" fill="none" stroke="currentColor" strokeWidth="5" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-white dark:bg-cream px-4 py-2 rounded-full border border-cream shadow-xs"
            >
              <Sparkles className="w-4.5 h-4.5 text-saffron" />
              <span className="text-xs font-bold text-saffron-dark tracking-wider uppercase">
                Midnapore&apos;s Favorite Sweet Shop Since 2005
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-cacao leading-tight"
            >
              Authentic Bengali Sweets <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron to-saffron-dark">
                Crafted with Tradition
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-base sm:text-lg text-cacao-light max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
            >
              From freshly made Rasgullas and Sandesh to delicious Indian street food favorites, Shakti Sweets brings generations of flavor to every bite.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#sweets"
                className="w-full sm:w-auto bg-saffron hover:bg-saffron-dark text-white font-bold py-4 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>Explore Sweets</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#fast-food"
                className="w-full sm:w-auto bg-white dark:bg-cream hover:bg-cream dark:hover:bg-[#2D2520] text-cacao font-bold py-4 px-8 rounded-full border border-cream shadow-xs hover:shadow-sm transition-all duration-300 flex items-center justify-center cursor-pointer"
              >
                Order Fast Food
              </a>
            </motion.div>
          </div>

          {/* Hero image showcase */}
          <div className="lg:col-span-6 relative flex justify-center">
            {/* Main Image Wrapper */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="relative w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] md:w-[480px] md:h-[480px] flex items-center justify-center"
            >
              {/* Golden luxury outer ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-saffron to-pastel-pink rounded-full opacity-20 blur-md scale-105 animate-pulse" />
              <div className="absolute inset-4 rounded-full border-4 border-dashed border-saffron/30 animate-spin duration-40000" />
              
              {/* Rounded image mask */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-8 border-white dark:border-[#1A1613] shadow-2xl bg-cream">
                <Image
                  src="/hero_sweets_plate.png"
                  alt="Luxury Platter of Bengali Sweets"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 280px, 420px"
                />
              </div>

              {/* Floating badges around the plate */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute top-20 left-4 bg-white dark:bg-cream p-3 rounded-2xl shadow-lg border border-cream flex items-center space-x-2"
              >
                <span className="text-xl">✨</span>
                <div>
                  <p className="text-[10px] font-bold text-saffron uppercase">Jalebis</p>
                  <p className="text-[9px] text-cacao-light font-semibold">Crispy & Hot</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute bottom-24 right-4 bg-white dark:bg-cream p-3 rounded-2xl shadow-lg border border-cream flex items-center space-x-2"
              >
                <span className="text-xl">🍬</span>
                <div>
                  <p className="text-[10px] font-bold text-cacao uppercase">Rasgulla</p>
                  <p className="text-[9px] text-saffron-dark font-bold">100% Spongy</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Cream drip design at bottom */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-30">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[60px] md:h-[80px] text-cream"
          fill="currentColor"
        >
          <path d="M0,0 C150,90 350,120 500,80 C650,40 850,110 1000,90 C1150,70 1200,30 1200,30 L1200,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
};
