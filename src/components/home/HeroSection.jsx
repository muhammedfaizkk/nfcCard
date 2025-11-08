import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Digital Business Card",
      subtitle: "Leave a mark where it never fades. Follow our track record.",
      image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80",
    },
    {
      title: "Review Card",
      subtitle: "Let customers review you through our innovative cards.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
    },
    {
      title: "Table Talker",
      subtitle: "Enhance customer engagement at every table.",
      image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800&q=80",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

      {/* Animated Wave Lines */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Top Left Wave */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-1/4 top-0 w-full h-1/2"
        >
          <svg viewBox="0 0 1000 500" className="w-full h-full">
            <path
              d="M0,250 Q250,150 500,250 T1000,250"
              fill="none"
              stroke="url(#gradient-wave-1)"
              strokeWidth="3"
              opacity="0.6"
            />
            <defs>
              <linearGradient id="gradient-wave-1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EAB308" stopOpacity="0" />
                <stop offset="50%" stopColor="#EAB308" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#EAB308" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent blur-3xl" />
        </motion.div>

        {/* Bottom Right Wave */}
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -right-1/4 bottom-0 w-full h-1/2"
        >
          <svg viewBox="0 0 1000 500" className="w-full h-full">
            <path
              d="M0,250 Q250,350 500,250 T1000,250"
              fill="none"
              stroke="url(#gradient-wave-2)"
              strokeWidth="3"
              opacity="0.6"
            />
            <defs>
              <linearGradient id="gradient-wave-2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#CA8A04" stopOpacity="0" />
                <stop offset="50%" stopColor="#CA8A04" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#CA8A04" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-yellow-500/20 to-transparent blur-3xl" />
        </motion.div>

        {/* Middle Wave */}
        <motion.div
          animate={{
            x: [0, 80, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1/3"
        >
          <svg viewBox="0 0 1000 300" className="w-full h-full">
            <path
              d="M0,150 Q250,100 500,150 T1000,150"
              fill="none"
              stroke="url(#gradient-wave-3)"
              strokeWidth="2"
              opacity="0.4"
            />
            <defs>
              <linearGradient id="gradient-wave-3" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FBBF24" stopOpacity="0" />
                <stop offset="50%" stopColor="#FBBF24" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-600/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="flex items-center justify-center gap-8">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="hidden md:flex w-12 h-12 items-center justify-center rounded-full border border-yellow-500/30 hover:bg-yellow-500/10 transition-all duration-300 group"
          >
            <ChevronLeft className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />
          </button>

          {/* Main Content */}
          <div className="flex-1 max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                {/* Card Frame */}
                <div className="relative aspect-[16/9] max-w-3xl mx-auto">
                  {/* Outer Frame */}
                  <div className="absolute inset-0 border-2 border-yellow-500/30 rounded-lg shadow-[0_0_30px_rgba(234,179,8,0.15)]" />
                  
                  {/* Inner Content */}
                  <div className="absolute inset-4 bg-gradient-to-br from-black via-zinc-900 to-black rounded-lg overflow-hidden">
                    <img
                      src={slides[currentSlide].image}
                      alt={slides[currentSlide].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                  
                  {/* Glow Effect Around Frame */}
                  <div className="absolute inset-0 bg-yellow-400/5 blur-3xl animate-pulse" />
                </div>

                {/* Text Content */}
                <div className="text-center space-y-4">
                  <h1 className="text-4xl md:text-5xl font-bold">
                    <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                      {slides[currentSlide].title}
                    </span>
                  </h1>
                  <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                    {slides[currentSlide].subtitle}
                  </p>
                </div>

                {/* CTA Button */}
                <div className="flex justify-center">
                  <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold px-8 py-6 text-lg hover:scale-105 transition-transform duration-200 shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                    Explore More
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="hidden md:flex w-12 h-12 items-center justify-center rounded-full border border-yellow-500/30 hover:bg-yellow-500/10 transition-all duration-300 group"
          >
            <ChevronRight className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden justify-center gap-4 mt-8">
          <button
            onClick={prevSlide}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-yellow-500/30 hover:bg-yellow-500/10 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5 text-yellow-400" />
          </button>
          <button
            onClick={nextSlide}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-yellow-500/30 hover:bg-yellow-500/10 transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5 text-yellow-400" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-yellow-400 w-8"
                  : "bg-gray-600 hover:bg-gray-500"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Vertical Dots Indicator (Right Side) */}
      <div className="hidden xl:flex absolute right-8 top-1/2 transform -translate-y-1/2 flex-col gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-yellow-400 scale-125"
                : "bg-gray-600 hover:bg-gray-500"
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-6 h-10 border-2 border-yellow-400/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-2 bg-yellow-400 rounded-full" />
        </div>
        <span className="text-xs text-gray-500">Scroll</span>
      </motion.div>
    </section>
  );
}