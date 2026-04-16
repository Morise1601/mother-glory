import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="lg:col-span-1">
          <h3 className="text-2xl font-heading font-extrabold text-white mb-3 tracking-tight">Mother Glory</h3>
          <div className="w-10 h-1 bg-accent rounded-full mb-4" />
          <p className="text-white/70 text-sm leading-relaxed">
            Empowering minds through academic excellence and dedicated mentorship since 1998.
          </p>
          <div className="flex gap-3 mt-6">
            {['FB', 'TW', 'YT', 'IG'].map((s) => (
              <a key={s} href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-accent hover:text-primary transition-all duration-200 flex items-center justify-center text-xs font-bold text-white">
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Academic Links */}
        <div>
          <h4 className="text-sm font-bold tracking-widest text-white/50 uppercase mb-5">Academic Links</h4>
          <nav className="flex flex-col gap-3">
            {[
              { label: 'Programs', href: '/services' },
              { label: 'Alumni', href: '/alumni' },
              { label: 'Careers', href: '/careers' },
              { label: 'About Us', href: '/about' },
            ].map((link) => (
              <Link key={link.label} href={link.href} className="text-white/70 hover:text-accent transition-colors text-sm font-medium hover:translate-x-1 inline-block transition-transform duration-200">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-sm font-bold tracking-widest text-white/50 uppercase mb-5">Legal</h4>
          <nav className="flex flex-col gap-3">
            {[
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Terms of Service', href: '/terms' },
              { label: 'Cookie Policy', href: '/cookies' },
              { label: 'Contact', href: '/contact' },
            ].map((link) => (
              <Link key={link.label} href={link.href} className="text-white/70 hover:text-accent transition-colors text-sm font-medium hover:translate-x-1 inline-block transition-transform duration-200">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-sm font-bold tracking-widest text-white/50 uppercase mb-5">Newsletter</h4>
          <p className="text-white/70 text-sm mb-4 leading-relaxed">Stay updated with our latest news and events.</p>
          <div className="flex rounded-xl overflow-hidden border border-white/20 focus-within:border-accent transition-colors">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 bg-white/10 text-white placeholder-white/40 px-4 py-3 text-sm outline-none"
            />
            <button className="bg-accent text-primary font-bold px-4 text-lg hover:bg-accent-hover transition-colors">
              ➔
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-white/40 text-xs font-medium">
          <p>© 2024 Mother Glory Educational Institute. All rights reserved.</p>
          <p>Empowering Future Doctors. 🩺</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
