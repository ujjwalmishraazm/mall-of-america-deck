"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ARIAPanel from "./ARIAPanel";

export default function ARIAButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ARIAPanel isOpen={isOpen} onClose={() => setIsOpen(false)} />

      {/* Floating button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5, type: "spring" }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#C9A84C] text-black px-5 py-4 font-semibold text-sm uppercase tracking-widest hover:bg-[#b8922e] transition-all duration-300 shadow-2xl"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              className="text-lg leading-none"
            >
              ×
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-lg"
            >
              ✦
            </motion.span>
          )}
        </AnimatePresence>
        {!isOpen && "Talk to ARIA"}
      </motion.button>
    </>
  );
}