import React from "react";
import { motion } from "framer-motion";
import { Smartphone, Wallet, User } from "lucide-react";

export default function FeatureCardsSection() {
  const features = [
    {
      icon: Smartphone,
      title: "NFC or QR",
      description: "Tap your card or scan the QR to access your card's features.",
      image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600",
    },
    {
      icon: Wallet,
      title: "Apple or Google Wallet",
      description: "Save your digital card directly to your mobile wallet for instant access.",
      image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600",
    },
    {
      icon: User,
      title: "Impressive Profiles",
      description: "Customize your profiles to match your style and branding.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600",
    },
  ];

  return (
    <section className="relative px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden transition-all duration-300 border group bg-zinc-900/50 border-yellow-500/10 rounded-2xl hover:border-yellow-500/30 hover:scale-105"
            >
              <div className="relative overflow-hidden h-80">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="flex items-center justify-center w-12 h-12 mb-4 bg-yellow-400/20 backdrop-blur-sm rounded-xl">
                    <feature.icon className="w-6 h-6 text-yellow-400" />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold text-white">{feature.title}</h3>
                  <p className="text-sm text-gray-300">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}