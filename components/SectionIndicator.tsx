"use client";

import { motion } from "framer-motion";

interface SectionIndicatorProps {
  sections: string[];
  active: number;
  onDotClick: (index: number) => void;
}

export default function SectionIndicator({
  sections,
  active,
  onDotClick,
}: SectionIndicatorProps) {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {sections.map((section, i) => (
        <button
          key={section}
          onClick={() => onDotClick(i)}
          className="group relative flex items-center justify-end gap-3"
        >
          {/* Label on hover */}
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            whileHover={{ opacity: 1, x: 0 }}
            className="text-white/40 text-xs uppercase tracking-widest hidden group-hover:block"
          >
            {section}
          </motion.span>

          {/* Dot */}
          <div className="relative w-2 h-2">
            <div className="absolute inset-0 rounded-full bg-white/20" />
            {active === i && (
              <motion.div
                layoutId="activeDot"
                className="absolute inset-0 rounded-full bg-[#C9A84C]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </div>
        </button>
      ))}
    </div>
  );
}