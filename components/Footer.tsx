"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-black border-t border-white/10 py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Top row */}
        <div className="grid md:grid-cols-3 gap-16 mb-16">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3
              className="text-[#C9A84C] text-2xl font-bold mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Mall of America
            </h3>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              North America largest retail and entertainment destination.
              40 million visitors. 500+ stores. One extraordinary address.
            </p>
            <p className="text-white/20 text-xs uppercase tracking-widest">
              Bloomington, Minnesota, USA
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <p className="text-white/40 text-xs uppercase tracking-widest mb-6">
              Explore
            </p>
            <ul className="space-y-3">
              {[
                { id: "overview", label: "The Property" },
                { id: "retail", label: "Retail Leasing" },
                { id: "entertainment", label: "Entertainment" },
                { id: "events", label: "Events & Venues" },
                { id: "sponsorship", label: "Partnerships" },
                { id: "dining", label: "Dining & Lifestyle" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="text-white/40 hover:text-[#C9A84C] text-sm transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-white/40 text-xs uppercase tracking-widest mb-6">
              Get In Touch
            </p>
            <div className="space-y-4 mb-8">
              {[
                { label: "Retail Leasing", action: "Schedule a Consultation" },
                { label: "Sponsorship", action: "Explore Partnerships" },
                { label: "Events", action: "Book a Venue" },
              ].map((item) => (
                <div key={item.label} className="border border-white/10 p-4 hover:border-[#C9A84C]/40 transition-all duration-300 cursor-pointer group">
                  <p className="text-white/30 text-xs uppercase tracking-widest mb-1">
                    {item.label}
                  </p>
                  <p className="text-white/70 text-sm group-hover:text-[#C9A84C] transition-colors">
                    {item.action} →
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            © 2026 Mall of America. All rights reserved.
          </p>
          <p className="text-white/10 text-xs uppercase tracking-widest">
            Powered by moi
          </p>
        </div>
      </div>
    </footer>
  );
}