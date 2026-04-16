'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  ArrowRight, 
  Award, 
  BookOpen, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  GraduationCap, 
  Microscope, 
  Star, 
  Stethoscope, 
  Users,
  Lightbulb
} from 'lucide-react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const heroSlides = [
    {
      badge: "National Excellence",
      title: "Pioneering The Future Of Medical Education",
      desc: "Empowering hundreds of NEET aspirants with precision coaching and elite mentorship from India's top medical educators.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070",
      icon: <Stethoscope className="w-6 h-6" />
    },
    {
      badge: "Scientific Success",
      title: "Achieve Your Dream Medical College",
      desc: "Our systematic methodology bridges the gap between hard work and top-rank success in competitive medical exams.",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070",
      icon: <Award className="w-6 h-6" />
    },
    {
      badge: "Global Standards",
      title: "Innovative Pedagogy For Modern Doctors",
      desc: "Harnessing technology and traditional wisdom to create medical professionals who lead with compassion and skill.",
      image: "https://images.unsplash.com/photo-1631248055158-edec7a3c072b?q=80&w=2061",
      icon: <Microscope className="w-6 h-6" />
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Professional Banner Carousel */}
      <section className="relative h-[70vh] md:h-[80vh] min-h-[500px] overflow-hidden mb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            {/* Optimized Background */}
            <div className="absolute inset-0">
              <img 
                src={heroSlides[currentSlide].image} 
                className="w-full h-full object-cover" 
                alt="Academy Banner" 
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark/95 via-primary/70 to-transparent" />
            </div>

            {/* Banner Content - Perfectly Aligned */}
            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex items-center">
              <motion.div 
                initial="hidden" animate="visible" variants={staggerContainer}
                className="max-w-3xl space-y-4 md:space-y-6"
              >
                <motion.div variants={fadeUp} className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 w-fit">
                  <span className="text-accent scale-75 md:scale-100">{heroSlides[currentSlide].icon}</span>
                  <span className="text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">{heroSlides[currentSlide].badge}</span>
                </motion.div>

                <motion.h1 
                  variants={fadeUp}
                  className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight capitalize"
                >
                  {heroSlides[currentSlide].title}
                </motion.h1>

                <motion.p variants={fadeUp} className="text-sm md:text-lg text-white/80 max-w-xl font-medium leading-relaxed capitalize prose-sm md:prose-base">
                  {heroSlides[currentSlide].desc}
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
                  <Link href="/services" className="px-8 py-3 bg-gradient-to-r from-[#C5A059] to-[#D4AF37] text-primary-dark text-xs font-bold rounded-full shadow-xl hover:shadow-accent/40 hover:-translate-y-1 transition-all flex items-center gap-2 group">
                    <span className="capitalize">Start Success</span> 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                  <Link href="/about" className="px-8 py-3 bg-white/5 backdrop-blur-md border border-white/20 text-white text-xs font-bold rounded-full hover:bg-white/10 transition-all">
                    <span className="capitalize">Read More</span>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Indicators - Sleek & Compact */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 flex gap-2 z-40">
          {heroSlides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-1 transition-all duration-300 rounded-full ${i === currentSlide ? 'w-8 bg-accent' : 'w-2 bg-white/40'}`} 
            />
          ))}
        </div>

        {/* Floating Controls for Mobile Discovery */}
        <div className="absolute bottom-8 right-8 hidden md:flex items-center gap-3 z-40">
          <button onClick={prevSlide} className="w-8 h-8 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent transition-all">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={nextSlide} className="w-8 h-8 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent transition-all">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Trust & Stats Section - Perfectly Continuous */}
      <section className="py-12 bg-white border-b border-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-xl md:text-2xl font-heading font-bold text-primary-dark capitalize">Trusted National Partners</h3>
            <p className="text-[10px] md:text-xs text-text-muted font-bold uppercase tracking-widest italic opacity-60">Powering Medical Success Across India</p>
          </div>
          <div className="grid grid-cols-4 md:flex items-center gap-6 md:gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
             <BookOpen className="w-6 h-6 md:w-8 md:h-8" />
             <Stethoscope className="w-6 h-6 md:w-8 md:h-8" />
             <GraduationCap className="w-6 h-6 md:w-8 md:h-8" />
             <Award className="w-6 h-6 md:w-8 md:h-8" />
          </div>
        </div>
      </section>

      {/* Stats Quick Grid - Compact */}
      <section className="bg-primary/5 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { label: 'Success Rate', value: '98%', icon: <CheckCircle2 className="w-5 h-5 text-accent" /> },
            { label: 'Academic Years', value: '15+', icon: <Star className="w-5 h-5 text-accent" /> },
            { label: 'MG Graduates', value: '5000+', icon: <Users className="w-5 h-5 text-accent" /> },
            { label: 'Elite Faculty', value: '50+', icon: <Award className="w-5 h-5 text-accent" /> },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-4 bg-white p-4 rounded-full shadow-sm border border-primary/5"
            >
              <div className="p-3 bg-primary/5 rounded-full">{stat.icon}</div>
              <div>
                <div className="text-lg font-heading font-bold text-primary-dark leading-none">{stat.value}</div>
                <p className="text-[9px] text-text-muted font-bold uppercase tracking-widest mt-0.5">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Methodology - Sleek & Aligned */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-accent font-bold text-[9px] uppercase tracking-[0.4em]">The MG Standard</span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary-dark leading-tight capitalize">Elite Pillars of Success</h2>
            </div>
            <p className="text-text-muted max-w-sm text-center md:text-left text-xs font-medium leading-relaxed capitalize">
              Discover why thousands of medical aspirants choose Mother Glory for their preparation every year.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <BookOpen />, title: 'Premium Modules', desc: 'Conceptual depth from core syllabus to complex neet patterns.' },
              { icon: <Users />, title: 'Expert Mentor', desc: 'Personal guidance from seniors who have actually cracked AIIMS.' },
              { icon: <CheckCircle2 />, title: 'Real Analytics', desc: 'Track your growth with our proprietary AI-based assessment.' },
              { icon: <Star />, title: 'Top Ranks', desc: 'Consistent top rankings in premier medical colleges nationwide.' },
            ].map((pillar, i) => (
              <motion.div
                key={i}
                className="group p-6 bg-surface border border-primary/5 rounded-[2rem] hover:bg-primary transition-all duration-500 text-center"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-primary-dark transition-all duration-300 mx-auto mb-4 shadow-sm">
                  {pillar.icon}
                </div>
                <h3 className="text-base font-heading font-bold text-primary-dark group-hover:text-white mb-2 capitalize">{pillar.title}</h3>
                <p className="text-[10px] text-text-muted group-hover:text-white/70 leading-relaxed font-medium capitalize first-letter:uppercase">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Founder - Innovative & Personal */}
      <section className="py-12 md:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-primary/5 flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <motion.div 
              initial={{ rotate: -10, opacity: 0, scale: 0.8 }}
              whileInView={{ rotate: 0, opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative shrink-0"
            >
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-accent/20 shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ef159963?q=80&w=2070" 
                  className="w-full h-full object-cover" 
                  alt="Founder" 
                />
              </div>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 border-2 border-dashed border-accent/30 rounded-full"
              />
            </motion.div>

            <div className="flex-1 space-y-6 text-center md:text-left">
              <div className="space-y-2">
                <span className="text-accent font-bold text-[10px] uppercase tracking-[0.4em]">Visionary Leadership</span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-dark capitalize">Meet Our Founder</h2>
                <div className="h-1 w-12 bg-accent rounded-full mx-auto md:mx-0" />
              </div>
              
              <p className="text-sm md:text-base text-text-muted leading-relaxed font-medium italic">
                "Education is not just about scores; it's about building the discipline and conceptual depth required to serve humanity as a medical professional. At Mother Glory, we don't just coach—we mentor."
              </p>

              <div className="space-y-1">
                <h4 className="text-lg font-heading font-bold text-primary-dark capitalize">Dr. Samuel Joseph</h4>
                <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest">Founder & Chief Mentor</p>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                <button className="px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-full hover:shadow-lg transition-all active:scale-95 flex items-center gap-2">
                   Founder's Story
                </button>
                <div className="flex gap-2">
                  {[Star, Award, CheckCircle2].map((Icon, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-surface border border-primary/5 flex items-center justify-center text-primary-light hover:bg-accent hover:text-primary-dark transition-all cursor-pointer">
                      <Icon className="w-4 h-4" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial - Professional Horizontal Alignment */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-7xl mx-auto bg-primary-dark rounded-[2.5rem] overflow-hidden relative shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 items-stretch">
            <div className="lg:col-span-3 p-8 md:p-12 space-y-6 flex flex-col justify-center">
               <div className="flex gap-1">
                 {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-accent text-accent" />)}
               </div>
               <p className="text-xl md:text-2xl font-medium text-white italic leading-snug capitalize leading-relaxed">
                 "Mother Glory didn't just teach me subjects; they taught me how to handle the pressure of one of India's hardest exams. Their AIIMS mentorship was key."
               </p>
               <div className="flex items-center gap-4 pt-4">
                 <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-2xl border border-accent/20">👨‍⚕️</div>
                 <div>
                    <h4 className="font-bold text-white text-base capitalize">Dr. Rahul Sharma</h4>
                    <p className="text-accent text-[9px] font-bold uppercase tracking-widest">AIIMS New Delhi Ranker</p>
                 </div>
               </div>
            </div>
            <div className="lg:col-span-2 relative hidden lg:block">
              <img src="https://images.unsplash.com/photo-1631248055158-edec7a3c072b?q=80&w=2061" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

