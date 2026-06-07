import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Education.css';

const Education = () => {
  const educationData = [
    {
      year: '2024 - 2028',
      degree: 'Bachelor of Technology',
      school: 'SRM Institute of Science and Technology',
      field: 'Computer Science and Engineering',
      cgpa: 'CGPA: 7.71 / 10',
    },
    {
      year: '2023',
      degree: 'Higher Secondary Education',
      school: 'Navabarath HR Sec School',
      field: 'Class XII',
      cgpa: 'Grade: 75%',
    },
  ];

  return (
    <section id="education" className="education">
      <div className="education-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Education
        </motion.h2>

        <div className="timeline">
          {educationData.map((edu, index) => (
            <motion.div 
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="timeline-marker"></div>
              <motion.div 
                className="timeline-content"
                whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(100, 150, 255, 0.3)' }}
              >
                <span className="timeline-year">{edu.year}</span>
                <h3 className="timeline-degree">{edu.degree}</h3>
                <p className="timeline-school">{edu.school}</p>
                <p className="timeline-field">{edu.field}</p>
                <p className="timeline-cgpa">{edu.cgpa}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
