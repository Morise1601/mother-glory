'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const programs = [
  {
    title: 'NEET Foundation',
    subtitle: 'For Class 9th & 10th',
    desc: 'Build a solid conceptual base in Science and Mathematics to stay ahead of the curve.',
    features: ['Basic Science Concepts', 'Weekly Mock Tests', 'Personalized Mentorship', 'Foundation Study Material'],
    accent: '#6366F1',
    badge: 'Starter',
  },
  {
    title: 'NEET Regular',
    subtitle: 'For Class 11th & 12th',
    desc: 'Comprehensive coverage of the entire NEET syllabus with emphasis on critical problem-solving.',
    features: ['In-depth PCB Coaching', 'Chapter-wise MCQ Practice', 'Doubt Clearing Sessions', 'Full Syllabus Mock Exams'],
    accent: '#12204B',
    badge: 'Most Popular',
    featured: true,
  },
  {
    title: 'NEET Repeater',
    subtitle: 'For Droppers / Repeaters',
    desc: 'Intensive one-year program designed to refine concepts and maximize exam performance.',
    features: ['Fast-track Syllabus Coverage', 'Focus on Error Analysis', 'Memory Retention Techniques', 'Rank Enhancement Drills'],
    accent: '#F59E0B',
    badge: 'Intensive',
  },
];

const ecosystem = [
  { icon: '🧪', title: 'Smart Laboratories', desc: 'Experience practical concepts using VR and advanced diagnostic tools.' },
  { icon: '📖', title: 'Resource Library', desc: '24/7 access to physical and digital library with curated NEET prep material.' },
  { icon: '👨‍🏫', title: 'Expert Faculty', desc: 'Learn from former doctors and top AIIMS alumni who know what it takes.' },
  { icon: '📊', title: 'Performance Analytics', desc: 'Track your progress with detailed performance reports and rank predictions.' },
  { icon: '🏠', title: 'Residential Facility', desc: 'Comfortable on-campus hostel with a focused study environment and meals.' },
  { icon: '🎯', title: 'Goal-Oriented Batches', desc: 'Small batch sizes ensure personalized attention and maximum output.' },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">

      {/* Hero */}
      <header className="relative bg-primary pt-40 pb-28 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 70% 50%, #ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold tracking-widest text-accent uppercase mb-6 border border-accent/40 rounded-full px-4 py-1">
              Academic Programs
            </motion.span>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-heading font-extrabold text-white leading-tight mb-6">
              Tailored Coaching for <br />
              <span className="text-accent">Every Aspirant.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-white/70 max-w-2xl leading-relaxed">
              Choose the program that fits your current academic stage and career goals.
            </motion.p>
          </motion.div>
        </div>
      </header>

      {/* Programs */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {programs.map((prog) => (
            <motion.div
              key={prog.title} variants={fadeUp}
              className={`relative flex flex-col rounded-3xl overflow-hidden transition-all duration-300
                ${prog.featured
                  ? 'bg-primary text-white shadow-2xl shadow-primary/30 scale-105 ring-4 ring-accent/40'
                  : 'bg-white border border-gray-100 hover:shadow-xl hover:border-primary/20'
                }`}
            >
              {/* Badge */}
              <div className={`absolute top-5 right-5 text-xs font-bold px-3 py-1 rounded-full
                ${prog.featured ? 'bg-accent text-primary' : 'bg-primary/10 text-primary'}`}>
                {prog.badge}
              </div>

              <div className="p-8 flex flex-col flex-1">
                <div className="mb-6">
                  <h3 className={`text-2xl font-heading font-extrabold mb-1 ${prog.featured ? 'text-white' : 'text-primary'}`}>
                    {prog.title}
                  </h3>
                  <span className={`text-sm font-semibold ${prog.featured ? 'text-white/60' : 'text-text-muted'}`}>{prog.subtitle}</span>
                </div>

                <p className={`text-sm leading-relaxed mb-8 ${prog.featured ? 'text-white/80' : 'text-text-muted'}`}>{prog.desc}</p>

                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {prog.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0
                        ${prog.featured ? 'bg-accent/30 text-accent' : 'bg-primary/10 text-primary'}`}>✓</span>
                      <span className={prog.featured ? 'text-white/90' : 'text-text-main'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`w-full py-4 rounded-xl font-bold text-center transition-all duration-300
                    ${prog.featured
                      ? 'bg-accent text-primary hover:bg-accent-hover hover:shadow-lg hover:-translate-y-1'
                      : 'border-2 border-primary text-primary hover:bg-primary hover:text-white hover:-translate-y-1'
                    }`}
                >
                  Enroll Now
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Ecosystem Features */}
      <section className="bg-white py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary mb-3">The Academic Ecosystem</h2>
            <p className="text-text-muted">Our holistic approach ensures success beyond just the exams.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {ecosystem.map((item) => (
              <motion.div
                key={item.title} variants={fadeUp}
                className="flex items-start gap-5 p-7 rounded-2xl bg-background border border-gray-100 hover:shadow-lg hover:border-primary/20 group transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/5 group-hover:bg-primary/10 flex items-center justify-center text-2xl shrink-0 transition-colors group-hover:scale-110 transform duration-300">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-text-main mb-2">{item.title}</h4>
                  <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="bg-primary rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-light/40 to-transparent" />
            <div className="relative z-10">
              <h2 className="text-4xl font-heading font-extrabold text-white mb-4">Ready to Begin Your Journey?</h2>
              <p className="text-white/70 text-lg mb-8 max-w-lg mx-auto">
                Talk to our counselors today and find the right program for your goals.
              </p>
              <Link href="/contact" className="inline-block px-10 py-4 bg-accent text-primary font-bold rounded-full hover:bg-accent-hover hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-lg">
                Get Counselled Free ➔
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
