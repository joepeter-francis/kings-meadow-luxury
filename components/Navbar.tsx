"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const links = [
  { label: "Grand Estates", href: "#venues" },
  { label: "Experiences", href: "#experiences" },
  { label: "Residences", href: "#residences" },
  { label: "Gallery", href: "#gallery" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? "bg-onyx/95 backdrop-blur-md border-b border-border-gold" : "bg-transparent"}`}>
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-16">
          <div className="flex items-center justify-between h-[72px]">

            {/* Left nav */}
            <nav className="hidden lg:flex items-center gap-10">
              {links.slice(0, 2).map(l => (
                <a key={l.href} href={l.href} className="nav-item">{l.label}</a>
              ))}
            </nav>

            {/* Center logo */}
            <a href="#hero" className="absolute left-1/2 -translate-x-1/2">
              <Image
                src="https://www.thekingsmeadows.com/wp-content/uploads/2024/03/Logo.png"
                alt="The King's Meadows"
                width={110} height={36}
                className="h-9 w-auto object-contain brightness-200"
                unoptimized
              />
            </a>

            {/* Right nav */}
            <div className="hidden lg:flex items-center gap-10">
              {links.slice(2).map(l => (
                <a key={l.href} href={l.href} className="nav-item">{l.label}</a>
              ))}
              <a href="#enquire" className="btn-enquire">Enquire</a>
            </div>

            {/* Mobile toggle */}
            <button onClick={() => setOpen(!open)} className="lg:hidden text-ivory/60 hover:text-ivory ml-auto">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-onyx/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="cinzel text-2xl tracking-ultra text-ivory/70 hover:text-gold transition-colors uppercase">
              {l.label}
            </a>
          ))}
          <a href="#enquire" onClick={() => setOpen(false)} className="btn-enquire mt-4">Enquire Now</a>
        </div>
      )}
    </>
  );
}
