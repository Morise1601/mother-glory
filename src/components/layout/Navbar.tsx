'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Programs', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-[100] transition-all duration-500 rounded-[2rem] overflow-hidden ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-2xl shadow-2xl py-2 border border-white/20' 
          : 'bg-white/10 backdrop-blur-md py-3 border border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Container - Sleek & Floating */}
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative">
             <img 
               src="/images/Logo bg removed.png" 
               alt="Mother Glory Logo" 
               className="h-10 md:h-14 w-auto object-contain transition-transform group-hover:scale-110 duration-500 drop-shadow-lg"
             />
          </div>
          <div className="flex flex-col border-l border-white/20 pl-4 py-1">
            <span className={`font-heading font-bold text-lg md:text-2xl tracking-tighter leading-none capitalize ${scrolled ? 'text-primary-dark' : 'text-white'}`}>
              Mother Glory
            </span>
            <span className={`font-sans font-bold text-[8px] md:text-[10px] tracking-[0.2em] opacity-60 capitalize ${scrolled ? 'text-primary' : 'text-accent'}`}>
              Neet Prep Academy
            </span>
          </div>
        </Link>

        {/* Floating Menu - Compact & Sleek */}
        <div className="hidden lg:flex items-center gap-2">
          <div className="flex items-center gap-1 bg-black/5 p-1 rounded-full">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-5 py-2 rounded-full font-bold text-xs transition-all duration-300 capitalize group relative overflow-hidden ${
                  scrolled ? 'text-primary-dark' : 'text-white'
                }`}
              >
                <span className="relative z-10 group-hover:text-white transition-colors">{link.name}</span>
                <div className="absolute inset-0 bg-primary scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
              </Link>
            ))}
          </div>
          <Link href="/contact" className="ml-4 px-6 py-2.5 bg-gradient-to-r from-accent to-[#D4AF37] text-primary-dark text-xs font-bold rounded-full shadow-lg hover:shadow-accent/40 hover:-translate-y-1 transition-all active:scale-95 capitalize">
            Get In Touch
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`lg:hidden p-2 rounded-full ${scrolled ? 'text-primary-dark bg-primary/5' : 'text-white bg-white/10'}`}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu - Sleek Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-3xl overflow-hidden border-t border-primary/5"
          >
            <div className="p-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-lg font-bold text-primary-dark hover:text-accent transition-colors capitalize"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full py-4 bg-primary text-white text-center font-bold rounded-full capitalize shadow-lg"
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
