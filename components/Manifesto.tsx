"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const words = ["WHERE", "EVERY", "CELEBRATION", "BECOMES", "A", "LEGEND"];

const stats = [
  { val: "7,000", unit: "SQ.FT", desc: "Grand Auditorium" },
  { val: "2,200", unit: "GUESTS", desc: "Maximum Capacity" },
  { val: "6", unit: "VENUES", desc: "Signature Spaces" },
  { val: "15+", unit: "SERVICES", desc: "End-to-End" },
];

function Word({ text, delay }: { text: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.span ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className="inline-block mr-[0.2em]"
    >
      {text}
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-onyx sec">
      <div className="max-w-screen-xl mx-auto px-8 lg:px-16">

        {/* Giant statement */}
        <div className="mb-24 lg:mb-32">
          <p className="label mb-8 text-gold/60">01 — Philosophy</p>
          <h2 className="cormorant italic text-ivory/90 leading-[1.05] overflow-hidden"
            style={{ fontSize: "clamp(40px, 8vw, 110px)", fontWeight: 300 }}>
            {words.map((w, i) => <Word key={w} text={w} delay={0.1 * i} />)}
          </h2>
        </div>

        {/* Gold line */}
        <div ref={ref} className="mb-20">
          <motion.div
            initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="origin-left gold-line-h w-full"
          />
        </div>

        {/* Two-column copy */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="text-ivory/50 leading-[1.9] font-light" style={{ fontSize: "15px" }}
          >
            Welcome to The King&apos;s Meadows — Bangalore&apos;s most prestigious address
            for world-class events, weddings, and luxury hospitality. Whether you envision
            an intimate ceremony or a grand convention for two thousand, we provide
            the stage on which extraordinary moments unfold.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="text-ivory/50 leading-[1.9] font-light" style={{ fontSize: "15px" }}
          >
            Complemented by picturesque green lawns, state-of-the-art auditoriums,
            and elegant banquet halls, we offer a setting where flexibility meets
            visual allure. Conveniently positioned near Kempegowda International Airport
            and the corporate heart of Bangalore.
          </motion.p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-border-gold">
          {stats.map((s, i) => (
            <motion.div key={s.unit}
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.1 * i + 0.5 }}
              className={`p-8 lg:p-10 text-center ${i < 3 ? "border-r border-border-gold" : ""} ${i >= 2 ? "border-t border-border-gold lg:border-t-0" : ""}`}
            >
              <p className="cinzel text-gold-bright mb-1 leading-none"
                style={{ fontSize: "clamp(28px, 4vw, 52px)" }}>
                {s.val}<span className="text-gold/60 ml-1" style={{ fontSize: "0.45em", letterSpacing: "0.15em" }}>{s.unit}</span>
              </p>
              <p className="label text-ivory/30 mt-2" style={{ fontSize: "8px" }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
