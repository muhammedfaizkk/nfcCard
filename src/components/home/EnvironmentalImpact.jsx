import React from "react";
import { motion } from "framer-motion";

export default function EnvironmentalImpact() {
  const stats = [
    {
      value: "88%",
      label: "of all the paper business cards are thrown away within a week",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600",
      size: "col-span-1",
    },
    {
      value: "5 Million",
      label: "trees are cut down each year to produce the Cards",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
      size: "col-span-2",
    },
    {
      value: "33%",
      label: "only 1/3 of the cards are made from recycled materials",
      image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600",
      size: "col-span-1",
    },
    {
      value: "100 Billion",
      label: "Business paper cards are printed every year",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600",
      size: "col-span-1",
    },
    {
      value: "20,000",
      label: "Business Cards are made out of tree",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600",
      size: "col-span-1",
    },
    {
      value: "2.5B gal",
      label: "gallons of water is used to create papers used for business cards",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
      size: "col-span-1",
    },
  ];

  return (
    <section className="relative py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Why go <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">digital</span> for the sake
            <br />
            of sustainability
          </h2>
        </motion.div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${stat.size} group relative overflow-hidden rounded-2xl aspect-video hover:scale-105 transition-transform duration-300`}
            >
              <img
                src={stat.image}
                alt={stat.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-gray-200 text-sm leading-relaxed">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl aspect-[21/9]"
        >
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200"
            alt="Environmental Impact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 flex items-center px-12">
            <h3 className="text-4xl md:text-6xl font-bold text-white max-w-2xl leading-tight">
              The Environmental Impact of Paper Business cards
            </h3>
          </div>
        </motion.div>
      </div>
    </section>
  );
}