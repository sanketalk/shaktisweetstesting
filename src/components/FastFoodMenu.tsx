"use client";

import React, { useState } from "react";
import { Plus, Check, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  rating?: number;
  popular?: boolean;
}

interface MenuSection {
  id: string;
  title: string;
  featuredImage: string;
  featuredName: string;
  featuredDesc: string;
  items: MenuItem[];
}

export const FastFoodMenu: React.FC = () => {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState<string>("chaat");
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  const menuSections: MenuSection[] = [
    {
      id: "chaat",
      title: "Chaat Specials",
      featuredImage: "/raj_kachori.jpg",
      featuredName: "Royal Raj Kachori",
      featuredDesc: "A large crispy puffed hollow puri filled with boiled potatoes, sprouted lentils, yogurt, tangy tamarind chutney, and fresh mint chutney.",
      items: [
        { id: "papdi-chaat", name: "Dahi Papdi Chaat", description: "Crispy fried flour crackers topped with potatoes, chickpeas, whipped yogurt, and chutneys.", price: 120, rating: 4.8, popular: true },
        { id: "dahi-bada", name: "Dahi Bhalla / Bada", description: "Soft lentil dumplings soaked in creamy sweet yogurt, flavored with roasted cumin and spice powders.", price: 110, rating: 4.7 },
        { id: "dahi-kachori", name: "Dahi Kachori Chaat", description: "Crispy kachori crushed and layered with sweet yogurt, mint chutney, tamarind, and fine sev.", price: 110, rating: 4.6 },
        { id: "raj-kachori", name: "Raj Kachori Supreme", description: "The king of chaats, loaded with rich fillings, sprouts, pomegranate, yogurt, and crispy toppings.", price: 150, rating: 4.9, popular: true },
      ],
    },
    {
      id: "north-indian",
      title: "North Indian Favorites",
      featuredImage: "/chole_bhature.png",
      featuredName: "Special Chole Bhature",
      featuredDesc: "Fluffy, deep-fried leavened bread (Bhatura) served with spicy, rich Punjabi chickpea curry (Chole), onion salad, and sour mango pickle.",
      items: [
        { id: "chole-bhature", name: "Paneer Chole Bhature", description: "Our house special bhature filled with paneer, served with authentic rich spiced chickpea curry.", price: 180, rating: 4.9, popular: true },
        { id: "paneer-roll", name: "Kathia Paneer Roll", description: "Flaky paratha flatbread rolled with spiced paneer tikka, crunchy onions, and green herb sauce.", price: 140, rating: 4.7 },
      ],
    },
    {
      id: "south-indian",
      title: "South Indian Delights",
      featuredImage: "/masala_dosa.png",
      featuredName: "Classic Masala Dosa",
      featuredDesc: "Thin, crispy golden-brown crepe prepared from fermented rice-lentil batter, stuffed with spiced potato mash, served with sambar and chutneys.",
      items: [
        { id: "masala-dosa", name: "Classic Masala Dosa", description: "Crispy rice crepe filled with tempered mustard-chilli mashed potato mix.", price: 160, rating: 4.8 },
        { id: "plain-dosa", name: "Crispy Plain Dosa", description: "Golden simple dosa crepe, served hot with rich coconut chutney and sambar.", price: 130, rating: 4.5 },
        { id: "butter-masala-dosa", name: "Butter Masala Dosa", description: "Brushed generously with pure Amul butter, filled with delicious potato masala.", price: 180, rating: 4.9, popular: true },
        { id: "paneer-butter-masala-dosa", name: "Paneer Butter Masala Dosa", description: "Luxury dosa stuffed with paneer bhurji and cooked with aromatic butter.", price: 210, rating: 4.9 },
        { id: "coconut-masala-dosa", name: "Coconut Masala Dosa", description: "Infused with a rich paste of fresh coconut and traditional southern spices.", price: 170, rating: 4.7 },
        { id: "cheese-masala-dosa", name: "Cheese Masala Dosa", description: "Loaded with melted mozzarella and cheddar cheese over potato filling.", price: 190, rating: 4.8 },
        { id: "sambar-vada", name: "Crispy Sambar Vada", description: "Deep-fried savory lentil doughnuts soaked in steaming hot spiced lentil soup.", price: 110, rating: 4.7 },
        { id: "idli", name: "Steamed Rava Idli", description: "Soft, fluffy steamed rice cakes (2 pcs) served with local tomato and coconut chutneys.", price: 100, rating: 4.6 },
        { id: "butter-upma", name: "Butter Semolina Upma", description: "Savory semolina porridge cooked with pure butter, mustard, cashews, and curry leaves.", price: 90, rating: 4.5 },
      ],
    },
  ];

  const currentSection = menuSections.find((sec) => sec.id === activeTab) || menuSections[0];

  const handleQuickAdd = (item: MenuItem, image: string) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: image,
      type: "fastfood",
    });

    setAddedItems((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section id="fast-food" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-saffron tracking-[0.2em] uppercase">
            Savory Delicacies
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-cacao">
            Delicious Indian Fast Food
          </h2>
          <div className="w-16 h-1 bg-saffron mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-cacao-light leading-relaxed">
            Take a break from the sweetness with our freshly prepared, hygienic, and completely vegetarian street food classics.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center space-x-2 md:space-x-4 mb-12">
          {menuSections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveTab(sec.id)}
              className={`px-6 py-3 rounded-full text-xs md:text-sm font-bold transition-all duration-300 ${
                activeTab === sec.id
                  ? "bg-[#2C2520] dark:bg-white text-white dark:text-[#12100E] shadow-md scale-102"
                  : "bg-white dark:bg-cream text-cacao-light hover:bg-cream dark:hover:bg-[#2D2520] border border-cream"
              }`}
            >
              {sec.title}
            </button>
          ))}
        </div>

        {/* Tab Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Spotlight Featured Item */}
          <div className="lg:col-span-5 bg-white dark:bg-cream-light p-6 rounded-3xl border border-cream shadow-xs flex flex-col space-y-4">
            <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden bg-cream">
              <Image
                src={currentSection.featuredImage}
                alt={currentSection.featuredName}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute top-4 left-4 bg-saffron text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                Chef&apos;s Spotlight
              </div>
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-cacao">
                {currentSection.featuredName}
              </h3>
              <p className="text-xs text-cacao-light leading-relaxed mt-2 font-sans">
                {currentSection.featuredDesc}
              </p>
            </div>
          </div>

          {/* Menu Items List */}
          <div className="lg:col-span-7 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {currentSection.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-cream-light p-5 rounded-2xl border border-cream shadow-xs flex items-center justify-between hover:shadow-sm transition-all duration-300 group"
                  >
                    <div className="space-y-1.5 flex-1 pr-4">
                      <div className="flex items-center space-x-2">
                        <span className="font-serif text-base font-bold text-cacao group-hover:text-saffron transition-colors">
                          {item.name}
                        </span>
                        {item.popular && (
                          <span className="bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md">
                            Must Try
                          </span>
                        )}
                        <span className="flex items-center text-[10px] text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 mr-0.5" />
                          {item.rating}
                        </span>
                      </div>
                      <p className="text-xs text-cacao-light leading-relaxed font-sans line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center space-x-4 shrink-0">
                      <span className="font-serif text-base font-black text-cacao">
                        ₹{item.price}
                      </span>
                      
                      <button
                        onClick={() => handleQuickAdd(item, currentSection.featuredImage)}
                        className={`p-2.5 rounded-full border transition-all duration-300 flex items-center justify-center cursor-pointer ${
                          addedItems[item.id]
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : "bg-cream border-cream text-cacao hover:bg-saffron hover:border-saffron hover:text-white"
                        }`}
                        aria-label="Add item to cart"
                      >
                        {addedItems[item.id] ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
