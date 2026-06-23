"use client";

import React, { useState } from "react";
import { Sparkles, RefreshCw, ShoppingCart, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import confetti from "canvas-confetti";

interface Question {
  id: string;
  questionText: string;
  options: { label: string; value: string; emoji: string }[];
}

interface RecommendedSweet {
  id: string;
  name: string;
  desc: string;
  price: number;
  image: string;
  tagline: string;
}

export const RecommendationWizard: React.FC = () => {
  const { addToCart } = useCart();
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [recommendation, setRecommendation] = useState<RecommendedSweet | null>(null);

  const questions: Question[] = [
    {
      id: "flavor",
      questionText: "What flavor profile matches your craving right now?",
      options: [
        { label: "Syrupy & Spongy", value: "syrupy", emoji: "🍯" },
        { label: "Creamy & Milky", value: "creamy", emoji: "🥛" },
        { label: "Rich & Nutty", value: "nutty", emoji: "🌰" },
      ],
    },
    {
      id: "sweetness",
      questionText: "What level of sweetness do you prefer?",
      options: [
        { label: "Mild & Delicate", value: "mild", emoji: "🌸" },
        { label: "Medium Sweetness", value: "medium", emoji: "✨" },
        { label: "Rich & Sweet", value: "rich", emoji: "👑" },
      ],
    },
    {
      id: "occasion",
      questionText: "What is the occasion for these sweets?",
      options: [
        { label: "Self-Indulgence / Dessert", value: "self", emoji: "🏡" },
        { label: "Festival / Festive Gifting", value: "gifting", emoji: "🎁" },
        { label: "Tea-Time Snack", value: "tea", emoji: "☕" },
      ],
    },
  ];

  const handleSelectOption = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      calculateRecommendation({ ...answers, [questionId]: value });
    }
  };

  const calculateRecommendation = (finalAnswers: Record<string, string>) => {
    const f = finalAnswers.flavor;
    const s = finalAnswers.sweetness;
    const o = finalAnswers.occasion;

    let result: RecommendedSweet;

    // Simple matching rules
    if (f === "syrupy") {
      if (s === "mild") {
        result = {
          id: "rasmalai",
          name: "Saffron Rasmalai",
          desc: "Flattened cottage cheese patties soaked in cold cardamom-infused sweet milk (rabri) and garnished with pistachios. Soft, delicate, and mild.",
          price: 120,
          image: "/saffron_rasmalai.jpg",
          tagline: "The perfect creamy, lightly sweetened Bengali delicacy.",
        };
      } else if (s === "medium" || o === "self") {
        result = {
          id: "rasgulla",
          name: "Spongy Rasgulla",
          desc: "Fresh, hot cottage cheese balls boiled in sugar syrup. The ultimate juicy, spongy traditional Bengali classic.",
          price: 360,
          image: "/classic_rasgulla.jpg",
          tagline: "Juicy, soft, and classic—nothing beats our daily fresh Rasgullas.",
        };
      } else {
        result = {
          id: "rajbhog",
          name: "Royal Rajbhog",
          desc: "A rich, large golden Rasgulla stuffed with cashews and almonds, infused with authentic Kashmiri saffron syrup.",
          price: 450,
          image: "/royal_rajbhog.jpg",
          tagline: "A royal sweet for special celebrations and premium tastes.",
        };
      }
    } else if (f === "creamy") {
      if (s === "mild") {
        result = {
          id: "sandesh",
          name: "Nolen Gur Sandesh",
          desc: "Made with authentic date palm jaggery and fresh chenna. A dry, mildly sweet Bengali fudge that melts in your mouth.",
          price: 520,
          image: "/nolen_gur_sandesh.jpg",
          tagline: "A delicate seasonal specialty with a beautiful caramelized touch.",
        };
      } else if (s === "medium") {
        result = {
          id: "kalakand",
          name: "Granular Kalakand",
          desc: "A moist, grainy cardamom milk cake, slow-cooked in pure ghee. It offers a soft, milky taste.",
          price: 540,
          image: "/granular_kalakand.jpg",
          tagline: "A granular milk classic that hits the sweet spot perfectly.",
        };
      } else {
        result = {
          id: "milk-cake",
          name: "Shahi Milk Cake",
          desc: "Decadently caramelized solid milk fudge with a crumbly texture. Richly sweet and buttery.",
          price: 560,
          image: "/alwar_milk_cake.jpg",
          tagline: "Caramelized, dense, and packed with traditional flavor.",
        };
      }
    } else {
      // Nutty
      if (o === "gifting" || s === "rich") {
        result = {
          id: "dry-fruit-barfi",
          name: "Sugar-Free Dry Fruit Barfi",
          desc: "Minced premium dates, figs, almonds, walnuts, and pistachios pressed into a beautiful sugar-free barfi. Ideal for premium gifting.",
          price: 900,
          image: "/festival_gift_box.png",
          tagline: "Healthy, sophisticated, and loaded with the crunch of premium nuts.",
        };
      } else if (s === "mild") {
        result = {
          id: "kaju-katli",
          name: "Premium Kaju Katli",
          desc: "Thin cashew paste diamonds cooked with mild sugar. Simple, smooth, and decorated with silver leaf (vark).",
          price: 800,
          image: "/premium_kaju_katli.jpg",
          tagline: "The timeless crowd-pleaser that fits any cup of tea or celebration.",
        };
      } else {
        result = {
          id: "motichoor-ladoo",
          name: "Motichoor Ladoo",
          desc: "Tiny gram flour boondi droplets fried in organic desi ghee, sweetened in saffron syrup, and shaped into golden balls.",
          price: 380,
          image: "/motichoor_ladoo.jpg",
          tagline: "The golden celebratory sweet that brings pure ghee delight.",
        };
      }
    }

    setRecommendation(result);
    setStep(questions.length);

    // Play confetti explosion!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#F1A13C", "#FDF2F4", "#FFFFFF"],
    });
  };

  const handleReset = () => {
    setAnswers({});
    setStep(0);
    setRecommendation(null);
  };

  const handleAddRecommended = () => {
    if (!recommendation) return;
    addToCart({
      id: recommendation.id,
      name: recommendation.name,
      price: recommendation.price,
      image: recommendation.image,
      type: "sweet",
      details: "Recommended by AI Sweet Matchmaker",
    });
  };

  return (
    <section id="ai-quiz" className="py-24 bg-pastel-pink/50 dark:bg-pastel-pink/5 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-saffron/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-pastel-pink/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-saffron tracking-[0.2em] uppercase block">
            Interactive Recommendation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-cacao">
            Find Your Perfect Sweet
          </h2>
          <div className="w-16 h-1 bg-saffron mx-auto rounded-full" />
          <p className="text-sm text-cacao-light">
            Can&apos;t decide among our 100+ varieties? Let our quick AI Matchmaker suggest the perfect Bengali sweet or traditional mithai for your mood.
          </p>
        </div>

        {/* Wizard Container Card */}
        <div className="bg-white dark:bg-cream-light p-8 md:p-12 rounded-3xl border border-cream shadow-lg max-w-xl mx-auto relative min-h-[350px] flex flex-col justify-center">
          
          <AnimatePresence mode="wait">
            {step < questions.length ? (
              // Quiz Step
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Progress dot indicators */}
                <div className="flex items-center space-x-1.5 justify-center mb-4">
                  {questions.map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        step === i ? "w-8 bg-saffron" : "w-2 bg-cream"
                      }`}
                    />
                  ))}
                </div>

                <h3 className="font-serif text-lg md:text-xl font-bold text-cacao text-center leading-relaxed">
                  {questions[step].questionText}
                </h3>

                <div className="flex flex-col space-y-3 pt-2">
                  {questions[step].options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleSelectOption(questions[step].id, opt.value)}
                      className="w-full bg-white dark:bg-cream border border-cream hover:border-saffron text-cacao font-sans font-bold py-4 px-6 rounded-2xl flex items-center justify-start space-x-4 cursor-pointer transition-all duration-300 shadow-xs hover:shadow-sm dark:hover:bg-[#251B1D]"
                    >
                      <span className="text-2xl">{opt.emoji}</span>
                      <span className="text-sm">{opt.label}</span>
                    </button>
                  ))}
                </div>

                {step > 0 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="flex items-center text-xs font-bold text-cacao-light hover:text-cacao transition-colors mt-4 mx-auto cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                    <span>Back to previous question</span>
                  </button>
                )}
              </motion.div>
            ) : (
              // Recommendation Result
              recommendation && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, type: "spring" }}
                  className="space-y-6 text-center"
                >
                  <div className="inline-flex items-center space-x-1 bg-pastel-pink dark:bg-[#251B1D] px-3 py-1 rounded-full border border-cream text-xs font-bold text-saffron-dark uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Your Match Found</span>
                  </div>

                  <div className="relative w-40 h-40 rounded-full overflow-hidden border-6 border-white dark:border-[#12100E] shadow-md mx-auto bg-cream">
                    <Image
                      src={recommendation.image}
                      alt={recommendation.name}
                      fill
                      className="object-cover"
                      sizes="160px"
                    />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-black text-cacao">
                      {recommendation.name}
                    </h3>
                    <p className="text-xs text-saffron-dark font-bold italic">
                      &ldquo;{recommendation.tagline}&rdquo;
                    </p>
                    <p className="text-xs text-cacao-light leading-relaxed max-w-sm mx-auto font-sans">
                      {recommendation.desc}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-center space-x-3 text-lg font-serif font-black text-cacao">
                    <span>Price: ₹{recommendation.price}</span>
                    <span className="text-xs font-sans font-medium text-cacao-light">
                      {recommendation.id === "rasmalai" ? "/ portion" : "/ kg"}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                    <button
                      onClick={handleAddRecommended}
                      className="bg-saffron hover:bg-saffron-dark text-white font-bold px-6 py-3.5 rounded-full flex items-center justify-center space-x-2 transition-all duration-300 shadow-md group cursor-pointer"
                    >
                      <ShoppingCart className="w-4.5 h-4.5" />
                      <span>Add to Basket</span>
                    </button>
                    <button
                      onClick={handleReset}
                      className="bg-white dark:bg-cream text-cacao font-bold px-6 py-3.5 rounded-full border border-cream flex items-center justify-center space-x-2 transition-all duration-300 shadow-xs cursor-pointer hover:bg-cream dark:hover:bg-[#2D2520]"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Try Matchmaker Again</span>
                    </button>
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
          
        </div>

      </div>
    </section>
  );
};
