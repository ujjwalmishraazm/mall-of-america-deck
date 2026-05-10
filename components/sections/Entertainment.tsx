"use client";

import { motion } from "framer-motion";
import { mallData } from "@/lib/mallData";
import StatCounter from "@/components/StatCounter";
import { Button } from "@/components/ui/button";

export default function Entertainment() {
  return (
    <section className="min-h-screen bg-black text-white py-24 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[#C9A84C] text-xs uppercase tracking-[0.5em] mb-4 text-center"
        >
          Entertainment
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
          Beyond Retail.
          <span className="block text-[#C9A84C]">A Universe of Fun.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/60 text-center max-w-2xl mx-auto mb-20 text-lg leading-relaxed"
        >
          {mallData.entertainment.description}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-8 border border-white/10 p-12 mb-24"
        >
          <StatCounter value={30} suffix="+" label="Rides & Attractions" />
          <StatCounter value={7} suffix=" Acres" label="Indoor Theme Park" />
          <StatCounter value={50} suffix="+" label="Total Attractions" />
        </motion.div>

        {/* Theme Park Feature */}
        <div className="grid md:grid-cols-2 gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-white/10 p-8 hover:border-[#C9A84C]/30 transition-all duration-500"
          >
            <p className="text-[#C9A84C] text-xs uppercase tracking-widest mb-4">
              Featured Attraction
            </p>
            <h3
              className="text-3xl font-bold mb-4 text-white"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {mallData.entertainment.themepark.name}
            </h3>
            <p className="text-white/50 text-sm mb-6 leading-relaxed">
              {mallData.entertainment.themepark.tag}
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-white/10 p-4 text-center">
                <p className="text-[#C9A84C] text-2xl font-bold">
                  {mallData.entertainment.themepark.rides}
                </p>
                <p className="text-white/40 text-xs uppercase tracking-widest mt-1">
                  Rides
                </p>
              </div>
              <div className="border border-white/10 p-4 text-center">
                <p className="text-[#C9A84C] text-2xl font-bold">
                  {mallData.entertainment.themepark.acres}
                </p>
                <p className="text-white/40 text-xs uppercase tracking-widest mt-1">
                  Acres
                </p>
              </div>
            </div>
          </motion.div>

          {/* Aquarium */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-4"
          >
            <div className="border border-white/10 p-8 hover:border-[#C9A84C]/30 transition-all duration-500 flex-1">
              <p className="text-[#C9A84C] text-xs uppercase tracking-widest mb-4">
                Underwater Wonder
              </p>
              <h3
                className="text-2xl font-bold mb-3 text-white"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {mallData.entertainment.aquarium.name}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {mallData.entertainment.aquarium.tag}
              </p>
            </div>

            {/* Other attractions */}
            <div className="border border-white/10 p-6">
              <p className="text-white/40 text-xs uppercase tracking-widest mb-4">
                More Attractions
              </p>
              <div className="flex flex-wrap gap-2">
                {mallData.entertainment.other.map((item) => (
                  <span
                    key={item}
                    className="text-xs border border-white/10 text-white/50 px-3 py-2 hover:border-[#C9A84C]/40 hover:text-white/80 transition-all duration-300"
                  >
                    {item}
                  </span>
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
            No other retail destination in North America
            <span className="text-[#C9A84C]"> offers this.</span>
          </p>
          <p className="text-white/40 text-sm max-w-2xl mx-auto">
            An indoor theme park, aquarium, cinema, bowling, escape rooms, and more —
            all under one roof. Visitors don't just come to shop. They come to stay.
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
            Explore Partnership Opportunities
          </Button>
        </motion.div>

      </div>
    </section>
  );
}