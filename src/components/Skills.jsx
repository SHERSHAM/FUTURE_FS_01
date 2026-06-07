import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Skills.css';

const Skills = () => {
  const skillsData = [
    {
      category: 'Artificial Intelligence & Machine Learning',
      skills: ['Machine Learning Fundamentals', 'AI Application Development', 'Generative AI'],
    },
    {
      category: 'Full Stack Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'FastAPI'],
    },
    {
      category: 'Database Management',
      skills: ['SQL', 'MySQL', 'MongoDB'],
    },
    {
      category: 'Programming Languages',
      skills: ['Python', 'Java', 'C', 'C++'],
    },
    {
      category: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code'],
    },
    {
      category: 'Professional Skills',
      skills: ['Problem Solving', 'Technical Communication', 'Team Collaboration', 'Analytical Thinking'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Skills
        </motion.h2>

        <motion.div 
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index}
              className="skill-card"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 15px 40px rgba(100, 150, 255, 0.4)',
              }}
            >
              <h3 className="skill-category">{skillGroup.category}</h3>
              <div className="skill-list">
                {skillGroup.skills.map((skill, i) => (
                  <motion.span 
                    key={i}
                    className="skill-tag"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
