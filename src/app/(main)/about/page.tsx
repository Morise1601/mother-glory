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

const timeline = [
  { year: '1998', title: 'The Foundation', desc: 'Dr. S.S. Sharma started the academy with just 10 students in a small classroom.' },
  { year: '2005', title: 'First State Rank', desc: 'Academy produced its first state topper in medical entrance exams.' },
  { year: '2015', title: 'Digital Transition', desc: 'Launched digital learning platforms and VR-based biological laboratories.' },
  { year: '2024', title: 'Modern Campus', desc: 'Inaugurated our eco-friendly, high-tech campus with residential facilities.' },
];

const values = [
  { icon: '💎', title: 'Integrity', desc: 'We maintain the highest standards of honesty and transparency in our teaching and student interactions.' },
  { icon: '🚀', title: 'Innovation', desc: 'Constantly evolving our pedagogy with modern technology to make learning more effective and engaging.' },
  { icon: '❤️', title: 'Empathy', desc: 'Treating every student as an individual and understanding their unique challenges and aspirations.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">

      {/* Hero */}
      <header className="relative bg-primary pt-40 pb-28 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 30% 50%, #ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />
        <div className="absolute right-0 top-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold tracking-widest text-accent uppercase mb-6 border border-accent/40 rounded-full px-4 py-1">
              About Mother Glory
            </motion.span>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-heading font-extrabold text-white leading-tight mb-6">
              Nurturing Excellence <br />
              <span className="text-accent">Since 1998.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-white/70 max-w-2xl leading-relaxed">
              Founded on the principles of clarity, dedication, and results, Mother Glory has evolved into a premier destination for medical aspirants nationwide.
            </motion.p>
          </motion.div>
        </div>
      </header>

      {/* Vision & Mission */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <motion.div variants={fadeUp} className="bg-primary p-10 rounded-3xl text-white relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-light/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="text-xs font-bold tracking-widest text-accent uppercase mb-4 block">Our Vision</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold leading-snug">
              To be the benchmark for medical entrance preparation globally.
            </h2>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-xl transition-shadow duration-300">
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            <span className="text-xs font-bold tracking-widest text-primary uppercase mb-4 block">Our Mission</span>
            <p className="text-text-muted text-lg leading-relaxed">
              Our mission is to empower students with the knowledge, skills, and confidence they need to succeed in one of the world's most competitive exams while instilling values of care and professionalism.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary mb-3">A Journey of 25 Years</h2>
            <p className="text-text-muted">Milestones that define our legacy of excellence.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 hidden md:block" />

            <div className="flex flex-col gap-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year} variants={fadeUp}
                  className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Content box */}
                  <div className={`md:w-[45%] ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <div className="bg-background rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                      <h3 className="font-heading font-bold text-xl text-primary mb-2">{item.title}</h3>
                      <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {/* Centre dot */}
                  <div className="md:absolute md:left-1/2 md:-translate-x-1/2 flex flex-col items-center z-10">
                    <div className="w-14 h-14 rounded-full bg-primary text-white font-heading font-black text-sm flex items-center justify-center shadow-lg ring-4 ring-white">
                      {item.year.slice(2)}
                    </div>
                    <span className="text-xs text-text-muted font-bold mt-1 hidden md:block">{item.year}</span>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="md:w-[45%] hidden md:block" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold text-primary mb-3">Our Core Values</h2>
          <p className="text-text-muted">The principles that guide everything we do.</p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v) => (
            <motion.div
              key={v.title} variants={fadeUp}
              className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/20 group transition-all duration-300 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-primary/5 group-hover:bg-primary/10 flex items-center justify-center text-4xl mx-auto mb-6 transition-colors duration-300 group-hover:scale-110 transform">
                {v.icon}
              </div>
              <h3 className="text-xl font-heading font-bold text-text-main mb-3">{v.title}</h3>
              <p className="text-text-muted leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
