"use client";

import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Do you offer home delivery in Midnapore?",
      answer: "Yes, we offer local home delivery across Midnapore, including Bhim Chawk, Dharma, Station Road, Jagannath Mandir Road, and nearby areas. Delivery is free for orders above ₹500. For orders below ₹500, a small local rider fee is charged.",
    },
    {
      question: "Can I place bulk orders for weddings and events?",
      answer: "Absolutely! We specialize in catering large quantities for weddings, family gatherings, and corporate events. We request you to place bulk orders at least 24 to 48 hours in advance so we can ensure everything is prepared fresh and packaged beautifully.",
    },
    {
      question: "Are your sweets made fresh every day?",
      answer: "Yes, 100%. Quality and hygiene are our highest priorities. All our signature Bengali sweets (like Rasgullas and Sandesh) and savory fast food items are prepared fresh every single morning using premium ingredients under strict sanitary conditions.",
    },
    {
      question: "Do you offer custom festival gift boxes?",
      answer: "Yes! We offer premium, custom-branded gift packaging for festivals like Diwali, Eid, Raksha Bandhan, and wedding events. You can select box sizes (500g, 1kg, 2kg) and customize the exact assortment of sweets using our Custom Box Builder above.",
    },
    {
      question: "What is the shelf life of your sweets?",
      answer: "Since our sweets are completely natural and contain no added chemical preservatives, shelf life varies. Syrupy Bengali sweets (Rasgulla, Rasmalai) are best consumed within 1-2 days and must be refrigerated. Dry fruit barfis and ghee-based laddoos can last up to 7-10 days in cool dry storage.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-saffron tracking-[0.2em] uppercase block">
            Common Inquiries
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-cacao">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-saffron mx-auto rounded-full" />
        </div>

        {/* Accordions List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white dark:bg-cream-light rounded-2xl border border-cream overflow-hidden shadow-xs hover:shadow-sm transition-shadow duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between space-x-4 cursor-pointer text-cacao"
                >
                  <div className="flex items-center space-x-3">
                    <HelpCircle className="w-5 h-5 text-saffron shrink-0" />
                    <span className="font-serif text-base font-bold leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className="p-1 rounded-full bg-cream shrink-0 text-cacao">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-cream/50">
                        <p className="text-xs sm:text-sm text-cacao-light leading-relaxed font-sans">
                          {faq.answer}
                        </p>
                      </div>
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
