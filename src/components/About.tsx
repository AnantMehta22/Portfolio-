import React from 'react';
import { Code, BookOpen, Award, Users } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  value: string;
  label: string;
}

const StatItem: React.FC<StatItemProps> = ({ icon, value, label }) => {
  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm">
      <div className="mb-2 text-indigo-900">{icon}</div>
      <div className="text-2xl font-bold text-indigo-900">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-indigo-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700">
            I'm a dedicated research associate with over 2 years of experience in computer science engineering, 
            focusing on machine learning algorithms, Artifical Intelligence, Distributed Systems, Computation Offloading, Cloud computing and Internet of Things(IoT)
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-64 bg-[url('https://images.pexels.com/photos/18069697/pexels-photo-18069697/free-photo-of-an-artist-s-illustration-of-artificial-intelligence-ai-this-illustration-depicts-language-models-which-generate-text-it-was-created-by-wes-cockx-as-part-of-the-visualising-ai-project-l.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')] bg-cover bg-center"></div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-indigo-900 mb-2">Research Focus</h3>
              <p className="text-gray-700">
                My research integrates advanced machine learning techniques with distributed computing to solve complex computational challenges. 
                I specialize in developing scalable algorithms for large-scale data processing and analysis.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 rounded-full bg-indigo-100 flex items-center justify-center mr-2">
                    <span className="h-2 w-2 bg-indigo-900 rounded-full"></span>
                  </span>
                  <span className="text-gray-700">Computation Offloading</span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 rounded-full bg-indigo-100 flex items-center justify-center mr-2">
                    <span className="h-2 w-2 bg-indigo-900 rounded-full"></span>
                  </span>
                  <span className="text-gray-700">Machine Learning Algorithms</span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 rounded-full bg-indigo-100 flex items-center justify-center mr-2">
                    <span className="h-2 w-2 bg-indigo-900 rounded-full"></span>
                  </span>
                  <span className="text-gray-700">High-Performance Computing</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">Professional Background</h3>
            <p className="text-gray-700 mb-6">
              I am currently pursuing a Ph.D. in Computer Science at VIT, Chennai. 
              I bring extensive expertise in both theoretical computer science and practical system implementation. 
              Currently, I'm working at VIT, Chennai Campus as a Reaserch Associate in  Computer Science Department.
            </p>
            
           <h4 className="text-lg font-semibold text-indigo-800 mb-2">Key Achievements</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-teal-100 flex items-center justify-center mr-3">
                  <span className="text-teal-700">✓</span>
                </span>
                <span className="text-gray-700"></span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-teal-100 flex items-center justify-center mr-3">
                  <span className="text-teal-700">✓</span>
                </span>
                <span className="text-gray-700"></span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-teal-100 flex items-center justify-center mr-3">
                  <span className="text-teal-700">✓</span>
                </span>
                <span className="text-gray-700"></span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-teal-100 flex items-center justify-center mr-3">
                  <span className="text-teal-700">✓</span>
                </span>
                <span className="text-gray-700"></span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatItem 
            icon={<Code className="h-8 w-8" />} 
            value="2+" 
            label="Years of Experience" 
          />
          <StatItem 
            icon={<BookOpen className="h-8 w-8" />} 
            value="0+" 
            label="Publications" 
          />
          <StatItem 
            icon={<Award className="h-8 w-8" />} 
            value="0+" 
            label="Research Awards" 
          />
          <StatItem 
            icon={<Users className="h-8 w-8" />} 
            value="0+" 
            label="Collaborations" 
          />
        </div>
      </div>
    </section>
  );
};

export default About;