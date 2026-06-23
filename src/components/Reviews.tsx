"use client";

import React from "react";
import { Star, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  content: string;
  avatar: string;
  date: string;
}

export const Reviews: React.FC = () => {
  const reviews: Review[] = [
    {
      id: 1,
      name: "Sajad Ahmad",
      location: "Midnapore (Verified Customer)",
      rating: 5,
      content: "Shakti Sweets is an absolute institution at Bhim Chawk! Their hot Jalebis and Chole Bhature are out of this world. Ever since I was a kid, we've bought all our Diwali and wedding sweet boxes from here.",
      avatar: "S",
      date: "2 days ago",
    },
    {
      id: 2,
      name: "Dr. Ananya Roy",
      location: "Kolkata (Visitor to Midnapore)",
      rating: 5,
      content: "As a Bengali, I am very picky about my Rasgullas and Sandesh. I was pleasantly surprised to find extremely authentic, soft, spongy Rasgullas here in Midnapore! Truly matches the heritage recipes of Kolkata.",
      avatar: "A",
      date: "1 week ago",
    },
    {
      id: 3,
      name: "Vikram Malhotra",
      location: "Jammu (Verified Customer)",
      rating: 5,
      content: "Outstanding quality. We ordered 150 custom festival boxes for our corporate clients last winter. The packaging was royal gold, the sweets arrived fresh, and our clients were thrilled. Excellent communication.",
      avatar: "V",
      date: "3 weeks ago",
    },
  ];

  const stats = [
    { number: "20+", label: "Years of Heritage", sub: "Since 2005" },
    { number: "10,000+", label: "Happy Customers", sub: "Locals & Tourists" },
    { number: "100+", label: "Varieties of Sweets", sub: "Crafted Daily" },
  ];

  return (
    <section className="bg-cream py-24 relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-10 left-10 text-[#F1A13C]/10 font-serif text-9xl font-black pointer-events-none select-none">
        “
      </div>
      <div className="absolute bottom-10 right-10 text-[#F1A13C]/10 font-serif text-9xl font-black pointer-events-none select-none">
        ”
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Statistics Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-white dark:bg-cream-light p-8 rounded-3xl border border-cream shadow-xs text-center space-y-2 group hover:shadow-sm transition-all duration-300"
            >
              <p className="font-serif text-4xl sm:text-5xl font-black text-saffron group-hover:scale-105 transition-transform">
                {stat.number}
              </p>
              <h3 className="font-serif text-base font-bold text-cacao">{stat.label}</h3>
              <p className="text-xs text-cacao-light uppercase font-semibold tracking-wider">{stat.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-saffron tracking-[0.2em] uppercase block">
            Client Feedback
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-cacao">
            Loved by Sweet Connoisseurs
          </h2>
          <div className="w-16 h-1 bg-saffron mx-auto rounded-full" />
          
          {/* Average Rating Widget */}
          <div className="flex items-center justify-center space-x-2 pt-2">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="font-sans text-sm font-bold text-cacao">
              4.9 rating based on 2,500+ Google Reviews
            </span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white dark:bg-cream-light p-8 rounded-3xl border border-cream shadow-xs flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-1 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-sm text-cacao-light leading-relaxed font-sans italic">
                  &ldquo;{rev.content}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-cream pt-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-pastel-pink dark:bg-[#251B1D] text-saffron-dark font-sans font-bold flex items-center justify-center border border-cream shadow-inner">
                    {rev.avatar}
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-cacao">{rev.name}</h4>
                    <p className="text-[10px] text-cacao-light">{rev.location}</p>
                  </div>
                </div>
                
                <span className="text-[10px] text-cacao-light font-semibold flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 mr-1" />
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
