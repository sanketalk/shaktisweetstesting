"use client";

import React from "react";
import { Sparkles, Heart, ShieldCheck, Truck } from "lucide-react";
import { motion } from "framer-motion";

export const WhyChoose: React.FC = () => {
  const cards = [
    {
      icon: <Sparkles className="w-6 h-6 text-saffron" />,
      title: "Freshly Made Daily",
      desc: "Prepared fresh every morning with traditional techniques to preserve crispness, moisture, and original flavors.",
      bg: "bg-[#FFF0F2]/60 dark:bg-rose-950/30",
      border: "border-rose-100 dark:border-rose-900/40",
    },
    {
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      title: "Authentic Bengali Recipes",
      desc: "Our specialty sweets are crafted by heritage chefs using traditional recipes passed down through generations.",
      bg: "bg-[#FAF6EE]/60 dark:bg-amber-950/30",
      border: "border-amber-100 dark:border-amber-900/40",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      title: "Premium Ingredients",
      desc: "We use only pure organic ghee, farm-fresh thick milk, saffron, and premium imported dry fruits. Zero adulterants.",
      bg: "bg-emerald-50/40 dark:bg-emerald-950/20",
      border: "border-emerald-100 dark:border-emerald-900/40",
    },
    {
      icon: <Truck className="w-6 h-6 text-indigo-500" />,
      title: "Fast Local Delivery",
      desc: "Quick takeaway packaging and hot doorstep delivery in Midnapore to enjoy fresh street foods and warm Jalebis.",
      bg: "bg-indigo-50/40 dark:bg-indigo-950/20",
      border: "border-indigo-100 dark:border-indigo-900/40",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, type: "spring" } },
  } as const;

  return (
    <section className="bg-cream py-20 relative">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(var(--color-cream)_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-saffron tracking-[0.2em] uppercase">
            Our Quality Standards
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-cacao">
            Why Sweet Lovers Choose Us
          </h2>
          <div className="w-16 h-1 bg-saffron mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-cacao-light leading-relaxed">
            Since 2005, we have held our values high—combining local Midnapore freshness with traditional Bengali sweet crafting secrets.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className={`bg-white dark:bg-cream-light rounded-3xl p-8 border ${card.border} dark:border-cream shadow-xs hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-4 relative overflow-hidden group`}
            >
              <div className={`p-4 rounded-2xl ${card.bg} group-hover:scale-115 transition-transform duration-300 shadow-inner`}>
                {card.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-cacao">
                {card.title}
              </h3>
              <p className="text-sm text-cacao-light leading-relaxed font-sans flex-1">
                {card.desc}
              </p>
              
              {/* Bottom decorative bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-saffron to-saffron-dark transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
