import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaDocker, FaJava, FaGitAlt } from 'react-icons/fa';
import { SiSpringboot, SiMongodb, SiTailwindcss, SiTypescript, SiMysql, SiKubernetes, SiRedux, SiOpenai } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'Java', icon: <FaJava />, color: 'text-red-600' },
        { name: 'JavaScript', icon: '🟨', color: 'text-yellow-500' },
        { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-600' },
      ]
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', icon: <FaReact />, color: 'text-blue-500' },
        { name: 'Redux', icon: <SiRedux />, color: 'text-purple-600' },
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-500' },
        { name: 'HTML5 & CSS3', icon: '🎨', color: 'text-orange' },
        { name: 'Bootstrap', icon: '🅱️', color: 'text-purple-500' },
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Spring Boot', icon: <SiSpringboot />, color: 'text-green-600' },
        { name: 'Hibernate', icon: '🔧', color: 'text-brown-600' },
        { name: 'RESTful APIs', icon: '🌐', color: 'text-forest' },
        { name: 'JWT Auth', icon: '🔐', color: 'text-orange' },
      ]
    },
    {
      title: 'Database',
      skills: [
        { name: 'MySQL', icon: <SiMysql />, color: 'text-blue-700' },
        { name: 'MongoDB', icon: <SiMongodb />, color: 'text-green-500' },
      ]
    },
    {
      title: 'DevOps & Tools',
      skills: [
        { name: 'Docker', icon: <FaDocker />, color: 'text-blue-500' },
        { name: 'Kubernetes', icon: <SiKubernetes />, color: 'text-blue-600' },
        { name: 'Git & GitHub', icon: <FaGitAlt />, color: 'text-orange' },
        { name: 'Maven', icon: '📦', color: 'text-red-600' },
        { name: 'Postman', icon: '📮', color: 'text-orange' },
      ]
    },
    {
      title: 'AI/ML Tools',
      skills: [
        { name: 'OpenAI API', icon: <SiOpenai />, color: 'text-green-600' },
        { name: 'LangChain', icon: '🔗', color: 'text-orange' },
        { name: 'Hugging Face', icon: '🤗', color: 'text-yellow-500' },
        { name: 'Prompt Engineering', icon: '💡', color: 'text-forest' },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-forest text-center mb-4">
            Technical <span className="text-orange">Skills</span>
          </h2>
          <p className="text-center text-forest/70 mb-12">Technologies I work with</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-beige rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-bold text-forest mb-6 border-b-2 border-orange pb-2">
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="flex items-center gap-3 group cursor-pointer">
                      <span className={`text-2xl ${skill.color} group-hover:scale-110 transition-transform`}>
                        {skill.icon}
                      </span>
                      <span className="text-forest/80 group-hover:text-orange transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
