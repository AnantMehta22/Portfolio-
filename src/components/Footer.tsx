import React from 'react';
import { FlaskConical, ChevronRight, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-midnight-800 border-t border-white/10 text-gray-400 relative overflow-hidden">
      {/* Subtle top gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-navy-600 via-cyan-glow to-navy-600 opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-12 lg:col-span-4">
            <a href="#" onClick={scrollToTop} className="flex items-center group gap-3 mb-6 inline-flex">
              <div className="relative w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-navy-600 to-cyan-500 shadow-neon-blue group-hover:scale-105 transition-transform duration-300">
                <FlaskConical className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-serif font-bold text-lg tracking-wide group-hover:text-cyan-glow transition-colors">Anant Kumar</span>
                <span className="text-xs text-blue-300/70 tracking-widest uppercase mt-1">Research Associate</span>
              </div>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm mb-6">
              A professional academic portfolio showcasing research achievements, machine learning applications, and computation offloading expertise.
            </p>
            <div className="text-xs font-mono text-gray-500">
              © {new Date().getFullYear()} Anant Kumar. All rights reserved.
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="md:col-span-4 lg:col-span-2 lg:col-start-6">
            <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-6">Navigation</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Me', href: '#about' },
                { label: 'Research', href: '#research' },
                { label: 'Skills', href: '#skills' },
                { label: 'Publications', href: '#publications' },
                { label: 'Education', href: '#education' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-gray-400 hover:text-cyan-glow transition-colors text-sm flex items-center group">
                    <ChevronRight className="h-3.5 w-3.5 mr-2 text-navy-500 group-hover:text-cyan-glow transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Research Areas */}
          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-6">Expertise</h4>
            <ul className="space-y-3">
              {[
                'Computation Offloading',
                'Edge & Cloud Systems',
                'Machine Learning',
                'Internet of Things',
                'Artificial Intelligence'
              ].map((area, i) => (
                <li key={i}>
                  <span className="text-gray-400 hover:text-cyan-glow transition-colors text-sm flex items-center cursor-default group">
                    <div className="w-1.5 h-1.5 rounded-full bg-navy-500 mr-3 group-hover:bg-cyan-glow transition-colors" />
                    {area}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Newsletter / Contact CTA */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-6">Stay Updated</h4>
            <p className="text-sm text-gray-400 mb-4">
              Get notified about my latest publications and research activities.
            </p>
            <form className="mb-4 relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Academic email address..."
                className="w-full px-4 py-3 pr-12 bg-midnight-900 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-glow focus:ring-1 focus:ring-cyan-glow text-white text-sm transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-gradient-to-r from-navy-500 to-cyan-500 hover:from-navy-400 hover:to-cyan-400 rounded-lg text-white transition-all flex items-center justify-center"
                aria-label="Subscribe"
              >
                <ChevronRight className="h-4 w-4" />
            </button>
            </form>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 flex items-center">
            Designed with <Heart className="h-3.5 w-3.5 text-rose-500 mx-1.5 animate-pulse" /> for academic excellence
          </p>
          
          <a 
            href="#" 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-glow hover:border-cyan-glow/50 hover:bg-cyan-glow/10 transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;