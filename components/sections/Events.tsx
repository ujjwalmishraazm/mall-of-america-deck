"use client";

import { motion } from "framer-motion";
import { mallData } from "@/lib/mallData";
import StatCounter from "@/components/StatCounter";
import { Button } from "@/components/ui/button";

export default function Events() {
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
          Events & Platform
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
          A Global Stage.
          <span className="block text-[#C9A84C]">Your Platform.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/60 text-center max-w-2xl mx-auto mb-20 text-lg leading-relaxed"
        >
          {mallData.events.description}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-8 border border-white/10 p-12 mb-24"
        >
          <StatCounter value={400} suffix="+" label="Annual Events" />
          <StatCounter value={15000} suffix="+" label="Event Capacity" />
          <StatCounter value={4} suffix="" label="Venue Spaces" />
        </motion.div>

        {/* Venue Spaces + Event Types */}
        <div className="grid md:grid-cols-2 gap-16 mb-24">

          {/* Venue Spaces */}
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
              Venue Spaces
            </h3>
            <div className="space-y-4">
              {mallData.events.venueSpaces.map((venue, i) => (
                <motion.div
                  key={venue}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 border border-white/10 p-5 hover:border-[#C9A84C]/40 transition-all duration-300 group"
                >
                  <span className="text-[#C9A84C] text-lg group-hover:scale-110 transition-transform">
                    ◆
                  </span>
                  <span className="text-white/70 font-medium">{venue}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Event Types */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3
              className="text-3xl font-bold mb-8 text-white"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Event Types
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {mallData.events.eventTypes.map((type, i) => (
                <motion.div
                  key={type}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="border border-white/10 p-4 hover:border-[#C9A84C]/40 hover:bg-[#C9A84C]/5 transition-all duration-300"
                >
                  <p className="text-white/60 text-sm">{type}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Past Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h3
            className="text-2xl font-bold mb-8 text-center text-white"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Past Highlights
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mallData.events.pastHighlights.map((highlight, i) => (
              <motion.div
                key={highlight}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-[#C9A84C]/20 bg-[#C9A84C]/5 p-6 text-center hover:bg-[#C9A84C]/10 transition-all duration-300"
              >
                <p className="text-white/70 text-sm leading-relaxed">{highlight}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Full width CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-white/10 p-12 text-center mb-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/5 via-transparent to-[#C9A84C]/5" />
          <div className="relative z-10">
            <p className="text-[#C9A84C] text-xs uppercase tracking-widest mb-4">
              Your Event Deserves a World-Class Stage
            </p>
            <h3
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              40 Million People Are Already Here.
              <span className="block text-[#C9A84C]">Bring Your Event to Them.</span>
            </h3>
            <p className="text-white/40 max-w-xl mx-auto text-sm mb-8">
              From intimate brand activations to 15,000-person concerts — Mall of America
              has the space, the audience, and the infrastructure to make it unforgettable.
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button className="bg-[#C9A84C] hover:bg-[#b8922e] text-black font-semibold px-10 py-6 text-sm uppercase tracking-widest rounded-none transition-all duration-300">
            {mallData.cta.events}
          </Button>
        </motion.div>

      </div>
    </section>
  );
}