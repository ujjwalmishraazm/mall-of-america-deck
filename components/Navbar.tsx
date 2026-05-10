"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";

const navItems = [
  { id: "overview", label: "Property" },
  { id: "retail", label: "Retail" },
  { id: "entertainment", label: "Entertainment" },
  { id: "dining", label: "Dining" },
  { id: "events", label: "Events" },
  { id: "sponsorship", label: "Partnerships" },
];

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") {
      setVisible(true);
      return;
    }
    const handleScroll = () => setVisible(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: "rgba(0,0,0,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "16px 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

            {/* Logo */}
            <button
              onClick={() => router.push("/")}
              style={{ color: "#C9A84C", fontWeight: "700", fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.2em", fontFamily: "Georgia, serif", background: "none", border: "none", cursor: "pointer" }}
            >
              MOA
            </button>

            {/* Nav items */}
            <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => router.push(`/${item.id}`)}
                  style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.15em", background: "none", border: "none", cursor: "pointer", color: pathname === `/${item.id}` ? "#C9A84C" : "rgba(255,255,255,0.4)", transition: "color 0.2s" }}
                  onMouseEnter={e => { if (pathname !== `/${item.id}`) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.8)"; }}
                  onMouseLeave={e => { if (pathname !== `/${item.id}`) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)"; }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => router.push("/sponsorship")}
              style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.15em", border: "1px solid #C9A84C", color: "#C9A84C", padding: "8px 20px", background: "transparent", cursor: "pointer", transition: "all 0.3s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#C9A84C"; (e.currentTarget as HTMLElement).style.color = "#000"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#C9A84C"; }}
            >
              Connect
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}