import React, { useState } from 'react';
import { Brain, Database, Code, Cpu, BookOpen, Target, ChevronDown } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  description: string;
}

interface SkillCategory {
  id: number;
  title: string;
  icon: React.ReactNode;
  color: string;
  glow: string;
  skills: Skill[];
}

const skillsData: SkillCategory[] = [
  {
    id: 1,
    title: "Machine Learning",
    icon: <Brain className="h-6 w-6" />,
    color: "from-blue-600 to-cyan-500",
    glow: "rgba(0, 212, 255, 0.5)",
    skills: [
      { name: "Deep Learning", level: 95, description: "Neural networks, CNNs, RNNs, Transformers" },
      { name: "Computer Vision", level: 90, description: "Image classification, object detection, segmentation" },
      { name: "NLP", level: 88, description: "BERT, GPT, language models, text analysis" },
      { name: "Reinforcement Learning", level: 85, description: "Q-learning, policy gradients, multi-agent" },
    ]
  },
  {
    id: 2,
    title: "AI Frameworks",
    icon: <Code className="h-6 w-6" />,
    color: "from-indigo-600 to-blue-500",
    glow: "rgba(61, 90, 255, 0.5)",
    skills: [
      { name: "PyTorch", level: 95, description: "Advanced model development and research" },
      { name: "TensorFlow", level: 88, description: "Production deployment and TensorBoard" },
      { name: "Hugging Face", level: 90, description: "Transformers, datasets, model hub" },
      { name: "MLflow", level: 80, description: "Experiment tracking and model management" }
    ]
  },
  {
    id: 3,
    title: "Data Science",
    icon: <Database className="h-6 w-6" />,
    color: "from-teal-600 to-emerald-500",
    glow: "rgba(16, 185, 129, 0.5)",
    skills: [
      { name: "Statistical Analysis", level: 92, description: "Hypothesis testing, Bayesian methods" },
      { name: "Data Visualization", level: 85, description: "Matplotlib, Seaborn, Plotly" },
      { name: "Big Data Processing", level: 88, description: "Spark, distributed computing" },
      { name: "Feature Engineering", level: 90, description: "Selection, extraction, dimensionality reduction" },
    ]
  },
  {
    id: 4,
    title: "High-Performance Computing",
    icon: <Cpu className="h-6 w-6" />,
    color: "from-orange-600 to-amber-500",
    glow: "rgba(245, 158, 11, 0.5)",
    skills: [
      { name: "GPU Computing", level: 90, description: "CUDA, multi-GPU training" },
      { name: "Distributed Training", level: 85, description: "Data/model parallelism" },
      { name: "Cloud Platforms", level: 88, description: "AWS, GCP, Azure ML services" },
      { name: "Performance Opt.", level: 87, description: "Model compression, quantization" }
    ]
  },
  {
    id: 5,
    title: "Research & Dev",
    icon: <BookOpen className="h-6 w-6" />,
    color: "from-purple-600 to-fuchsia-500",
    glow: "rgba(168, 85, 247, 0.5)",
    skills: [
      { name: "Research Methodology", level: 95, description: "Experimental design, literature review" },
      { name: "Paper Writing", level: 92, description: "Academic publications, peer review" },
      { name: "Open Source", level: 88, description: "GitHub, reproducible research" },
      { name: "Collaboration", level: 90, description: "Cross-functional teams, mentoring" }
    ]
  },
  {
    id: 6,
    title: "Specialized Domains",
    icon: <Target className="h-6 w-6" />,
    color: "from-rose-600 to-pink-500",
    glow: "rgba(244, 63, 94, 0.5)",
    skills: [
      { name: "Federated Learning", level: 85, description: "Privacy-preserving distributed ML" },
      { name: "AutoML", level: 80, description: "Neural architecture search" },
      { name: "Explainable AI", level: 88, description: "LIME, SHAP, interpretability methods" },
      { name: "Edge AI", level: 75, description: "Model deployment on mobile/IoT devices" },
    ]
  }
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  return (
    <section id="skills" className="py-20 md:py-28 section-dark relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-glow/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="tag-badge-cyan mb-4 inline-flex items-center gap-2">
            <Cpu className="h-4 w-4" />
            Technical Expertise
          </span>
          <h2 className="section-heading">AI/ML Research Skills</h2>
          <div className="section-divider mx-auto" />
          <p className="text-gray-400 text-base leading-relaxed">
            Comprehensive expertise in artificial intelligence and machine learning research, 
            from theoretical foundations to practical implementations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category) => {
            const isActive = activeCategory === category.id;
            const avgLevel = Math.round(category.skills.reduce((acc, skill) => acc + skill.level, 0) / category.skills.length);
            
            return (
              <div 
                key={category.id}
                className={`glass-card-hover cursor-pointer transition-all duration-500 overflow-hidden ${
                  isActive ? 'ring-1 ring-cyan-glow bg-white/10' : ''
                }`}
                onClick={() => setActiveCategory(isActive ? null : category.id)}
                style={{
                  boxShadow: isActive ? `0 0 30px ${category.glow}` : '',
                }}
              >
                {/* Header */}
                <div className="p-6 relative overflow-hidden">
                  <div className={`absolute inset-0 opacity-10 bg-gradient-to-br ${category.color}`} />
                  
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${category.color} shadow-lg text-white`}>
                        {category.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white mb-0.5">{category.title}</h3>
                        <div className="text-xs text-gray-400 font-mono">{avgLevel}% Overall</div>
                      </div>
                    </div>
                    
                    <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${isActive ? 'rotate-180 text-white' : ''}`} />
                  </div>
                </div>
                
                {/* Expandable Skills List */}
                <div 
                  className={`grid transition-all duration-500 ease-in-out ${
                    isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-6 pt-0 space-y-5 border-t border-white/5 mt-2">
                      {category.skills.map((skill, idx) => (
                        <div key={idx} className="group/skill">
                          <div className="flex justify-between items-end mb-2">
                            <span className="text-sm font-medium text-gray-200 group-hover/skill:text-white transition-colors">{skill.name}</span>
                            <span className="text-xs font-mono text-cyan-glow bg-cyan-glow/10 px-1.5 py-0.5 rounded">{skill.level}%</span>
                          </div>
                          
                          <div className="h-1.5 bg-midnight-800 rounded-full overflow-hidden mb-2">
                            <div 
                              className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
                              style={{ 
                                width: isActive ? `${skill.level}%` : '0%',
                                transitionDelay: `${idx * 100}ms`
                              }}
                            />
                          </div>
                          
                          <p className="text-xs text-gray-500 group-hover/skill:text-gray-400 transition-colors">
                            {skill.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;