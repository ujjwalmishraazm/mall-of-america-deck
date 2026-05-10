"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";

const sections = [
  { id: "overview", title: "The Property", subtitle: "Scale, Location & Vision", stat: "5.6M sq ft", gradient: "radial-gradient(ellipse at 30% 50%, rgba(59,130,246,0.15) 0%, transparent 70%)" },
  { id: "retail", title: "Retail", subtitle: "500+ Stores, 4 Floors", stat: "95% Occupancy", gradient: "radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.15) 0%, transparent 70%)" },
  { id: "entertainment", title: "Entertainment", subtitle: "Largest Indoor Theme Park", stat: "50+ Attractions", gradient: "radial-gradient(ellipse at 30% 50%, rgba(239,68,68,0.15) 0%, transparent 70%)" },
  { id: "dining", title: "Dining", subtitle: "Global Cuisine & Lifestyle", stat: "50+ Restaurants", gradient: "radial-gradient(ellipse at 30% 50%, rgba(249,115,22,0.15) 0%, transparent 70%)" },
  { id: "events", title: "Events", subtitle: "400+ Events Annually", stat: "15,000 Capacity", gradient: "radial-gradient(ellipse at 30% 50%, rgba(34,197,94,0.15) 0%, transparent 70%)" },
  { id: "sponsorship", title: "Partnerships", subtitle: "Sponsorship & Brand Deals", stat: "500M+ Impressions", gradient: "radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.15) 0%, transparent 70%)" },
];

export default function ExplorePage() {
  const router = useRouter();

  return (
    <PageTransition>
      <div style={{ minHeight: "100vh", background: "#000", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "96px 48px" }}>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ color: "#C9A84C", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.5em", marginBottom: "12px" }}
        >
          Explore the Property
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: "700", fontFamily: "Georgia, serif", textAlign: "center", marginBottom: "64px", color: "#fff" }}
        >
          Choose Your Journey
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", maxWidth: "1152px", width: "100%" }}>
          {sections.map((section, i) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => router.push(`/${section.id}`)}
              style={{ position: "relative", border: "1px solid rgba(255,255,255,0.08)", padding: "40px 32px", cursor: "pointer", overflow: "hidden", minHeight: "200px", display: "flex", flexDirection: "column", justifyContent: "space-between", transition: "border-color 0.3s", background: "#0a0a0a" }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.4)";
                (e.currentTarget as HTMLElement).style.background = "#111";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLElement).style.background = "#0a0a0a";
              }}
            >
              <div style={{ position: "absolute", inset: 0, background: section.gradient, opacity: 0.6 }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "700", fontFamily: "Georgia, serif", color: "#fff", marginBottom: "8px" }}>
                  {section.title}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem" }}>{section.subtitle}</p>
              </div>
              <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "32px" }}>
                <span style={{ color: "#C9A84C", fontWeight: "700", fontSize: "1.1rem" }}>{section.stat}</span>
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "1.2rem" }}>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}