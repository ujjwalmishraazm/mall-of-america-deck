"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ARIAMessage from "./ARIAMessage";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ARIAPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ARIAPanel({ isOpen, onClose }: ARIAPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to Mall of America. I'm ARIA, your personal sales concierge. Are you exploring opportunities as a retail tenant, brand sponsor, or event partner?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input.trim() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/aria", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();

      if (data.message) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.message },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "I apologize, I'm having trouble connecting. Please try again.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection error. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 w-96 bg-zinc-900 border border-white/10 z-50 flex flex-col"
            style={{ height: "520px" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#C9A84C] flex items-center justify-center text-black font-bold text-sm">
                  A
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">ARIA</p>
                  <p className="text-white/40 text-xs">
                    Mall of America · Sales Concierge
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-white/40 hover:text-white transition-colors text-xl leading-none"
              >
                ×
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1">
              {messages.map((msg, i) => (
                <ARIAMessage key={i} role={msg.role} content={msg.content} />
              ))}

              {/* Loading indicator */}
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <div className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center text-black text-xs font-bold flex-shrink-0">
                    A
                  </div>
                  <div className="bg-white/10 border border-white/10 px-4 py-3 flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1,
                          delay: i * 0.2,
                        }}
                        className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            <div className="px-4 pb-2 flex gap-2 flex-wrap">
              {[
                "I'm a retail tenant",
                "Brand sponsorship",
                "Book an event",
              ].map((quick) => (
                <button
                  key={quick}
                  onClick={() => {
                    setInput(quick);
                  }}
                  className="text-xs border border-white/10 text-white/50 px-3 py-1.5 hover:border-[#C9A84C]/40 hover:text-white/80 transition-all duration-200"
                >
                  {quick}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask ARIA anything..."
                className="flex-1 bg-white/5 border border-white/10 text-white text-sm px-4 py-3 outline-none focus:border-[#C9A84C]/50 transition-colors placeholder:text-white/20"
              />
              <Button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="bg-[#C9A84C] hover:bg-[#b8922e] text-black font-bold px-4 py-3 rounded-none disabled:opacity-30 transition-all"
              >
                →
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}