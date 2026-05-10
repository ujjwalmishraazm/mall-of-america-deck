"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Loader from "@/components/Loader";

export default function Home() {
  const router = useRouter();

  return (
    <>
      <Loader />
      <div style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden", background: "#000" }}>

        {/* Animated Background */}
        <div style={{ position: "absolute", inset: 0 }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.05) 0%, transparent 60%)", }} />
          <div style={{ position: "absolute", inset: 0, opacity: 0.07, backgroundImage: "linear-gradient(rgba(201,168,76,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.4) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
        </div>

        {/* Content */}
        <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center", padding: "0 48px" }}>

          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.3em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ duration: 1.2 }}
            style={{ color: "#C9A84C", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5em", marginBottom: "24px" }}
          >
            Bloomington, Minnesota
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", fontWeight: "700", fontFamily: "Georgia, serif", lineHeight: "1.05", marginBottom: "24px", color: "#fff" }}
          >
            Mall of
            <span style={{ display: "block", color: "#C9A84C" }}>America</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            style={{ color: "rgba(255,255,255,0.5)", fontSize: "1.1rem", maxWidth: "500px", marginBottom: "48px", fontWeight: "300", lineHeight: "1.6" }}
          >
            More Than a Mall. A World of Its Own.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            style={{ display: "flex", gap: "64px", marginBottom: "48px" }}
          >
            {[
              { value: "40M+", label: "Annual Visitors" },
              { value: "500+", label: "Stores" },
              { value: "5.6M", label: "Square Feet" },
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <p style={{ color: "#C9A84C", fontSize: "1.75rem", fontWeight: "700" }}>{stat.value}</p>
                <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.2em", marginTop: "4px" }}>{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Enter button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            onClick={() => router.push("/explore")}
            style={{ background: "#C9A84C", color: "#000", border: "none", padding: "18px 48px", fontSize: "11px", fontWeight: "700", letterSpacing: "0.3em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s" }}
            onMouseEnter={e => (e.currentTarget.style.background = "#b8922e")}
            onMouseLeave={e => (e.currentTarget.style.background = "#C9A84C")}
          >
            Enter the Experience
          </motion.button>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}
        >
          <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.3em" }}>Press Enter</p>
        </motion.div>

      </div>
    </>
  );
}
