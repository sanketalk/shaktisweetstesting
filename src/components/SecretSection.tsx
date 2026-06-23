"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Info, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface IngredientHotspot {
  id: string;
  name: string;
  desc: string;
  x: string; // absolute position horizontal %
  y: string; // absolute position vertical %
  details: string;
}

export const SecretSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);

  const hotspots: IngredientHotspot[] = [
    {
      id: "milk",
      name: "Farm-Fresh Milk",
      desc: "Thick, full-cream local cow milk.",
      details: "Sourced fresh every morning from local dairy farms in Midnapore. It is slow-boiled to create the moist chenna and granular khoya base for our sweets.",
      x: "15%",
      y: "25%",
    },
    {
      id: "ghee",
      name: "Pure Desi Ghee",
      desc: "Clarified butter churned traditionally.",
      details: "Ghee is the soul of Indian sweets. We use pure, unadulterated desi ghee that delivers that iconic rich aroma and melts in your mouth.",
      x: "12%",
      y: "65%",
    },
    {
      id: "saffron",
      name: "Kashmiri Saffron",
      desc: "Premium grade handpicked Mongra saffron.",
      details: "Sourced directly from Pampore (the saffron fields of Kashmir). We steep saffron strands in warm milk to infuse natural royal gold color and exquisite aroma.",
      x: "48%",
      y: "15%",
    },
    {
      id: "cardamom",
      name: "Green Cardamom",
      desc: "Aromatic green Elaichi powder.",
      details: "Freshly ground green cardamoms from Kerala, providing a sweet, herbal, and refreshing top note that balances rich milk flavors.",
      x: "82%",
      y: "28%",
    },
    {
      id: "pistachio",
      name: "Premium Pistachios",
      desc: "Finely sliced emerald pistachios.",
      details: "Crunchy green pistachios used as a delicious luxury garnish for our Rasmalai, Cham Cham, and dry fruit barfi.",
      x: "85%",
      y: "70%",
    },
    {
      id: "almond",
      name: "Kashmiri Badam",
      desc: "Rich almond paste & slivers.",
      details: "Local sweet almonds ground into a rich paste or slivered, adding a nutty depth, rich body texture, and nutrition to our premium sweets.",
      x: "50%",
      y: "85%",
    },
  ];

  return (
    <section id="secret" className="py-24 bg-cream-light relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-cream to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-saffron tracking-[0.2em] uppercase block">
            Craftsmanship & Sourcing
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-cacao">
            The Secret of Our Sweets
          </h2>
          <div className="w-16 h-1 bg-saffron mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-cacao-light leading-relaxed">
            What makes a sweet plate from Shakti Sweets memorable? It is the purity of the basic ingredients. Hover or tap the hotspots below to discover.
          </p>
        </div>

        {/* Centerpiece Showcase */}
        <div className="relative max-w-4xl mx-auto flex items-center justify-center">
          
          {/* Main Showcase Image Frame */}
          <div className="relative w-full aspect-square max-w-[550px] rounded-full overflow-hidden border-12 border-white dark:border-[#1A1613] shadow-2xl bg-cream">
            <Image
              src="/ingredient_centerpiece.png"
              alt="Secret Ingredients Centerpiece"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 600px"
            />
            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-black/5" />
          </div>

          {/* Interactive Hotspots */}
          {hotspots.map((spot) => {
            const isActive = activeId === spot.id;
            return (
              <div
                key={spot.id}
                className="absolute z-20"
                style={{ top: spot.y, left: spot.x }}
              >
                {/* Ping Marker */}
                <button
                  onMouseEnter={() => setActiveId(spot.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onClick={() => setActiveId(isActive ? null : spot.id)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-all duration-300 relative ${
                    isActive
                      ? "bg-saffron text-white scale-120"
                      : "bg-white dark:bg-cream text-saffron hover:bg-saffron hover:text-white"
                  }`}
                  aria-label={`View info for ${spot.name}`}
                >
                  <Info className="w-4.5 h-4.5" />
                  {/* Ripple Effect */}
                  <span className="absolute inset-0 rounded-full border-2 border-saffron/40 animate-ping opacity-60 pointer-events-none" />
                </button>

                {/* Info Tooltip */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 10 }}
                      className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 bg-white dark:bg-cream-light p-4 rounded-2xl shadow-xl border border-cream text-center z-30 pointer-events-none"
                    >
                      {/* Triangle Pointer */}
                      <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-cream-light rotate-45 border-r border-b border-cream" />
                      
                      <div className="flex items-center justify-center space-x-1.5 text-saffron mb-1">
                        <Sparkles className="w-4 h-4" />
                        <h4 className="font-serif text-sm font-bold text-cacao">{spot.name}</h4>
                      </div>
                      <p className="text-[10px] font-semibold text-saffron-dark uppercase tracking-wider">{spot.desc}</p>
                      <p className="text-xs text-cacao-light leading-relaxed mt-1.5 font-sans">{spot.details}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};
