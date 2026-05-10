"use client";

import { motion } from "framer-motion";
import StatCounter from "@/components/StatCounter";
import { mallData } from "@/lib/mallData";
import { Button } from "@/components/ui/button";

export default function Overview() {
  return (
    <section style={{ minHeight: "100vh", background: "#000", color: "#fff", padding: "72px 48px 48px" }}>
      <div style={{ maxWidth: "1152px", margin: "0 auto" }}>

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ color: "#C9A84C", fontSize: "10px", letterSpacing: "0.5em", textTransform: "uppercase", marginBottom: "12px", textAlign: "center" }}
        >
          The Property
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: "700", textAlign: "center", marginBottom: "16px", fontFamily: "Georgia, serif", lineHeight: "1.15", letterSpacing: "-0.01em" }}
        >
          Not Just a Mall.
          <span style={{ display: "block", color: "#C9A84C" }}>A Destination.</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ color: "rgba(255,255,255,0.5)", textAlign: "center", maxWidth: "640px", margin: "0 auto 48px", fontSize: "1rem", lineHeight: "1.7", fontWeight: "300" }}
        >
          Located in the heart of the Twin Cities metro, Mall of America is North America's
          largest retail and entertainment destination — drawing visitors from all 50 states
          and 80+ countries every single year.
        </motion.p>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", marginBottom: "64px", border: "1px solid rgba(255,255,255,0.08)", padding: "40px 32px" }}
        >
          <StatCounter value={40} suffix="M+" label="Annual Visitors" />
          <StatCounter value={500} suffix="+" label="Stores" />
          <StatCounter value={12000} suffix="+" label="Employees" />
          <StatCounter value={80} suffix="+" label="Countries Reached" />
        </motion.div>

        {/* Two column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "start", marginBottom: "64px" }}>

          {/* Left — Location */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "16px", color: "#C9A84C", fontFamily: "Georgia, serif" }}>
              Perfectly Located
            </h3>
            <p style={{ color: "rgba(255,255,255,0.5)", lineHeight: "1.7", marginBottom: "20px", fontSize: "0.9rem", fontWeight: "300" }}>
              Situated minutes from Minneapolis-St. Paul International Airport,
              Mall of America is accessible to over 30 million people within a
              one-day drive. With direct transit connections and two on-site hotels,
              visitors don't just shop — they stay.
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                "Minutes from MSP International Airport",
                "Direct light rail connection",
                "30M+ people within 1-day drive",
                "2 connected luxury hotels",
                "12,550 free parking spaces",
              ].map((item) => (
                <li key={item} style={{ display: "flex", alignItems: "center", gap: "10px", color: "rgba(255,255,255,0.6)", fontSize: "0.85rem" }}>
                  <span style={{ color: "#C9A84C", flexShrink: 0 }}>→</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right — Demographics */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ border: "1px solid rgba(255,255,255,0.08)", padding: "28px" }}
          >
            <h3 style={{ fontSize: "1.25rem", fontWeight: "700", marginBottom: "24px", color: "#fff", fontFamily: "Georgia, serif" }}>
              Visitor Demographics
            </h3>
            {[
              { label: "College Educated", value: "68%", width: "68%" },
              { label: "Household Income $75k+", value: "60%", width: "60%" },
              { label: "Out-of-State Tourists", value: "40%", width: "40%" },
              { label: "International Visitors", value: "10%", width: "10%" },
            ].map((item) => (
              <div key={item.label} style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "6px" }}>
                  <span style={{ color: "rgba(255,255,255,0.5)" }}>{item.label}</span>
                  <span style={{ color: "#C9A84C", fontWeight: "700" }}>{item.value}</span>
                </div>
                <div style={{ height: "1px", background: "rgba(255,255,255,0.08)", width: "100%" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: item.width }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    style={{ height: "1px", background: "#C9A84C" }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center" }}
        >
          <Button
            style={{ background: "transparent", border: "1px solid #C9A84C", color: "#C9A84C", padding: "16px 40px", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", borderRadius: "0", transition: "all 0.3s" }}
            onMouseEnter={e => { (e.target as HTMLElement).style.background = "#C9A84C"; (e.target as HTMLElement).style.color = "#000"; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.background = "transparent"; (e.target as HTMLElement).style.color = "#C9A84C"; }}
          >
            {mallData.cta.general}
          </Button>
        </motion.div>

      </div>
    </section>
  );
}