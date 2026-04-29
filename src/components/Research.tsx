import React, { useState } from 'react';
import { ExternalLink, Calendar, Microscope } from 'lucide-react';

interface ResearchProject {
  id: number;
  title: string;
  category: string;
  period: string;
  description: string;
  imageUrl: string;
  link?: string;
}

const projects: ResearchProject[] = [
  {
    id: 1,
    title: "Detecting and Classifying Electric Faults by Machine Learning Techniques",
    category: "Machine Learning Techniques",
    period: "2025 - Present",
    description: "Developing novel machine learning models to improve electrical fault detection and classification, demonstrating higher accuracy and reliability than traditional methods using real-world data. This research has implications for large-scale AI training and deployment.",
    imageUrl: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  }, 
];

const categories = ['All', 'Computation Offloading', 'Machine Learning', 'Internet of Things'];

const Research = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="research" className="py-20 md:py-28 section-dark relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-research-grid opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="tag-badge-gold mb-4 inline-flex items-center gap-2">
            <Microscope className="h-4 w-4" />
            Research Portfolio
          </span>
          <h2 className="section-heading">Research Projects</h2>
          <div className="section-divider mx-auto" />
          <p className="text-gray-400 text-base leading-relaxed">
            Explore my major research initiatives in computation offloading, machine learning, and Internet of Things.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-navy-500 to-cyan-glow text-white shadow-neon-cyan'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="glass-card-hover overflow-hidden flex flex-col group cursor-pointer"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-800 to-transparent opacity-90" />
                
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <span className="tag-badge-cyan backdrop-blur-md">
                    {project.category}
                  </span>
                  <div className="flex items-center text-xs text-gray-300 bg-black/40 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                    <Calendar className="h-3.5 w-3.5 mr-1.5 text-cyan-glow" />
                    {project.period}
                  </div>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow relative">
                {/* Accent Line */}
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-navy-400 to-cyan-glow transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-cyan-glow transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                
                {project.link && (
                  <a 
                    href={project.link} 
                    className="inline-flex items-center text-sm font-medium text-cyan-glow hover:text-white transition-colors"
                  >
                    View Project <ExternalLink className="ml-1.5 h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;