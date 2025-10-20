import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-forest text-center mb-12">
            About <span className="text-orange">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-forest/80 text-lg leading-relaxed">
                I'm a passionate Java Full Stack Developer from Bengaluru, Karnataka, specializing in building modern, scalable web applications using cutting-edge technologies like Java, Spring Boot, and React.js.
              </p>
              <p className="text-forest/80 text-lg leading-relaxed">
                My expertise extends to AI-powered solutions, where I leverage tools like OpenAI API, LangChain, and Hugging Face to create intelligent, data-driven applications that enhance user experiences and solve complex problems.
              </p>
              <p className="text-forest/80 text-lg leading-relaxed">
                Currently pursuing my B.E. in Information Science from BLDE Engineering College, I'm dedicated to continuous learning and staying ahead in the rapidly evolving tech landscape.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div>
                  <h3 className="text-orange font-semibold mb-2">Education</h3>
                  <p className="text-forest/70">B.E. - Information Science</p>
                  <p className="text-forest/60 text-sm">BLDE Engineering College</p>
                  <p className="text-forest/60 text-sm">2021 - 2025</p>
                </div>
                <div>
                  <h3 className="text-orange font-semibold mb-2">Location</h3>
                  <p className="text-forest/70">Bengaluru, Karnataka</p>
                  <p className="text-forest/60 text-sm">India</p>
                </div>
              </div>
            </div>

            <div className="bg-cream rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-forest mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-orange text-2xl">🎓</span>
                  <div>
                    <h4 className="font-semibold text-forest">Education</h4>
                    <p className="text-forest/70 text-sm">Bachelor of Engineering (2021-2025)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange text-2xl">💼</span>
                  <div>
                    <h4 className="font-semibold text-forest">Specialization</h4>
                    <p className="text-forest/70 text-sm">Java Full Stack & AI Development</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange text-2xl">🚀</span>
                  <div>
                    <h4 className="font-semibold text-forest">Interests</h4>
                    <p className="text-forest/70 text-sm">AI/ML, Cloud Computing, Microservices</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-orange text-2xl">🏆</span>
                  <div>
                    <h4 className="font-semibold text-forest">Certification</h4>
                    <p className="text-forest/70 text-sm">Full Stack Java Development - Excelr</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
