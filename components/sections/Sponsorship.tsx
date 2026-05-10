"use client";

import { motion } from "framer-motion";
import { mallData } from "@/lib/mallData";
import StatCounter from "@/components/StatCounter";
import { Button } from "@/components/ui/button";

export default function Sponsorship() {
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
          Partnerships & Sponsorship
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
          Partner With
          <span className="block text-[#C9A84C]">40 Million Consumers.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/60 text-center max-w-2xl mx-auto mb-20 text-lg leading-relaxed"
        >
          {mallData.sponsorship.description}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-8 border border-white/10 p-12 mb-24"
        >
          <StatCounter value={40} suffix="M+" label="Annual Visitors" />
          <StatCounter value={500} suffix="M+" label="Media Impressions" />
          <StatCounter value={80} suffix="+" label="Countries Reached" />
        </motion.div>

        {/* Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-24"
        >
          {mallData.sponsorship.tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`border p-8 hover:scale-105 transition-all duration-500 ${
                i === 0
                  ? "border-[#C9A84C] bg-[#C9A84C]/5"
                  : i === 1
                  ? "border-white/20 bg-white/5"
                  : "border-white/10"
              }`}
            >
              {/* Tier badge */}
              <div className="mb-6">
                <span
                  className={`text-xs uppercase tracking-widest px-3 py-1 ${
                    i === 0
                      ? "bg-[#C9A84C] text-black"
                      : i === 1
                      ? "bg-white/20 text-white"
                      : "bg-white/10 text-white/60"
                  }`}
                >
                  {tier.name}
                </span>
              </div>

              <h3
                className="text-2xl font-bold mb-6 text-white"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {tier.name}
              </h3>

              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-white/60 text-sm"
                  >
                    <span className="text-[#C9A84C] mt-0.5">◆</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Activation types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-white/10 p-12 mb-16"
        >
          <h3
            className="text-2xl font-bold mb-8 text-center text-white"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Activation Opportunities
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "📍", label: "Prime Floor Space" },
              { icon: "📺", label: "Digital Signage" },
              { icon: "🎪", label: "Pop-up Activations" },
              { icon: "🎯", label: "Targeted Campaigns" },
              { icon: "🎬", label: "Video Placements" },
              { icon: "📱", label: "Mobile Integration" },
              { icon: "🤝", label: "VIP Programming" },
              { icon: "🌐", label: "Online + In-Mall" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="border border-white/10 p-5 text-center hover:border-[#C9A84C]/40 hover:bg-[#C9A84C]/5 transition-all duration-300"
              >
                <span className="text-2xl block mb-2">{item.icon}</span>
                <p className="text-white/50 text-xs uppercase tracking-wide">
                  {item.label}
                </p>
              </motion.div>
            ))}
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
            {mallData.cta.sponsorship}
          </Button>
        </motion.div>

      </div>
    </section>
  );
}