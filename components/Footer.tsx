"use client";
import { motion } from "framer-motion";

const nav = [
  { label: "Grand Estates", href: "#venues" },
  { label: "Experiences", href: "#experiences" },
  { label: "Hospitality", href: "#services" },
  { label: "Residences", href: "#residences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Enquire", href: "#enquire" },
];

export default function Footer() {
  return (
    <footer className="bg-onyx border-t border-border-gold">
      <div className="max-w-screen-xl mx-auto px-8 lg:px-16 py-16">

        {/* Top row */}
        <div className="grid lg:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="cinzel text-ivory mb-3" style={{ fontSize: "16px", letterSpacing: "0.25em" }}>
              THE KING&apos;S MEADOWS
            </p>
            <p className="cormorant italic text-gold/50 mb-6" style={{ fontSize: "14px" }}>
              Where Every Celebration Becomes Legend
            </p>
            <p className="text-ivory/25 font-light leading-[1.8]" style={{ fontSize: "12px" }}>
              Devanahalli Road, Bangalore — 562110<br />
              Near Kempegowda International Airport
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="label text-gold/40 mb-6" style={{ fontSize: "8px" }}>Navigate</p>
            <ul className="space-y-3">
              {nav.map(n => (
                <li key={n.href}>
                  <a href={n.href}
                    className="text-ivory/35 hover:text-ivory/70 transition-colors font-light"
                    style={{ fontSize: "13px" }}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="label text-gold/40 mb-6" style={{ fontSize: "8px" }}>Contact</p>
            <div className="space-y-4">
              {[
                { t: "General", v: "+91 80 4567 8900" },
                { t: "Weddings", v: "+91 98765 43210" },
                { t: "Corporate", v: "+91 98765 43211" },
                { t: "Email", v: "events@thekingsmeadows.com" },
              ].map(c => (
                <div key={c.t}>
                  <span className="label text-gold/30 mr-2" style={{ fontSize: "8px" }}>{c.t}</span>
                  <span className="text-ivory/35 font-light" style={{ fontSize: "13px" }}>{c.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="gold-line-h w-full mb-10 opacity-20" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-ivory/20 font-light" style={{ fontSize: "11px" }}>
            © {new Date().getFullYear()} The King&apos;s Meadows. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-ivory/20 hover:text-ivory/40 transition-colors font-light" style={{ fontSize: "11px" }}>Privacy Policy</a>
            <a href="#" className="text-ivory/20 hover:text-ivory/40 transition-colors font-light" style={{ fontSize: "11px" }}>Terms of Use</a>
            <a href="#" className="text-ivory/20 hover:text-ivory/40 transition-colors font-light" style={{ fontSize: "11px" }}>Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
