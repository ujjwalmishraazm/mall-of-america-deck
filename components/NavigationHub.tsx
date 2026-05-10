"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface NavHubProps {
  onSelect: (section: string) => void;
}

const sections = [
  {
    id: "overview",
    title: "The Property",
    subtitle: "Scale, Location & Vision",
    icon: "🏛️",
    gradient: "from-blue-900/80 to-black",
    stat: "5.6M sq ft",
  },
  {
    id: "retail",
    title: "Retail",
    subtitle: "500+ Stores, 4 Floors",
    icon: "🛍️",
    gradient: "from-purple-900/80 to-black",
    stat: "95% Occupancy",
  },
  {
    id: "entertainment",
    title: "Entertainment",
    subtitle: "Largest Indoor Theme Park",
    icon: "🎢",
    gradient: "from-red-900/80 to-black",
    stat: "50+ Attractions",
  },
  {
    id: "dining",
    title: "Dining",
    subtitle: "Global Cuisine & Lifestyle",
    icon: "🍽️",
    gradient: "from-orange-900/80 to-black",
    stat: "50+ Restaurants",
  },
  {
    id: "events",
    title: "Events",
    subtitle: "400+ Events Annually",
    icon: "🎪",
    gradient: "from-green-900/80 to-black",
    stat: "15,000 Capacity",
  },
  {
    id: "sponsorship",
    title: "Partnerships",
    subtitle: "Sponsorship & Brand Deals",
    icon: "🤝",
    gradient: "from-yellow-900/80 to-black",
    stat: "500M+ Impressions",
  },
];

export default function NavigationHub({ onSelect }: NavHubProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-20">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <p className="text-[#C9A84C] text-xs uppercase tracking-[0.5em] mb-4">
          Explore the Property
        </p>
        <h2
          className="text-4xl md:text-6xl font-bold text-white"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Choose Your Journey
        </h2>
        <p className="text-white/40 mt-4 text-sm tracking-wide">
          Select any section to explore
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl w-full">
        {sections.map((section, index) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            onHoverStart={() => setHovered(section.id)}
            onHoverEnd={() => setHovered(null)}
            onClick={() => onSelect(section.id)}
            className="relative cursor-pointer group overflow-hidden border border-white/10 hover:border-[#C9A84C]/50 transition-all duration-500"
            style={{ minHeight: "200px" }}
          >
            {/* Background gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${section.gradient} transition-opacity duration-500 ${
                hovered === section.id ? "opacity-100" : "opacity-60"
              }`}
            />

            {/* Hover shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
              initial={{ x: "-100%" }}
              animate={hovered === section.id ? { x: "100%" } : { x: "-100%" }}
              transition={{ duration: 0.6 }}
            />

            {/* Content */}
            <div className="relative z-10 p-8 h-full flex flex-col justify-between">
              <div>
                <span className="text-4xl mb-4 block">{section.icon}</span>
                <h3
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {section.title}
                </h3>
                <p className="text-white/50 text-sm">{section.subtitle}</p>
              </div>

              <div className="flex items-center justify-between mt-8">
                <span className="text-[#C9A84C] font-bold text-lg">
                  {section.stat}
                </span>
                <motion.span
                  animate={
                    hovered === section.id ? { x: 5, opacity: 1 } : { x: 0, opacity: 0.4 }
                  }
                  className="text-white text-xl"
                >
                  →
                </motion.span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-white/20 text-xs mt-12 uppercase tracking-widest"
      >
        Or scroll down to explore everything
      </motion.p>

    </div>
  );
}