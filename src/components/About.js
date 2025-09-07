import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-80 h-80 mx-auto bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-full flex items-center justify-center border border-cyan-400/30">
              <div className="w-72 h-72 bg-gradient-to-br from-slate-800 to-slate-700 rounded-full flex items-center justify-center">
                <img 
                  src="myn pic.jpg" 
                  alt="Profile" 
                  className="w-72 h-72 rounded-full object-cover border-4 border-cyan-400/50"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-400 to-cyan-400 rounded-full flex items-center justify-center border-4 border-white/20 animate-bounce">
                <span className="text-xl font-bold text-white">SR</span>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              Hi, I’m Sandul Rasanjana, an undergraduate student in Information Systems at the University of Sabaragamuwa, Sri Lanka. I’m passionate about technology, design, and building user-friendly digital experiences.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              My expertise spans across front-end development, UI/UX design, and full-stack web development. 
              I believe in creating user-centered designs that not only look great but also provide exceptional user experiences.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              When I'm not coding, I'm exploring new design trends, learning emerging technologies, 
              or working on personal projects that challenge my creativity and technical skills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;