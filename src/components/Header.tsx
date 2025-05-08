import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, GraduationCap } from 'lucide-react';
import { Link } from './Navigation';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <GraduationCap className="h-8 w-8 text-indigo-900" />
            <span className="ml-2 text-xl font-serif font-bold text-indigo-900">Research Associate</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#about" label="About" />
            <Link href="#research" label="Research" />
            <Link href="#publications" label="Publications" />
            <Link href="#education" label="Education" />
            <Link href="#contact" label="Contact" />
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-900 hover:bg-indigo-800 transition">
              CV <ChevronRight className="ml-1 h-4 w-4" />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-indigo-900" />
            ) : (
              <Menu className="h-6 w-6 text-indigo-900" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white shadow-md py-4 px-6 absolute top-full left-0 right-0">
          <ul className="space-y-4">
            <li>
              <a 
                href="#about" 
                className="block text-indigo-900 hover:text-indigo-700"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
            </li>
            <li>
              <a 
                href="#research" 
                className="block text-indigo-900 hover:text-indigo-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Research
              </a>
            </li>
            <li>
              <a 
                href="#publications" 
                className="block text-indigo-900 hover:text-indigo-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Publications
              </a>
            </li>
            <li>
              <a 
                href="#education" 
                className="block text-indigo-900 hover:text-indigo-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Education
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                className="block text-indigo-900 hover:text-indigo-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
            </li>
            <li>
              <button className="flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-900 hover:bg-indigo-800 transition">
                CV <ChevronRight className="ml-1 h-4 w-4" />
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;