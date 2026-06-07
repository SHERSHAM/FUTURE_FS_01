import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from 'react-icons/fa';
import '../styles/Hero.css';

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  };

  const viewResume = () => {
    window.open('https://drive.google.com/file/d/1ZdQbwRVdBTdTkOPwB3cImi7n6xpUVC-1/view?usp=sharing', '_blank');
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="animated-bg"></div>
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Shersha M
          </motion.h1>

          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            AI & Machine Learning Enthusiast | Full Stack Developer | SQL Developer
          </motion.p>

          <motion.p 
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            B.Tech Computer Science Engineering Student at SRM Institute of Science and Technology
          </motion.p>

          <motion.div 
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <motion.button 
              className="btn btn-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(100, 150, 255, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToProjects}
            >
              View Projects
            </motion.button>

            <motion.button 
              className="btn btn-secondary"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(100, 150, 255, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              onClick={viewResume}
            >
              View Resume
            </motion.button>
          </motion.div>

          <motion.div 
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <motion.a 
              href="https://github.com/SHERSHAM"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaGithub />
            </motion.a>

            <motion.a 
              href="https://www.linkedin.com/in/shersha-m/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaLinkedin />
            </motion.a>

            <motion.a 
              href="mailto:shershamj@gmail.com"
              className="social-icon"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaEnvelope />
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img src="/profile-photo.jpg" alt="Shersha M profile" />
        </motion.div>
      </div>

      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <FaArrowDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;
