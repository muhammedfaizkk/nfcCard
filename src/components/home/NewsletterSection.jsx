import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed:", email);
  };

  return (
    <section className="relative py-24 px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-zinc-900/80 to-zinc-800/80 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-12 text-center"
        >
          <Mail className="w-12 h-12 text-yellow-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Keep up with the <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">latest</span>
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Join Our Newsletter for the latest updates from ZEEQR
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-zinc-900/50 border-yellow-500/20 focus:border-yellow-400 text-white h-14 text-lg"
              required
            />
            <Button
              type="submit"
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold px-8 h-14 text-lg hover:scale-105 transition-transform duration-200"
            >
              Subscribe
            </Button>
          </form>

          <p className="text-gray-500 text-sm mt-4">
            By subscribing you agree to our <a href="#" className="text-yellow-400 hover:underline">privacy policy</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}