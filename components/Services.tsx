"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const services = [
  { n: "01", title: "Food & Catering", sub: "The Culinary Art", desc: "From regional and ethnic feasts to live barbeque counters and multi-course continental dinners, our culinary team crafts menus as memorable as the occasion itself." },
  { n: "02", title: "Décor & Design", sub: "The Visual Art", desc: "Theme planning, floral installations, stage design, intelligent lighting, and bespoke tablescaping — transforming spaces into breathtaking visual narratives." },
  { n: "03", title: "Event Management", sub: "The Orchestration", desc: "End-to-end coordination from concept to curtain call. Our seasoned team manages every vendor, every guest, and every moment with precision and grace." },
  { n: "04", title: "Technology & Production", sub: "The Technical Art", desc: "State-of-the-art AV production, projection mapping, live streaming, and special effects — the technical excellence that brings performances to life." },
  { n: "05", title: "Virtual & Hybrid", sub: "The Connected Event", desc: "Broadcast-grade production for global audiences. Webcasts, webinars, and hybrid experiences engineered for seamless engagement across distances." },
  { n: "06", title: "Onsite Logistics", sub: "The Foundation", desc: "Security, staffing, first aid, signage, and flawless logistics — the invisible architecture that ensures every experience runs without a whisper of disruption." },
  { n: "07", title: "Event Communication", sub: "The Story", desc: "Digital campaigns, email marketing, motion graphics, and pre-event communication that build anticipation and ensure your event is spoken about long after." },
  { n: "08", title: "Exhibitor Management", sub: "The Exhibition", desc: "From stall installation to lead retrieval, full-spectrum exhibition management for national and international events — executed with exacting standards." },
];

export default function Services() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="bg-onyx sec border-t border-border-gold">
      <div className="max-w-screen-xl mx-auto px-8 lg:px-16">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left sticky heading */}
          <div className="lg:sticky lg:top-32">
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
              className="label text-gold/60 mb-5">04 — Hospitality</motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
              className="cinzel text-ivory leading-none mb-8"
              style={{ fontSize: "clamp(28px, 4vw, 60px)", letterSpacing: "0.1em" }}>
              The Art of<br /><span className="text-gold-bright">Every Detail</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}
              className="text-ivory/40 leading-[1.85] font-light mb-10" style={{ fontSize: "14px" }}>
              The King&apos;s Meadows offers fifteen distinct services — each executed
              by specialists who understand that true luxury lies in the details
              that others overlook.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }}>
              <a href="#enquire" className="btn-enquire inline-block">Request Full Proposal</a>
            </motion.div>

            {/* Decorative image */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.4 }}
              className="hidden lg:block mt-16 relative aspect-[4/3] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url(https://www.thekingsmeadows.com/wp-content/uploads/2024/02/servce07.jpg)" }}
              />
              <div className="absolute inset-0 bg-onyx/50" />
            </motion.div>
          </div>

          {/* Right: service accordion */}
          <div>
            {services.map((s, i) => (
              <motion.div key={s.n}
                initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.05 * i + 0.2 }}
                className="service-row">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between py-6 text-left">
                  <div className="flex items-center gap-6">
                    <span className="label text-gold/30" style={{ fontSize: "8px", minWidth: "22px" }}>{s.n}</span>
                    <div>
                      <p className="cinzel text-ivory/80 hover:text-ivory transition-colors"
                        style={{ fontSize: "clamp(13px, 1.5vw, 17px)", letterSpacing: "0.12em" }}>{s.title}</p>
                      <p className="cormorant italic text-ivory/30 mt-0.5" style={{ fontSize: "13px" }}>{s.sub}</p>
                    </div>
                  </div>
                  <span className="text-gold/40 flex-shrink-0 ml-4">
                    {open === i ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}>
                      <p className="text-ivory/40 pb-6 pl-10 font-light leading-relaxed" style={{ fontSize: "13px" }}>
                        {s.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
