"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "The King's Meadows transformed our daughter's wedding into something that felt pulled from a dream. Every detail — from the floral installations to the final performance — was executed with a precision and grace we had only imagined.",
    author: "Priya & Ramesh Iyer",
    occasion: "Wedding Celebration — 800 Guests",
    initial: "P",
  },
  {
    quote: "We host our annual leadership summit at a different iconic venue each year. This year, The King's Meadows set a new benchmark. The Royal Theatre's acoustics, the service calibre, and the culinary excellence were simply unmatched.",
    author: "Vikram Anand",
    occasion: "CEO, Meridian Global — Annual Summit",
    initial: "V",
  },
  {
    quote: "From the first site visit to the final curtain call of our product launch, the team at The King's Meadows felt less like vendors and more like co-curators of our brand story. The result was spectacular.",
    author: "Meera Krishnamurthy",
    occasion: "Brand Director — National Product Launch",
    initial: "M",
  },
  {
    quote: "I've attended events at the world's finest venues — the Ritz, the Grand Hyatt, venues in Dubai. The King's Meadows belongs in that conversation. The spatial intelligence, the lighting, the invisible service — it is world class.",
    author: "Arjun Nair",
    occasion: "International Event Curator",
    initial: "A",
  },
];

export default function Testimonial() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(c => (c + 1) % testimonials.length);

  return (
    <section className="bg-charcoal sec border-t border-border-gold">
      <div ref={ref} className="max-w-screen-xl mx-auto px-8 lg:px-16">

        {/* Header */}
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
              className="label text-gold/60 mb-5">07 — Testimonials</motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
              className="cinzel text-ivory leading-none"
              style={{ fontSize: "clamp(28px, 4.5vw, 62px)", letterSpacing: "0.1em" }}>
              Words from<br /><span className="text-gold-bright">Those Who Know</span>
            </motion.h2>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3">
            <button onClick={prev}
              className="w-10 h-10 border border-border-gold flex items-center justify-center text-ivory/40 hover:border-gold hover:text-gold transition-all">
              <ChevronLeft size={16} />
            </button>
            <button onClick={next}
              className="w-10 h-10 border border-border-gold flex items-center justify-center text-ivory/40 hover:border-gold hover:text-gold transition-all">
              <ChevronRight size={16} />
            </button>
          </motion.div>
        </div>

        {/* Testimonial body */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Large decorative quote mark */}
          <div className="hidden lg:block lg:col-span-1">
            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}>
              <span className="cormorant italic text-gold/15 leading-none select-none"
                style={{ fontSize: "160px", fontWeight: 300, lineHeight: 1 }}>&ldquo;</span>
            </motion.div>
          </div>

          <div className="lg:col-span-11">
            <AnimatePresence mode="wait">
              <motion.div key={current}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                <blockquote
                  className="cormorant italic text-ivory/70 leading-[1.6] mb-10"
                  style={{ fontSize: "clamp(20px, 2.5vw, 34px)", fontWeight: 300 }}>
                  &ldquo;{testimonials[current].quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-5">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                    <span className="cinzel text-gold" style={{ fontSize: "14px" }}>{testimonials[current].initial}</span>
                  </div>
                  <div>
                    <p className="cinzel text-ivory/80" style={{ fontSize: "13px", letterSpacing: "0.1em" }}>
                      {testimonials[current].author}
                    </p>
                    <p className="text-ivory/30 font-light mt-0.5" style={{ fontSize: "12px" }}>
                      {testimonials[current].occasion}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress dots */}
            <div className="flex items-center gap-2 mt-12">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className={`transition-all ${i === current ? "w-8 h-0.5 bg-gold" : "w-2 h-0.5 bg-ivory/15"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
