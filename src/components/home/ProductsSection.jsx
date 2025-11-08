import React from "react";
import { motion } from "framer-motion";
import { CreditCard, Star, Monitor, Receipt } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function ProductsSection() {
  const products = [
    {
      name: "Business Card",
      description: "White - Black",
      icon: CreditCard,
      image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400",
    },
    {
      name: "Review Card",
      description: "Black - White",
      icon: Star,
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400",
    },
    {
      name: "Table Talker",
      description: "White - Black",
      icon: Receipt,
      image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=400",
    },
    {
      name: "Digital Interface",
      description: "Black",
      icon: Monitor,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
    },
  ];

  return (
    <section id="products" className="relative py-24 px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-yellow-950/5 to-black" />
      
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Explore our full range of
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              innovative products
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group bg-zinc-900/50 border-yellow-500/10 hover:border-yellow-500/30 transition-all duration-300 overflow-hidden cursor-pointer hover:scale-105">
                <div className="relative h-64 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <product.icon className="w-8 h-8 text-yellow-400" />
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-bold text-white">{product.name}</h3>
                  <p className="text-gray-400 text-sm">{product.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}