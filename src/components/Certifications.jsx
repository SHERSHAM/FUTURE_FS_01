import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';
import '../styles/Certifications.css';

const Certifications = () => {
  const certificationsData = [
    {
      title: "India's Biggest GenAI Buildathon",
      issuer: 'Ministry of Education & Industry Partners',
      date: '2025',
      badge: '🤖',
      link: 'https://drive.google.com/file/d/1EDHyAiSlyaZg-fsefdQU7Ii-xjww48_h/view?usp=sharing',
    },
    {
      title: 'NPTEL Certification',
      issuer: 'National Programme on Technology Enhanced Learning',
      date: '2024-2025',
      badge: '📚',
      link: 'https://drive.google.com/drive/folders/1Up51tn8hCp8rZFAisy3bQOGsnE40KNCO?usp=sharing',
    },
    {
      title: 'NxtWave CCBP 4.0 Masterclasses',
      issuer: 'NxtWave',
      date: '2024-2025',
      badge: '⭐',
      link: 'https://drive.google.com/drive/folders/1MW_9dteRAdoHAKlnjddwfhEnB9J3W3di?usp=sharing',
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="certifications" className="certifications">
      <div className="certifications-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Certifications
        </motion.h2>

        <motion.div 
          className="certifications-list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {certificationsData.map((cert, index) => (
            <motion.div 
              key={index}
              className="certification-card"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                boxShadow: '0 15px 40px rgba(100, 150, 255, 0.3)',
                x: 10,
              }}
            >
              <div className="cert-content">
                <motion.span 
                  className="cert-badge"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  {cert.badge}
                </motion.span>

                <div className="cert-details">
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-date">{cert.date}</p>
                </div>
              </div>

              {cert.link && (
                <motion.a
                  className="cert-link"
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Certificate
                </motion.a>
              )}

              <motion.div 
                className="cert-icon"
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <FaCertificate />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
