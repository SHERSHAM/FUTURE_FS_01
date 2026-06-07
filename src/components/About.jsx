import React from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css';

const About = () => {
  const aboutText = `I am a passionate Computer Science Engineering student at SRM Institute of Science and Technology with a strong interest in Artificial Intelligence, Machine Learning, Full Stack Development, and Database Management. I enjoy building intelligent applications, developing responsive web solutions, and solving real-world problems through technology.

My technical journey includes experience in AI-powered applications, full stack web development, SQL databases, and modern software development practices. I continuously improve my skills through projects, certifications, hackathons, and hands-on learning experiences.`;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="about" className="about">
      <div className="about-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <motion.div 
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="about-text"
            variants={itemVariants}
          >
            <p>{aboutText}</p>
          </motion.div>

          <motion.div 
            className="about-highlights"
            variants={itemVariants}
          >
            <div className="highlight-card">
              <h3>🎯 Focus</h3>
              <p>AI, ML, Full Stack Development</p>
            </div>
            <div className="highlight-card">
              <h3>💡 Approach</h3>
              <p>Problem-solving through innovation</p>
            </div>
            <div className="highlight-card">
              <h3>🚀 Goal</h3>
              <p>Build intelligent, scalable solutions</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
