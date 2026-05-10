"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface HeroProps {
    onEnter: () => void;
}

export default function Hero({ onEnter }: HeroProps) {
    const [loaded, setLoaded] = useState(false);
    const [showButton, setShowButton] = useState(false);
    const videoRef = useRef<HTMLIFrameElement>(null);

    useEffect(() => {
        const t1 = setTimeout(() => setLoaded(true), 500);
        const t2 = setTimeout(() => setShowButton(true), 2500);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    return (
        <div className="relative w-full h-screen overflow-hidden bg-black">
            {/* Video Background with fallback */}
            {/* Animated Background */}
            <div className="absolute inset-0 w-full h-full">
                {/* Base gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-950" />

                {/* Animated gold orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C9A84C]/10 rounded-full blur-[120px] animate-pulse" />
                <div
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#C9A84C]/8 rounded-full blur-[100px] animate-pulse"
                    style={{ animationDelay: "1s" }}
                />
                <div
                    className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#C9A84C]/5 rounded-full blur-[80px] animate-pulse"
                    style={{ animationDelay: "2s" }}
                />

                {/* Grid overlay */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: `linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px),
        linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)`,
                        backgroundSize: "60px 60px",
                    }}
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Bottom gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
                {/* Top label */}
                <AnimatePresence>
                    {loaded && (
                        <motion.p
                            initial={{ opacity: 0, letterSpacing: "0.3em" }}
                            animate={{ opacity: 1, letterSpacing: "0.5em" }}
                            transition={{ duration: 1.2 }}
                            className="text-[#C9A84C] text-xs md:text-sm uppercase tracking-[0.5em] mb-6 font-light"
                        >
                            Bloomington, Minnesota
                        </motion.p>
                    )}
                </AnimatePresence>

                {/* Main title */}
                <AnimatePresence>
                    {loaded && (
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 leading-tight"
                            style={{ fontFamily: "Georgia, serif" }}
                        >
                            Mall of
                            <span className="block text-[#C9A84C]">
                                America
                            </span>
                        </motion.h1>
                    )}
                </AnimatePresence>

                {/* Tagline */}
                <AnimatePresence>
                    {loaded && (
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.8 }}
                            className="text-white/70 text-lg md:text-xl max-w-2xl mb-12 font-light tracking-wide"
                        >
                            More Than a Mall. A World of Its Own.
                        </motion.p>
                    )}
                </AnimatePresence>

                {/* Stats row */}
                <AnimatePresence>
                    {loaded && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 1.2 }}
                            className="flex gap-8 md:gap-16 mb-12"
                        >
                            {[
                                { value: "40M+", label: "Annual Visitors" },
                                { value: "500+", label: "Stores" },
                                { value: "5.6M", label: "Square Feet" },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <p className="text-[#C9A84C] text-2xl md:text-3xl font-bold">
                                        {stat.value}
                                    </p>
                                    <p className="text-white/50 text-xs uppercase tracking-widest mt-1">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Enter button */}
                <AnimatePresence>
                    {showButton && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                        >
                            <Button
                                onClick={onEnter}
                                className="bg-[#C9A84C] hover:bg-[#b8922e] text-black font-semibold px-10 py-6 text-sm uppercase tracking-widest transition-all duration-300 rounded-none"
                            >
                                Enter the Experience
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <p className="text-white/30 text-xs uppercase tracking-widest">
                    Scroll
                </p>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-px h-8 bg-gradient-to-b from-[#C9A84C] to-transparent"
                />
            </motion.div>
        </div>
    );
}
