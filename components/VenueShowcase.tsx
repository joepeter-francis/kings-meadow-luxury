"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const venues = [
  {
    num: "01",
    name: "The Royal Theatre",
    tagline: "The Grand Salon",
    size: "7,000 sq.ft",
    cap: "2,200 Guests",
    type: "Auditorium & Convention",
    desc: "Bangalore's most transformative event stage. State-of-the-art acoustics, tiered balcony, and intelligent lighting converge to create an atmosphere of unrivalled grandeur — from lavish weddings to international conventions.",
    features: ["Tiered Balcony", "Stage & Greenrooms", "AV Technology", "Intelligent Lighting", "2,200 Capacity"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/theatre.jpg",
  },
  {
    num: "02",
    name: "Meadow View Hall",
    tagline: "The Glass Salon",
    size: "5,000 sq.ft",
    cap: "500 Guests",
    type: "Exhibition & Gala",
    desc: "Floor-to-ceiling glass doors open to verdant lawns and sparkling fountains — a setting of effortless elegance for gala dinners, exhibitions, and cocktail receptions.",
    features: ["Glass Doors to Gardens", "Fountain Access", "Lounge & Kitchen", "Standing & Seated"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/DSC_6061-new-3-2-scaled.jpg",
  },
  {
    num: "03",
    name: "Windflower",
    tagline: "The Intimate Salon",
    size: "Bespoke Capacity",
    cap: "Curated Events",
    type: "Private Banquet",
    desc: "An intimate sanctuary of refined elegance — ideal for pre-wedding ceremonies, corporate dinners, and celebrations where every detail is personal, deliberate, and unforgettable.",
    features: ["Intimate Ambience", "Custom Layouts", "Dedicated Staff", "Climate Controlled"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/DSC_5804-new-copy-scaled.jpg",
  },
  {
    num: "04",
    name: "Sunnyside",
    tagline: "The Light Salon",
    size: "Versatile Layout",
    cap: "Flexible Gatherings",
    type: "Daytime Venue",
    desc: "Bathed in natural light, Sunnyside radiates warmth and possibility. From morning brunches to afternoon soirées, this luminous space transforms with grace.",
    features: ["Natural Daylight", "Terrace Access", "Premium Furnishings", "Flexible Seating"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/DSC_2715-scaled.jpg",
  },
  {
    num: "05",
    name: "The Meadow",
    tagline: "The Open-Air Estate",
    size: "Expansive Grounds",
    cap: "Grand Outdoor Events",
    type: "Outdoor Lawn",
    desc: "A breezy green expanse where celebrations breathe freely. Manicured lawns, fountains, and a Royal Gate entrance create a backdrop of natural magnificence.",
    features: ["Royal Gate Entrance", "Landscaped Lawns", "Fountain Feature", "Kitchen Access"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/02/DJI_0175.jpg",
  },
  {
    num: "06",
    name: "The Open Acres",
    tagline: "The Festival Grounds",
    size: "Expansive Ground",
    cap: "Festivals & Expos",
    type: "Multi-use Outdoor",
    desc: "An open canvas for festivals, expos, car launches, and drive-in events. With valet, lighting, and logistics in place, the only limit is imagination.",
    features: ["Event Parking", "Valet Services", "Night Lighting", "Traffic Management"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/DSC_0941.jpg",
  },
];

export default function VenueShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const scrollTo = (idx: number) => {
    const n = Math.max(0, Math.min(idx, venues.length - 1));
    setCurrent(n);
    trackRef.current?.scrollTo({ left: n * window.innerWidth, behavior: "smooth" });
  };

  const handleScroll = () => {
    if (!trackRef.current) return;
    const idx = Math.round(trackRef.current.scrollLeft / window.innerWidth);
    setCurrent(idx);
  };

  return (
    <section id="venues" className="bg-charcoal">

      {/* Section header */}
      <div ref={headerRef} className="max-w-screen-xl mx-auto px-8 lg:px-16 pt-28 pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={headerInView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
              className="label text-gold/60 mb-5">02 — Grand Estates</motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }} animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
              className="cinzel text-ivory leading-none"
              style={{ fontSize: "clamp(32px, 5vw, 68px)", letterSpacing: "0.1em" }}>
              Six Extraordinary<br />
              <span className="text-gold-bright">Venues</span>
            </motion.h2>
          </div>
          {/* Navigation arrows */}
          <motion.div initial={{ opacity: 0 }} animate={headerInView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-4">
            <button onClick={() => scrollTo(current - 1)} disabled={current === 0}
              className="w-12 h-12 border border-border-gold flex items-center justify-center text-ivory/50 hover:border-gold hover:text-gold disabled:opacity-20 transition-all">
              <ArrowLeft size={16} />
            </button>
            <span className="label text-ivory/30" style={{ fontSize: "9px" }}>
              {String(current + 1).padStart(2, "0")} / {String(venues.length).padStart(2, "0")}
            </span>
            <button onClick={() => scrollTo(current + 1)} disabled={current === venues.length - 1}
              className="w-12 h-12 border border-border-gold flex items-center justify-center text-ivory/50 hover:border-gold hover:text-gold disabled:opacity-20 transition-all">
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Horizontal scroll carousel */}
      <div ref={trackRef} className="h-scroll-track" style={{ height: "75vh", minHeight: "500px" }} onScroll={handleScroll}>
        {venues.map((v, i) => (
          <div key={v.num} className="h-scroll-slide relative overflow-hidden">
            {/* Background image */}
            <Image src={v.img} alt={v.name} fill className="object-cover" sizes="100vw" unoptimized />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-onyx/95 via-onyx/60 to-onyx/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-transparent" />

            {/* Ghost number */}
            <span className="venue-num">{v.num}</span>

            {/* Content */}
            <div className="absolute bottom-0 left-0 p-10 lg:p-16 max-w-xl">
              <p className="label text-gold mb-3">{v.type}</p>
              <p className="cormorant italic text-gold/60 text-xl mb-1">{v.tagline}</p>
              <h3 className="cinzel text-ivory mb-3 leading-none" style={{ fontSize: "clamp(28px, 4vw, 54px)", letterSpacing: "0.08em" }}>
                {v.name}
              </h3>
              <div className="flex items-center gap-4 mb-5">
                <span className="label text-ivory/40" style={{ fontSize: "8px" }}>{v.size}</span>
                <span className="w-1 h-1 rounded-full bg-gold/40" />
                <span className="label text-ivory/40" style={{ fontSize: "8px" }}>{v.cap}</span>
              </div>
              <p className="text-ivory/50 leading-relaxed mb-6 font-light" style={{ fontSize: "14px" }}>{v.desc}</p>
              <ul className="flex flex-wrap gap-2 mb-6">
                {v.features.map(f => (
                  <li key={f} className="text-ivory/40 border border-border-gold px-3 py-1.5"
                    style={{ fontSize: "9px", letterSpacing: "0.12em", fontFamily: "var(--font-cinzel)" }}>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#enquire" className="btn-enquire inline-block">Reserve This Space</a>
            </div>

            {/* Slide counter */}
            <div className="absolute top-8 right-8 label text-ivory/20" style={{ fontSize: "9px" }}>
              {v.num} / {String(venues.length).padStart(2, "0")}
            </div>
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 py-8">
        {venues.map((_, i) => (
          <button key={i} onClick={() => scrollTo(i)}
            className={`transition-all ${i === current ? "w-8 h-0.5 bg-gold" : "w-2 h-0.5 bg-ivory/20"}`}
          />
        ))}
      </div>
    </section>
  );
}
