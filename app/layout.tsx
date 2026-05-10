import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar";
import ARIAButton from "@/components/arial/ARIAButton";

export const metadata: Metadata = {
  title: "Mall of America — Interactive Sales Deck",
  description: "The premier retail and entertainment destination in North America.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ background: "#000", color: "#fff", overflowX: "hidden" }}>
        <Navbar />
        {children}
        <ARIAButton />
      </body>
    </html>
  );
}
