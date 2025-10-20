import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cream via-beige to-cream pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-orange font-semibold mb-4">Hi, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-bold text-forest mb-6">
              Veeresh<br />Hiremath
            </h1>
            <p className="text-2xl text-forest/80 mb-6">
              Java Full Stack Developer
            </p>
            <p className="text-lg text-forest/70 mb-8 leading-relaxed">
              Accomplished Java Full Stack Developer with expertise in designing and developing scalable web applications using Java, Spring Boot, and React.js. Skilled in leveraging AI technologies to deliver intelligent, data-driven solutions.
            </p>

            <div className="flex gap-4 mb-8">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-orange text-white px-8 py-3 rounded-full font-semibold hover:bg-orange/90 transition-all shadow-lg"
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-forest text-forest px-8 py-3 rounded-full font-semibold hover:bg-forest hover:text-cream transition-all"
              >
                View Projects
              </motion.a>
            </div>

            <div className="flex gap-6">
              <a href="https://github.com/veereshh7" target="_blank" rel="noopener noreferrer" className="text-forest hover:text-orange transition-colors">
                <FiGithub size={28} />
              </a>
              <a href="https://www.linkedin.com/in/veeresh-hiremath12" target="_blank" rel="noopener noreferrer" className="text-forest hover:text-orange transition-colors">
                <FiLinkedin size={28} />
              </a>
              <a href="mailto:veereshhiremath6465@gmail.com" className="text-forest hover:text-orange transition-colors">
                <FiMail size={28} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="w-full h-96 bg-gradient-to-br from-orange/20 to-forest/20 rounded-3xl flex items-center justify-center">
              <div className="w-80 h-80 bg-beige rounded-full flex items-center justify-center border-8 border-orange/30">
                <span className="text-6xl">👨‍💻</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <FiArrowDown className="text-forest" size={32} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
