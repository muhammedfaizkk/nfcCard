import React from "react";

export default function PartnersMarquee() {
  const partners = [
    "TELAL", "SpeedLink", "D+M", "HK ENTERPRISES", "GE VERNOVA",
    "SCENTA BOOK", "SUMMERLAND", "TELAL", "SpeedLink", "D+M"
  ];

  return (
    <section className="relative py-12 border-y border-yellow-500/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-yellow-900/5 to-black" />
      
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={index}
              className="inline-flex items-center justify-center mx-12 text-gray-400 hover:text-yellow-400 transition-colors duration-300"
            >
              <span className="text-2xl font-semibold tracking-wider">{partner}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}