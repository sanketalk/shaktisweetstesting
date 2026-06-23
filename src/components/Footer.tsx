"use client";

import React from "react";
import { Phone, MapPin, Mail, Clock, Heart } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2C2520] dark:bg-[#1A1613] text-[#FAF6EE] dark:text-cream pt-16 pb-8 border-t border-[#3D332B] dark:border-cream/10 relative overflow-hidden">
      {/* Background Saffron Splashes/Vibe */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pastel-pink/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Intro */}
          <div>
            <span className="font-serif text-3xl font-extrabold tracking-wide text-white block mb-2">
              Shakti Sweets
            </span>
            <span className="text-xs font-sans tracking-[0.2em] uppercase text-saffron font-bold block mb-4">
              Bhim Chawk • Midnapore
            </span>
            <p className="text-sm text-[#C4B7AC] dark:text-cacao-light leading-relaxed mb-6">
              Bringing Midnapore authentic Bengali sweets, pure ghee mithai, and mouth-watering Indian street food favorites since 2005.
            </p>
            <div className="inline-flex items-center space-x-2 bg-[#3D332B] dark:bg-[#12100E] px-3.5 py-1.5 rounded-full border border-[#4E4137] dark:border-cream/10">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold tracking-wider text-emerald-400">100% Pure Vegetarian</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-6 relative pb-2 border-b border-[#3D332B] dark:border-cream/10 inline-block">
              Explore Our Shop
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Signature Sweets", href: "#sweets" },
                { name: "Fast Food Menu", href: "#fast-food" },
                { name: "Secret Ingredients", href: "#secret" },
                { name: "Festive Gift Boxes", href: "#festival" },
                { name: "AI Recommendation Quiz", href: "#ai-quiz" },
                { name: "Frequently Asked Questions", href: "#faq" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#C4B7AC] dark:text-cacao-light hover:text-saffron transition-colors flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-saffron opacity-0 group-hover:opacity-100 transition-opacity mr-2" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-6 relative pb-2 border-b border-[#3D332B] dark:border-cream/10 inline-block">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-[#C4B7AC] dark:text-cacao-light">
                <MapPin className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                <span>Bhim Chawk, Jagannath Mandir Road, Midnapore, West Bengal - 721101</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-[#C4B7AC] dark:text-cacao-light">
                <Phone className="w-5 h-5 text-saffron shrink-0" />
                <a href="tel:+919609670003" className="hover:text-saffron transition-colors">
                  +91 96096 70003
                </a>
              </li>
              <li className="flex items-center space-x-3 text-sm text-[#C4B7AC] dark:text-cacao-light">
                <Mail className="w-5 h-5 text-saffron shrink-0" />
                <a href="mailto:order@shaktisweets.com" className="hover:text-saffron transition-colors">
                  order@shaktisweets.com
                </a>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-6 relative pb-2 border-b border-[#3D332B] dark:border-cream/10 inline-block">
              Business Hours
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-[#C4B7AC] dark:text-cacao-light">
                <Clock className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Monday - Sunday</p>
                  <p className="text-xs text-[#9E8E81] dark:text-cacao-light mt-0.5">7:00 AM - 10:30 PM</p>
                </div>
              </li>
              <li className="bg-[#3D332B] dark:bg-[#12100E] p-4 rounded-xl border border-[#4E4137] dark:border-cream/10">
                <p className="text-xs text-saffron font-bold uppercase tracking-wider mb-1">Takeaway & Delivery</p>
                <p className="text-xs text-[#C4B7AC] dark:text-cacao-light">Order fresh sweets and foods online. Quick takeaway prep & doorstep delivery in Midnapore.</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#3D332B] dark:border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9E8E81] dark:text-cacao-light">
          <p>© {new Date().getFullYear()} Shakti Sweets. All rights reserved.</p>
          <p className="flex items-center mt-4 sm:mt-0">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 mx-1" /> for Indian Sweet Lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};
