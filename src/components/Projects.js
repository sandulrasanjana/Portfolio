import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Travel Agency Web | UI Design',
      description: 'A clean and easy-to-use website design that helps users explore travel packages, book tours, and find information quickly with a modern and attractive look.',
      tech: ['Figma'],
      image: 'golanka.png',
      github: 'https://github.com/sandulrasanjana',
      demo: 'https://www.behance.net/gallery/216870265/Travel-Agency-Web-UI-Design'
    },
    {
      title: 'Clothing Brand Landing Page | UI Design',
      description: 'A stylish and modern landing page design that showcases the brand’s latest collections, highlights featured products, and offers a smooth shopping experience with a clean layout and bold visuals.',
      tech: ['Figma'],
      image: 'clothing (1).png',
      github: 'https://github.com/sandulrasanjana',
      demo: 'https://www.behance.net/gallery/217622449/Clothing-Brand-Landing-Page'
    },
    {
      title: 'Peoples Bank App Redesign | UI Design',
      description: 'A clean and intuitive mobile app interface for easy banking, with simple navigation and modern visuals.',
      tech: ['Figma'],
      image: 'pb.jpg',
      github: 'https://github.com/sandulrasanjana',
      demo: 'https://www.behance.net/gallery/217630345/People-Bank-App-Redesign-UI-Design'
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={project.title} className="bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-2">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-cyan-400">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-purple-400/20 text-purple-300 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a href={project.github} className="flex items-center space-x-2 text-gray-300 hover:text-cyan-400 transition-colors">
                    <Github size={18} />
                    <span>Code</span>
                  </a>
                  <a href={project.demo} className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition-colors">
                    <ExternalLink size={18} />
                    <span>Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;