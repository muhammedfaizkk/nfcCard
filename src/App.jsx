import React from "react";
import HeroSection from "./components/home/HeroSection";
import PartnersMarquee from "./components/home/PartnersMarquee";
import ProductsSection from "./components/home/ProductsSection";
import FeaturesSection from "./components/home/FeaturesSection";
import FeatureCardsSection from "./components/home/FeatureCardsSection";
import EnvironmentalImpact from "./components/home/EnvironmentalImpact";
import TestimonialsSection from "./components/home/TestimonialsSection";
import FAQSection from "./components/home/FAQSection";
import ContactSection from "./components/home/ContactSection";
import NewsletterSection from "./components/home/NewsletterSection";
import Footer from "./components/home/Footer";
import Navbar from "./components/home/Navbar";

function App() {
  return (
    <div className="bg-black">
      <Navbar/>
      <HeroSection />
      <PartnersMarquee />
      <ProductsSection />
      <FeaturesSection />
      <FeatureCardsSection />
      <EnvironmentalImpact />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}

export default App;
