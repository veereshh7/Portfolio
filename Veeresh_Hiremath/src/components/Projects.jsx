import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: 'AI-Powered E-Commerce Dashboard',
      period: 'Feb 2025 – Jun 2025',
      description: 'Developed an intelligent dashboard with AI-driven product recommendations that boosted user engagement by 20%. Built with Spring Boot RESTful APIs and a responsive React.js frontend using Tailwind CSS and Redux.',
      technologies: ['Java', 'Spring Boot', 'React.js', 'Tailwind CSS', 'Redux', 'OpenAI API'],
      achievements: [
        'Boosted user engagement by 20% with AI recommendations',
        'Built RESTful APIs with Spring Boot',
        'Integrated OpenAI API for personalized suggestions',
        'Collaborated in 3-member team using Git/GitHub'
      ],
      github: '#',
      live: '#'
    },
    {
      title: 'AI-Based Cryptocurrency Portfolio Tracker',
      period: 'Jul 2025 – Sep 2025',
      description: 'Full-stack web application to track crypto portfolios with AI-driven market predictions. Improved investment decision-making by 25% through personalized insights powered by OpenAI API.',
      technologies: ['Java', 'Spring Boot', 'React.js', 'Tailwind CSS', 'MySQL', 'Redux', 'Docker', 'OpenAI API'],
      achievements: [
        'Built full-stack app with AI market predictions',
        'Improved decision-making by 25%',
        'Developed RESTful APIs and responsive frontend',
        'Containerized with Docker for deployment'
      ],
      github: '#',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-forest text-center mb-4">
            Featured <span className="text-orange">Projects</span>
          </h2>
          <p className="text-center text-forest/70 mb-12">AI-powered applications I've built</p>

          <div className="space-y-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-cream rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-1 h-64 md:h-auto bg-gradient-to-br from-orange/20 to-forest/20 flex items-center justify-center">
                    <span className="text-6xl">🤖</span>
                  </div>
                  <div className="md:col-span-2 p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                      <h3 className="text-2xl font-bold text-forest group-hover:text-orange transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-orange font-medium text-sm mt-1 md:mt-0">{project.period}</span>
                    </div>
                    <p className="text-forest/70 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-forest mb-2">Key Achievements:</h4>
                      <ul className="space-y-1">
                        {project.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-forest/70 text-sm">
                            <span className="text-orange mt-1">▸</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-beige px-3 py-1 rounded-full text-sm text-forest/80 border border-orange/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        className="flex items-center gap-2 text-forest hover:text-orange transition-colors font-medium"
                      >
                        <FiGithub size={20} />
                        <span>View Code</span>
                      </a>
                      <a
                        href={project.live}
                        className="flex items-center gap-2 text-forest hover:text-orange transition-colors font-medium"
                      >
                        <FiExternalLink size={20} />
                        <span>Live Demo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
