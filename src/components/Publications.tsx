import React, { useState } from 'react';
import { FileText, Users, ExternalLink, ChevronDown, ChevronUp, BookOpen } from 'lucide-react';

interface Publication {
  id: number;
  title: string;
  authors: string;
  journal: string;
  year: number;
  category: string;
  link: string;
  cited: number;
  abstract: string;
}

const publications: Publication[] = [
  {
    id: 1,
    title: "A survey on computation offloading and current trends",
    authors: "Anant kumar and Amrit pal et al.",
    journal: "IEEE",
    year: 2025,
    category: "Review",
    link: "#",
    cited: 0,
    abstract: "In this study, we provide a comprehensive review of computation offloading strategies in edge-cloud architectures. We analyze recent trends, performance metrics, and the integration of machine learning for optimizing latency and energy in IoT environments."
  },
];

const categories = ['All', 'Journal Article', 'Review', 'Conference Paper'];
const years = [2027, 2026, 2025, 2024, 2023, 'All Years'];

const Publications = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeYear, setActiveYear] = useState('All Years');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredPublications = publications.filter(pub => {
    const categoryMatch = activeCategory === 'All' || pub.category === activeCategory;
    const yearMatch = activeYear === 'All Years' || pub.year === activeYear;
    return categoryMatch && yearMatch;
  });

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="publications" className="py-20 md:py-28 section-darker relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-full h-full bg-grid-pattern opacity-30 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="tag-badge-cyan mb-4 inline-flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Academic Contributions
          </span>
          <h2 className="section-heading">Publications</h2>
          <div className="section-divider mx-auto" />
          <p className="text-gray-400 text-base leading-relaxed">
            My published research in peer-reviewed journals, conferences, and reviews.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Filters */}
          <div className="glass-card p-4 md:p-6 mb-10 flex flex-wrap gap-6 items-end justify-center md:justify-start">
            <div className="w-full sm:w-auto flex-grow max-w-xs">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                Type
              </label>
              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-midnight-700 border border-white/10 text-white focus:outline-none focus:border-cyan-glow focus:ring-1 focus:ring-cyan-glow transition-all appearance-none"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <div className="w-full sm:w-auto flex-grow max-w-xs">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                Year
              </label>
              <select
                value={activeYear}
                onChange={(e) => setActiveYear(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-midnight-700 border border-white/10 text-white focus:outline-none focus:border-cyan-glow focus:ring-1 focus:ring-cyan-glow transition-all appearance-none"
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Publications List */}
          <div className="space-y-6">
            {filteredPublications.length === 0 ? (
              <div className="text-center py-12 glass-card">
                <p className="text-gray-400">No publications found matching the selected filters.</p>
              </div>
            ) : (
              filteredPublications.map(pub => (
                <div 
                  key={pub.id} 
                  className="glass-card-hover overflow-hidden transition-all duration-300"
                >
                  <div className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                      <div className="flex-grow">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <span className="tag-badge-gold text-xs px-2.5 py-0.5 rounded-md">
                            {pub.category}
                          </span>
                          <span className="text-sm font-medium text-cyan-glow bg-cyan-glow/10 px-2 py-0.5 rounded-md">
                            {pub.year}
                          </span>
                          {pub.cited > 0 && (
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                              Cited: <span className="text-white font-medium">{pub.cited}</span>
                            </span>
                          )}
                        </div>
                        
                        <h3 className="text-xl font-serif font-bold text-white mb-3 hover:text-cyan-glow transition-colors">
                          {pub.title}
                        </h3>
                        
                        <div className="flex items-start md:items-center gap-2 mb-3">
                          <Users className="h-4 w-4 text-gray-500 mt-1 md:mt-0 flex-shrink-0" />
                          <span className="text-sm text-gray-300">{pub.authors}</span>
                        </div>
                        
                        <div className="flex items-center">
                          <span className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
                            {pub.journal}
                          </span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => toggleExpand(pub.id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex-shrink-0"
                        aria-label="Toggle abstract"
                      >
                        {expandedId === pub.id ? (
                          <ChevronUp className="h-5 w-5" />
                        ) : (
                          <ChevronDown className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                    
                    <div 
                      className={`grid transition-all duration-500 ease-in-out ${
                        expandedId === pub.id ? 'grid-rows-[1fr] opacity-100 mt-6' : 'grid-rows-[0fr] opacity-0 mt-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-6 border-t border-white/10">
                          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                            Abstract
                          </h4>
                          <p className="text-gray-300 text-sm leading-relaxed mb-6">
                            {pub.abstract}
                          </p>
                          <a 
                            href={pub.link} 
                            className="btn-outline py-2 px-4 text-xs inline-flex gap-2"
                          >
                            View Publication <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Publications;