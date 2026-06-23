"use client";

import React, { useState } from "react";
import { Search, ShoppingCart, Filter } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface SweetProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "bengali" | "traditional" | "dryfruit";
  image: string;
}

export const SweetsCatalog: React.FC = () => {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedWeight, setSelectedWeight] = useState<Record<string, string>>({});

  const products: SweetProduct[] = [
    {
      id: "rasgulla",
      name: "Classic Rasgulla",
      description: "Soft, spongy, melt-in-the-mouth cottage cheese balls soaked in a delicate refined cardamom sugar syrup.",
      price: 360,
      category: "bengali",
      image: "/classic_rasgulla.jpg",
    },
    {
      id: "rajbhog",
      name: "Royal Rajbhog",
      description: "Larger traditional Bengali cottage cheese balls stuffed with almonds, pistachios, and infused with saffron syrup.",
      price: 450,
      category: "bengali",
      image: "/royal_rajbhog.jpg",
    },
    {
      id: "sandesh",
      name: "Nolen Gur Sandesh",
      description: "Authentic dry milk sweet prepared with premium date palm jaggery, boasting a rich fudge-like texture.",
      price: 520,
      category: "bengali",
      image: "/nolen_gur_sandesh.jpg",
    },
    {
      id: "cham-cham",
      name: "Malai Cham Cham",
      description: "Oval-shaped saffron sweets, boiled in syrup, stuffed with rich mawa/khoya, and coated with fine desiccated coconut.",
      price: 420,
      category: "bengali",
      image: "/malai_cham_cham.jpg",
    },
    {
      id: "rasmalai",
      name: "Saffron Rasmalai",
      description: "Flattened cottage cheese patties soaked in thickened, cardamom-infused sweet milk (rabri) and topped with pistachios.",
      price: 120, // per portion (2 pcs)
      category: "bengali",
      image: "/saffron_rasmalai.jpg",
    },
    {
      id: "kheer-kadam",
      name: "Kheer Kadam",
      description: "A unique sweet featuring a dry, grated khoya outer shell encasing a small syrupy Rasgulla core.",
      price: 480,
      category: "bengali",
      image: "/kheer_kadam.jpg",
    },
    {
      id: "kalakand",
      name: "Granular Kalakand",
      description: "Moist, slow-cooked solidified milk sweet characterized by its grainy texture, flavored with rose water.",
      price: 540,
      category: "traditional",
      image: "/granular_kalakand.jpg",
    },
    {
      id: "milk-cake",
      name: "Alwar Milk Cake",
      description: "Rich, dense, and granular caramelized milk fudge cooked with pure ghee and cardamom, boasting a dual-tone color.",
      price: 560,
      category: "traditional",
      image: "/alwar_milk_cake.jpg",
    },
    {
      id: "kaju-katli",
      name: "Premium Kaju Katli",
      description: "Sleek, diamond-cut cashew fudge made with premium grade cashew paste and sugar, finished with silver vark.",
      price: 800,
      category: "dryfruit",
      image: "/premium_kaju_katli.jpg",
    },
    {
      id: "motichoor-ladoo",
      name: "Motichoor Ladoo",
      description: "Fine gram flour pearls (boondi) fried in organic desi ghee, sweetened, and shaped into delicious golden spheres.",
      price: 380,
      category: "traditional",
      image: "/motichoor_ladoo.jpg",
    },
    {
      id: "gulab-jamun",
      name: "Shahi Gulab Jamun",
      description: "Deep-fried khoya dumplings soaked in warm rosewater and saffron sugar syrup. Soft and heavenly.",
      price: 360,
      category: "traditional",
      image: "/shahi_gulab_jamun.jpg",
    },
    {
      id: "dry-fruit-barfi",
      name: "Sugar-Free Dry Fruit Barfi",
      description: "Healthy luxury barfi packed with minced dates, dried figs, almonds, cashews, and pistachios. No added sugar.",
      price: 900,
      category: "dryfruit",
      image: "/festival_gift_box.png",
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: "all", label: "All Mithai" },
    { id: "bengali", label: "Bengali Specials" },
    { id: "traditional", label: "Traditional Mithai" },
    { id: "dryfruit", label: "Dry Fruit Premium" },
  ];

  const handleAddToCart = (product: SweetProduct, optionText: string, price: number) => {
    addToCart({
      id: `${product.id}-${optionText}`,
      name: `${product.name} (${optionText})`,
      price: price,
      image: product.image,
      type: "sweet",
    });
  };

  return (
    <section id="sweets" className="py-24 bg-cream-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <span className="text-xs font-bold text-saffron tracking-[0.2em] uppercase block">
              Signature Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-cacao">
              Signature Bengali Sweets
            </h2>
            <div className="w-16 h-1 bg-saffron rounded-full mx-auto md:mx-0" />
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search sweets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-cream text-cacao placeholder-[#9E8E81] dark:placeholder-[#A89F95] pl-10 pr-4 py-3 rounded-full border border-cream focus:border-saffron focus:outline-none shadow-xs transition-colors"
            />
            <Search className="w-4.5 h-4.5 text-cacao-light absolute left-4.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-10 pb-2 border-b border-cream">
          <div className="flex items-center text-cacao-light text-sm font-semibold mr-2">
            <Filter className="w-4 h-4 mr-1.5 text-saffron" />
            <span>Filter:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-saffron text-white shadow-xs"
                  : "bg-white dark:bg-cream text-cacao-light hover:bg-cream dark:hover:bg-cream-light border border-cream"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const isPortion = product.id === "rasmalai";
              const options = isPortion
                ? [
                    { label: "1 Port.", value: "1port", multiplier: 1, text: "1 Portion (2 pcs)" },
                    { label: "2 Port.", value: "2port", multiplier: 2, text: "2 Portions (4 pcs)" },
                    { label: "3 Port.", value: "3port", multiplier: 3, text: "3 Portions (6 pcs)" },
                  ]
                : [
                    { label: "250g", value: "250g", multiplier: 0.25, text: "250g" },
                    { label: "500g", value: "500g", multiplier: 0.5, text: "500g" },
                    { label: "1kg", value: "1kg", multiplier: 1, text: "1kg" },
                    { label: "2kg", value: "2kg", multiplier: 2, text: "2kg" },
                  ];

              const currentOptionValue = selectedWeight[product.id] || (isPortion ? "1port" : "1kg");
              const currentOption = options.find((opt) => opt.value === currentOptionValue) || options[isPortion ? 0 : 2];
              const adjustedPrice = Math.floor(product.price * currentOption.multiplier);

              return (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white dark:bg-cream-light rounded-3xl border border-cream overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group"
                >
                  {/* Product Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-cream shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-108 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 dark:bg-cream/90 backdrop-blur-xs px-3 py-1 rounded-full border border-cream/50 text-[10px] font-bold text-saffron-dark uppercase tracking-wider shadow-sm">
                      {product.category === "bengali"
                        ? "Bengali"
                        : product.category === "traditional"
                        ? "Mithai"
                        : "Dry Fruit"}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-serif text-lg font-bold text-cacao group-hover:text-saffron transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-cacao-light leading-relaxed line-clamp-2 font-sans">
                        {product.description}
                      </p>
                    </div>

                    {/* Quantity Selector Pills */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-[#9E8E81] dark:text-[#A89F95] uppercase tracking-wider block">
                        Select Quantity:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {options.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() =>
                              setSelectedWeight((prev) => ({ ...prev, [product.id]: opt.value }))
                            }
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                              currentOptionValue === opt.value
                                ? "bg-saffron text-white shadow-xs"
                                : "bg-cream text-cacao-light hover:bg-[#FAF6EE] dark:hover:bg-[#2D2520]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <div>
                        <span className="text-xs text-[#9E8E81] dark:text-[#A89F95] block">Price</span>
                        <span className="font-serif text-lg font-black text-cacao">
                          ₹{adjustedPrice}
                        </span>
                      </div>

                      <button
                        onClick={() => handleAddToCart(product, currentOption.text, adjustedPrice)}
                        className="bg-cream hover:bg-saffron text-cacao hover:text-white p-3 rounded-full transition-all duration-300 shadow-inner group-hover:scale-105 cursor-pointer"
                        aria-label="Add to cart"
                      >
                        <ShoppingCart className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white dark:bg-cream-light rounded-3xl border border-dashed border-cream max-w-md mx-auto">
            <p className="text-sm font-semibold text-cacao-light">No sweets found matching your search.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="mt-4 text-xs font-bold text-saffron hover:underline block mx-auto cursor-pointer"
            >
              Clear filters & search
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

