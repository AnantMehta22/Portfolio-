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
    achievements: [
      
    ]
  },
  {
    id: 2,
    degree: "B.Tech in Computer Science Engineering",
    institution: "Dr.M.G.R. Educational and Research Institute",
    location: "Chennai, Tamilnadu,",
    period: "2019 - 2023",
    description: "Completed B.Tech in Computer Science and Engineering with a strong foundation in programming, data structures, algorithms, and software development.",
    achievements: ["Dean's List all semesters",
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
    issuer: "ISRO, Goverment of India",
    year: "2024",
    description: "This ISRO course explores the use of AI and Machine Learning techniques for analyzing geospatial data, focusing on remote sensing, image classification, and predictive modeling."
  },
  {
    id: 3,
    title: "5G and Edge comuting",
    issuer: "VIT, Chennai campus",
    year: "2023",
    description: "This course covers the fundamentals of 5G networks and edge computing, focusing on architecture, low-latency communication, and real-time data processing applications."
  }
];

const Education = () => {
  return (
    <section id="education" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-indigo-900 mb-4">Education & Certifications</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700">
            My academic background and professional certifications that have shaped my research career.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-serif font-semibold text-indigo-900 mb-6 flex items-center">
            <GraduationCap className="h-6 w-6 mr-2" />
            Academic Education
          </h3>
          
          <div className="relative pl-8 border-l-2 border-indigo-100 mb-12">
            {educationData.map((item, index) => (
              <div 
                key={item.id} 
                className={`mb-8 relative ${index !== educationData.length - 1 ? 'pb-8' : ''}`}
              >
                <div className="absolute -left-10 mt-1.5 h-6 w-6 rounded-full bg-indigo-900 border-4 border-white shadow-sm flex items-center justify-center">
                  <div className="h-2 w-2 bg-white rounded-full"></div>
                </div>
                
                <div className="bg-white rounded-lg shadow-sm p-6 transition-all duration-300 hover:shadow-md">
                  <div className="flex flex-wrap justify-between items-start mb-2">
                    <h4 className="text-xl font-semibold text-indigo-900">{item.degree}</h4>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                      <Calendar className="h-3 w-3 mr-1" />
                      {item.period}
                    </span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <MapPin className="h-4 w-4 mr-1 text-gray-500" />
                    {item.institution}, {item.location}
                  </div>
                  
                  <p className="text-gray-700 mb-4">{item.description}</p>
                  
                  {item.achievements && (
                    <div>
                      <h5 className="text-sm font-semibold text-gray-700 mb-2">Key Achievements:</h5>
                      <ul className="space-y-1">
                        {item.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start">
                            <span className="inline-block h-5 w-5 rounded-full bg-teal-100 flex-shrink-0 mr-2 flex items-center justify-center">
                              <span className="text-teal-700 text-xs">✓</span>
                            </span>
                            <span className="text-sm text-gray-700">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-serif font-semibold text-indigo-900 mb-6 flex items-center">
            <Award className="h-6 w-6 mr-2" />
            Certifications
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map(cert => (
              <div 
                key={cert.id} 
                className="bg-white rounded-lg shadow-sm p-6 transition-all duration-300 hover:shadow-md border-t-4 border-teal-600"
              >
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-lg font-semibold text-indigo-900">{cert.title}</h4>
                  <span className="inline-block px-2 py-1 bg-teal-100 text-teal-800 text-xs font-medium rounded">
                    {cert.year}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Issued by: {cert.issuer}</p>
                <p className="text-sm text-gray-700">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;