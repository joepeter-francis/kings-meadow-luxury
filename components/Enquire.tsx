"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const eventTypes = [
  "Wedding & Social",
  "Corporate & Convention",
  "Concert & Performance",
  "Exhibition & Expo",
  "Private Dinner",
  "Other",
];

export default function Enquire() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", event: "", date: "", guests: "", message: "" });

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, POST to a backend or Formspree/Resend
    setSent(true);
  };

  return (
    <section id="enquire" className="bg-onyx sec border-t border-border-gold">
      <div className="max-w-screen-xl mx-auto px-8 lg:px-16">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 lg:gap-32">

          {/* Left */}
          <div className="lg:sticky lg:top-32 self-start">
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
              className="label text-gold/60 mb-5">08 — Request</motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
              className="cinzel text-ivory leading-none mb-8"
              style={{ fontSize: "clamp(28px, 4vw, 58px)", letterSpacing: "0.1em" }}>
              Begin Your<br /><span className="text-gold-bright">Legend</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}
              className="text-ivory/40 leading-[1.85] font-light mb-12" style={{ fontSize: "14px" }}>
              Share a few details and our dedicated concierge team will be in touch
              within 24 hours with a bespoke proposal tailored to your vision.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-6">
              {[
                { label: "Address", val: "The King's Meadows, Devanahalli Road, Bangalore — 562110" },
                { label: "General Enquiries", val: "+91 80 4567 8900" },
                { label: "Weddings", val: "+91 98765 43210" },
                { label: "Corporate", val: "+91 98765 43211" },
              ].map(c => (
                <div key={c.label}>
                  <p className="label text-gold/40 mb-1" style={{ fontSize: "8px" }}>{c.label}</p>
                  <p className="text-ivory/50 font-light" style={{ fontSize: "13px" }}>{c.val}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}>
            {sent ? (
              <div className="flex flex-col items-start justify-center min-h-[400px]">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                  <div className="gold-line-h w-12 mb-8" />
                  <h3 className="cinzel text-ivory mb-4" style={{ fontSize: "clamp(20px, 3vw, 36px)", letterSpacing: "0.1em" }}>
                    Your Request<br /><span className="text-gold-bright">Has Been Received</span>
                  </h3>
                  <p className="text-ivory/40 leading-[1.85] font-light" style={{ fontSize: "14px" }}>
                    Our concierge team will review your enquiry and respond within 24 hours
                    with a bespoke proposal. We look forward to crafting your legend.
                  </p>
                </motion.div>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="label text-ivory/30 mb-2 block" style={{ fontSize: "8px" }}>Full Name</label>
                    <input name="name" value={form.name} onChange={handle} required
                      className="input-luxury" placeholder="Your Name" />
                  </div>
                  <div>
                    <label className="label text-ivory/30 mb-2 block" style={{ fontSize: "8px" }}>Email Address</label>
                    <input name="email" type="email" value={form.email} onChange={handle} required
                      className="input-luxury" placeholder="your@email.com" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="label text-ivory/30 mb-2 block" style={{ fontSize: "8px" }}>Phone Number</label>
                    <input name="phone" value={form.phone} onChange={handle}
                      className="input-luxury" placeholder="+91 98765 00000" />
                  </div>
                  <div>
                    <label className="label text-ivory/30 mb-2 block" style={{ fontSize: "8px" }}>Event Type</label>
                    <select name="event" value={form.event} onChange={handle} className="input-luxury">
                      <option value="">Select Type</option>
                      {eventTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="label text-ivory/30 mb-2 block" style={{ fontSize: "8px" }}>Preferred Date</label>
                    <input name="date" type="date" value={form.date} onChange={handle}
                      className="input-luxury" />
                  </div>
                  <div>
                    <label className="label text-ivory/30 mb-2 block" style={{ fontSize: "8px" }}>Expected Guests</label>
                    <input name="guests" value={form.guests} onChange={handle}
                      className="input-luxury" placeholder="e.g. 500" />
                  </div>
                </div>

                <div>
                  <label className="label text-ivory/30 mb-2 block" style={{ fontSize: "8px" }}>Your Vision</label>
                  <textarea name="message" value={form.message} onChange={handle} rows={4}
                    className="input-luxury resize-none" placeholder="Tell us about your event — theme, mood, anything that matters to you..." />
                </div>

                <button type="submit" className="btn-enquire w-full text-center">
                  Submit Enquiry
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
