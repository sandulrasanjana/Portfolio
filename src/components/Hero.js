import React from 'react';
import { Code, Palette, Globe, ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Sandul Rasanjana
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Front-End Developer | UI/UX Designer | Web Developer
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Undergraduate Information Systems student passionate about creating beautiful, functional web experiences
          </p>

          <div className="flex justify-center space-x-6">
            <div className="flex items-center space-x-2 text-cyan-400">
              <Code size={20} />
              <span>Developer</span>
            </div>
            <div className="flex items-center space-x-2 text-purple-400">
              <Palette size={20} />
              <span>Designer</span>
            </div>
            <div className="flex items-center space-x-2 text-pink-400">
              <Globe size={20} />
              <span>Creator</span>
            </div>
          </div>
          <div>
<button
  class="overflow-hidden relative mt-6 w-40 p-2 h-12 bg-gradient-to-r from-cyan-400 to-purple-400 text-white border-none rounded-md text-l font-bold cursor-pointer relative z-10 group"
>
  Download CV
  <span
    class="absolute w-44 h-32 -top-8 -left-2 bg-white rotate-12 transform scale-x-0 group-hover:scale-x-100 transition-transform group-hover:duration-500 duration-1000 origin-left"
  ></span>
  <span
    class="absolute w-44 h-32 -top-8 -left-2 bg-purple-400 rotate-12 transform scale-x-0 group-hover:scale-x-100 transition-transform group-hover:duration-700 duration-700 origin-left"
  ></span>
  <span
    class="absolute w-44 h-32 -top-8 -left-2 bg-purple-600 rotate-12 transform scale-x-0 group-hover:scale-x-100 transition-transform group-hover:duration-1000 duration-500 origin-left"
  ></span>
  <span
    class="group-hover:opacity-100 group-hover:duration-1000 duration-100 opacity-0 absolute top-2.5 left-6 z-10"
    >Download CV</span>
</button>

          </div>
        </div>
        
        <button 
          onClick={() => scrollToSection('about')}
          className="animate-bounce text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;