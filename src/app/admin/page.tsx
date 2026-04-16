'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex bg-background font-sans overflow-hidden">
      {/* Form Side */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-24 py-12 relative z-10 bg-white shadow-2xl"
      >
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-2xl">🎓</div>
            <div>
              <h1 className="text-2xl font-heading font-bold text-primary">Mother Glory</h1>
              <p className="text-xs text-text-muted tracking-widest uppercase font-semibold">Institutional Portal</p>
            </div>
          </div>
        </div>
        
        <div className="max-w-md w-full">
          <h2 className="text-4xl font-heading font-extrabold text-text-main mb-2">Welcome back</h2>
          <p className="text-text-muted mb-8">Please enter your administrative credentials.</p>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-main tracking-wider">EMAIL ADDRESS</label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">✉</span>
                <input 
                  type="email" 
                  placeholder="admin@motherglory.edu" 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-main tracking-wider">PASSWORD</label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">🔒</span>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                />
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer" />
                <span className="text-sm font-medium text-text-muted">Remember Me</span>
              </label>
              <a href="#" className="text-sm font-semibold text-primary hover:text-accent transition-colors">Forgot Password?</a>
            </div>
            
            <button type="submit" className="w-full bg-primary text-white rounded-xl py-4 font-bold text-lg hover:bg-primary-light hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group mt-4">
              Sign In Admin 
              <span className="group-hover:translate-x-1 transition-transform">➔</span>
            </button>
          </form>
          
          <div className="mt-8 text-center text-sm text-text-muted">
            Having trouble logging in? <a href="#" className="font-semibold text-primary hover:underline">Contact IT Support</a>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-8 md:left-24 text-xs font-semibold text-gray-400 tracking-wider">
           © 2024 MOTHER GLORY EDUCATIONAL INSTITUTE.
        </div>
      </motion.div>
      
      {/* Image Side */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="hidden lg:flex w-1/2 relative flex-col justify-end p-16"
      >
        <div className="absolute inset-0 bg-primary z-0">
          <img 
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
            alt="Campus" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary/80 to-transparent z-10" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-20 max-w-xl"
        >
          <div className="w-16 h-1 mb-8 bg-accent rounded-full" />
          <h2 className="text-5xl font-heading font-extrabold text-white leading-tight mb-6 text-shadow-lg">
            Shaping the <br />leaders of <br />tomorrow, <br />today.
          </h2>
          <p className="text-xl text-white/80 font-medium leading-relaxed">
            Access the administrative command center to manage institutional progress, curriculum alignment, and student success.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
