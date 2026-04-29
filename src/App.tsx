import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Research from './components/Research';
import Skills from './components/Skills';
import Publications from './components/Publications';
import Education from './components/Education';
import CVSection from './components/CVSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    document.title = "Anant Kumar | Ph.D. Scholar & Research Associate";

    const handleAnchorClick = (e: Event) => {
      e.preventDefault();
      const anchor = e.currentTarget as HTMLAnchorElement;
      const targetId = anchor.getAttribute('href')?.substring(1);
      if (!targetId) return;
      const targetElement = document.getElementById(targetId);
      if (!targetElement) return;
      window.scrollTo({
        top: targetElement.offsetTop - 72,
        behavior: 'smooth',
      });
    };

    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => anchor.addEventListener('click', handleAnchorClick));
    return () => anchors.forEach(anchor => anchor.removeEventListener('click', handleAnchorClick));
  }, []);

  return (
    <div className="min-h-screen bg-[#050b1f] font-sans">
      <Header />
      <Hero />
      <About />
      <Research />
      <Skills />
      <Publications />
      <Education />
      <CVSection />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
