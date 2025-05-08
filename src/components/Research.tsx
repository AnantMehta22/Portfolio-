import React, { useState } from 'react';
import { ExternalLink, Calendar } from 'lucide-react';

interface ResearchProject {
  id: number;
  title: string;
  category: string;
  period: string;
  description: string;
  imageUrl: string;
}

const projects: ResearchProject[] = [
  {
    id: 1,
    title: "Detecting and Classifying Electric Faults by Machine Learning Techniques",
    category: "Machine Learning",
    period: "2025 - Present",
    description: "Developing novel machine learning models to improve electrical fault detection and classification, demonstrating higher accuracy and reliability than traditional methods using real-world data. This research has implications for large-scale AI training and deployment.",
    imageUrl: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    
  }, 
];
const categories = ['All', 'Distributed Systems', 'Machine Learning', 'Security', 'Algorithms'];

const Research = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="research" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-indigo-900 mb-4">Research Projects</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700">
            Explore my major research initiatives in distributed systems, machine learning, and algorithm design.
          </p>
        </div>

        <div className="flex flex-wrap justify-center mb-8">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`m-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-indigo-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-2"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 ease-in-out transform hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 to-transparent opacity-70"></div>
                <div className="absolute bottom-0 left-0 p-4 text-white">
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-teal-600 rounded-full mb-2">
                    {project.category}
                  </span>
                  <div className="flex items-center text-sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    {project.period}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-indigo-900 mb-2">{project.title}</h3>
                <p className="text-gray-700 mb-4">{project.description}</p>
                <a 
                  href={project.link} 
                  className="inline-flex items-center text-teal-600 hover:text-teal-700 transition-colors"
                >
                  View Project <ExternalLink className="ml-1 h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;