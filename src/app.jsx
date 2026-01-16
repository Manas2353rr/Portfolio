import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Code, Brain, Database, BarChart3, Award, Briefcase, GraduationCap, FolderGit2, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: 'Agentic AI & AI Workflows', icon: Brain, level: 85 },
    { name: 'Python Programming', icon: Code, level: 90 },
    { name: 'Machine Learning', icon: Brain, level: 80 },
    { name: 'DBMS & SQL', icon: Database, level: 85 },
    { name: 'Tableau & Data Visualization', icon: BarChart3, level: 80 },
    { name: 'Flask & Web Development', icon: Code, level: 85 },
    { name: 'RPA & Automation', icon: Code, level: 88 },
    { name: 'Git & Version Control', icon: FolderGit2, level: 82 },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            MKJ
          </div>
          <div className="flex gap-6">
            {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-purple-400 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-700"></div>
        </div>
        
        <div className="text-center z-10 px-6">
          <div className="mb-6 animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
              Manas Kumar Jagyasi
            </h1>
            <p className="text-2xl md:text-3xl text-purple-300 mb-6">AI Engineer & Developer</p>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Specializing in Agentic AI, Intelligent Automation, and Software Development
            </p>
          </div>
          
          <div className="flex gap-4 justify-center mt-8">
            <a href="https://github.com/Manas2353rr" target="_blank" rel="noopener noreferrer" 
               className="p-3 bg-purple-500/20 hover:bg-purple-500/40 rounded-full transition-all hover:scale-110">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/manas-kumar-jagyasi" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-purple-500/20 hover:bg-purple-500/40 rounded-full transition-all hover:scale-110">
              <Linkedin size={24} />
            </a>
            <a href="mailto:manaskumarjagyasi@gmail.com"
               className="p-3 bg-purple-500/20 hover:bg-purple-500/40 rounded-full transition-all hover:scale-110">
              <Mail size={24} />
            </a>
          </div>

          <button 
            onClick={() => scrollToSection('about')}
            className="mt-16 animate-bounce"
          >
            <ChevronDown size={32} className="text-purple-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center py-20 px-6">
        <div className={`max-w-4xl mx-auto transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Motivated engineering graduate with a passion for pushing the boundaries of AI-driven systems and intelligent automation. 
              I specialize in developing innovative solutions that leverage Agentic AI concepts, Python programming, and modern software development practices.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-4 bg-purple-500/10 rounded-xl">
                <MapPin className="mx-auto mb-3 text-purple-400" size={32} />
                <p className="text-sm text-gray-400">Location</p>
                <p className="font-semibold">Bhopal, MP</p>
              </div>
              <div className="text-center p-4 bg-purple-500/10 rounded-xl">
                <Phone className="mx-auto mb-3 text-purple-400" size={32} />
                <p className="text-sm text-gray-400">Phone</p>
                <p className="font-semibold">9977220060</p>
              </div>
              <div className="text-center p-4 bg-purple-500/10 rounded-xl">
                <Mail className="mx-auto mb-3 text-purple-400" size={32} />
                <p className="text-sm text-gray-400">Email</p>
                <p className="font-semibold text-sm">manaskumarjagyasi@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen flex items-center py-20 px-6">
        <div className={`max-w-4xl mx-auto w-full transition-all duration-1000 ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Experience
          </h2>
          
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-pink-500"></div>
            
            <div className="ml-20 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 relative">
              <div className="absolute -left-12 top-8 w-8 h-8 bg-purple-500 rounded-full border-4 border-slate-900"></div>
              
              <div className="flex items-start gap-4 mb-4">
                <Briefcase className="text-purple-400 flex-shrink-0" size={28} />
                <div>
                  <h3 className="text-2xl font-bold text-purple-300">Vocational Trainee</h3>
                  <p className="text-xl text-gray-300">Bharat Heavy Electricals Limited, Bhopal</p>
                  <p className="text-purple-400 font-semibold mt-1">July 2025 - August 2025</p>
                </div>
              </div>
              
              <ul className="mt-4 space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Completed internship in IT sector with practical exposure to Agentic AI concepts and intelligent automation</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Developed understanding of AI agent design, coordination, and real-world organizational applications</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Gained knowledge of IT infrastructure, data handling practices, and emerging AI technologies in public sector enterprises</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center py-20 px-6">
        <div className={`max-w-4xl mx-auto transition-all duration-1000 ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Project
          </h2>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all">
            <div className="flex items-start gap-4 mb-4">
              <Code className="text-purple-400 flex-shrink-0" size={32} />
              <div>
                <h3 className="text-3xl font-bold text-purple-300 mb-2">
                  RPA Bot - Smart MSME Compliance Automation
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-purple-500/20 rounded-full text-sm">Python</span>
                  <span className="px-3 py-1 bg-purple-500/20 rounded-full text-sm">Flask</span>
                  <span className="px-3 py-1 bg-purple-500/20 rounded-full text-sm">RPA</span>
                  <span className="px-3 py-1 bg-purple-500/20 rounded-full text-sm">Automation</span>
                </div>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-4">
              An Intelligent Robotic Process Automation system designed to automate desktop and web-based tasks while 
              prioritizing user privacy and data security. Built with Python and Flask-based web interface for remote control 
              without exposing sensitive credentials to third-party services.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="bg-purple-500/10 rounded-lg p-4">
                <h4 className="font-semibold text-purple-300 mb-2">Key Features</h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Local automation ensuring data ownership</li>
                  <li>• Keyboard & mouse automation</li>
                  <li>• Web interaction capabilities</li>
                  <li>• System monitoring & task modularity</li>
                </ul>
              </div>
              <div className="bg-purple-500/10 rounded-lg p-4">
                <h4 className="font-semibold text-purple-300 mb-2">Impact</h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Complete data privacy & security</li>
                  <li>• Low-cost automation solution</li>
                  <li>• Flexible hybrid architecture</li>
                  <li>• Enhanced efficiency & control</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center py-20 px-6">
        <div className={`max-w-4xl mx-auto w-full transition-all duration-1000 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <Icon className="text-purple-400" size={24} />
                    <span className="font-semibold text-lg">{skill.name}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-1000"
                      style={{ width: isVisible.skills ? `${skill.level}%` : '0%' }}
                    ></div>
                  </div>
                  <p className="text-right text-sm text-purple-300 mt-1">{skill.level}%</p>
                </div>
              );
            })}
          </div>

          {/* Education & Achievements */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="text-purple-400" size={28} />
                <h3 className="text-2xl font-bold text-purple-300">Education</h3>
              </div>
              <p className="text-xl font-semibold">B.Tech in Computer Science</p>
              <p className="text-gray-300">University Institute of Technology, RGPV</p>
              <p className="text-purple-400 font-semibold mt-2">Expected 2027 | CGPA: 7.3</p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20">
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-purple-400" size={28} />
                <h3 className="text-2xl font-bold text-purple-300">Achievement</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Successfully completed NPTEL MOOCs worth <span className="text-purple-400 font-semibold">20 academic credits</span>, 
                fulfilling the requirements of a Minor Degree in Computer Science Engineering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center py-20 px-6">
        <div className={`max-w-4xl mx-auto w-full text-center transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-5xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          
          <p className="text-xl text-gray-300 mb-12">
            I'm always open to discussing new projects, opportunities, and collaborations in AI and software development.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href="mailto:manaskumarjagyasi@gmail.com" 
               className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105">
              <Mail className="mx-auto mb-4 text-purple-400" size={40} />
              <p className="text-sm text-gray-400 mb-2">Email</p>
              <p className="font-semibold text-sm">manaskumarjagyasi@gmail.com</p>
            </a>

            <a href="https://www.linkedin.com/in/manas-kumar-jagyasi" target="_blank" rel="noopener noreferrer"
               className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105">
              <Linkedin className="mx-auto mb-4 text-purple-400" size={40} />
              <p className="text-sm text-gray-400 mb-2">LinkedIn</p>
              <p className="font-semibold">manas-kumar-jagyasi</p>
            </a>

            <a href="https://github.com/Manas2353rr" target="_blank" rel="noopener noreferrer"
               className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105">
              <Github className="mx-auto mb-4 text-purple-400" size={40} />
              <p className="text-sm text-gray-400 mb-2">GitHub</p>
              <p className="font-semibold">Manas2353rr</p>
            </a>
          </div>

          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-8 border border-purple-500/30">
            <p className="text-lg text-gray-300">
              Open to opportunities in AI Engineering, Software Development, and Intelligent Automation
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-purple-500/20 py-8 text-center">
        <p className="text-gray-400">
          © 2026 Manas Kumar Jagyasi. Built with React & Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}