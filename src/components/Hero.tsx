import React, { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const images = [
    'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg',
    'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
    'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg',
    'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg',
    'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
        setIsTransitioning(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative min-h-screen flex items-center pt-16">
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-all duration-500 ${
            isTransitioning ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
          style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
        />
        <div className="absolute inset-0 bg-indigo-900/60 backdrop-blur-sm" />
      </div>

      {/* Content overlay */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-4">
            <span className="block">Mr. Anant Kumar</span>
            <span className="block text-teal-400">Research Associate</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
            Specializing in Machine Learning, Artificial Intelligence, Distributed Systems, Computation Offloading, Cloud Computing and Internet of Things (IoT) at Vellore Institute of Technology (Chennai Campus) in the Computer Science Department.
          </p>
          
          <div className="mt-16 md:mt-24 flex justify-center">
            <a 
              href="#about" 
              className="animate-bounce flex flex-col items-center text-white hover:text-teal-400 transition-colors"
            >
              <span className="mb-2 text-sm">Scroll to learn more</span>
              <ArrowDown className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

