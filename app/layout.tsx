import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-cinzel", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const jost = Jost({ subsets: ["latin"], weight: ["200", "300", "400"], variable: "--font-jost", display: "swap" });

export const metadata: Metadata = {
  title: "The King's Meadows | Luxury 5-Star Event Venue · Bangalore",
  description: "Bangalore's definitive 5-star event destination. Intimate celebrations to grand conventions — The King's Meadows delivers an unrivalled standard of elegance, hospitality, and sophistication near Kempegowda International Airport.",
  keywords: ["5 star hotel Bangalore", "luxury wedding venue Bangalore", "five star resort Bangalore", "grand ballroom Bangalore", "luxury corporate venue Bangalore", "royal wedding venue India", "The Kings Meadows", "premium event venue Bangalore", "luxury banquet hall Bangalore"],
  openGraph: {
    type: "website", locale: "en_IN",
    url: "https://kings-meadow-luxury.pixelndpitch.com",
    title: "The King's Meadows | Luxury 5-Star Event Venue · Bangalore",
    description: "Where every celebration becomes legend. Bangalore's most prestigious address for weddings, grand events, and luxury hospitality.",
    images: [{ url: "https://www.thekingsmeadows.com/wp-content/uploads/2024/02/banner.jpg", width: 1200, height: 630, alt: "The King's Meadows — Luxury Event Venue Bangalore" }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  alternates: { canonical: "https://kings-meadow-luxury.pixelndpitch.com" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  );
}
