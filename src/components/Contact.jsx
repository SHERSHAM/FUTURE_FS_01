import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Contact Me
        </motion.h2>

        <motion.p
          className="contact-note"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Use the contact links below to reach me directly.
        </motion.p>

        <div className="contact-content">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3>Let's Connect</h3>
            <p>Reach out via email or LinkedIn for any collaboration, internships, or project opportunities.</p>

            <div className="contact-details">
              <motion.a 
                href="mailto:shershamj@gmail.com"
                className="contact-item"
                whileHover={{ x: 10, scale: 1.05 }}
              >
                <FaEnvelope className="contact-icon" />
                <div>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">shershamj@gmail.com</span>
                </div>
              </motion.a>

              <motion.a 
                href="tel:+918289984950"
                className="contact-item"
                whileHover={{ x: 10, scale: 1.05 }}
              >
                <FaPhone className="contact-icon" />
                <div>
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+91 8289984950</span>
                </div>
              </motion.a>
            </div>

            <div className="contact-socials">
              <motion.a 
                href="https://github.com/SHERSHAM"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub /> GitHub
              </motion.a>

              <motion.a 
                href="https://www.linkedin.com/in/shersha-m/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaLinkedin /> LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
