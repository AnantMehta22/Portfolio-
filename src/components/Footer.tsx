import React from 'react';
import { GraduationCap, ChevronRight, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-indigo-950 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <GraduationCap className="h-8 w-8 text-teal-400" />
              <span className="ml-2 text-xl font-serif font-bold text-white">Research Associate</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              A professional portfolio showcasing research achievements, publications, and academic expertise.
            </p>
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Mr. Anant Kumar.<br />
              All rights reserved.
            </p>
          </div>
          
          <div className="md:col-span-1">
            <h4 className="text-lg font-medium text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-teal-400 transition-colors text-sm flex items-center">
                  <ChevronRight className="h-4 w-4 mr-1" /> About Me
                </a>
              </li>
              <li>
                <a href="#research" className="text-gray-400 hover:text-teal-400 transition-colors text-sm flex items-center">
                  <ChevronRight className="h-4 w-4 mr-1" /> Research
                </a>
              </li>
              <li>
                <a href="#publications" className="text-gray-400 hover:text-teal-400 transition-colors text-sm flex items-center">
                  <ChevronRight className="h-4 w-4 mr-1" /> Publications
                </a>
              </li>
              <li>
                <a href="#education" className="text-gray-400 hover:text-teal-400 transition-colors text-sm flex items-center">
                  <ChevronRight className="h-4 w-4 mr-1" /> Education
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-teal-400 transition-colors text-sm flex items-center">
                  <ChevronRight className="h-4 w-4 mr-1" /> Contact
                </a>
              </li>
            </ul>
          </div>
          
          <div className="md:col-span-1">
            <h4 className="text-lg font-medium text-white mb-4">Research Areas</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">
                  Computation offliading
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">
                  Big Data Analysis
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">
                  Machine Learning 
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">
                  Internet of Things
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">
                  Artifical Intelligence
                </a>
              </li>
            </ul>
          </div>
          
          <div className="md:col-span-1">
            <h4 className="text-lg font-medium text-white mb-4">Subscribe</h4>
            <p className="text-sm text-gray-400 mb-4">
              Stay updated with my latest research and publications.
            </p>
            <form className="mb-4">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 bg-indigo-900 text-white placeholder-gray-400 rounded-l-md focus:outline-none focus:ring-2 focus:ring-teal-400 w-full"
                />
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-500 transition-colors px-4 py-2 rounded-r-md text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </form>
            <p className="text-xs text-gray-500">
              By subscribing, you agree to receive updates about new research and academic activities. You can unsubscribe at any time.
            </p>
          </div>
        </div>
        
        <div className="border-t border-indigo-900 mt-12 pt-8 text-center text-sm text-gray-500">
          <p className="flex items-center justify-center">
            Made with <Heart className="h-4 w-4 text-red-500 mx-1" /> for academic excellence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;