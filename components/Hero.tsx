"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

const BRAND = "THE KING'S MEADOWS";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} id="hero" className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center">

      {/* Parallax background */}
      <motion.div style={{ y: imgY }} className="absolute inset-[-15%] parallax-img">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(https://www.thekingsmeadows.com/wp-content/uploads/2024/02/banner.jpg)" }}
        />
      </motion.div>

      {/* Layered overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-onyx/80 via-onyx/55 to-onyx/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-onyx/40 via-transparent to-onyx/40" />

      {/* Vertical gold lines — architectural detail */}
      <div className="absolute left-16 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent hidden xl:block" />
      <div className="absolute right-16 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent hidden xl:block" />

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 text-center px-6 max-w-6xl mx-auto">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1.6, delay: 0.3 }}
          className="label text-gold/70 mb-8 block"
        >
          Bangalore &nbsp;·&nbsp; India &nbsp;·&nbsp; Est. 2024
        </motion.div>

        {/* Brand name — character stagger */}
        <h1 className="cinzel font-normal leading-none mb-6 overflow-hidden" style={{ fontSize: "clamp(28px, 6.5vw, 90px)", letterSpacing: "0.18em" }}>
          {BRAND.split("").map((char, i) => (
            <motion.span key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.028, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h1>

        {/* Gold ornamental line */}
        <motion.div
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-6 origin-center"
          style={{ width: "240px", height: "1px", background: "linear-gradient(to right, transparent, #b8965c, transparent)" }}
        />

        {/* Italic subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.9 }}
          className="cormorant italic text-ivory/70 mb-12"
          style={{ fontSize: "clamp(18px, 2.5vw, 30px)", fontWeight: 300, letterSpacing: "0.05em" }}
        >
          Where Every Celebration Becomes Legend
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a href="#venues" className="btn-enquire" style={{ borderColor: "rgba(242,237,229,0.3)", color: "#f2ede5" }}>
            Explore Grand Estates
          </a>
          <a href="#enquire" className="btn-enquire">
            Reserve Your Event
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="label text-ivory/30" style={{ fontSize: "8px" }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown size={16} className="text-gold/50" />
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-onyx to-transparent" />
    </section>
  );
}
