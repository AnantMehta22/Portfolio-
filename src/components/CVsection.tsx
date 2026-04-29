import React, { useState } from 'react';
import { Download, Eye, FileText, CheckCircle2 } from 'lucide-react';

const CVSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/cv.pdf';
    link.download = 'Anant_Kumar_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePreview = () => {
    window.open('/cv.pdf', '_blank');
  };

  const highlights = [
    "Complete publication list with citations",
    "Detailed research experience and projects",
    "Awards, grants, and academic honors",
    "Conference presentations and talks",
    "Professional service and memberships",
    "Teaching and mentoring experience"
  ];

  return (
    <section id="cv" className="py-20 md:py-28 section-dark relative overflow-hidden">
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-navy-900/20 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute inset-0 bg-research-grid opacity-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div 
            className="glass-card p-1 relative overflow-hidden group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Animated border gradient */}
            <div className={`absolute inset-0 bg-gradient-to-r from-cyan-glow via-navy-400 to-cyan-glow opacity-30 transition-opacity duration-700 ${isHovered ? 'opacity-100' : ''}`} />
            
            <div className="relative bg-midnight-800 rounded-2xl p-8 md:p-12 h-full z-10 flex flex-col md:flex-row items-center gap-12">
              
              {/* Left Side: Icon & Actions */}
              <div className="w-full md:w-1/3 flex flex-col items-center text-center">
                <div className="relative w-32 h-32 mb-8">
                  {/* Rotating rings */}
                  <div className={`absolute inset-0 border-2 border-dashed border-cyan-glow/30 rounded-full transition-transform duration-1000 ${isHovered ? 'rotate-180' : 'rotate-0'}`} />
                  <div className={`absolute inset-2 border border-navy-400/50 rounded-full transition-transform duration-1000 ${isHovered ? '-rotate-90' : 'rotate-0'}`} />
                  
                  {/* Center Icon */}
                  <div className="absolute inset-4 rounded-full bg-gradient-to-br from-navy-600 to-midnight-800 flex items-center justify-center shadow-inner-glow">
                    <FileText className={`h-12 w-12 text-cyan-glow transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`} />
                  </div>
                </div>

                <div className="space-y-4 w-full">
                  <button
                    onClick={handleDownload}
                    className="btn-primary w-full gap-2 shadow-neon-blue"
                  >
                    <Download className="h-4 w-4" />
                    Download CV
                  </button>
                  
                  <button
                    onClick={handlePreview}
                    className="btn-outline w-full gap-2"
                  >
                    <Eye className="h-4 w-4" />
                    Preview CV
                  </button>
                </div>

                <p className="text-xs text-gray-500 font-mono mt-6">
                  PDF Format • Last updated: July 2025
                </p>
              </div>

              {/* Right Side: Details */}
              <div className="w-full md:w-2/3 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12">
                <div className="mb-6">
                  <span className="tag-badge-cyan mb-3 inline-flex">Document</span>
                  <h3 className="text-3xl font-serif font-bold text-white mb-2">Curriculum Vitae</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Download my complete academic and professional CV for detailed information about my research background, methodologies, and scholarly achievements.
                  </p>
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/5">
                  <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-4">
                    Document Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                    {highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-cyan-glow flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CVSection;