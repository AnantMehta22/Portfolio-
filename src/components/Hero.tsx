import React, { useEffect, useState } from 'react';
import { ArrowDown, Cpu, Cloud, Zap, Target, ExternalLink } from 'lucide-react';

const phrases = [
  'Computation Offloading',
  'Edge-Cloud Computing',
  'Machine Learning Optimization',
  'IoT Systems Research',
  'Intelligent Task Scheduling',
];

const highlights = [
  { icon: <Cpu className="h-5 w-5" />,   title: 'Edge Computing',   desc: 'Optimizing computation offloading' },
  { icon: <Cloud className="h-5 w-5" />,  title: 'Cloud Systems',    desc: 'Scalable distributed architectures' },
  { icon: <Zap className="h-5 w-5" />,    title: 'Energy Efficiency', desc: 'Resource-aware optimization' },
  { icon: <Target className="h-5 w-5" />, title: 'Real-world Impact', desc: 'Theory to practical deployment' },
];

const stats = [
  { value: '2+',  label: 'Years Research' },
  { value: '1+',  label: 'Publications' },
  { value: 'VIT', label: 'University' },
  { value: 'ML',  label: 'AI Specialist' },
];

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  /* Typewriter effect */
  useEffect(() => {
    const phrase = phrases[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedText === phrase) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setPhraseIdx(prev => (prev + 1) % phrases.length);
    } else {
      timeout = setTimeout(() => {
        setTypedText(prev =>
          isDeleting
            ? prev.slice(0, -1)
            : phrase.slice(0, prev.length + 1)
        );
      }, isDeleting ? 45 : 90);
    }
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, phraseIdx]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden section-dark bg-research-grid">
      {/* Ambient background image */}
      <div 
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80')`, filter: 'blur(8px)' }}
      />
      {/* Dark gradient overlay to ensure text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#050b1f]/80 via-[#050b1f]/90 to-[#050b1f] pointer-events-none" />

      {/* Ambient glowing orbs */}
      <div className="orb absolute -top-40 -left-40 w-[600px] h-[600px] opacity-30 z-0"
        style={{ background: 'radial-gradient(circle, rgba(61,90,255,0.4) 0%, transparent 70%)' }} />
      <div className="orb absolute -bottom-40 -right-20 w-[500px] h-[500px] opacity-20 z-0"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.4) 0%, transparent 70%)' }} />

      {/* Floating particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              background: i % 3 === 0 ? '#3d5aff' : i % 3 === 1 ? '#00d4ff' : '#fbbf24',
              opacity: 0.3 + Math.random() * 0.4,
              animation: `float ${4 + Math.random() * 4}s ease-in-out ${Math.random() * 3}s infinite alternate`,
            }}
          />
        ))}
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ─── Left column ─── */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{ background: 'rgba(61,90,255,0.15)', border: '1px solid rgba(61,90,255,0.35)', color: '#91aeff' }}>
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
              Ph.D. Scholar & Research Associate
            </div>

            {/* Name */}
            <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight">
                Anant
                <br />
                <span className="gradient-text">Kumar</span>
              </h1>
              <p className="text-lg text-gray-400 font-light tracking-wide">
                VIT Chennai · Computer Science & Engineering
              </p>
            </div>

            {/* Typewriter */}
            <div className="flex items-center gap-2 h-8">
              <span className="text-gray-500 text-sm">Specializing in</span>
              <span className="text-cyan-400 font-semibold text-sm font-mono">
                {typedText}
                <span className="typing-cursor text-cyan-300">|</span>
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-base leading-relaxed max-w-lg">
              Ph.D. scholar applying <span className="text-white font-medium">machine learning</span> and{' '}
              <span className="text-white font-medium">artificial intelligence</span> to optimize computation
              offloading in edge-cloud systems. Focused on latency reduction, energy efficiency, and
              resource-aware task scheduling for mobile and IoT environments.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a href="#research" id="hero-view-research" className="btn-primary gap-2">
                View Research <ExternalLink className="h-4 w-4" />
              </a>
              <a href="#contact" id="hero-contact" className="btn-outline gap-2">
                Get in Touch
              </a>
            </div>

            {/* Mini stats */}
            <div className="grid grid-cols-4 gap-4 pt-4 border-t border-white/8">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-xl font-bold gradient-text">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Right column ─── */}
          <div className="space-y-5">
            {/* Research Focus Grid */}
            <div className="glass-card p-6">
              <h3 className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-5">
                Research Focus Areas
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="card-shine group p-4 rounded-xl cursor-pointer transition-all duration-300 hover:-translate-y-1"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,255,0.3)';
                      (e.currentTarget as HTMLElement).style.background = 'rgba(0,212,255,0.06)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.06)';
                      (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div className="text-cyan-400 mb-3 group-hover:scale-110 transition-transform duration-200">
                      {item.icon}
                    </div>
                    <h4 className="text-white text-sm font-semibold mb-1">{item.title}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Institution Card */}
            <div className="glass-card p-6"
              style={{ border: '1px solid rgba(251,191,36,0.2)', background: 'rgba(251,191,36,0.03)' }}>
              <h3 className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-4">
                Current Institution
              </h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg text-white flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #1a26e1, #3d5aff)' }}>
                  VIT
                </div>
                <div>
                  <p className="text-white font-semibold">VIT Chennai Campus</p>
                  <p className="text-gold-400 text-sm" style={{ color: '#fbbf24' }}>
                    Vellore Institute of Technology
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    Dept. of Computer Science &amp; Engineering
                  </p>
                </div>
              </div>
            </div>

            {/* Currently working on */}
            <div className="glass-card px-6 py-4 flex items-center gap-4">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Currently</p>
                <p className="text-white text-sm font-medium">
                  Researching ML-driven computation offloading strategies
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <a href="#about" className="group flex flex-col items-center text-gray-500 hover:text-cyan-400 transition-colors">
            <span className="text-xs tracking-widest uppercase mb-2">Scroll</span>
            <div className="animate-bounce">
              <ArrowDown className="h-5 w-5" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;