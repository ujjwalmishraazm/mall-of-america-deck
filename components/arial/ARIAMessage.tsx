"use client";

import { motion } from "framer-motion";

interface ARIAMessageProps {
  role: "user" | "assistant";
  content: string;
}

export default function ARIAMessage({ role, content }: ARIAMessageProps) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}
    >
      {/* ARIA Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center text-black text-xs font-bold mr-3 mt-1 flex-shrink-0">
          A
        </div>
      )}

      <div
        className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-[#C9A84C] text-black font-medium"
            : "bg-white/10 text-white/90 border border-white/10"
        }`}
      >
        {content}
      </div>
    </motion.div>
  );
}