"use client";

import React from "react";
import Image from "next/image";
import { Search } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  aspect: string; // for Pinterest-style sizing
}

export const Gallery: React.FC = () => {
  const items: GalleryItem[] = [
    {
      id: 1,
      title: "Luxury Sandesh Platter",
      category: "Bengali Sweets",
      image: "/hero_sweets_plate.png",
      aspect: "aspect-[4/3]",
    },
    {
      id: 2,
      title: "Fresh Bhatura Frying",
      category: "Preparation",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=500",
      aspect: "aspect-[3/4]",
    },
    {
      id: 3,
      title: "Golden Saffron Rajbhog",
      category: "Bengali Sweets",
      image: "/ingredient_centerpiece.png",
      aspect: "aspect-square",
    },
    {
      id: 4,
      title: "Boutique Gift Packaging",
      category: "Festival Boxes",
      image: "/festival_gift_box.png",
      aspect: "aspect-[4/5]",
    },
    {
      id: 5,
      title: "Crispy Masala Dosa Grill",
      category: "Fast Food",
      image: "/masala_dosa.png",
      aspect: "aspect-[4/3]",
    },
    {
      id: 6,
      title: "Our Midnapore Store Interior",
      category: "Boutique Front",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=500",
      aspect: "aspect-[3/4]",
    },
    {
      id: 7,
      title: "Piping Hot Chole Bhature Platter",
      category: "Fast Food",
      image: "/chole_bhature.png",
      aspect: "aspect-square",
    },
    {
      id: 8,
      title: "Rakhi Festival Sweet Mix",
      category: "Celebrations",
      image: "https://images.unsplash.com/photo-1541014711122-4502bd18b09b?auto=format&fit=crop&q=80&w=500",
      aspect: "aspect-[4/3]",
    },
  ];

  return (
    <section className="py-24 bg-cream-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-saffron tracking-[0.2em] uppercase block">
            Visual Experience
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-cacao">
            Moments at Shakti Sweets
          </h2>
          <div className="w-16 h-1 bg-saffron mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-cacao-light leading-relaxed">
            Take a visual tour through our daily sweets preparation, the busy kitchen making hot dosas, and the elegant festival packaging crafted in Midnapore.
          </p>
        </div>

        {/* Pinterest-Grid Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {items.map((item) => (
            <div
              key={item.id}
              className={`break-inside-avoid bg-white dark:bg-cream rounded-3xl border border-cream overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-300 relative group cursor-pointer ${item.aspect}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              
              {/* Dark Overlay on Hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                <span className="text-saffron text-[10px] font-bold uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="font-serif text-base font-bold text-white mt-1">
                  {item.title}
                </h3>
                
                {/* Expand icon */}
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-xs p-2 rounded-full text-white scale-75 group-hover:scale-100 transition-transform">
                  <Search className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
