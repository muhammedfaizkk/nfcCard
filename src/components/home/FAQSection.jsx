import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is ZEEQR?",
      answer: "ZEEQR is a leading provider of NFC and QR code solutions for modern business networking. We offer digital business cards, review cards, and smart solutions that make sharing information seamless and sustainable.",
    },
    {
      question: "How does the NFC Business Card work?",
      answer: "Simply tap your NFC-enabled card against any smartphone, and your contact information, social media profiles, and portfolio are instantly shared. No app download required!",
    },
    {
      question: "Can ZEEQR cards be customized with a company logo and design?",
      answer: "Absolutely! All our cards can be fully customized with your company logo, brand colors, and design preferences to perfectly match your brand identity.",
    },
    {
      question: "What is the 'Exchange Contact' feature?",
      answer: "The Exchange Contact feature allows both parties to share and save contact information simultaneously, making networking faster and more efficient.",
    },
    {
      question: "Can I update my information after the card is printed?",
      answer: "Yes! Your digital profile can be updated anytime through our dashboard. Changes are reflected instantly without needing to print new cards.",
    },
  ];

  return (
    <section className="relative py-24 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900/50 border border-yellow-500/10 rounded-xl overflow-hidden hover:border-yellow-500/30 transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-semibold text-white pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-yellow-400 transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}