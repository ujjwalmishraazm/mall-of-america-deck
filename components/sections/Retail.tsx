"use client";

import { motion } from "framer-motion";
import { mallData } from "@/lib/mallData";
import StatCounter from "@/components/StatCounter";
import { Button } from "@/components/ui/button";

export default function Retail() {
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
          Retail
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
          The Premier
          <span className="block text-[#C9A84C]">Retail Destination</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/60 text-center max-w-2xl mx-auto mb-20 text-lg leading-relaxed"
        >
          {mallData.retail.description}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-8 border border-white/10 p-12 mb-24"
        >
          <StatCounter value={500} suffix="+" label="Total Stores" />
          <StatCounter value={95} suffix="%" label="Occupancy Rate" />
          <StatCounter value={800} prefix="$" suffix="+" label="Sales Per Sq Ft" />
        </motion.div>

        {/* Categories */}
        <div className="grid md:grid-cols-2 gap-16 mb-24">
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
              Retail Categories
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {mallData.retail.categories.map((cat, i) => (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="border border-white/10 p-4 hover:border-[#C9A84C]/50 transition-all duration-300"
                >
                  <p className="text-white/70 text-sm">{cat}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Key Tenants */}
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
              Key Tenants
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {mallData.retail.keyTenants.map((tenant, i) => (
                <motion.div
                  key={tenant}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 p-4 border border-white/10 hover:border-[#C9A84C]/50 transition-all duration-300 group"
                >
                  <span className="text-[#C9A84C] group-hover:translate-x-1 transition-transform">→</span>
                  <span className="text-white/70 text-sm font-medium">{tenant}</span>
                </motion.div>
              ))}
            </div>

            {/* Leasing paths */}
            <div className="mt-8 p-6 border border-[#C9A84C]/20 bg-[#C9A84C]/5">
              <p className="text-[#C9A84C] text-xs uppercase tracking-widest mb-3">
                Leasing Opportunities
              </p>
              <div className="flex flex-wrap gap-2">
                {["Luxury Flagship", "Mid-Tier Retail", "F&B Concepts", "Pop-up Space"].map((type) => (
                  <span
                    key={type}
                    className="text-xs border border-white/20 text-white/60 px-3 py-1"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button className="bg-[#C9A84C] hover:bg-[#b8922e] text-black font-semibold px-10 py-6 text-sm uppercase tracking-widest rounded-none transition-all duration-300">
            {mallData.cta.leasing}
          </Button>
        </motion.div>

      </div>
    </section>
  );
}