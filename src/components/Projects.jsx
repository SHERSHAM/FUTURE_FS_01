import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import '../styles/Projects.css';

const Projects = () => {
  const projectsData = [
    {
      title: 'Intelligent Autonomous Robot for Waste Segregation',
      description: 'An innovative autonomous robotic solution designed for efficient waste segregation, collection, and integrated processing.',
      highlights: [
        'UK Design Registration No: 6524213',
        'Registration Date: 02 May 2026',
        'Grant Date: 14 May 2026',
        'Registered with UK Intellectual Property Office',
      ],
      technologies: ['Robotics', 'AI', 'IoT', 'Python'],
      featured: true,
      pdf: '/UK349_Grant_certificate.pdf',
    },
    {
      title: 'MarineX – AI Powered Ocean Data Analytics Platform',
      description: 'AI-driven oceanographic analytics platform for real-time ARGO data analysis with natural language querying.',
      highlights: [
        'Real-time ocean data analysis',
        'Natural language querying',
        'Interactive dashboards',
        'Data visualization',
      ],
      technologies: ['Python', 'Groq LLM', 'ChromaDB', 'DuckDB', 'Plotly', 'Folium'],
      github: 'https://github.com/SHERSHAM/MarineX',
      featured: false,
    },
    {
      title: 'ESP32 Patient Monitoring System',
      description: 'IoT-based patient monitoring system with real-time health metrics tracking and visualization.',
      highlights: [
        'Heart Rate Monitoring',
        'SpO₂ Monitoring',
        'Temperature Monitoring',
        'Real-Time Dashboard',
      ],
      technologies: ['ESP32', 'C++', 'IoT', 'Real-time Data'],
      achievement: 'Best Project - SRM TechKnow 2025',
      certificate: 'https://drive.google.com/file/d/1GW-LmF4OgbDlGY0982hM12rxcVyp_Rax/view?usp=sharing',
      featured: false,
    },
    {
      title: 'Project TTS',
      description: 'Responsive web application with interactive user interface and cross-device compatibility.',
      highlights: [
        'Responsive Design',
        'Interactive UI',
        'Cross-Device Compatibility',
        'Modern Frontend',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
      demo: 'https://projecttts.ccbp.tech',
      featured: false,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  };

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>

        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projectsData.map((project, index) => (
            <motion.div 
              key={index}
              className={`project-card ${project.featured ? 'featured' : ''}`}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                boxShadow: '0 20px 50px rgba(100, 150, 255, 0.4)',
              }}
            >
              {project.featured && (
                <div className="featured-badge">FEATURED</div>
              )}

              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                {project.achievement && (
                  <span className="achievement-badge">🏆 {project.achievement}</span>
                )}
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-highlights">
                {project.highlights.map((highlight, i) => (
                  <motion.li 
                    key={i}
                    whileHover={{ x: 5 }}
                  >
                    {highlight}
                  </motion.li>
                ))}
              </div>

              <div className="project-technologies">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tech-badge">{tech}</span>
                ))}
              </div>

              {(project.pdf || project.github || project.demo || project.certificate) && (
                <div className="project-links">
                  {project.pdf && (
                    <motion.a
                      className="project-btn"
                      href={project.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaExternalLinkAlt /> View PDF
                    </motion.a>
                  )}
                  {project.certificate && (
                    <motion.a
                      className="project-btn"
                      href={project.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaExternalLinkAlt /> View Certificate
                    </motion.a>
                  )}
                  {project.github && (
                    <motion.a
                      className="project-btn"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaGithub /> View Code
                    </motion.a>
                  )}
                  {project.demo && (
                    <motion.a
                      className="project-btn secondary"
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </motion.a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
