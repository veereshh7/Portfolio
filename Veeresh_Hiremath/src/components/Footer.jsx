import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-forest text-cream py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Veeresh Hiremath</h3>
            <p className="text-cream/70">
              Java Full Stack Developer passionate about building innovative, AI-powered web solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-orange">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-cream/70 hover:text-orange transition-colors">Home</a></li>
              <li><a href="#about" className="text-cream/70 hover:text-orange transition-colors">About</a></li>
              <li><a href="#skills" className="text-cream/70 hover:text-orange transition-colors">Skills</a></li>
              <li><a href="#projects" className="text-cream/70 hover:text-orange transition-colors">Projects</a></li>
              <li><a href="#contact" className="text-cream/70 hover:text-orange transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-orange">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/veereshh7"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-cream/10 p-3 rounded-lg hover:bg-orange transition-all"
              >
                <FiGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/veeresh-hiremath12"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-cream/10 p-3 rounded-lg hover:bg-orange transition-all"
              >
                <FiLinkedin size={20} />
              </a>
              <a
                href="mailto:veereshhiremath6465@gmail.com"
                className="bg-cream/10 p-3 rounded-lg hover:bg-orange transition-all"
              >
                <FiMail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/20 pt-8 text-center">
          <p className="text-cream/70 flex items-center justify-center gap-2">
            Made with <FiHeart className="text-orange" /> by Veeresh Hiremath © 2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
