"use client";

import React from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhyChoose } from "@/components/WhyChoose";
import { SweetsCatalog } from "@/components/SweetsCatalog";
import { FastFoodMenu } from "@/components/FastFoodMenu";
import { SecretSection } from "@/components/SecretSection";
import { FestivalSpecial } from "@/components/FestivalSpecial";
import { RecommendationWizard } from "@/components/RecommendationWizard";
import { Reviews } from "@/components/Reviews";
import { Gallery } from "@/components/Gallery";
import { FAQ } from "@/components/FAQ";
import { ContactCheckout } from "@/components/ContactCheckout";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <WhyChoose />
          <SweetsCatalog />
          <FastFoodMenu />
          <SecretSection />
          <FestivalSpecial />
          <RecommendationWizard />
          <Reviews />
          <Gallery />
          <FAQ />
          <ContactCheckout />
        </main>
        <Footer />
        <CartDrawer />
        <FloatingWhatsApp />
      </CartProvider>
    </ThemeProvider>
  );
}

