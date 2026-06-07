import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaStar } from 'react-icons/fa';
import '../styles/Achievements.css';

const Achievements = () => {
  const achievementsData = [
    {
      title: 'UK Design Registration',
      details: 'Design Number: 6524213',
      icon: <FaTrophy />,
      description: 'Registered with UK Intellectual Property Office for Waste Segregation Robot',
    },
    {
      title: 'Best Project Recognition',
      details: 'SRM TechKnow 2025',
      icon: <FaMedal />,
      description: 'ESP32 Patient Monitoring System recognized as Best Project',
    },
    {
      title: 'Innovation & Excellence',
      details: 'Multiple Hackathons',
      icon: <FaStar />,
      description: 'Active participation in hackathons and innovation challenges',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="achievements" className="achievements">
      <div className="achievements-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Achievements
        </motion.h2>

        <motion.div 
          className="achievements-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {achievementsData.map((achievement, index) => (
            <motion.div 
              key={index}
              className="achievement-card"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 15px 40px rgba(100, 150, 255, 0.4)',
                y: -10,
              }}
            >
              <motion.div 
                className="achievement-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {achievement.icon}
              </motion.div>

              <h3 className="achievement-title">{achievement.title}</h3>
              <p className="achievement-details">{achievement.details}</p>
              <p className="achievement-description">{achievement.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="achievement-stats"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="stat">
            <motion.h4 animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              1
            </motion.h4>
            <p>Design Registration</p>
          </div>
          <div className="stat">
            <motion.h4 animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              5+
            </motion.h4>
            <p>Projects Completed</p>
          </div>
          <div className="stat">
            <motion.h4 animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              10+
            </motion.h4>
            <p>Skills Mastered</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
