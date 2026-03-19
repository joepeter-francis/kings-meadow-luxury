"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

const images = [
  { src: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/ASHK1682.jpg", span: "col-span-2 row-span-2", label: "Grand Wedding" },
  { src: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/DSC_5868-new-3-2-1.jpg", span: "col-span-1 row-span-1", label: "Royal Theatre" },
  { src: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/DSC_6061-new-3-2-scaled.jpg", span: "col-span-1 row-span-1", label: "Meadow View" },
  { src: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/theatre.jpg", span: "col-span-1 row-span-2", label: "The Theatre" },
  { src: "https://www.thekingsmeadows.com/wp-content/uploads/2024/02/DJI_0175.jpg", span: "col-span-2 row-span-1", label: "Aerial Estate" },
  { src: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/DSC_5804-new-copy-scaled.jpg", span: "col-span-1 row-span-1", label: "Windflower" },
  { src: "https://www.thekingsmeadows.com/wp-content/uploads/2024/02/eventImg03.jpg", span: "col-span-1 row-span-1", label: "Corporate" },
  { src: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/DSC_2715-scaled.jpg", span: "col-span-1 row-span-1", label: "Sunnyside" },
  { src: "https://www.thekingsmeadows.com/wp-content/uploads/2024/03/DSC_0941.jpg", span: "col-span-1 row-span-1", label: "Open Acres" },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="gallery" className="bg-onyx sec">
      <div className="max-w-screen-xl mx-auto px-8 lg:px-16">

        {/* Header */}
        <div ref={ref} className="mb-16">
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
            className="label text-gold/60 mb-5">06 — The Estate</motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.1 }}
            className="cinzel text-ivory leading-none"
            style={{ fontSize: "clamp(28px, 4.5vw, 62px)", letterSpacing: "0.1em" }}>
            Seen to Be<br /><span className="text-gold-bright">Believed</span>
          </motion.h2>
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-3 lg:grid-cols-4 auto-rows-[200px] lg:auto-rows-[260px] gap-px bg-border-gold">
          {images.map((img, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.06 * i }}
              onClick={() => setLightbox(i)}
              className={`${img.span} relative overflow-hidden group bg-charcoal`}
            >
              <Image
                src={img.src} alt={img.label} fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw" unoptimized
              />
              <div className="absolute inset-0 bg-onyx/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <p className="absolute bottom-4 left-4 label text-ivory/0 group-hover:text-ivory/70 transition-colors duration-300" style={{ fontSize: "9px" }}>
                {img.label}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-onyx/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-ivory/50 hover:text-ivory transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl aspect-video"
              onClick={e => e.stopPropagation()}
            >
              <Image
                src={images[lightbox].src} alt={images[lightbox].label} fill
                className="object-contain" sizes="100vw" unoptimized
              />
            </motion.div>
            <p className="absolute bottom-8 left-1/2 -translate-x-1/2 label text-ivory/30" style={{ fontSize: "9px" }}>
              {images[lightbox].label}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
