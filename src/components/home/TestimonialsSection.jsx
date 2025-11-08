import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Ahmed Saleh Al Jazmi",
      role: "Account Manager - Transport & Lease JLH",
      text: "It's incredibly simple and precise digital profile. I'm starting using them to share our details quickly and sustainably with our prospective clients.",
      rating: 5,
    },
    {
      name: "Julian & Danielle Paderick",
      role: "Founders of JN Photography",
      text: "ZEEQR, represented by the highly professional Shamoop, gave us nothing short than attentive and professional service from the very first interaction right through to the delivery of our new JD Photography Dubai business cards. We are delighted with them and can not wait to start using them.",
      rating: 5,
    },
    {
      name: "Pradeep Saxe",
      role: "General Manager - Supply Chain",
      text: "ZEEQR has done an amazing job! The business cards with my QR code contain details with all my social media profiles which I can easily carry around loads of pages.",
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative py-24 px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-yellow-950/5 to-black" />
      
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold">
            See what our{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              clients
            </span>{" "}
            are saying
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-zinc-900/50 border border-yellow-500/10 rounded-2xl p-8 md:p-12"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8">
                "{testimonials[activeIndex].text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-black font-bold text-xl">
                  {testimonials[activeIndex].name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-gray-400 text-sm">{testimonials[activeIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="bg-zinc-900 border-yellow-500/20 hover:bg-yellow-400 hover:text-black transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="bg-zinc-900 border-yellow-500/20 hover:bg-yellow-400 hover:text-black transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex ? "bg-yellow-400 w-8" : "bg-gray-600"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}