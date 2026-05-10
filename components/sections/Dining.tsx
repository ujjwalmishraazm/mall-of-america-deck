"use client";

import { motion } from "framer-motion";
import { mallData } from "@/lib/mallData";
import StatCounter from "@/components/StatCounter";
import { Button } from "@/components/ui/button";

export default function Dining() {
  return (
    <section className="min-h-screen bg-zinc-950 text-white py-24 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[#C9A84C] text-xs uppercase tracking-[0.5em] mb-4 text-center"
        >
          Dining & Lifestyle
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-center mb-6"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Food As A
          <span className="block text-[#C9A84C]">Destination.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/60 text-center max-w-2xl mx-auto mb-20 text-lg leading-relaxed"
        >
          {mallData.dining.description}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-8 border border-white/10 p-12 mb-24"
        >
          <StatCounter value={50} suffix="+" label="Restaurants" />
          <StatCounter value={6} suffix="" label="Dining Categories" />
          <StatCounter value={2} suffix="" label="Connected Hotels" />
        </motion.div>

        {/* Categories + Highlights */}
        <div className="grid md:grid-cols-2 gap-16 mb-24">

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3
              className="text-3xl font-bold mb-8 text-[#C9A84C]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Dining Categories
            </h3>
            <div className="space-y-3">
              {mallData.dining.categories.map((cat, i) => (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 border border-white/10 p-5 hover:border-[#C9A84C]/40 transition-all duration-300 group"
                >
                  <span className="text-[#C9A84C] group-hover:scale-110 transition-transform">
                    ◆
                  </span>
                  <span className="text-white/70 font-medium">{cat}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Highlights + Hotels */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            {/* Highlights */}
            <div>
              <h3
                className="text-3xl font-bold mb-6 text-white"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Featured Dining
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {mallData.dining.highlights.map((place, i) => (
                  <motion.div
                    key={place}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="border border-white/10 p-4 hover:border-[#C9A84C]/40 hover:bg-[#C9A84C]/5 transition-all duration-300"
                  >
                    <p className="text-white/60 text-sm">{place}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Hotels */}
            <div>
              <h3
                className="text-2xl font-bold mb-4 text-white"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Connected Hotels
              </h3>
              <div className="space-y-3">
                {mallData.hotels.map((hotel, i) => (
                  <motion.div
                    key={hotel.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="border border-[#C9A84C]/20 bg-[#C9A84C]/5 p-5"
                  >
                    <p className="text-white font-semibold mb-1">{hotel.name}</p>
                    <p className="text-white/40 text-xs">{hotel.tag}</p>
                    <p className="text-[#C9A84C] text-xs mt-2">
                      {hotel.rooms} Rooms
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full width banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-[#C9A84C]/20 bg-[#C9A84C]/5 p-12 text-center mb-16"
        >
          <p
            className="text-2xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Visitors Don't Just Shop.
            <span className="text-[#C9A84C]"> They Stay.</span>
          </p>
          <p className="text-white/40 text-sm max-w-2xl mx-auto">
            With two connected luxury hotels and 50+ dining options, Mall of America
            is a full-day — and full-night — destination. Average visit duration
            exceeds 3 hours.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button className="bg-transparent border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-black px-10 py-6 text-sm uppercase tracking-widest rounded-none transition-all duration-300">
            {mallData.cta.leasing}
          </Button>
        </motion.div>

      </div>
    </section>
  );
}