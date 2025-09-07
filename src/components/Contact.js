import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-black/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xl text-gray-300 mb-12">
            I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology and design.
          </p>
          <div className="flex justify-center space-x-8 mb-12">
            <a href="mailto:sandulrasanjana@gmail.com" className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors">
              <Mail size={24} />
              <span className="hidden sm:inline">Email</span>
            </a>
            <a href="https://www.linkedin.com/in/sandul-rasanjana-818907316/" className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors">
              <Linkedin size={24} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a href="https://github.com/sandulrasanjana" className="flex items-center space-x-2 text-pink-400 hover:text-pink-300 transition-colors">
              <Github size={24} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
          <a 
            href="mailto:sandulrasanjana@gmail.com" 
            className="inline-block bg-gradient-to-r from-cyan-400 to-purple-400 text-white px-8 py-3 rounded-lg font-semibold hover:from-cyan-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105"
          >
            Let's Work Together
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;