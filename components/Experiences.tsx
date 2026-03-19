"use client";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const experiences = [
  {
    index: "I",
    category: "Weddings & Social",
    title: "A Love Story\nDeservingly Grand",
    body: "From intimate ceremonies to receptions commanding 2,200 guests, The King's Meadows elevates every union into an enduring legend. Our dedicated wedding specialists orchestrate each moment — from the first petal to the last dance.",
    occasions: ["Theme Weddings", "Receptions & Galas", "Engagement Ceremonies", "Pre & Post Functions", "Anniversaries", "Family Celebrations"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/ASHK1682.jpg",
  },
  {
    index: "II",
    category: "Corporate & Conventions",
    title: "Boardrooms to\nGrand Conventions",
    body: "For the discerning executive, The King's Meadows provides a setting that commands respect and inspires brilliance — from intimate leadership dinners to international conventions for 2,200+ delegates.",
    occasions: ["International Conferences", "Product Launches", "Medical Seminars", "Corporate Galas", "Exhibitions & Expos", "Car & Fashion Shows"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/02/eventImg03.jpg",
  },
  {
    index: "III",
    category: "Concerts & Performances",
    title: "Where Talent\nFinds Its Stage",
    body: "Purpose-built to stage the widest spectrum of artistic expression. The Royal Theatre's state-of-the-art acoustics, intelligent lighting, and grand stage transform every performance into an unforgettable spectacle.",
    occasions: ["Musical Concerts", "Award Functions", "Fashion Shows", "Theatre Productions", "Film Premieres", "Comedy & Dance Shows"],
    img: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/DSC_5868-new-3-2-1.jpg",
  },
];

function ExperiencePanel({ exp, i }: { exp: typeof experiences[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const reverse = i % 2 === 1;

  return (
    <div ref={ref} className={`grid lg:grid-cols-2 gap-0 ${reverse ? "lg:grid-flow-dense" : ""}`}>
      {/* Image side */}
      <div className={`relative overflow-hidden h-[60vh] lg:h-auto min-h-[500px] ${reverse ? "lg:col-start-2" : ""}`}>
        <motion.div style={{ y: imgY }} className="absolute inset-[-10%] parallax-img">
          <Image src={exp.img} alt={exp.title} fill className="object-cover" sizes="50vw" unoptimized />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-onyx/60 via-onyx/20 to-transparent" />
        {/* Roman numeral overlay */}
        <div className="absolute top-8 right-8 cormorant italic text-ivory/10 leading-none select-none"
          style={{ fontSize: "clamp(80px, 12vw, 160px)", fontWeight: 300 }}>
          {exp.index}
        </div>
      </div>

      {/* Content side */}
      <div className={`bg-charcoal flex flex-col justify-center p-12 lg:p-20 ${reverse ? "lg:col-start-1 lg:row-start-1" : ""}`}>
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7 }} className="label text-gold/60 mb-5">{exp.category}</motion.p>

        <motion.h3
          initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="cormorant italic text-ivory leading-[1.1] mb-8"
          style={{ fontSize: "clamp(32px, 4vw, 60px)", fontWeight: 300 }}>
          {exp.title.split("\n").map((l, i) => <span key={i} className="block">{l}</span>)}
        </motion.h3>

        <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="origin-left gold-line-h w-16 mb-8" />

        <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-ivory/45 leading-[1.85] font-light mb-8" style={{ fontSize: "14px" }}>
          {exp.body}
        </motion.p>

        <motion.ul initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="grid grid-cols-2 gap-x-6 gap-y-2 mb-10">
          {exp.occasions.map(o => (
            <li key={o} className="flex items-center gap-2 text-ivory/40 font-light" style={{ fontSize: "12px" }}>
              <span className="w-3 h-px bg-gold/40 flex-shrink-0" />
              {o}
            </li>
          ))}
        </motion.ul>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.45 }}>
          <a href="#enquire" className="btn-enquire inline-block">Plan This Experience</a>
        </motion.div>
      </div>
    </div>
  );
}

export default function Experiences() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="experiences" className="bg-onyx">
      <div ref={ref} className="max-w-screen-xl mx-auto px-8 lg:px-16 pt-28 pb-16">
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
          className="label text-gold/60 mb-5">03 — Experiences</motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="cinzel text-ivory mb-20 leading-none"
          style={{ fontSize: "clamp(28px, 4.5vw, 62px)", letterSpacing: "0.1em" }}>
          Curated for the<br /><span className="text-gold-bright">Extraordinary</span>
        </motion.h2>
      </div>
      {experiences.map((exp, i) => <ExperiencePanel key={exp.index} exp={exp} i={i} />)}
    </section>
  );
}
