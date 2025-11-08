import React from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Users, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "Secure",
      description: "Your data is encrypted to ensure the security and prevent unauthorized access in case of loss or theft.",
    },
    {
      icon: Zap,
      title: "Instant Sharing",
      description: "The simple tap transfers data quickly, while scanning provides easy access to details and URLs.",
    },
    {
      icon: Users,
      title: "Enhanced Engagement",
      description: "Our products can share links to your website, social media and more to boost brand engagement.",
    },
    {
      icon: Wrench,
      title: "Customizable Solutions",
      description: "Our NFC cards and digital interfaces can be customized to fit your specific needs and align with your brand.",
    },
  ];

  return (
    <section className="relative py-24 px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                The <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">blocks</span> of a powerful
                <br />
                platform
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Our sales team will get in touch to better understand your needs and will
                help you with the sign-up process.
              </p>
            </div>
            <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold px-8 py-6 text-lg hover:scale-105 transition-transform duration-200">
              Get Started Now
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-6 bg-zinc-900/50 border border-yellow-500/10 rounded-2xl hover:border-yellow-500/30 transition-all duration-300 hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative space-y-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-yellow-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}