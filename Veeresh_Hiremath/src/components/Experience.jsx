import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experience = {
    role: 'AI & DevOps Engineer Intern',
    company: 'Roman Technologies',
    period: 'Oct 2024 – Feb 2025',
    location: 'Remote',
    description: 'Worked on automating CI/CD pipelines, optimizing cloud infrastructure, and integrating AI tools for workflow automation.',
    achievements: [
      'Automated CI/CD pipelines with GitHub Actions and Docker, reducing deployment time by 30%',
      'Monitored and optimized Kubernetes clusters for performance and scalability',
      'Integrated AI tools like OpenAI and Claude for workflow automation',
      'Collaborated in an Agile team, conducted code reviews, and documented processes'
    ]
  };

  return (
    <section id="experience" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-forest text-center mb-4">
            Work <span className="text-orange">Experience</span>
          </h2>
          <p className="text-center text-forest/70 mb-12">My professional journey</p>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-beige rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-forest mb-2">{experience.role}</h3>
                <p className="text-orange font-semibold text-lg">{experience.company}</p>
                <p className="text-forest/60 text-sm mt-1">{experience.location}</p>
              </div>
              <span className="text-forest/60 font-medium mt-2 md:mt-0 bg-cream px-4 py-2 rounded-lg">
                {experience.period}
              </span>
            </div>
            <p className="text-forest/80 mb-6 leading-relaxed">{experience.description}</p>
            <div className="space-y-3">
              <h4 className="font-semibold text-forest text-lg mb-3">Key Responsibilities & Achievements:</h4>
              {experience.achievements.map((achievement, i) => (
                <div key={i} className="flex items-start gap-3 text-forest/70 bg-cream p-4 rounded-lg">
                  <span className="text-orange mt-1 font-bold">▸</span>
                  <span>{achievement}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certification Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mt-8"
          >
            <div className="bg-gradient-to-r from-orange/10 to-forest/10 rounded-2xl p-8 border-2 border-orange/30">
              <h3 className="text-2xl font-bold text-forest mb-4 flex items-center gap-3">
                <span className="text-3xl">🏆</span>
                Certification
              </h3>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-semibold text-forest">Full Stack Java Development</p>
                  <p className="text-forest/70">Excelr</p>
                </div>
                <span className="text-orange font-medium mt-2 md:mt-0">Certified Professional</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
