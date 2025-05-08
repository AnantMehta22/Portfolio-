import React from 'react';
import { Code, Database, Terminal, Brain, Users, FileText } from 'lucide-react';

interface SkillCategory {
  id: number;
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

interface Skill {
  name: string;
  level: number; // 0-100
}

const skillsData: SkillCategory[] = [
  {
    id: 1,
    title: "Programming Languages",
    icon: <Code className="h-6 w-6" />,
    skills: [
      { name: "Python", level: 95 },
      { name: "C++", level: 90 },
      { name: "Java", level: 85 },
      { name: "Go", level: 80 },
      { name: "Rust", level: 75 }
    ]
  },
  {
    id: 2,
    title: "Distributed Systems",
    icon: <Database className="h-6 w-6" />,
    skills: [
      { name: "System Design", level: 95 },
      { name: "Kubernetes", level: 90 },
      { name: "Apache Spark", level: 85 },
      { name: "Docker", level: 85 },
      { name: "Message Queues", level: 80 }
    ]
  },
  {
    id: 3,
    title: "DevOps & Tools",
    icon: <Terminal className="h-6 w-6" />,
    skills: [
      { name: "Git", level: 95 },
      { name: "CI/CD", level: 90 },
      { name: "AWS", level: 85 },
      { name: "Linux", level: 90 },
      { name: "Monitoring", level: 85 }
    ]
  },
  {
    id: 4,
    title: "Machine Learning",
    icon: <Brain className="h-6 w-6" />,
    skills: [
      { name: "Deep Learning", level: 90 },
      { name: "PyTorch", level: 90 },
      { name: "TensorFlow", level: 85 },
      { name: "MLOps", level: 80 },
      { name: "Computer Vision", level: 75 }
    ]
  },
  {
    id: 5,
    title: "Project Management",
    icon: <Users className="h-6 w-6" />,
    skills: [
      { name: "Team Leadership", level: 95 },
      { name: "Agile/Scrum", level: 90 },
      { name: "Research Planning", level: 90 },
      { name: "Mentoring", level: 85 },
      { name: "Grant Writing", level: 80 }
    ]
  },
  {
    id: 6,
    title: "Communication",
    icon: <FileText className="h-6 w-6" />,
    skills: [
      { name: "Technical Writing", level: 95 },
      { name: "Public Speaking", level: 90 },
      { name: "Documentation", level: 85 },
      { name: "Code Review", level: 90 },
      { name: "Research Papers", level: 85 }
    ]
  }
];

const Skills = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-indigo-900 mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700">
            A comprehensive overview of my technical skills and professional expertise in computer science.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map(category => (
            <div 
              key={category.id}
              className="bg-white rounded-lg shadow-sm p-6 transition-all duration-300 hover:shadow-md"
            >
              <div className="flex items-center mb-6">
                <div className="h-12 w-12 rounded-full bg-indigo-100 text-indigo-900 flex items-center justify-center mr-4">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-indigo-900">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-xs font-medium text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-teal-600 to-indigo-700 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;