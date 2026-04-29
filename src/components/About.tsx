import React, { useEffect, useRef, useState } from 'react';
import { Code, BookOpen, Award, Users, Brain, Microscope, Globe, ChevronRight } from 'lucide-react';

const stats = [
  { icon: <Code className="h-6 w-6" />,      value: '2+',  label: 'Years Research',   color: '#3d5aff' },
  { icon: <BookOpen className="h-6 w-6" />,   value: '1+',  label: 'Publications',     color: '#00d4ff' },
  { icon: <Award className="h-6 w-6" />,      value: '3+',  label: 'Certifications',   color: '#fbbf24' },
  { icon: <Users className="h-6 w-6" />,      value: '5+',  label: 'Collaborations',   color: '#a78bfa' },
];

const focusAreas = [
  { icon: <Brain className="h-5 w-5" />,      label: 'ML for Offloading Decision-Making' },
  { icon: <Globe className="h-5 w-5" />,       label: 'Energy & Latency Optimization in Cloud/Edge' },
  { icon: <Microscope className="h-5 w-5" />,  label: 'Performance Evaluation & Model-driven Scheduling' },
  { icon: <Code className="h-5 w-5" />,        label: 'Federated & Reinforcement Learning' },
];

const About = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-20 md:py-28 section-darker relative overflow-hidden">
      {/* Background accent */}
      <div className="orb absolute top-0 right-0 w-96 h-96 opacity-10"
        style={{ background: 'radial-gradient(circle, #3d5aff 0%, transparent 70%)' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`max-w-2xl mx-auto text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="tag-badge-cyan mb-4 inline-flex">About Me</span>
          <h2 className="section-heading">Research Profile</h2>
          <div className="section-divider mx-auto" />
          <p className="text-gray-400 text-base leading-relaxed">
            A dedicated Research Associate at <span className="text-white font-medium">VIT Chennai</span> with 2+ years of
            experience in computer science engineering, specializing in machine learning, AI, computation offloading,
            cloud computing, and the Internet of Things.
          </p>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16 transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {stats.map((stat, i) => (
            <div key={i} className="glass-card-hover p-6 text-center card-shine">
              <div className="mb-3 flex justify-center" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-white mb-1" style={{
                background: `linear-gradient(135deg, ${stat.color}, #fff)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>{stat.value}</div>
              <div className="text-xs text-gray-500 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Two column content */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

          {/* Research Focus Card */}
          <div className="glass-card p-8 space-y-6">
            <div>
              <span className="tag-badge mb-3 inline-flex">Research Focus</span>
              <h3 className="text-xl font-serif font-semibold text-white mb-3">What I Work On</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                My research centers on applying machine learning techniques to enhance computation offloading strategies,
                focusing on optimizing performance metrics such as latency, energy consumption, and resource utilization.
                I develop intelligent models enabling context-aware, adaptive offloading decisions in edge and cloud environments.
              </p>
            </div>

            <div className="space-y-3">
              {focusAreas.map((area, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg transition-all duration-200 hover:bg-white/4 group">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-cyan-400 group-hover:text-white transition-colors"
                    style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>
                    {area.icon}
                  </div>
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{area.label}</span>
                  <ChevronRight className="h-4 w-4 text-gray-600 ml-auto group-hover:text-cyan-400 transition-colors" />
                </div>
              ))}
            </div>
          </div>

          {/* Professional Background Card */}
          <div className="glass-card p-8 space-y-6">
            <div>
              <span className="tag-badge-gold mb-3 inline-flex">Background</span>
              <h3 className="text-xl font-serif font-semibold text-white mb-3">Professional Journey</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Currently pursuing a <span className="text-white font-medium">Ph.D. in Computer Science & Engineering</span> at
                Vellore Institute of Technology (VIT), Chennai campus, specializing in ML-driven computation offloading. Working as
                a Research Associate in the Department of Computer Science, contributing to AI, mobile computing, and cloud technology research.
              </p>
            </div>

            {/* Research approaches */}
            <div>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-4">Research Approaches</h4>
              <div className="grid grid-cols-2 gap-2">
                {['Supervised Learning', 'Reinforcement Learning', 'Federated Learning', 'Deep Learning', 'Multi-objective Optimization', 'Unsupervised Learning'].map((approach, i) => (
                  <span key={i} className="tag-badge text-xs">{approach}</span>
                ))}
              </div>
            </div>

            {/* Institution highlight */}
            <div className="p-4 rounded-xl" style={{ background: 'rgba(61,90,255,0.08)', border: '1px solid rgba(61,90,255,0.2)' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #1a26e1, #3d5aff)' }}>VIT</div>
                <div>
                  <p className="text-white text-sm font-semibold">VIT Chennai Campus</p>
                  <p className="text-blue-300 text-xs">2023 – 2027 · Ph.D. Program</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;