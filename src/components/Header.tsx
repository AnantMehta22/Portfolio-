import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, Download, FlaskConical } from 'lucide-react';

const navLinks = [
  { href: '#about',        label: 'About' },
  { href: '#research',     label: 'Research' },
  { href: '#skills',       label: 'Skills' },
  { href: '#publications', label: 'Publications' },
  { href: '#education',    label: 'Education' },
  { href: '#contact',      label: 'Contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = navLinks.map(l => l.href.substring(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCVDownload = () => {
    const link = document.createElement('a');
    link.href = '/cv.pdf';
    link.download = 'Anant_Kumar_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-2 border-b border-white/10'
          : 'py-4 border-b border-transparent'
      }`}
      style={{
        background: isScrolled
          ? 'rgba(5, 11, 31, 0.92)'
          : 'rgba(5, 11, 31, 0.6)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center group gap-2.5">
            <div className="relative w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #3d5aff, #00d4ff)' }}>
              <FlaskConical className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-sm tracking-wide">Anant Kumar</span>
              <span className="text-xs text-blue-300/70 tracking-widest uppercase">PhD Scholar</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => {
              const id = href.substring(1);
              return (
                <a
                  key={href}
                  href={href}
                  className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeSection === id
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {activeSection === id && (
                    <span
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'rgba(61,90,255,0.15)', border: '1px solid rgba(61,90,255,0.3)' }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="header-cv-download"
              onClick={handleCVDownload}
              className="btn-primary text-sm gap-2"
            >
              <Download className="h-4 w-4" />
              Download CV
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-btn"
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          className="md:hidden mt-2 mx-4 rounded-xl p-4 border border-white/10"
          style={{ background: 'rgba(8, 15, 40, 0.98)', backdropFilter: 'blur(20px)' }}
        >
          <ul className="space-y-1">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="block px-4 py-2.5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/8 transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-white/10">
              <button
                onClick={() => { handleCVDownload(); setIsMenuOpen(false); }}
                className="btn-primary w-full gap-2 text-sm"
              >
                <Download className="h-4 w-4" />
                Download CV
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;