'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const details = [
  { icon: '📍', title: 'Our Campus', desc: '123 Academic Excellence Way,\nUniversity District, ST 54321' },
  { icon: '📞', title: 'Direct Line', desc: '+91 98765 43210\nMon–Sat, 8:00 AM – 6:00 PM' },
  { icon: '📧', title: 'Email Inquiry', desc: 'admissions@motherglory.edu\nTypical response: < 24 hours' },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">

      {/* Hero */}
      <header className="relative bg-primary pt-40 pb-28 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />
        <div className="absolute right-0 top-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold tracking-widest text-accent uppercase mb-6 border border-accent/40 rounded-full px-4 py-1">
              Connect With Us
            </motion.span>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-heading font-extrabold text-white leading-tight mb-6">
              Let's shape the future <br />
              <span className="text-accent">together.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-white/70 max-w-2xl leading-relaxed">
              Questions about admissions, programs, or campus life? Our academic advisors are here to provide the guidance you need.
            </motion.p>
          </motion.div>
        </div>
      </header>

      {/* Form + Details */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16"
        >
          {/* Form */}
          <motion.div variants={fadeUp}>
            <h2 className="text-3xl font-heading font-bold text-primary mb-8">Send Us a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-wider text-text-main uppercase">Full Name</label>
                  <input
                    type="text" placeholder="Jane Doe"
                    className="w-full bg-white border border-gray-200 rounded-xl py-4 px-5 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-wider text-text-main uppercase">Email Address</label>
                  <input
                    type="email" placeholder="jane@example.com"
                    className="w-full bg-white border border-gray-200 rounded-xl py-4 px-5 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-wider text-text-main uppercase">Phone Number</label>
                <input
                  type="tel" placeholder="+91 98765 43210"
                  className="w-full bg-white border border-gray-200 rounded-xl py-4 px-5 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-wider text-text-main uppercase">Your Message</label>
                <textarea
                  placeholder="How can we help you?" rows={6}
                  className="w-full bg-white border border-gray-200 rounded-xl py-4 px-5 outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white rounded-xl py-4 font-bold text-lg hover:bg-primary-light hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Send Message
                <span className="group-hover:translate-x-1 transition-transform">➔</span>
              </button>
            </form>
          </motion.div>

          {/* Details */}
          <motion.div variants={fadeUp} className="flex flex-col gap-8">
            <h2 className="text-3xl font-heading font-bold text-primary">Institution Details</h2>

            <div className="flex flex-col gap-5">
              {details.map((d) => (
                <div key={d.title} className="flex items-start gap-5 p-6 bg-white rounded-2xl border border-gray-100 hover:shadow-md hover:border-primary/20 transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/5 group-hover:bg-primary/10 flex items-center justify-center text-2xl shrink-0 transition-colors">
                    {d.icon}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-text-main mb-1">{d.title}</h4>
                    <p className="text-text-muted text-sm whitespace-pre-line leading-relaxed">{d.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="p-6 bg-white rounded-2xl border border-gray-100">
              <h4 className="font-bold text-text-main mb-4">Follow Our Progress</h4>
              <div className="flex gap-3">
                {['𝕏', '📸', '🌐', '▶'].map((s, i) => (
                  <button key={i} className="w-11 h-11 rounded-full bg-primary/5 hover:bg-primary hover:text-white text-lg transition-all duration-200 flex items-center justify-center">
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Alumni card */}
            <div className="flex items-center justify-between p-6 bg-primary rounded-2xl text-white">
              <div>
                <h4 className="font-bold text-lg mb-1">Visit our alumni office</h4>
                <p className="text-white/70 text-sm">Open to all former graduates and community partners.</p>
                <button className="mt-4 text-accent font-bold text-sm hover:text-white transition-colors">
                  Schedule a Tour ➔
                </button>
              </div>
              <div className="text-5xl ml-4 opacity-60 shrink-0">🎓</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Map Placeholder */}
      <section className="pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <div className="relative rounded-3xl overflow-hidden shadow-xl h-80 md:h-[420px]">
            <img
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?q=80&w=2070&auto=format&fit=crop"
              alt="Campus Location Map"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/30" />
            {/* Marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-10">
              <div className="w-14 h-14 bg-primary rounded-full border-4 border-white shadow-xl flex items-center justify-center text-2xl">🎓</div>
              <div className="bg-white text-primary font-bold text-sm px-4 py-2 rounded-full shadow-lg">Mother Glory Institute</div>
            </div>
            {/* Controls */}
            <div className="absolute right-4 bottom-4 flex flex-col gap-2 z-10">
              {['+', '−'].map((c) => (
                <button key={c} className="w-10 h-10 bg-white rounded-xl shadow-lg font-bold text-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center text-lg">
                  {c}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
