import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Code, Database, Cpu, Award, Briefcase, GraduationCap, MapPin, Phone, FileText } from "lucide-react";


export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");


  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };


  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };


  const projects = [
    {
      title: "AI-Powered E-Commerce Dashboard",
      duration: "Feb 2025 – Jun 2025",
      tech: ["Java", "Spring Boot", "React.js", "Tailwind CSS", "Redux", "OpenAI API"],
      achievements: [
        "Developed dashboard with AI-driven product recommendations, boosting user engagement by 20%",
        "Built RESTful APIs with Spring Boot and responsive front-end with React.js, Tailwind CSS, and Redux",
        "Integrated OpenAI API for personalized suggestions, enhancing platform efficiency",
        "Collaborated in a 3-member team using Git/GitHub and presented project demos to stakeholders"
      ],
      gradient: "from-orange-400 to-red-500"
    },
    {
      title: "AI-Based Cryptocurrency Portfolio Tracker",
      duration: "Jul 2025 – Sep 2025",
      tech: ["Java", "Spring Boot", "React.js", "Tailwind CSS", "MySQL", "Redux", "Docker", "OpenAI API"],
      achievements: [
        "Built full-stack web app to track crypto portfolios with AI-driven market predictions",
        "Developed RESTful APIs (Spring Boot) and responsive front-end (React.js, Tailwind CSS, Redux)",
        "Integrated OpenAI API for personalized investment insights, improving decision-making by 25%",
        "Collaborated in a 3-member team using Git/GitHub and Docker; presented demos to stakeholders"
      ],
      gradient: "from-blue-400 to-purple-500"
    },
  ];


  const skills = {
    "Languages": ["Java", "JavaScript", "TypeScript"],
    "Frontend": ["React.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
    "Backend": ["Spring Boot", "Hibernate", "RESTful APIs", "JWT Authentication"],
    "Databases": ["MySQL", "MongoDB"],
    "Developer Tools": ["Git", "GitHub", "Maven", "Docker", "Postman", "Vercel"],
    "Libraries/Frameworks": ["jQuery", "Redux"],
    "AI/ML Tools": ["OpenAI API", "Prompt Engineering", "LangChain", "Hugging Face"]
  };


  const skillLevels = [
    { name: "Java", level: 95, icon: <Code className="w-5 h-5" /> },
    { name: "React.js", level: 90, icon: <Code className="w-5 h-5" /> },
    { name: "Spring Boot", level: 88, icon: <Database className="w-5 h-5" /> },
    { name: "Docker & DevOps", level: 85, icon: <Cpu className="w-5 h-5" /> },
    { name: "AI Tools", level: 80, icon: <Cpu className="w-5 h-5" /> },
    { name: "MySQL & MongoDB", level: 85, icon: <Database className="w-5 h-5" /> },
  ];


  return (
    <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b-2 border-orange-400 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.a
              href="#hero"
              className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent tracking-wide"
              whileHover={{ scale: 1.05 }}
            >
              VH
            </motion.a>
            <div className="hidden md:flex space-x-8">
              {["about", "skills", "projects", "experience", "education", "certificates", "contact"].map((section) => (
                <motion.button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`relative font-medium transition-colors ${
                    activeSection === section ? "text-orange-500" : "text-gray-700 hover:text-orange-500"
                  }`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                  {activeSection === section && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-500"
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </nav>


      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-orange-300/20 rounded-full blur-3xl -top-20 -left-20 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-purple-300/20 rounded-full blur-3xl -bottom-20 -right-20 animate-pulse delay-700"></div>
        </div>
        
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ duration: 1 }}
          className="text-center z-10 px-6"
        >
          <motion.h1 
            className="text-6xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              Veeresh Hiremath
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-2xl md:text-3xl text-gray-600 font-light mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Java Full Stack Developer | AI Enthusiast
          </motion.p>


          <motion.div
            className="flex items-center justify-center gap-6 text-gray-600 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-500" />
              <span>Bengaluru, Karnataka</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-orange-500" />
              <span>8123922421</span>
            </div>
          </motion.div>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.a
              href="mailto:veereshhiremath6465@gmail.com"
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-medium shadow-lg hover:shadow-2xl transition-all flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="w-5 h-5" />
              Email Me
            </motion.a>
            
            <motion.a
              href="https://www.linkedin.com/in/veeresh-hiremath12"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 border-2 border-orange-500 text-orange-500 rounded-full font-medium hover:bg-orange-500 hover:text-white transition-all flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </motion.a>
            
            <motion.a
              href="https://github.com/veereshh7"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 border-2 border-gray-800 text-gray-800 rounded-full font-medium hover:bg-gray-800 hover:text-white transition-all flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5" />
              GitHub
            </motion.a>
          </motion.div>
        </motion.div>
      </section>


      {/* About */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Professional Summary
            </h2>
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-orange-100">
              <p className="text-xl text-gray-700 leading-relaxed">
                Accomplished Java Full Stack Developer with expertise in designing and developing scalable web applications using <span className="font-semibold text-orange-600">Java</span>, <span className="font-semibold text-orange-600">Spring Boot</span>, and <span className="font-semibold text-orange-600">React.js</span>. Skilled in leveraging AI technologies to deliver intelligent, data-driven solutions, with a strong focus on problem-solving, code quality, and efficient software delivery in dynamic environments.
              </p>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Skills */}
      <section id="skills" className="py-20 px-6 bg-white/40">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Technical Skills
            </h2>
            
            {/* Skill Categories */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {Object.entries(skills).map(([category, items], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-orange-100"
                  whileHover={{ y: -5 }}
                >
                  <h3 className="text-xl font-bold text-orange-600 mb-4">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-orange-50 text-gray-700 rounded-full text-sm font-medium border border-orange-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>


            {/* Skill Levels */}
            <h3 className="text-3xl font-bold mb-6 text-center text-gray-800">Proficiency Levels</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {skillLevels.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-orange-100"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-100 rounded-lg text-orange-500">
                        {skill.icon}
                      </div>
                      <span className="font-semibold text-lg">{skill.name}</span>
                    </div>
                    <span className="text-orange-500 font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>


      {/* Projects */}
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Projects
            </h2>
            <div className="grid md:grid-cols-1 gap-8 max-w-4xl mx-auto">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="group relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border border-orange-100 overflow-hidden"
                  whileHover={{ y: -10 }}
                >
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.gradient}`}></div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-orange-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">{project.duration}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>


                  <ul className="space-y-2">
                    {project.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-700">
                        <span className="text-orange-500 mt-1 flex-shrink-0">▸</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>


      {/* Experience */}
      <section id="experience" className="py-20 px-6 bg-white/40">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Experience
            </h2>
            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-orange-100"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-orange-100 rounded-xl text-orange-500">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">AI & DevOps Engineer Intern</h3>
                  <p className="text-orange-500 font-medium">Roman Technologies</p>
                  <p className="text-gray-500 text-sm">Oct 2024 – Feb 2025 | Remote</p>
                </div>
              </div>
              <ul className="space-y-3 ml-16 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">▸</span>
                  <span>Automated CI/CD pipelines with GitHub Actions and Docker, reducing deployment time by 30%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">▸</span>
                  <span>Monitored and optimized Kubernetes clusters for performance and scalability</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">▸</span>
                  <span>Integrated AI tools like OpenAI and Claude for workflow automation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">▸</span>
                  <span>Collaborated in an Agile team, conducted code reviews, and documented processes</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* Education */}
      <section id="education" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Education
            </h2>
            <div className="space-y-6">
              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-orange-100"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-orange-100 rounded-xl text-orange-500">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Bachelor of Engineering (B.E.) – Information Science</h3>
                    <p className="text-gray-600">BLDE Engineering College, Vijayapura</p>
                    <p className="text-gray-500 text-sm">2021 – 2025</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-orange-100"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-orange-100 rounded-xl text-orange-500">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Pre-University Course (PUC) – Science</h3>
                    <p className="text-gray-600">Sai Niketan Independent PU College, Mudhol</p>
                    <p className="text-gray-500 text-sm">2019 – 2021</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Certificates */}
      <section id="certificates" className="py-20 px-6 bg-white/40">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Certificates
            </h2>
            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-orange-100"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-100 rounded-xl text-orange-500">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Full Stack Java Development</h3>
                  <p className="text-gray-600">Excelr</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Contact
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Let's collaborate or discuss new opportunities!
            </p>
            <motion.a
              href="mailto:veereshhiremath6465@gmail.com"
              className="inline-flex items-center gap-3 px-12 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transition-all"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="w-6 h-6" />
              Get In Touch
            </motion.a>
          </motion.div>
        </div>
      </section>


      {/* Footer */}
      <footer className="py-8 bg-gradient-to-r from-green-800 to-green-900 border-t border-green-700">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-300 text-sm">
            © 2025 Veeresh Hiremath 
          </p>
        </div>
      </footer>
    </div>
  );
}
