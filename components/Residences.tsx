"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const suites = [
  {
    num: "01",
    name: "The Royal Suite",
    tagline: "Sovereign Quarters",
    sqft: "1,200 sq.ft",
    desc: "The pinnacle of in-house luxury. A private world unto itself — master bedroom, drawing room, kitchenette, and a panoramic balcony overlooking the estate gardens.",
    amenities: ["Panoramic Balcony", "Private Drawing Room", "Butler Service", "Bespoke Minibar", "Rain Shower & Jacuzzi"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/02/rooms01.jpg",
  },
  {
    num: "02",
    name: "The Premier Room",
    tagline: "Refined Comfort",
    sqft: "650 sq.ft",
    desc: "A sanctuary of calm. Plush king-size bed, bespoke furnishings, and a marble bathroom — every element chosen to deliver a sleep experience worthy of royalty.",
    amenities: ["King-size Bed", "Marble Bathroom", "Smart Controls", "Nespresso Station", "Garden View"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/02/rooms02.jpg",
  },
  {
    num: "03",
    name: "The Deluxe Room",
    tagline: "Elegant Repose",
    sqft: "480 sq.ft",
    desc: "Timeless elegance distilled. Warm amber tones, handpicked art, and an en-suite that rivals the finest boutique hotels — the ideal base for the discerning traveller.",
    amenities: ["Queen-size Bed", "Walk-in Shower", "Writing Desk", "Curated Minibar", "City View"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/02/rooms03.jpg",
  },
];

export default function Residences() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="residences" className="bg-surface sec">
      <div className="max-w-screen-xl mx-auto px-8 lg:px-16">

        {/* Header */}
        <div ref={ref} className="mb-20 lg:mb-28">
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
            className="label text-gold/60 mb-5">05 — Residences</motion.p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
              className="cinzel text-ivory leading-none"
              style={{ fontSize: "clamp(28px, 4.5vw, 62px)", letterSpacing: "0.1em" }}>
              Rest as Well as<br /><span className="text-gold-bright">You Celebrate</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.25 }}
              className="text-ivory/40 leading-[1.85] font-light max-w-sm" style={{ fontSize: "14px" }}>
              Our rooms and suites mirror the grandeur of the estate — immaculate
              retreats for guests, families, and corporate delegations.
            </motion.p>
          </div>
        </div>

        {/* Suites grid */}
        <div className="grid lg:grid-cols-3 gap-px bg-border-gold">
          {suites.map((s, i) => (
            <SuiteCard key={s.num} suite={s} delay={0.1 * i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center">
          <a href="#enquire" className="btn-enquire inline-block">Enquire About Residency</a>
        </motion.div>
      </div>
    </section>
  );
}

function SuiteCard({ suite, delay }: { suite: typeof suites[0]; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      className="bg-charcoal group flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/2]">
        <Image src={suite.img} alt={suite.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="33vw" unoptimized />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
        {/* Ghost number */}
        <span className="absolute top-4 right-5 cormorant italic text-ivory/8 leading-none select-none pointer-events-none"
          style={{ fontSize: "clamp(60px, 8vw, 100px)", fontWeight: 300 }}>{suite.num}</span>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-1">
        <p className="cormorant italic text-gold/60 mb-1" style={{ fontSize: "13px" }}>{suite.tagline}</p>
        <h3 className="cinzel text-ivory mb-1" style={{ fontSize: "clamp(16px, 2vw, 22px)", letterSpacing: "0.1em" }}>{suite.name}</h3>
        <p className="label text-ivory/25 mb-5" style={{ fontSize: "8px" }}>{suite.sqft}</p>

        <div className="origin-left gold-line-h w-10 mb-5" />

        <p className="text-ivory/40 leading-[1.8] font-light mb-6 flex-1" style={{ fontSize: "13px" }}>{suite.desc}</p>

        <ul className="space-y-1.5">
          {suite.amenities.map(a => (
            <li key={a} className="flex items-center gap-2.5 text-ivory/30 font-light" style={{ fontSize: "11px" }}>
              <span className="w-3 h-px bg-gold/30 flex-shrink-0" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
