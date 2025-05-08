import React, { useState } from 'react';
import { FileText, Users, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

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
    abstract: "In this study, we identified a panel of genetic markers that predict response to immunotherapy treatments in patients with non-small cell lung cancer. Using machine learning approaches on a dataset of over 1,000 patients, we developed a predictive model with 85% accuracy."
  },
  
];

const categories = ['All', 'Journal Article', 'Review', 'Book Chapter', 'Conference Paper'];
const years = [2027,2026,2025,2024,2023, 'All Years'];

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
    <section id="publications" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-indigo-900 mb-4">Publications</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700">
            My published research in peer-reviewed journals, conferences, and books.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center mb-8 gap-4">
            <div className="w-full md:w-auto">
              <label className="block text-sm font-medium text-gray-700 mb-1">Filter by type:</label>
              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                className="w-full md:w-auto px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <div className="w-full md:w-auto">
              <label className="block text-sm font-medium text-gray-700 mb-1">Filter by year:</label>
              <select
                value={activeYear}
                onChange={(e) => setActiveYear(e.target.value)}
                className="w-full md:w-auto px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {filteredPublications.map(pub => (
              <div 
                key={pub.id} 
                className="bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-300"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center mb-2">
                        <FileText className="h-5 w-5 text-indigo-900 mr-2" />
                        <span className="text-sm font-medium text-teal-600">{pub.category}</span>
                        <span className="mx-2 text-gray-400">•</span>
                        <span className="text-sm text-gray-600">{pub.year}</span>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-indigo-900 mb-2">{pub.title}</h3>
                      
                      <div className="flex items-center mb-3">
                        <Users className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-sm text-gray-700">{pub.authors}</span>
                      </div>
                      
                      <div className="flex items-center mb-4">
                        <span className="text-sm font-medium text-gray-800">{pub.journal}</span>
                        <span className="mx-2 text-gray-400">•</span>
                        <span className="text-sm text-gray-600">Cited: {pub.cited}</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => toggleExpand(pub.id)}
                      className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      {expandedId === pub.id ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </button>
                  </div>
                  
                  {expandedId === pub.id && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Abstract</h4>
                      <p className="text-gray-700 text-sm mb-4">{pub.abstract}</p>
                      <a 
                        href={pub.link} 
                        className="inline-flex items-center text-indigo-600 hover:text-indigo-800 transition-colors text-sm font-medium"
                      >
                        View Publication <ExternalLink className="ml-1 h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Publications;