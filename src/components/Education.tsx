import React from 'react';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  achievements?: string[];
}

const educationData: EducationItem[] = [
  {
    id: 1,
    degree: "Ph.D. in Computer Science Engineering",
    institution: "Vellore Institute of Technology",
    location: "Chennai, Tamilnadu",
    period: "2023 - 2027",
    description: "Involved in AI/ML research, focusing on model development, data analysis, and algorithm optimization for real-world problem-solving and innovative applications.",
    achievements: []
  },
  {
    id: 2,
    degree: "B.Tech in Computer Science Engineering",
    institution: "Dr.M.G.R. Educational and Research Institute",
    location: "Chennai, Tamilnadu",
    period: "2019 - 2023",
    description: "Completed B.Tech in Computer Science and Engineering with a strong foundation in programming, data structures, algorithms, and software development.",
    achievements: [
      "Dean's List all semesters",
      "Undergraduate Research Fellowship recipient",
      "Published paper in the Journal of Undergraduate Research"
    ]
  }
];

interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  year: string;
  description: string;
}

const certifications: CertificationItem[] = [
  {
    id: 1,
    title: "Introduction to Internet of Things",
    issuer: "NPTEL",
    year: "2024",
    description: "This NPTEL course on IoT introduces the fundamentals of the Internet of Things, covering architecture, communication protocols, sensors, and real-world applications across industries."
  },
  {
    id: 2,
    title: "AI/ML for Geodata Analysis",
    issuer: "ISRO, Government of India",
    year: "2024",
    description: "This ISRO course explores the use of AI and Machine Learning techniques for analyzing geospatial data, focusing on remote sensing, image classification, and predictive modeling."
  },
  {
    id: 3,
    title: "5G and Edge Computing",
    issuer: "VIT, Chennai campus",
    year: "2023",
    description: "This course covers the fundamentals of 5G networks and edge computing, focusing on architecture, low-latency communication, and real-time data processing applications."
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 md:py-28 section-darker relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="tag-badge-gold mb-4 inline-flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            Academic Background
          </span>
          <h2 className="section-heading">Education & Certifications</h2>
          <div className="section-divider mx-auto" />
          <p className="text-gray-400 text-base leading-relaxed">
            My academic journey and professional certifications that form the foundation of my research career.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Education Timeline */}
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-serif font-bold text-white mb-8 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-500 to-cyan-500 flex items-center justify-center shadow-neon-blue">
                <GraduationCap className="h-5 w-5 text-white" />
              </span>
              Academic Education
            </h3>
            
            <div className="relative pl-8 border-l border-white/10 ml-4 space-y-10">
              {educationData.map((item, index) => (
                <div key={item.id} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-midnight-800 border-2 border-cyan-glow group-hover:bg-cyan-glow group-hover:shadow-neon-cyan transition-all duration-300" />
                  
                  <div className="glass-card p-6 md:p-8 transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-white mb-2">{item.degree}</h4>
                        <div className="flex items-center text-sm text-cyan-400 mb-1">
                          <MapPin className="h-4 w-4 mr-1.5" />
                          {item.institution}, {item.location}
                        </div>
                      </div>
                      <div className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-gray-300 whitespace-nowrap self-start">
                        <Calendar className="h-3.5 w-3.5 mr-1.5 text-cyan-glow" />
                        {item.period}
                      </div>
                    </div>
                    
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                    
                    {item.achievements && item.achievements.length > 0 && (
                      <div className="pt-4 border-t border-white/10 mt-4">
                        <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">Key Achievements</h5>
                        <ul className="space-y-2">
                          {item.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start text-sm text-gray-300">
                              <span className="text-cyan-glow mr-2">▹</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Grid */}
          <div className="lg:col-span-5">
            <h3 className="text-2xl font-serif font-bold text-white mb-8 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-600 to-amber-400 flex items-center justify-center shadow-neon-gold">
                <Award className="h-5 w-5 text-white" />
              </span>
              Certifications
            </h3>
            
            <div className="space-y-6">
              {certifications.map(cert => (
                <div key={cert.id} className="glass-card-hover p-6 relative overflow-hidden group">
                  {/* Decorative line */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold-400 to-amber-600 opacity-50 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-bold text-white pr-4 group-hover:text-gold-400 transition-colors">
                      {cert.title}
                    </h4>
                    <span className="inline-flex px-2 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-gold-400">
                      {cert.year}
                    </span>
                  </div>
                  
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                    Issued by: <span className="text-cyan-glow">{cert.issuer}</span>
                  </p>
                  
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Education;